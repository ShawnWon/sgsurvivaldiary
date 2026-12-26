import { LOCATION_LIST } from '../data/locations';
import { CHARACTERS, DIFFICULTIES } from '../data/characters';
import { GAME_EVENTS } from '../data/events';
import { JOBS_BY_ID } from '../data/jobs';
import { MARKET_ITEMS_BY_ID } from '../data/items';
import { NPCS_BY_ID } from '../data/npcs';
import {
  getEventChoiceNarrative,
  getEventLocalized,
  getItemLocalized,
  getLocationLocalized,
  getNpcLocalized,
} from '../i18n/localize';
import type { Language } from '../i18n/ui';
import type { ActiveEventModal, GameEventDef, GameState } from '../types/game';
import { applyStatsDelta, getEffectiveReputation, getStatCaps } from './characterEngine';
import { calculateNetWorth, type RngFn } from './economyEngine';
import { getMaxStorageCapacity, getUsedStorage } from './inventoryEngine';

const MUTUALLY_EXCLUSIVE_FESTIVAL_EVENT_IDS = new Set([
  'ev_deepavali_colleague_invite',
  'ev_hari_raya_colleague_invite',
  'ev_cny_colleague_invite',
  'ev_christmas_colleague_invite',
]);

// Signature persona-exclusive events with custom illustrations — paced ~once every 10 days (Days 8, 18, 28, 36)
const ILLUSTRATED_PERSONA_EVENT_IDS = new Set([
  'my_jb_loklok_payday',
  'my_bkt_lunch_debate',
  'my_coach_ticket_surge',
  'in_deepavali_tiffin',
  'in_cricket_turf',
  'ph_lucky_plaza_balikbayan',
  'ph_ecp_sunday_picnic',
  'ph_manila_family_video_call',
  'ev_stu_nus_iss_capstone',
  'stu_utown_supper_run',
  'ev_stu_group_project_english',
  'stu_library_seat_wars',
  'eu_first_durian_dare',
  'eu_tiong_bahru_sourdough',
  'eu_visiting_friends_chope',
  'lg_ippt_gold_window',
  'lg_sunday_family_interrogation',
  'lg_bto_ballot_sms_day',
  'mm_peninsula_mohinga',
  'mm_nostalgic_guitar_night',
  'mm_midnight_songwriting_spark',
]);

export function pickRandomEvent(
  state: GameState,
  rng: RngFn = Math.random,
  options?: { excludeLocationEvents?: boolean; locationOnly?: boolean; excludeIds?: Set<string> }
): GameEventDef | null {
  const sawFestivalInvite = state.seenEventIds.some((id) =>
    MUTUALLY_EXCLUSIVE_FESTIVAL_EVENT_IDS.has(id)
  );
  const candidates = GAME_EVENTS.filter((ev) => {
    if (ev.weight <= 0) return false;
    if (sawFestivalInvite && MUTUALLY_EXCLUSIVE_FESTIVAL_EVENT_IDS.has(ev.id)) return false;
    const isLocationEvent = Boolean(ev.locations && ev.locations.length > 0);
    if (options?.excludeLocationEvents && isLocationEvent) return false;
    if (options?.locationOnly && !isLocationEvent) return false;
    if (options?.excludeIds?.has(ev.id)) return false;
    if (ev.allowedCharacters && !ev.allowedCharacters.includes(state.characterId)) {
      return false;
    }
    if (ev.locations && !ev.locations.includes(state.currentLocation)) return false;
    if (ev.minDay && state.day < ev.minDay) return false;
    if (ev.maxDay && state.day > ev.maxDay) return false;
    if (ev.requireEmployed && !state.activeJob) return false;
    if (ev.requireJobCategories && ev.requireJobCategories.length > 0) {
      const jobDef = state.activeJob ? JOBS_BY_ID[state.activeJob.jobId] : null;
      if (!jobDef || !ev.requireJobCategories.includes(jobDef.category)) return false;
    }
    if (ev.requireMeal && state.lifestyle.meal !== ev.requireMeal) return false;
    if (ev.requireHousing) {
      const allowedHousing = Array.isArray(ev.requireHousing)
        ? ev.requireHousing
        : [ev.requireHousing];
      if (!allowedHousing.includes(state.housingId)) return false;
    }
    if (ev.requireTransport && state.lifestyle.transport !== ev.requireTransport) return false;
    if (ev.requireEpHolder) {
      const isEp =
        Boolean(state.upgradedToEp) ||
        ((state.characterId === 'indian_it' || state.characterId === 'european_expat') &&
          !state.demotedToSp);
      if (!isEp) return false;
    }
    if (ev.requireUnlockedNpcId && !state.npcs[ev.requireUnlockedNpcId]?.unlocked) {
      return false;
    }
    if (ev.minStress && state.stats.stress < ev.minStress) return false;
    if (ev.minSkills && state.stats.skills < ev.minSkills) return false;
    if (ev.minReputation && getEffectiveReputation(state) < ev.minReputation) return false;
    // Don't stack another repeatable rent-hike notice while a surcharge is already active
    if (ev.repeatable && (ev.id === 'ev_rent_hike_notice' || ev.id === 'ev_lease_renewal_shock') && state.tempRentSurchargeDays > 0) {
      return false;
    }
    // Non-location events are once-per-run unless marked repeatable; location events may repeat unless triggerOnce is set
    if ((ev.triggerOnce || (!isLocationEvent && !ev.repeatable)) && state.seenEventIds.includes(ev.id)) {
      return false;
    }
    return true;
  });

  if (candidates.length === 0) return null;

  const effectiveRep = getEffectiveReputation(state);
  const epUpgradeEv = candidates.find((ev) => ev.id === 'ev_spass_to_ep_upgrade');
  if (epUpgradeEv && state.stats.skills >= 95 && effectiveRep >= 95) {
    return epUpgradeEv;
  }

  const diff = DIFFICULTIES[state.difficulty];
  const activeJobDef = state.activeJob ? JOBS_BY_ID[state.activeJob.jobId] : null;
  const personaSalaryBonus = CHARACTERS[state.characterId]?.traits?.salaryBonusPct ?? 0;
  const currentDailyPay =
    activeJobDef && state.activeJob
      ? Math.round(
          activeJobDef.dailyPay *
            diff.salaryMultiplier *
            (1 + state.activeJob.salaryBonusPct / 100 + personaSalaryBonus)
        )
      : 0;

  // Enforce illustrated persona-exclusive events spaced ~once every 10 days (Days 8, 18, 28, catch-up Day 36)
  const isIllustratedPersonaEvent = (ev: GameEventDef) =>
    ILLUSTRATED_PERSONA_EVENT_IDS.has(ev.id) &&
    Boolean(
      ev.allowedCharacters &&
        ev.allowedCharacters.length === 1 &&
        ev.allowedCharacters[0] === state.characterId
    );
  const illustratedPersonaCandidates = !options?.locationOnly
    ? candidates.filter(isIllustratedPersonaEvent)
    : [];
  const seenIllustratedCount = state.seenEventIds.filter((id) =>
    ILLUSTRATED_PERSONA_EVENT_IDS.has(id)
  ).length;
  const targetIllustratedCount =
    state.day >= 36 ? 99 : state.day >= 28 ? 3 : state.day >= 18 ? 2 : state.day >= 8 ? 1 : 0;

  let pool = candidates;
  if (illustratedPersonaCandidates.length > 0) {
    if (seenIllustratedCount < targetIllustratedCount) {
      // Behind schedule for this 10-day window: enforce an illustrated persona event (keep critical pass events eligible)
      pool = candidates.filter(
        (ev) =>
          isIllustratedPersonaEvent(ev) ||
          ev.id === 'ev_spass_to_ep_upgrade' ||
          ev.id === 'ev_mom_ep_salary_hike'
      );
    } else if (seenIllustratedCount >= targetIllustratedCount) {
      // Already met this 10-day window's quota (or before Day 8): hold illustrated persona events until next window
      const nonIllustrated = candidates.filter((ev) => !isIllustratedPersonaEvent(ev));
      if (nonIllustrated.length > 0) {
        pool = nonIllustrated;
      }
    }
  }

  const weighted = pool.map((ev) => {
    const isLocationEvent = Boolean(ev.locations && ev.locations.length > 0);
    let base = ev.isNegative ? ev.weight * diff.negativeEventWeightMultiplier : ev.weight;
    if (ev.id === 'ev_mom_ep_salary_hike' && currentDailyPay < 220) {
      base *= 4;
    }
    if (
      ev.id === 'ev_spass_to_ep_upgrade' &&
      state.stats.skills >= 85 &&
      effectiveRep >= 85
    ) {
      base *= 4;
    }
    if (isLocationEvent && !options?.locationOnly) {
      base *= ev.isNegative ? 3.5 : 10;
    }
    if (ev.requireJobCategories && ev.requireJobCategories.length > 0) {
      base *= 2;
    }
    return {
      ev,
      // Location-specific events repeat without penalty; non-location events are once-per-run
      w: base,
    };
  });

  const totalWeight = weighted.reduce((sum, x) => sum + x.w, 0);
  let roll = rng() * totalWeight;
  for (const item of weighted) {
    roll -= item.w;
    if (roll <= 0) return item.ev;
  }
  return weighted[0].ev;
}

const LOCATION_EVENT_PARTICIPATE_CHOICES: Record<string, Set<string>> = {
  ev_marina_bay_casino_loss: new Set(['roll_casino_dice']),
  ev_geylang_street_lamp: new Set(['follow_the_wink']),
  ev_geylang_street_lamp_female: new Set(['follow_the_wink']),
  ev_loc_mustafa: new Set(['flip_snack_box', 'visit_muthu']),
  ev_loc_orchard_sticker: new Set(['observe_sales']),
  ev_loc_woodlands_jam: new Set(['buy_excess']),
  ev_loc_cbd_pitch: new Set(['sharp_pitch', 'humble_chat']),
  ev_loc_clementi_grad: new Set(['snag_bike', 'help_pack_free']),
  ev_chinatown_peoples_park_massage: new Set(['get_foot_massage']),
  ev_orchard_skincare_ambush: new Set(['trapped_buy_mini_serum']),
  ev_bugis_street_earbuds_haggle: new Set(['buy_bugis_earbuds']),
  ev_tampines_oth_rain_queue: new Set(['tampines_surge_grab']),
  ev_jurong_east_imm_outlet_trap: new Set(['imm_wardrobe_upgrade']),
};

const END_OF_DAY_ONLY_LOCATION_EVENT_IDS = new Set([
  'ev_geylang_street_lamp',
  'ev_geylang_street_lamp_female',
  'ev_marina_bay_casino_loss',
  'ev_loc_mustafa',
]);

export function pickTravelLocationEvent(
  state: GameState,
  rng: RngFn = Math.random
): GameEventDef | null {
  return pickRandomEvent(state, rng, {
    locationOnly: true,
    excludeIds: END_OF_DAY_ONLY_LOCATION_EVENT_IDS,
  });
}

export function buildEventModal(
  state: GameState,
  ev: GameEventDef,
  lang: Language = 'en'
): ActiveEventModal {
  const locEv = getEventLocalized(ev.id, lang) ?? ev;
  const choices = locEv.choices.map((c) => {
      let disabled = false;
      let disabledReason: string | undefined;
      if (c.requireCash !== undefined && state.cash < c.requireCash) {
        disabled = true;
        disabledReason = lang === 'zh' ? `需要 $${c.requireCash} 现金` : `Need $${c.requireCash} cash`;
      } else if (
        c.requireStorage !== undefined &&
        getMaxStorageCapacity(state) - getUsedStorage(state) < c.requireStorage
      ) {
        disabled = true;
        disabledReason =
          lang === 'zh'
            ? `需要 ${c.requireStorage} 格背包空间`
            : `Need ${c.requireStorage} free bag slots`;
      } else if (c.requireTime !== undefined && state.timeRemaining < c.requireTime) {
        disabled = true;
        disabledReason =
          lang === 'zh' ? `需要 ${c.requireTime} 点行动力` : `Need ${c.requireTime} AP`;
      } else if (c.requireEnergy !== undefined && state.stats.energy < c.requireEnergy) {
        disabled = true;
        disabledReason =
          lang === 'zh' ? `需要 ${c.requireEnergy} 点精力` : `Need ${c.requireEnergy} Energy`;
      } else if (c.requireSkills !== undefined && state.stats.skills < c.requireSkills) {
        disabled = true;
        disabledReason =
          lang === 'zh' ? `需要技能 ≥ ${c.requireSkills}` : `Need Skills ≥ ${c.requireSkills}`;
      } else if (
        c.requireReputation !== undefined &&
        getEffectiveReputation(state) < c.requireReputation
      ) {
        disabled = true;
        disabledReason =
          lang === 'zh'
            ? `需要声望 ≥ ${c.requireReputation}`
            : `Need Reputation ≥ ${c.requireReputation}`;
      } else if (c.requireHealth !== undefined && state.stats.health < c.requireHealth) {
        disabled = true;
        disabledReason =
          lang === 'zh' ? `需要健康 ≥ ${c.requireHealth}` : `Need Health ≥ ${c.requireHealth}`;
      } else if (c.requireHappiness !== undefined && state.stats.happiness < c.requireHappiness) {
        disabled = true;
        disabledReason =
          lang === 'zh'
            ? `需要心情 ≥ ${c.requireHappiness}`
            : `Need Happiness ≥ ${c.requireHappiness}`;
      } else if (c.maxStress !== undefined && state.stats.stress > c.maxStress) {
        disabled = true;
        disabledReason =
          lang === 'zh' ? `需要压力 ≤ ${c.maxStress}` : `Need Stress ≤ ${c.maxStress}`;
      } else if (
        c.requireStudentClasses !== undefined &&
        (state.studentClassesAttended ?? 0) < c.requireStudentClasses
      ) {
        disabled = true;
        disabledReason =
          lang === 'zh'
            ? `需要上课打卡 ≥ ${c.requireStudentClasses} 次（当前 ${state.studentClassesAttended ?? 0} 次）`
            : `Need ≥ ${c.requireStudentClasses} classes attended (have ${state.studentClassesAttended ?? 0})`;
      } else if (
        c.maxStudentClasses !== undefined &&
        (state.studentClassesAttended ?? 0) > c.maxStudentClasses
      ) {
        disabled = true;
        disabledReason =
          lang === 'zh' ? '出勤已达标，无需选择未通过' : 'Attendance requirement already met';
      } else if (c.requireStat && state.stats[c.requireStat.key] < c.requireStat.min) {
        disabled = true;
        disabledReason =
          lang === 'zh'
            ? `需要属性 >= ${c.requireStat.min}`
            : `Need ${c.requireStat.key} >= ${c.requireStat.min}`;
      }
      return {
        id: c.id,
        label: c.label,
        hint: c.hint,
        disabled,
        disabledReason,
      };
    });

  // Safety net: never allow all choices in an event modal to be disabled (prevents soft-locks)
  if (choices.length > 0 && choices.every((c) => c.disabled)) {
    choices[choices.length - 1] = {
      ...choices[choices.length - 1],
      disabled: false,
      disabledReason: undefined,
    };
  }

  return {
    eventId: ev.id,
    title: locEv.title,
    category: ev.category,
    isNegative: ev.isNegative,
    description: locEv.description,
    choices,
  };
}

export function resolveEventChoice(
  state: GameState,
  choiceId: string,
  lang: Language = 'en'
): GameState {
  const modal = state.pendingEvent;
  if (!modal || modal.resolvedOutcome) return state;

  const ev = GAME_EVENTS.find((e) => e.id === modal.eventId);
  if (!ev) return { ...state, pendingEvent: null };

  const choice = ev.choices.find((c) => c.id === choiceId);
  if (!choice) return state;
  const modalChoice = modal.choices.find((c) => c.id === choiceId);
  if (modalChoice?.disabled) return state;

  const diff = DIFFICULTIES[state.difficulty];
  const activeJobDef = state.activeJob ? JOBS_BY_ID[state.activeJob.jobId] : undefined;
  const personaSalaryBonus = CHARACTERS[state.characterId]?.traits?.salaryBonusPct ?? 0;
  const currentDailyPay =
    state.activeJob && activeJobDef
      ? Math.round(
          activeJobDef.dailyPay *
            diff.salaryMultiplier *
            (1 + state.activeJob.salaryBonusPct / 100 + personaSalaryBonus)
        )
      : 0;

  const rawOutcome = choice.resolve({
    day: state.day,
    cash: state.cash,
    dailyPay: currentDailyPay,
    stats: state.stats,
    effectiveReputation: getEffectiveReputation(state),
    difficulty: state.difficulty,
    studentClassesAttended: state.studentClassesAttended ?? 0,
  });

  const outcome = {
    ...rawOutcome,
    narrativeEn: rawOutcome.narrativeEn ?? rawOutcome.narrative,
    narrative:
      lang === 'zh' && rawOutcome.narrativeZh
        ? rawOutcome.narrativeZh
        : getEventChoiceNarrative(ev.id, choiceId, rawOutcome.narrative, lang),
  };

  const nextInventory = { ...state.inventory };
  let effectiveCashDelta = outcome.cashDelta ?? 0;
  let finalNarrative = outcome.narrative;

  if (outcome.freeItem) {
    const def = MARKET_ITEMS_BY_ID[outcome.freeItem.itemId];
    if (def) {
      const freeSpace = getMaxStorageCapacity(state) - getUsedStorage(state);
      const maxFit = def.storageUnit === 0 ? outcome.freeItem.qty : Math.floor(freeSpace / def.storageUnit);
      const addQty = Math.min(outcome.freeItem.qty, Math.max(0, maxFit));
      if (addQty > 0) {
        const cur = nextInventory[def.id];
        const prevQty = cur?.quantity ?? 0;
        nextInventory[def.id] = {
          itemId: def.id,
          quantity: prevQty + addQty,
          avgBuyPrice: cur ? cur.avgBuyPrice : Math.round(def.basePrice * 0.4),
        };
      }
      if (addQty < outcome.freeItem.qty) {
        if (addQty === 0 && effectiveCashDelta < 0) {
          effectiveCashDelta = 0;
          finalNarrative +=
            lang === 'zh'
              ? '（背包空间不足，无法装下物品，已退回现金。）'
              : ' (Bag full — could not fit the item, cash refunded.)';
        } else if (addQty === 0) {
          finalNarrative +=
            lang === 'zh'
              ? '（可惜背包已满，未能收下该物品。）'
              : ' (Bag was full, so you couldn’t carry the item.)';
        } else {
          if (effectiveCashDelta < 0) {
            effectiveCashDelta = Math.round((effectiveCashDelta * addQty) / outcome.freeItem.qty);
          }
          finalNarrative +=
            lang === 'zh'
              ? `（背包仅剩空间装下 ${addQty}/${outcome.freeItem.qty} 件。）`
              : ` (Only enough bag space for ${addQty}/${outcome.freeItem.qty}.)`;
        }
      }
    }
  }

  const nextCash = Math.max(0, state.cash + effectiveCashDelta);
  const nextBank = Math.max(0, state.bankSavings + (outcome.bankDelta ?? 0));
  const nextDebt = Math.max(0, state.debt + (outcome.debtDelta ?? 0));
  const nextTime = Math.max(0, Math.min(state.maxTimePerDay, state.timeRemaining + (outcome.timeDelta ?? 0)));

  const nextNpcs = { ...state.npcs };
  if (outcome.npcId) {
    const npcDef = NPCS_BY_ID[outcome.npcId];
    const curNpc =
      nextNpcs[outcome.npcId] ??
      (npcDef
        ? {
            relationship: npcDef.initialRelationship,
            metCount: 0,
            lastMetDay: 0,
            lastFavorDay: 0,
            unlocked: false,
          }
        : undefined);
    if (curNpc) {
      const bondMult = CHARACTERS[state.characterId]?.traits?.npcBondMultiplier ?? 1.0;
      const rawRelDelta = outcome.npcRelDelta ?? 0;
      const relBoost =
        rawRelDelta > 0 ? Math.max(1, Math.round(rawRelDelta * bondMult)) : rawRelDelta;
      nextNpcs[outcome.npcId] = {
        ...curNpc,
        relationship: Math.max(-20, Math.min(100, curNpc.relationship + relBoost)),
        metCount: curNpc.metCount + 1,
        unlocked: outcome.unlockNpcId === outcome.npcId ? true : curNpc.unlocked,
      };
    }
  }
  if (outcome.unlockNpcId) {
    const npcDef = NPCS_BY_ID[outcome.unlockNpcId];
    const curNpc =
      nextNpcs[outcome.unlockNpcId] ??
      (npcDef
        ? {
            relationship: npcDef.initialRelationship,
            metCount: 0,
            lastMetDay: 0,
            lastFavorDay: 0,
            unlocked: false,
          }
        : undefined);
    if (curNpc) {
      nextNpcs[outcome.unlockNpcId] = {
        ...curNpc,
        metCount: outcome.npcId === outcome.unlockNpcId ? curNpc.metCount : curNpc.metCount + 1,
        unlocked: true,
      };
    }
  }

  let nextJob = state.activeJob ? { ...state.activeJob } : null;
  if (nextJob && outcome.loseJob) {
    nextJob = null;
  } else if (nextJob) {
    if (outcome.salaryDelayDays) {
      nextJob.salaryDelayedDays = Math.max(nextJob.salaryDelayedDays, outcome.salaryDelayDays);
    }
    if (outcome.raiseSalaryPct) {
      nextJob.salaryBonusPct = Math.max(-40, nextJob.salaryBonusPct + outcome.raiseSalaryPct);
    }
  }

  const cashGain = effectiveCashDelta > 0 ? effectiveCashDelta : 0;
  const cashSpent = effectiveCashDelta < 0 ? Math.abs(effectiveCashDelta) : 0;

  let nextMarkets = state.marketsByLocation;
  if (outcome.marketShock) {
    const { itemId: shockItemId, pct } = outcome.marketShock;
    const factor = Math.max(0.25, 1 + pct / 100);
    const updatedMarkets = { ...state.marketsByLocation };
    for (const locKey of Object.keys(updatedMarkets) as Array<keyof typeof updatedMarkets>) {
      const locMarket = updatedMarkets[locKey];
      const listing = locMarket?.[shockItemId];
      if (!listing) continue;
      const newBuy = Math.max(5, Math.round(listing.buyPrice * factor));
      const newSell = Math.max(4, Math.round(listing.sellPrice * factor));
      updatedMarkets[locKey] = {
        ...locMarket,
        [shockItemId]: {
          ...listing,
          buyPrice: newBuy,
          sellPrice: newSell,
          priceTrend: pct >= 0 ? 'up' : 'down',
          demand: pct >= 0 ? 'Hot!' : 'Low',
          vsBasePct: Math.round(listing.vsBasePct + pct),
        },
      };
    }
    nextMarkets = updatedMarkets;
  }

  const nextSkillsCap = (state.skillsCap ?? 100) + (outcome.skillsCapDelta ?? 0);
  const nextReputationCap = (state.reputationCap ?? 100) + (outcome.reputationCapDelta ?? 0);
  const nextStats = applyStatsDelta(
    state.stats,
    {
      health: outcome.healthDelta ?? 0,
      energy: outcome.energyDelta ?? 0,
      stress: outcome.stressDelta ?? 0,
      reputation: outcome.reputationCapDelta ? 0 : outcome.reputationDelta ?? 0,
      skills: outcome.skillsCapDelta ? 0 : outcome.skillsDelta ?? 0,
      happiness: outcome.happinessDelta ?? 0,
    },
    {
      skills: nextSkillsCap,
      reputation: nextReputationCap,
    }
  );
  if (outcome.skillsCapDelta && outcome.skillsDelta) {
    nextStats.skills = Math.min(nextSkillsCap, Math.max(0, nextStats.skills + outcome.skillsDelta));
  }
  if (outcome.reputationCapDelta && outcome.reputationDelta) {
    nextStats.reputation = Math.min(
      nextReputationCap,
      Math.max(0, nextStats.reputation + outcome.reputationDelta)
    );
  }

  if (outcome.triggerStudentPassRevoked) {
    const attended = state.studentClassesAttended ?? 0;
    const netWorth = calculateNetWorth(state);
    return {
      ...state,
      phase: 'ended',
      pendingEvent: null,
      queuedEvents: [],
      seenEventIds: state.seenEventIds.includes(ev.id)
        ? state.seenEventIds
        : [...state.seenEventIds, ev.id],
      ending: {
        id: 'financial_disaster',
        earlyReason: 'student_attendance_revoked',
        title:
          lang === 'zh'
            ? '期中出勤率不达标：学生准证被吊销'
            : 'Mid-Term Audit Failed: Student Pass Revoked',
        subtitle:
          lang === 'zh'
            ? `前 19 天仅上课打卡 ${attended} 次，未达 ICA 与校方最低出勤要求`
            : `Only ${attended} class check-ins by mid-term — below ICA attendance requirements`,
        badge: lang === 'zh' ? '🎓 准证吊销' : '🎓 Pass Revoked',
        isVictory: false,
        isEarlyGameOver: true,
        finalNetWorth: netWorth,
        score: Math.max(0, state.day * 15),
        summary:
          lang === 'zh'
            ? `期中教学审查发现你仅完成了 ${attended} 次上课打卡（最低需 10 次）。校方按规定上报 ICA，你的学生准证被正式取消，不得不提前结束新加坡旅程。`
            : `During the mid-term attendance audit, the university recorded only ${attended} class check-ins (minimum 10 required). Following ICA compliance rules, your Student Pass was revoked.`,
        epilogue:
          lang === 'zh'
            ? '在樟宜机场办理登机时你暗下决心：拿学生准证留在新加坡，打工赚生活费固然重要，但千万不能忘了按时上课打卡。'
            : 'At Changi departure hall, you realize a hard truth of Student Pass life in Singapore: hustling pays the bills, but showing up for class keeps you in the country.',
      },
    };
  }

  return {
    ...state,
    cash: nextCash,
    bankSavings: nextBank,
    debt: nextDebt,
    skillsCap: nextSkillsCap,
    reputationCap: nextReputationCap,
    timeRemaining: nextTime,
    inventory: nextInventory,
    marketsByLocation: nextMarkets,
    npcs: nextNpcs,
    activeJob: nextJob,
    upgradedToEp: outcome.demoteToSp
      ? false
      : Boolean(state.upgradedToEp || outcome.upgradeToEp),
    demotedToSp: outcome.upgradeToEp
      ? false
      : Boolean(state.demotedToSp || outcome.demoteToSp),
    tempRentSurcharge: outcome.rentSpikeAmount ?? state.tempRentSurcharge,
    tempRentSurchargeDays: outcome.rentSpikeDays ?? state.tempRentSurchargeDays,
    travelBlockedDays: Math.max(state.travelBlockedDays ?? 0, outcome.travelBlockDays ?? 0),
    tradeBlockedDays: Math.max(state.tradeBlockedDays ?? 0, outcome.tradeBlockDays ?? 0),
    seenEventIds: state.seenEventIds.includes(ev.id) ? state.seenEventIds : [...state.seenEventIds, ev.id],
    stats: nextStats,
    todayLedger: {
      ...state.todayLedger,
      incomeOther: state.todayLedger.incomeOther + cashGain,
      expenseOther: state.todayLedger.expenseOther + cashSpent,
    },
    lifetimeStats: {
      ...state.lifetimeStats,
      eventsResolved: state.lifetimeStats.eventsResolved + 1,
      ...(LOCATION_EVENT_PARTICIPATE_CHOICES[ev.id]?.has(choiceId)
        ? {
            activityCounts: {
              ...(state.lifetimeStats.activityCounts ?? {}),
              [ev.id]: ((state.lifetimeStats.activityCounts ?? {})[ev.id] ?? 0) + 1,
            },
          }
        : {}),
    },
    pendingEvent: {
      ...modal,
      resolvedChoiceId: choiceId,
      resolvedOutcome: {
        ...outcome,
        cashDelta: effectiveCashDelta,
        healthDelta: outcome.healthDelta ? nextStats.health - state.stats.health : outcome.healthDelta,
        energyDelta: outcome.energyDelta ? nextStats.energy - state.stats.energy : outcome.energyDelta,
        stressDelta: outcome.stressDelta ? nextStats.stress - state.stats.stress : outcome.stressDelta,
        happinessDelta: outcome.happinessDelta
          ? nextStats.happiness - state.stats.happiness
          : outcome.happinessDelta,
        skillsDelta: outcome.skillsDelta ? nextStats.skills - state.stats.skills : outcome.skillsDelta,
        reputationDelta: outcome.reputationDelta
          ? nextStats.reputation - state.stats.reputation
          : outcome.reputationDelta,
        narrative: finalNarrative,
      },
    },
  };
}

export function meetNpc(
  state: GameState,
  npcId: string,
  treatCoffee: boolean,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string; quote: string } {
  const def = getNpcLocalized(npcId, lang);
  const npcState = state.npcs[npcId];
  if (!def || !npcState || npcState.unlocked === false) {
    return { state, ok: false, message: lang === 'zh' ? '尚未解锁该联系人。' : 'Contact not unlocked yet.', quote: '' };
  }
  if (state.currentLocation !== def.homeLocation) {
    const loc = getLocationLocalized(def.homeLocation, lang);
    return {
      state,
      ok: false,
      message: lang === 'zh' ? `${def.name} 常驻在${loc.name}。` : `${def.name} is usually at ${loc.name}.`,
      quote: '',
    };
  }
  if (state.timeRemaining < 1) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '叙旧需要 1 点行动力。' : 'Need 1 AP to catch up.',
      quote: '',
    };
  }
  if (npcState.lastMetDay === state.day) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? `今天已经和 ${def.name} 聊过了。` : `You already caught up with ${def.name} today.`,
      quote: '',
    };
  }

  const cost = treatCoffee ? 6 : 0;
  if (state.cash < cost) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '请喝咖啡需要 $6 现金。' : 'Need $6 cash to treat them to coffee.',
      quote: '',
    };
  }

  const baseGain = treatCoffee ? 9 : 4;
  const perkMult = CHARACTERS[state.characterId]?.traits?.npcBondMultiplier ?? 1.0;
  const relGain = Math.max(1, Math.round(baseGain * perkMult));
  const newRel = Math.min(100, npcState.relationship + relGain);

  const tierQuotes =
    newRel >= 60 ? def.quotes.high : newRel >= 35 ? def.quotes.mid : def.quotes.low;
  let quote = tierQuotes[npcState.metCount % tierQuotes.length];

  if (newRel >= 60) {
    let bestTip: { locId: typeof LOCATION_LIST[number]['id']; itemId: string; sellPrice: number } | null = null;
    for (const loc of LOCATION_LIST) {
      const m = state.marketsByLocation[loc.id];
      if (!m) continue;
      for (const listing of Object.values(m)) {
        if (listing.demand === 'Hot!' && (!bestTip || listing.sellPrice > bestTip.sellPrice)) {
          bestTip = { locId: loc.id, itemId: listing.itemId, sellPrice: listing.sellPrice };
        }
      }
    }
    if (bestTip) {
      const tipLoc = getLocationLocalized(bestTip.locId, lang);
      const tipItem = getItemLocalized(bestTip.itemId, lang);
      if (tipItem) {
        const rumor =
          lang === 'zh'
            ? `（内线消息：今天${tipLoc.name}的「${tipItem.name}」行情火热，回收价 $${bestTip.sellPrice}！）`
            : ` (Market Tip: ${tipItem.name} is Hot! in ${tipLoc.name} today at $${bestTip.sellPrice}!)`;
        quote = `${quote}${rumor}`;
      }
    }
  }

  return {
    state: {
      ...state,
      cash: state.cash - cost,
      timeRemaining: state.timeRemaining - 1,
      npcs: {
        ...state.npcs,
        [npcId]: {
          ...npcState,
          relationship: newRel,
          metCount: npcState.metCount + 1,
          lastMetDay: state.day,
        },
      },
      stats: applyStatsDelta(
        state.stats,
        {
          happiness: treatCoffee ? 5 : 2,
          stress: -4,
          reputation: treatCoffee ? 2 : 1,
        },
        getStatCaps(state)
      ),
      todayLedger: {
        ...state.todayLedger,
        expenseOther: state.todayLedger.expenseOther + cost,
      },
    },
    ok: true,
    quote,
    message:
      lang === 'zh'
        ? `与 ${def.name} 交流一番（+${relGain} 好感度 -> ${newRel}）。`
        : `Chatted with ${def.name} (+${relGain} Relationship -> ${newRel}).`,
  };
}

export function askNpcFavor(
  state: GameState,
  npcId: string,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  const def = getNpcLocalized(npcId, lang);
  const npcState = state.npcs[npcId];
  if (!def || !npcState || npcState.unlocked === false) {
    return { state, ok: false, message: lang === 'zh' ? '尚未解锁该联系人。' : 'Contact not unlocked yet.' };
  }

  if (npcState.relationship < def.favorThreshold) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `需要与 ${def.name} 好感度达到 ${def.favorThreshold}（当前 ${npcState.relationship}）。`
          : `Need Relationship >= ${def.favorThreshold} with ${def.name} (currently ${npcState.relationship}).`,
    };
  }

  const daysSince = state.day - npcState.lastFavorDay;
  if (npcState.lastFavorDay > 0 && daysSince < def.favorCooldownDays) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `还需等待 ${def.favorCooldownDays - daysSince} 天才能再次请 ${def.name} 帮忙。`
          : `Wait ${def.favorCooldownDays - daysSince} more day(s) before asking ${def.name} again.`,
    };
  }

  let cashDelta = 0;
  let statDelta: Partial<GameState['stats']> = {};

  switch (npcId) {
    case 'uncle_tan':
      cashDelta = 30;
      statDelta = { stress: -4, happiness: 4 };
      break;
    case 'mei_ling':
      statDelta = { energy: 12, stress: -8, reputation: 4, happiness: 5 };
      break;
    case 'muthu':
      statDelta = { energy: 22, health: 8, happiness: 6 };
      break;
    case 'mateo':
      cashDelta = 45;
      statDelta = { stress: -12, happiness: 10 };
      break;
    case 'bernard':
      statDelta = { reputation: 8, skills: 4 };
      break;
    case 'raju':
      cashDelta = 60;
      statDelta = { health: 5 };
      break;
    case 'kelvin':
      statDelta = { reputation: 6, skills: 3 };
      break;
    case 'auntie_lim':
      cashDelta = 38;
      statDelta = { health: 10, happiness: 10 };
      break;
    case 'chloe':
      cashDelta = 90;
      statDelta = { skills: 4, stress: -4 };
      break;
    case 'jiahao':
      statDelta = { energy: 10, stress: -10, skills: 4, reputation: 4 };
      break;
    case 'uncle_ah_hock':
      cashDelta = 180;
      statDelta = { stress: -8, happiness: 8, reputation: 4 };
      break;
    case 'yuxin':
      statDelta = { energy: 12, stress: -12, happiness: 8, skills: 4 };
      break;
  }

  const nextStats = applyStatsDelta(state.stats, statDelta, {
    skills: state.skillsCap ?? 100,
    reputation: state.reputationCap ?? 100,
  });

  return {
    state: {
      ...state,
      cash: state.cash + cashDelta,
      npcs: {
        ...state.npcs,
        [npcId]: {
          ...npcState,
          lastFavorDay: state.day,
        },
      },
      stats: nextStats,
      todayLedger: {
        ...state.todayLedger,
        incomeOther: state.todayLedger.incomeOther + cashDelta,
      },
    },
    ok: true,
    message:
      lang === 'zh'
        ? `${def.name} 帮了你一个大忙：${def.favorTitle}！`
        : `${def.name} helped out: ${def.favorTitle}!`,
  };
}

export function evaluateNpcUnlocks(
  state: GameState
): { state: GameState; newlyUnlockedIds: string[] } {
  const unlockChecks: Record<string, boolean> = {
    uncle_tan: true,
    // mei_ling unlocks via ev_meet_mei_ling_woodlands on 2nd travel to Woodlands
    // muthu unlocks via ev_meet_muthu_tekka on first Tekka Market (li_teh_tarik) activity
    // mateo unlocks via ev_meet_mateo_paya_lebar on 2nd travel to Paya Lebar
    // bernard unlocks via ev_meet_bernard_mixer on 2nd Raffles Place mixer (rp_networking)
    // raju unlocks via ev_meet_raju_jurong on 2nd travel to Jurong East
    // auntie_lim unlocks via ev_meet_auntie_lim_tampines on 1st travel to Tampines
    // chloe unlocks via ev_meet_chloe_bugis on 2nd travel to Bugis
    // kelvin unlocks via ev_meet_kelvin_orchard on 2nd travel to Orchard Road
    // yuxin unlocks via ev_meet_yuxin_nus on 3rd Clementi Campus Library study (cl_study_hub)
  };

  let changed = false;
  const newlyUnlockedIds: string[] = [];
  const nextNpcs = { ...state.npcs };

  for (const [npcId, met] of Object.entries(unlockChecks)) {
    const cur = nextNpcs[npcId];
    if (cur && cur.unlocked === false && met) {
      nextNpcs[npcId] = { ...cur, unlocked: true };
      newlyUnlockedIds.push(npcId);
      changed = true;
    }
  }

  if (!changed) return { state, newlyUnlockedIds };
  return {
    state: {
      ...state,
      npcs: nextNpcs,
    },
    newlyUnlockedIds,
  };
}
