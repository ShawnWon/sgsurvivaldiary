import { GAME_EVENTS } from '../data/events';
import { LOCATION_LIST } from '../data/locations';
import { getLifestyleLocalized, getLocationLocalized } from '../i18n/localize';
import type { Language } from '../i18n/ui';
import type { GameState, LocationId } from '../types/game';
import { applyStatsDelta } from './characterEngine';
import type { RngFn } from './economyEngine';
import { buildEventModal } from './eventEngine';

export const MYSTERY_UNCLE_ACTION_ID = 'help_mystery_uncle';
export const MYSTERY_UNCLE_IGNORE_ID = 'ignore_mystery_uncle';

export function pickWanderingUncleLocation(
  currentLoc: LocationId,
  prevUncleLoc: LocationId | undefined,
  rng: RngFn = Math.random
): LocationId {
  // Subtle ~22% chance to wander near the player's current district (if different from yesterday)
  // so exploring players can realistically encounter him 5+ times across a 40-day run
  if (currentLoc !== prevUncleLoc && rng() < 0.22) {
    return currentLoc;
  }
  const pool = LOCATION_LIST.map((l) => l.id).filter((id) => id !== prevUncleLoc);
  const pickIdx = Math.floor(rng() * pool.length);
  return pool[pickIdx] ?? LOCATION_LIST[0].id;
}

export function helpMysteryUncle(
  state: GameState,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string; rewardCash: number } {
  if (state.npcs.uncle_ah_hock?.unlocked) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? '阿福叔已加入你的通讯录，随时可去牛车水探望他！'
          : 'Uncle Ah Hock is already in your Contacts at Chinatown!',
      rewardCash: 0,
    };
  }
  if (state.wanderingNpcLocation !== state.currentLocation) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? '那位迷路的老安哥今天不在这个街区。'
          : 'The lost old uncle is not in this district today.',
      rewardCash: 0,
    };
  }
  if (state.actionsDoneToday.includes(MYSTERY_UNCLE_ACTION_ID)) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? '今天已经帮过这位老安哥了。'
          : 'You already helped the old uncle today.',
      rewardCash: 0,
    };
  }
  if (state.actionsDoneToday.includes(MYSTERY_UNCLE_IGNORE_ID)) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? '你刚才走开没理他，老安哥已经慢悠悠走远了。'
          : 'You walked past him earlier and the old uncle has already shuffled away.',
      rewardCash: 0,
    };
  }
  if (state.timeRemaining < 1) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '今天剩余行动力不足（需要 1 点）。' : 'Need 1 AP to help him.',
      rewardCash: 0,
    };
  }
  if (state.stats.energy < 5) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '太疲惫了，至少需要 5 点精力。' : 'Too exhausted (need at least 5 Energy).',
      rewardCash: 0,
    };
  }

  const nextCount = (state.mysteryUncleHelpedCount ?? 0) + 1;
  const rewardCash = 0;
  const happinessGain = 2;
  let message = '';

  if (nextCount < 9) {
    // Interactions 1–8: No direct reward, just +2 Happiness
    message =
      lang === 'zh'
        ? '你花时间帮穿人字拖的老安哥拎塑料袋并带他找到巴士站。他腼腆地道了声谢便慢悠悠离开了，没有任何物质回报。（+2 心情）'
        : 'You help the lost old uncle in flip-flops carry his bags to the bus stop. He nods shyly in thanks and shuffles off without any reward. (+2 Happiness)';
  } else {
    // After 9th help: Grand Millionaire Reveal!
    message =
      lang === 'zh'
        ? '你第九次热心帮老安哥拎完袋子——一辆黑色豪华专车突然停在了你们面前！'
        : 'Right after you help the old uncle for the ninth time, a gleaming black chauffeured sedan pulls up beside you!';
  }

  let nextState: GameState = {
    ...state,
    cash: state.cash + rewardCash,
    timeRemaining: state.timeRemaining - 1,
    actionsDoneToday: [...state.actionsDoneToday, MYSTERY_UNCLE_ACTION_ID],
    mysteryUncleHelpedCount: nextCount,
    wanderingNpcLocation: nextCount >= 9 ? undefined : state.wanderingNpcLocation,
    stats: applyStatsDelta(state.stats, {
      energy: -4,
      happiness: happinessGain,
    }),
    todayLedger: {
      ...state.todayLedger,
      incomeOther: state.todayLedger.incomeOther + rewardCash,
    },
  };

  if (nextCount >= 9 && !nextState.pendingEvent) {
    const revealEv = GAME_EVENTS.find((e) => e.id === 'ev_mystery_uncle_millionaire');
    if (revealEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, revealEv, lang),
      };
    }
  }

  return { state: nextState, ok: true, message, rewardCash };
}

export function ignoreMysteryUncle(
  state: GameState,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  if (
    state.npcs.uncle_ah_hock?.unlocked ||
    state.wanderingNpcLocation !== state.currentLocation ||
    state.actionsDoneToday.includes(MYSTERY_UNCLE_ACTION_ID) ||
    state.actionsDoneToday.includes(MYSTERY_UNCLE_IGNORE_ID)
  ) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? '那位老安哥已经不在附近了。'
          : 'The old uncle is no longer around.',
    };
  }

  const nextState: GameState = {
    ...state,
    actionsDoneToday: [...state.actionsDoneToday, MYSTERY_UNCLE_IGNORE_ID],
  };

  return {
    state: nextState,
    ok: true,
    message:
      lang === 'zh'
        ? '你赶着办事匆匆路过，老安哥独自拎着塑料袋慢慢走远了。'
        : 'You hurry past on your own errands, and the old uncle shuffles away with his heavy bags.',
  };
}

export function travelToLocation(
  state: GameState,
  targetLocation: LocationId,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  if (state.currentLocation === targetLocation) {
    return { state, ok: false, message: lang === 'zh' ? '你已经在这个区域了。' : 'You are already here.' };
  }
  if ((state.travelBlockedDays ?? 0) > 0) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `受交通或防疫管控影响，未来 ${state.travelBlockedDays} 天内暂无法跨区出行。`
          : `Inter-district travel restricted for ${state.travelBlockedDays} more day(s).`,
    };
  }

  const transport = getLifestyleLocalized(lang).transport[state.lifestyle.transport];
  if (state.timeRemaining < transport.tripTime) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '今天剩余行动力不足，无法乘车出行。' : 'Not enough time left today to travel.',
    };
  }
  if (state.cash < transport.tripCost) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `需要 $${transport.tripCost} 现金支付${transport.label}车费。`
          : `Need $${transport.tripCost} cash for ${transport.label}.`,
    };
  }

  const dest = getLocationLocalized(targetLocation, lang);
  const prevVisited = state.lifetimeStats.visitedLocations ?? [state.homeLocation];
  const visitedLocations = prevVisited.includes(targetLocation)
    ? prevVisited
    : [...prevVisited, targetLocation];

  const nextState: GameState = {
    ...state,
    currentLocation: targetLocation,
    timeRemaining: state.timeRemaining - transport.tripTime,
    cash: state.cash - transport.tripCost,
    stats: applyStatsDelta(state.stats, {
      stress: transport.stressDelta,
      energy: -2,
    }),
    todayLedger: {
      ...state.todayLedger,
      expenseTransport: state.todayLedger.expenseTransport + transport.tripCost,
    },
    lifetimeStats: {
      ...state.lifetimeStats,
      tripsTaken: state.lifetimeStats.tripsTaken + 1,
      visitedLocations,
      locationVisitCounts: {
        ...(state.lifetimeStats.locationVisitCounts ?? {}),
        [targetLocation]: ((state.lifetimeStats.locationVisitCounts ?? {})[targetLocation] ?? 0) + 1,
      },
    },
  };

  return {
    state: nextState,
    ok: true,
    message:
      lang === 'zh'
        ? `乘坐${transport.label}抵达${dest.name}（-$${transport.tripCost}，-${transport.tripTime} 行动力）。`
        : `Arrived at ${dest.name} via ${transport.label} (-$${transport.tripCost}, -${transport.tripTime} AP).`,
  };
}

export function performLocationAction(
  state: GameState,
  actionId: string,
  rng: RngFn = Math.random,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  const loc = getLocationLocalized(state.currentLocation, lang);
  const action = loc.actions.find((a) => a.id === actionId);
  if (!action) {
    return { state, ok: false, message: lang === 'zh' ? '此地点暂无该活动。' : 'Action not found here.' };
  }

  if (action.oncePerDay && state.actionsDoneToday.includes(action.id)) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '这项活动今天已经完成过了。' : 'Already completed this activity today.',
    };
  }
  if (state.timeRemaining < action.timeCost) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `需要 ${action.timeCost} 点行动力才能进行此活动。`
          : `Need ${action.timeCost} AP for this activity.`,
    };
  }

  let effectiveCost = action.costCash;
  let extraHappiness = 0;
  if (action.specialEffect === 'causeway_visit' && state.characterId === 'malaysian') {
    effectiveCost = Math.round(action.costCash * 0.5);
    extraHappiness = 6;
  }

  let extraSkills = 0;
  if (action.specialEffect === 'campus_library' && state.characterId === 'intl_student') {
    extraSkills = 2;
  }

  if (state.cash < effectiveCost) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? `需要 $${effectiveCost} 现金。` : `Need $${effectiveCost} cash.`,
    };
  }

  let cashEarned = 0;
  let extraMsg = '';
  if (action.id === 'je_warehouse_temp') {
    cashEarned = 52 + Math.floor(rng() * 18);
    extraMsg = lang === 'zh' ? ` 现结入账 $${cashEarned}！` : ` Earned $${cashEarned} cash!`;
  }

  const HAWKER_ACTION_IDS = new Set([
    'je_hawker',
    'wd_kopitiam',
    'cl_supper',
    'li_teh_tarik',
    'ct_hawker',
    'gy_supper',
  ]);
  const hawkerDelta = HAWKER_ACTION_IDS.has(action.id) ? 1 : 0;

  const nextState: GameState = {
    ...state,
    cash: state.cash - effectiveCost + cashEarned,
    timeRemaining: state.timeRemaining - action.timeCost,
    actionsDoneToday: [...state.actionsDoneToday, action.id],
    stats: applyStatsDelta(state.stats, {
      energy: action.energyDelta,
      health: action.healthDelta ?? 0,
      stress: action.stressDelta ?? 0,
      happiness: (action.happinessDelta ?? 0) + extraHappiness,
      skills: (action.skillsDelta ?? 0) + extraSkills,
      reputation: action.reputationDelta ?? 0,
    }),
    todayLedger: {
      ...state.todayLedger,
      incomeOther: state.todayLedger.incomeOther + cashEarned,
      expenseOther: state.todayLedger.expenseOther + effectiveCost,
    },
    lifetimeStats: {
      ...state.lifetimeStats,
      hawkerMealsCount: (state.lifetimeStats.hawkerMealsCount ?? 0) + hawkerDelta,
      activityCounts: {
        ...(state.lifetimeStats.activityCounts ?? {}),
        [action.id]: ((state.lifetimeStats.activityCounts ?? {})[action.id] ?? 0) + 1,
      },
    },
  };

  return {
    state: nextState,
    ok: true,
    message:
      lang === 'zh'
        ? `已完成「${action.label}」。${extraMsg}`
        : `${action.label} completed.${extraMsg}`,
  };
}
