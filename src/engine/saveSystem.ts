import type { GameState } from '../types/game';

const SAVE_KEY = 'sg_survival_diaries_save_v1';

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
    return {
      ...parsed,
      unlockedAchievements: parsed.unlockedAchievements ?? [],
      lifetimeStats: {
        ...parsed.lifetimeStats,
        hawkerMealsCount: parsed.lifetimeStats?.hawkerMealsCount ?? 0,
        rentHikesSurvived: parsed.lifetimeStats?.rentHikesSurvived ?? 0,
        visitedLocations: parsed.lifetimeStats?.visitedLocations ?? [parsed.currentLocation],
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
