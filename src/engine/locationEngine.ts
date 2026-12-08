import { getLifestyleLocalized, getLocationLocalized } from '../i18n/localize';
import type { Language } from '../i18n/ui';
import type { GameState, LocationId } from '../types/game';
import { applyStatsDelta } from './characterEngine';
import type { RngFn } from './economyEngine';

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
