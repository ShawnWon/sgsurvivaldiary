import { GAME_EVENTS } from '../data/events';
import { LOCATION_LIST } from '../data/locations';
import { getLifestyleLocalized, getLocationLocalized } from '../i18n/localize';
import type { Language } from '../i18n/ui';
import type { GameState, LocationId } from '../types/game';
import { applyStatsDelta, calculateSocialNetworkScore, getStatCaps } from './characterEngine';
import type { RngFn } from './economyEngine';
import { buildEventModal, pickTravelLocationEvent } from './eventEngine';

export const MYSTERY_UNCLE_ACTION_ID = 'help_mystery_uncle';
export const MYSTERY_UNCLE_IGNORE_ID = 'ignore_mystery_uncle';
export const STREET_ENCOUNTER_ACTION_ID = 'resolved_street_encounter';

export type StreetEncounterId =
  | 'street_lhl_granddaughter'
  | 'street_lady_gaga_hawker'
  | 'street_otter_crossing'
  | 'street_kopi_uncle_chess';

const STREET_ENCOUNTER_LOCATIONS: Record<StreetEncounterId, LocationId[]> = {
  street_lhl_granddaughter: ['marina_bay', 'orchard', 'clementi', 'tampines', 'jurong_east'],
  street_lady_gaga_hawker: ['chinatown', 'little_india', 'bugis', 'geylang'],
  street_otter_crossing: ['marina_bay', 'paya_lebar', 'woodlands'],
  street_kopi_uncle_chess: ['tampines', 'clementi', 'geylang', 'chinatown'],
};

export function pickDailyStreetEncounter(
  wanderingUncleLoc: LocationId | undefined,
  seenEventIds: string[],
  rng: RngFn = Math.random
): { id: StreetEncounterId; location: LocationId } | null {
  // ~35% chance on any given day to spawn a special Singapore street encounter
  if (rng() >= 0.35) return null;

  const canSpawnLhl = !seenEventIds.includes('street_lhl_granddaughter');
  const canSpawnGaga = !seenEventIds.includes('street_lady_gaga_hawker');
  const roll = rng();
  let id: StreetEncounterId;

  // Kopi uncle chess always stays the clear majority (>= 60%)
  if (roll < 0.6) {
    id = 'street_kopi_uncle_chess';
  } else {
    const rarePool: StreetEncounterId[] = ['street_otter_crossing'];
    if (canSpawnLhl) rarePool.push('street_lhl_granddaughter');
    if (canSpawnGaga) rarePool.push('street_lady_gaga_hawker');
    id = rarePool[Math.floor(rng() * rarePool.length)] ?? 'street_otter_crossing';
  }

  const candidates = STREET_ENCOUNTER_LOCATIONS[id].filter((loc) => loc !== wanderingUncleLoc);
  const pool = candidates.length > 0 ? candidates : STREET_ENCOUNTER_LOCATIONS[id];
  const location = pool[Math.floor(rng() * pool.length)] ?? pool[0];
  return { id, location };
}

export function pickWanderingUncleLocation(
  _currentLoc: LocationId,
  prevUncleLoc: LocationId | undefined,
  rng: RngFn = Math.random
): LocationId {
  // Purely uniform across districts (excluding yesterday's district) with no current-location bias
  // so camping in one district (~3.3 avg hits in 40 days) won't easily cheese the 6-help reveal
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

  if (nextCount < 6) {
    // Interactions 1–5: No direct reward, just +2 Happiness
    message =
      lang === 'zh'
        ? '你花时间帮穿人字拖的老安哥拎塑料袋并带他找到巴士站，他腼腆地道了声谢便慢悠悠离开了。（+2 心情）'
        : 'You help the lost old uncle carry his bags to the bus stop. He nods warmly in thanks and shuffles off. (+2 Happiness)';
  } else {
    // On 6th help: Grand Millionaire Reveal!
    message =
      lang === 'zh'
        ? '你又一次热心帮老安哥拎完袋子——一辆黑色豪华专车突然停在了你们面前！'
        : 'Right after you help the old uncle yet again, a gleaming black chauffeured sedan pulls up beside you!';
  }

  let nextState: GameState = {
    ...state,
    cash: state.cash + rewardCash,
    timeRemaining: state.timeRemaining - 1,
    actionsDoneToday: [...state.actionsDoneToday, MYSTERY_UNCLE_ACTION_ID],
    mysteryUncleHelpedCount: nextCount,
    wanderingNpcLocation: nextCount >= 6 ? undefined : state.wanderingNpcLocation,
    stats: applyStatsDelta(
      state.stats,
      {
        energy: -4,
        happiness: happinessGain,
      },
      getStatCaps(state)
    ),
    todayLedger: {
      ...state.todayLedger,
      incomeOther: state.todayLedger.incomeOther + rewardCash,
    },
  };

  if (nextCount >= 6 && !nextState.pendingEvent) {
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
        ? '你正赶着办事抽不出空停下来，老安哥拎着塑料袋慢慢走远了。'
        : "You're busy rushing for errands and can't stop right now; the old uncle shuffles away with his heavy bags.",
  };
}

export function resolveStreetEncounterChoice(
  state: GameState,
  choiceId: string,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  const encounter = state.dailyStreetEncounter;
  if (
    !encounter ||
    encounter.location !== state.currentLocation ||
    state.actionsDoneToday.includes(STREET_ENCOUNTER_ACTION_ID)
  ) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '该街头偶遇已结束。' : 'This street encounter has already ended.',
    };
  }

  if (choiceId === 'busy_errands') {
    if (encounter.id === 'street_kopi_uncle_chess') {
      return {
        state,
        ok: false,
        message:
          lang === 'zh'
            ? '阿叔已经摆好棋盘拉住你了，这局必须下完！'
            : 'The uncles already set the board and pulled up your stool—no walking away from this match!',
      };
    }
    return {
      state: {
        ...state,
        actionsDoneToday: [...state.actionsDoneToday, STREET_ENCOUNTER_ACTION_ID],
      },
      ok: true,
      message:
        lang === 'zh'
          ? '你正忙着赶时间，只好先去处理手头的事。'
          : "You're busy rushing for errands and head off to handle your own schedule.",
    };
  }

  if (encounter.id === 'street_lhl_granddaughter') {
    if (choiceId === 'greet_wefie') {
      if (state.timeRemaining < 1 || state.stats.energy < 3) {
        return {
          state,
          ok: false,
          message:
            lang === 'zh'
              ? '需要至少 1 点行动力和 3 点精力。'
              : 'Need at least 1 AP and 3 Energy.',
        };
      }
      return {
        state: {
          ...state,
          timeRemaining: state.timeRemaining - 1,
          actionsDoneToday: [...state.actionsDoneToday, STREET_ENCOUNTER_ACTION_ID],
          seenEventIds: state.seenEventIds.includes('street_lhl_granddaughter')
            ? state.seenEventIds
            : [...state.seenEventIds, 'street_lhl_granddaughter'],
          stats: applyStatsDelta(
            state.stats,
            {
              energy: -2,
              happiness: 10,
              reputation: 5,
              stress: -6,
            },
            getStatCaps(state)
          ),
        },
        ok: true,
        message:
          lang === 'zh'
            ? '李显龙亲切地微笑停步，夸你精神不错还和蔼地叮嘱：“在新加坡打拼加油！”（+5 心情，+5 声望，-6 压力）'
            : 'Lee Hsien Loong smiles warmly, chats for a moment, and encourages you: "Jia you, keep giving your best in Singapore!" (+5 Happiness, +5 Reputation, -6 Stress)',
      };
    }

    // respectful_nod (0 AP)
    return {
      state: {
        ...state,
        actionsDoneToday: [...state.actionsDoneToday, STREET_ENCOUNTER_ACTION_ID],
        seenEventIds: state.seenEventIds.includes('street_lhl_granddaughter')
          ? state.seenEventIds
          : [...state.seenEventIds, 'street_lhl_granddaughter'],
        stats: applyStatsDelta(
          state.stats,
          {
            happiness: 4,
            reputation: 2,
            stress: -3,
          },
          getStatCaps(state)
        ),
      },
      ok: true,
      message:
        lang === 'zh'
          ? '你礼貌地点头致意，不去打扰他和孙女难得的周末散步时光，他也微笑回礼。（+2 心情，+2 声望，-3 压力）'
          : 'You offer a polite smile and give him space to enjoy quiet time with his granddaughter; he nods back warmly. (+2 Happiness, +2 Reputation, -3 Stress)',
    };
  }

  if (encounter.id === 'street_lady_gaga_hawker') {
    if (choiceId === 'treat_chicken_rice') {
      if (state.timeRemaining < 1 || state.stats.energy < 3 || state.cash < 5) {
        return {
          state,
          ok: false,
          message:
            lang === 'zh'
              ? '需要 1 点行动力、至少 3 点精力和 $5 现金。'
              : 'Need 1 AP, at least 3 Energy, and $5 cash.',
        };
      }
      return {
        state: {
          ...state,
          cash: state.cash - 5,
          timeRemaining: state.timeRemaining - 1,
          actionsDoneToday: [...state.actionsDoneToday, STREET_ENCOUNTER_ACTION_ID],
          seenEventIds: state.seenEventIds.includes('street_lady_gaga_hawker')
            ? state.seenEventIds
            : [...state.seenEventIds, 'street_lady_gaga_hawker'],
          stats: applyStatsDelta(
            state.stats,
            {
              energy: -2,
              happiness: 12,
              reputation: 5,
              stress: -8,
            },
            getStatCaps(state)
          ),
          todayLedger: {
            ...state.todayLedger,
            expenseFood: state.todayLedger.expenseFood + 5,
          },
        },
        ok: true,
        message:
          lang === 'zh'
            ? 'Lady Gaga 戴着墨镜接过那盘 $5 海南鸡饭，连夸辣椒酱一绝，还笑着和你自拍留念！（-$5，+6 心情，+5 声望，-8 压力）'
            : 'Lady Gaga laughs behind oversized sunglasses, loves the $5 chicken rice chili sauce, and snaps a quick selfie with you! (-$5, +6 Happiness, +5 Reputation, -8 Stress)',
      };
    }

    // respectful_wave (0 AP)
    return {
      state: {
        ...state,
        actionsDoneToday: [...state.actionsDoneToday, STREET_ENCOUNTER_ACTION_ID],
        seenEventIds: state.seenEventIds.includes('street_lady_gaga_hawker')
          ? state.seenEventIds
          : [...state.seenEventIds, 'street_lady_gaga_hawker'],
        stats: applyStatsDelta(
          state.stats,
          {
            happiness: 5,
            reputation: 2,
            stress: -4,
          },
          getStatCaps(state)
        ),
      },
      ok: true,
      message:
        lang === 'zh'
          ? '你酷酷地朝她微笑挥手，让她安心享受这顿地道小贩美食，她也摘下墨镜朝你比了个赞。（+2 心情，+2 声望，-4 压力）'
          : 'You give a cool wave and let her enjoy her hawker meal in peace; she flashes a quick thumbs-up back. (+2 Happiness, +2 Reputation, -4 Stress)',
    };
  }

  if (encounter.id === 'street_otter_crossing') {
    if (state.timeRemaining < 1) {
      return {
        state,
        ok: false,
        message: lang === 'zh' ? '剩余行动力不足（需要 1 点）。' : 'Need 1 AP to stop and watch.',
      };
    }
    return {
      state: {
        ...state,
        timeRemaining: state.timeRemaining - 1,
        actionsDoneToday: [...state.actionsDoneToday, STREET_ENCOUNTER_ACTION_ID],
        stats: applyStatsDelta(
          state.stats,
          {
            energy: -1,
            happiness: 7,
            stress: -6,
          },
          getStatCaps(state)
        ),
      },
      ok: true,
      message:
        lang === 'zh'
          ? '一整队本地野水獭摇摇摆摆穿过步道去河边晒太阳，路人都停下来会心一笑。（+3 心情，-6 压力）'
          : 'A whole family of wild Singapore otters waddles across the path toward the water—everyone stops smiling. (+3 Happiness, -6 Stress)',
    };
  }

  // street_kopi_uncle_chess (0 AP, no walk-away; secret Skills > 100 grandmaster gate, otherwise heavy negative trap)
  if (state.stats.skills > 100) {
    return {
      state: {
        ...state,
        cash: state.cash + 80,
        actionsDoneToday: [...state.actionsDoneToday, STREET_ENCOUNTER_ACTION_ID],
        stats: applyStatsDelta(
          state.stats,
          {
            energy: -3,
            happiness: 12,
            stress: -10,
            reputation: 6,
          },
          getStatCaps(state)
        ),
        todayLedger: {
          ...state.todayLedger,
          incomeOther: state.todayLedger.incomeOther + 80,
        },
        lifetimeStats: {
          ...state.lifetimeStats,
          chessUncleBeaten: true,
        },
      },
      ok: true,
      message:
        lang === 'zh'
          ? '你竟一步步拆解了组屋棋圣的杀招，绝地反杀！阿叔们拍案叫绝，不仅请喝冰咖啡还硬塞给你 $80 彩头！（+$80，-3 精力，+6 心情，-10 压力，+6 声望）'
          : 'You dismantle the void-deck grandmaster’s trap and pull off a stunning checkmate! The uncles erupt in applause, treat you to kopi, and press $80 of side-pot winnings into your hand! (+$80, -3 Energy, +6 Happiness, -10 Stress, +6 Reputation)',
    };
  }
  return {
    state: {
      ...state,
      actionsDoneToday: [...state.actionsDoneToday, STREET_ENCOUNTER_ACTION_ID],
      stats: applyStatsDelta(
        state.stats,
        {
          energy: -10,
          happiness: -12,
          stress: 16,
          reputation: -4,
        },
        getStatCaps(state)
      ),
    },
    ok: true,
    message:
      lang === 'zh'
        ? '结果阿叔竟是组屋楼下隐世高手！七步将死后被围观街坊笑到怀疑人生……（-10 精力，+16 压力，-12 心情，-4 声望）'
        : 'Turns out the uncle is a ruthless void-deck grandmaster! Checkmated in 7 moves while onlookers roar with laughter... (-10 Energy, +16 Stress, -12 Happiness, -4 Reputation)',
  };
}

export function travelToLocation(
  state: GameState,
  targetLocation: LocationId,
  lang: Language = 'en',
  rng: RngFn = Math.random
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

  let nextState: GameState = {
    ...state,
    currentLocation: targetLocation,
    timeRemaining: state.timeRemaining - transport.tripTime,
    cash: state.cash - transport.tripCost,
    stats: applyStatsDelta(
      state.stats,
      {
        stress: transport.stressDelta,
        energy: -2,
      },
      getStatCaps(state)
    ),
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

  // Unlock Mei Ling via Woodlands kopitiam encounter on 2nd travel to Woodlands
  if (
    targetLocation === 'woodlands' &&
    (nextState.lifetimeStats.locationVisitCounts?.woodlands ?? 0) >= 2 &&
    !nextState.npcs.mei_ling?.unlocked &&
    !nextState.pendingEvent
  ) {
    const meiLingEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_mei_ling_woodlands');
    if (meiLingEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, meiLingEv, lang),
      };
    }
  }

  // Unlock Mateo via Paya Lebar plaza encounter on 2nd travel to Paya Lebar
  if (
    targetLocation === 'paya_lebar' &&
    (nextState.lifetimeStats.locationVisitCounts?.paya_lebar ?? 0) >= 2 &&
    !nextState.npcs.mateo?.unlocked &&
    !nextState.pendingEvent
  ) {
    const mateoEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_mateo_paya_lebar');
    if (mateoEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, mateoEv, lang),
      };
    }
  }

  // Unlock Raju via Jurong East encounter on 2nd travel to Jurong East
  if (
    targetLocation === 'jurong_east' &&
    (nextState.lifetimeStats.locationVisitCounts?.jurong_east ?? 0) >= 2 &&
    !nextState.npcs.raju?.unlocked &&
    !nextState.pendingEvent
  ) {
    const rajuEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_raju_jurong');
    if (rajuEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, rajuEv, lang),
      };
    }
  }

  // Unlock Auntie Lim via Tampines encounter on 1st travel to Tampines
  if (
    targetLocation === 'tampines' &&
    (nextState.lifetimeStats.locationVisitCounts?.tampines ?? 0) >= 1 &&
    !nextState.npcs.auntie_lim?.unlocked &&
    !nextState.pendingEvent
  ) {
    const auntieEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_auntie_lim_tampines');
    if (auntieEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, auntieEv, lang),
      };
    }
  }

  // Unlock Chloe via Bugis encounter on 2nd travel to Bugis
  if (
    targetLocation === 'bugis' &&
    (nextState.lifetimeStats.locationVisitCounts?.bugis ?? 0) >= 2 &&
    !nextState.npcs.chloe?.unlocked &&
    !nextState.pendingEvent
  ) {
    const chloeEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_chloe_bugis');
    if (chloeEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, chloeEv, lang),
      };
    }
  }

  // Unlock Kelvin via Orchard Road encounter on 2nd travel to Orchard Road
  if (
    targetLocation === 'orchard' &&
    (nextState.lifetimeStats.locationVisitCounts?.orchard ?? 0) >= 2 &&
    !nextState.npcs.kelvin?.unlocked &&
    !nextState.pendingEvent
  ) {
    const kelvinEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_kelvin_orchard');
    if (kelvinEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, kelvinEv, lang),
      };
    }
  }

  // Daytime arrival location event (25% chance per trip, max once per day; excludes night-only events)
  if (
    !nextState.pendingEvent &&
    !nextState.actionsDoneToday.includes('location_event_today') &&
    rng() < 0.25
  ) {
    const locEv = pickTravelLocationEvent(nextState, rng);
    if (locEv) {
      nextState = {
        ...nextState,
        actionsDoneToday: [...nextState.actionsDoneToday, 'location_event_today'],
        pendingEvent: buildEventModal(nextState, locEv, lang),
      };
    }
  }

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

  if (state.actionsDoneToday.includes(action.id)) {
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

  if (action.energyDelta < 0 && state.stats.energy < Math.abs(action.energyDelta)) {
    const needed = Math.abs(action.energyDelta);
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `精力不足（需要 ${needed} 点精力），请先休息或吃点东西。`
          : `Not enough energy (need ${needed} Energy). Rest or eat first.`,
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

  let nextState: GameState = {
    ...state,
    cash: state.cash - effectiveCost + cashEarned,
    timeRemaining: state.timeRemaining - action.timeCost,
    actionsDoneToday: [...state.actionsDoneToday, action.id],
    stats: applyStatsDelta(
      state.stats,
      {
        energy: action.energyDelta,
        health: action.healthDelta ?? 0,
        stress: action.stressDelta ?? 0,
        happiness: (action.happinessDelta ?? 0) + extraHappiness,
        skills: (action.skillsDelta ?? 0) + extraSkills,
        reputation: action.reputationDelta ?? 0,
      },
      getStatCaps(state)
    ),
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

  if (
    action.id === 'li_teh_tarik' &&
    !nextState.npcs.muthu?.unlocked &&
    !nextState.pendingEvent
  ) {
    const muthuEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_muthu_tekka');
    if (muthuEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, muthuEv, lang),
      };
    }
  } else if (
    action.id === 'rp_networking' &&
    (nextState.lifetimeStats.activityCounts?.rp_networking ?? 0) >= 2 &&
    !nextState.npcs.bernard?.unlocked &&
    !nextState.pendingEvent
  ) {
    const bernardEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_bernard_mixer');
    if (bernardEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, bernardEv, lang),
      };
    }
  } else if (
    action.id === 'cl_study_hub' &&
    (nextState.lifetimeStats.activityCounts?.cl_study_hub ?? 0) >= 3 &&
    !nextState.npcs.yuxin?.unlocked &&
    !nextState.pendingEvent
  ) {
    const yuxinEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_yuxin_nus');
    if (yuxinEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, yuxinEv, lang),
      };
    }
  } else if (
    action.id === 'mb_summit' &&
    (nextState.activeJob?.jobId === 'job_software_dev' ||
      nextState.activeJob?.jobId === 'job_it_support') &&
    (nextState.activeJob?.daysWorked ?? 0) > 10 &&
    (nextState.skillsCap ?? 100) <= 100 &&
    !nextState.pendingEvent &&
    Math.random() < 0.5
  ) {
    const drWeiEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_dr_wei_legend');
    if (drWeiEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, drWeiEv, lang),
      };
    }
  } else if (
    action.id === 'tm_hub' &&
    calculateSocialNetworkScore(nextState) > 80 &&
    (nextState.reputationCap ?? 100) <= 100 &&
    !nextState.pendingEvent &&
    Math.random() < 0.5
  ) {
    const ministerEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_minister_tan');
    if (ministerEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, ministerEv, lang),
      };
    }
  } else if (
    action.id === 'rp_mom_centre' &&
    !nextState.seenEventIds.includes('ev_rp_skillsfuture_rebate') &&
    !nextState.pendingEvent &&
    Math.random() < 0.33
  ) {
    const rebateEv = GAME_EVENTS.find((e) => e.id === 'ev_rp_skillsfuture_rebate');
    if (rebateEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, rebateEv, lang),
      };
    }
  }

  return {
    state: nextState,
    ok: true,
    message:
      lang === 'zh'
        ? `已完成「${action.label}」。${extraMsg}`
        : `${action.label} completed.${extraMsg}`,
  };
}
