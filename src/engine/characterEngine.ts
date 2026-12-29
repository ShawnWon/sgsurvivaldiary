import { getHousingLocalized } from '../i18n/localize';
import type { Language } from '../i18n/ui';
import { HOUSING_TIERS } from '../data/items';
import type { GameState, PlayerStats } from '../types/game';

export function clampStat(val: number, max = 100): number {
  return Math.max(0, Math.min(max, Math.round(val)));
}

function applyProgressionDelta(current: number, delta: number, max = 100): number {
  if (delta <= 0) return clampStat(current + delta, max);
  const effective = current >= 75 ? Math.max(1, Math.floor(delta * 0.5)) : delta;
  return clampStat(current + effective, max);
}

export function applyStatsDelta(
  stats: PlayerStats,
  deltas: Partial<PlayerStats>,
  caps?: { skills?: number; reputation?: number }
): PlayerStats {
  const rawHappyDelta = deltas.happiness ?? 0;
  const effectiveHappyDelta =
    rawHappyDelta > 0 ? Math.max(1, Math.floor(rawHappyDelta * 0.5)) : rawHappyDelta;
  return {
    health: clampStat(stats.health + (deltas.health ?? 0)),
    energy: clampStat(stats.energy + (deltas.energy ?? 0)),
    stress: clampStat(stats.stress + (deltas.stress ?? 0)),
    reputation: applyProgressionDelta(stats.reputation, deltas.reputation ?? 0, caps?.reputation ?? 100),
    skills: applyProgressionDelta(stats.skills, deltas.skills ?? 0, caps?.skills ?? 100),
    happiness: clampStat(stats.happiness + effectiveHappyDelta),
  };
}

export function calculateSocialNetworkScore(state: GameState): number {
  const npcEntries = Object.values(state.npcs).filter((n) => n.unlocked !== false);
  if (npcEntries.length === 0) return 0;

  let warmConnections = 0;
  let totalScore = 0;
  for (const n of npcEntries) {
    if (n.relationship >= 35) warmConnections += 1;
    totalScore += Math.max(0, n.relationship);
  }
  // Average positive relationship scaled + bonus for breadth of warm connections
  const avg = totalScore / npcEntries.length;
  return clampStat(avg * 0.75 + warmConnections * 4);
}

export function getStatCaps(state: Pick<GameState, 'skillsCap' | 'reputationCap'>): {
  skills: number;
  reputation: number;
} {
  return {
    skills: state.skillsCap ?? 100,
    reputation: state.reputationCap ?? 100,
  };
}

export function getEffectiveReputation(state: GameState): number {
  const housingRep = HOUSING_TIERS[state.housingId].reputationBonus;
  return clampStat(
    state.stats.reputation + Math.floor(housingRep * 0.5),
    state.reputationCap ?? 100
  );
}

export function restInRoom(
  state: GameState,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  if (state.timeRemaining < 2) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '至少需要 2 点行动力才能回房休息。' : 'Need at least 2 AP to take a proper rest.',
    };
  }
  const housing = getHousingLocalized(state.housingId, lang);
  const energyGain = 22 + Math.floor(housing.nightlyEnergyBonus * 0.5);
  const stressDrop = 6 + (housing.nightlyStressDelta < 0 ? 2 : 0);

  return {
    state: {
      ...state,
      timeRemaining: state.timeRemaining - 2,
      stats: applyStatsDelta(
        state.stats,
        {
          energy: energyGain,
          stress: -stressDrop,
        },
        getStatCaps(state)
      ),
      lifetimeStats: {
        ...state.lifetimeStats,
        restActionsCount: (state.lifetimeStats.restActionsCount ?? 0) + 1,
      },
    },
    ok: true,
    message:
      lang === 'zh'
        ? `在${housing.name}小憩了一会儿（+${energyGain} 精力，-${stressDrop} 压力）。`
        : `Took a power nap at your ${housing.name} (+${energyGain} Energy, -${stressDrop} Stress).`,
  };
}
