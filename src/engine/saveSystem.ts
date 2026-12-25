import { NPCS_BY_ID } from '../data/npcs';
import type { GameState, LeaderboardEntry } from '../types/game';

const SAVE_KEY = 'sg_survival_diaries_save_v1';
const LEADERBOARD_KEY = 'sg_survival_diaries_leaderboard_v1';
const LAST_PLAYER_NAME_KEY = 'sg_survival_diaries_last_player_v1';
const OWN_RUN_IDS_KEY = 'sg_survival_diaries_own_runs_v1';

export function loadOwnLeaderboardEntryIds(): string[] {
  try {
    const rawIds = localStorage.getItem(OWN_RUN_IDS_KEY);
    const parsedIds = rawIds ? (JSON.parse(rawIds) as unknown) : [];
    const fromOwnKey = Array.isArray(parsedIds)
      ? parsedIds.filter((id): id is string => typeof id === 'string' && id.length > 0)
      : [];
    const fromLocalLb = loadLeaderboard()
      .map((e) => e.id)
      .filter((id) => typeof id === 'string' && !id.startsWith('seed_'));
    return Array.from(new Set([...fromOwnKey, ...fromLocalLb]));
  } catch {
    return [];
  }
}

export function saveLastPlayerName(name: string): void {
  try {
    const trimmed = name.trim();
    if (!trimmed) return;
    localStorage.setItem(LAST_PLAYER_NAME_KEY, trimmed);
  } catch {
    // ignore storage errors
  }
}

export function loadLastPlayerName(): string {
  try {
    return localStorage.getItem(LAST_PLAYER_NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveGameToStorage(state: GameState): boolean {
  try {
    const payload: GameState = {
      ...state,
      lastSavedAt: new Date().toISOString(),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadGameFromStorage(): GameState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed || typeof parsed.day !== 'number' || !parsed.characterId) {
      return null;
    }
    const validParsedNpcs = Object.fromEntries(
      Object.entries(parsed.npcs ?? {}).filter(([id]) => Boolean(NPCS_BY_ID[id]))
    );
    return {
      ...parsed,
      firedCount: parsed.firedCount ?? 0,
      upgradedToEp: parsed.upgradedToEp ?? false,
      demotedToSp: parsed.demotedToSp ?? false,
      unemployedDaysStreak: parsed.unemployedDaysStreak ?? 0,
      studentFullTimeWarnings: parsed.studentFullTimeWarnings ?? 0,
      travelBlockedDays: parsed.travelBlockedDays ?? 0,
      tradeBlockedDays: parsed.tradeBlockedDays ?? 0,
      lastBulkRaidTradeVolume: parsed.lastBulkRaidTradeVolume ?? 0,
      wanderingNpcLocation:
        parsed.npcs?.uncle_ah_hock?.unlocked || (parsed.mysteryUncleHelpedCount ?? 0) >= 6
          ? undefined
          : parsed.wanderingNpcLocation ?? parsed.currentLocation,
      mysteryUncleHelpedCount: parsed.mysteryUncleHelpedCount ?? 0,
      dailyStreetEncounter: parsed.dailyStreetEncounter ?? null,
      queuedEvents: parsed.queuedEvents ?? [],
      unlockedAchievements: parsed.unlockedAchievements ?? [],
      npcs: {
        jiahao: {
          relationship: 35,
          metCount: 0,
          lastMetDay: 0,
          lastFavorDay: 0,
          unlocked: false,
        },
        uncle_ah_hock: {
          relationship: 75,
          metCount: 0,
          lastMetDay: 0,
          lastFavorDay: 0,
          unlocked: false,
        },
        yuxin: {
          relationship: 34,
          metCount: 0,
          lastMetDay: 0,
          lastFavorDay: 0,
          unlocked: parsed.seenEventIds?.includes('ev_meet_yuxin_nus') ?? false,
        },
        ...validParsedNpcs,
      },
      lifetimeStats: {
        ...parsed.lifetimeStats,
        hawkerMealsCount: parsed.lifetimeStats?.hawkerMealsCount ?? 0,
        rentHikesSurvived: parsed.lifetimeStats?.rentHikesSurvived ?? 0,
        visitedLocations: parsed.lifetimeStats?.visitedLocations ?? [parsed.currentLocation],
        locationVisitCounts: parsed.lifetimeStats?.locationVisitCounts ?? {},
        locationStayDays: parsed.lifetimeStats?.locationStayDays ?? {},
        activityCounts: parsed.lifetimeStats?.activityCounts ?? {},
        itemTradeCounts: parsed.lifetimeStats?.itemTradeCounts ?? {},
      },
    };
  } catch {
    return null;
  }
}

export function clearSavedGame(): void {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function hasSavedGame(): boolean {
  return loadGameFromStorage() !== null;
}

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LeaderboardEntry[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((e) => e && typeof e.score === 'number' && typeof e.playerName === 'string')
      .sort((a, b) => b.score - a.score || b.finalNetWorth - a.finalNetWorth)
      .slice(0, 10);
  } catch {
    return [];
  }
}

export function buildLeaderboardEntry(state: GameState): LeaderboardEntry | null {
  if (state.phase !== 'ended' || !state.ending || !state.ending.isVictory) {
    return null;
  }
  return {
    id: `run_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    playerName: state.playerName,
    characterId: state.characterId,
    difficulty: state.difficulty,
    endingId: state.ending.id,
    score: state.ending.score,
    finalNetWorth: state.ending.finalNetWorth,
    achievedAt: new Date().toISOString(),
  };
}

export function recordVictoryToLeaderboard(
  state: GameState,
  precomputedEntry?: LeaderboardEntry | null
): LeaderboardEntry[] {
  const current = loadLeaderboard();
  const entry = precomputedEntry ?? buildLeaderboardEntry(state);
  if (!entry) {
    return current;
  }

  const next = [...current, entry]
    .sort((a, b) => b.score - a.score || b.finalNetWorth - a.finalNetWorth)
    .slice(0, 10);

  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(next));
    const existingOwn = loadOwnLeaderboardEntryIds();
    const mergedOwn = Array.from(new Set([entry.id, ...existingOwn])).slice(0, 100);
    localStorage.setItem(OWN_RUN_IDS_KEY, JSON.stringify(mergedOwn));
  } catch {
    // ignore storage errors
  }
  return next;
}
