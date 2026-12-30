import { CHARACTERS, DIFFICULTIES } from '../data/characters';
import { GAME_EVENTS } from '../data/events';
import {
  HOUSING_ORDER,
  HOUSING_TIERS,
  MEAL_OPTIONS,
  MOBILE_OPTIONS,
  ROOM_GEAR,
} from '../data/items';
import { NPCS } from '../data/npcs';
import { getCharLocalized, getHousingLocalized } from '../i18n/localize';
import { generateSessionId } from './supabaseSessions';
import type { Language } from '../i18n/ui';
import type {
  CharacterId,
  DailyLedger,
  DiaryLogEntry,
  DifficultyId,
  GameState,
  HousingTierId,
  MealTier,
  MobilePlanTier,
  NpcState,
  TransportTier,
} from '../types/game';
import { applyStatsDelta, getEffectiveReputation, getStatCaps } from './characterEngine';
import { generateDailyMarkets, getDailyExpensesBreakdown, type RngFn } from './economyEngine';
import { checkEarlyGameOver, evaluateDay40Ending } from './endingEngine';
import { buildEventModal, pickRandomEvent } from './eventEngine';
import { computeBulkTradingRaidChance, getUsedStorage } from './inventoryEngine';
import { pickDailyStreetEncounter, pickWanderingUncleLocation } from './locationEngine';

export function createEmptyLedger(day: number): DailyLedger {
  return {
    day,
    incomeWork: 0,
    incomeTrading: 0,
    incomeOther: 0,
    expenseRent: 0,
    expenseFood: 0,
    expenseTransport: 0,
    expenseBills: 0,
    expenseRemittance: 0,
    expenseDebtPaid: 0,
    expenseOther: 0,
    debtInterestAdded: 0,
    bankInterestEarned: 0,
    netCashChange: 0,
    notes: [],
  };
}

export function appendDiaryLog(
  state: GameState,
  type: DiaryLogEntry['type'],
  text: string
): GameState {
  const entry: DiaryLogEntry = {
    id: `d${state.day}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    day: state.day,
    timeLabel: `${12 - state.timeRemaining}h`,
    type,
    text,
  };
  return {
    ...state,
    diary: [entry, ...state.diary].slice(0, 120),
  };
}

export function createNewGame(
  characterId: CharacterId,
  difficulty: DifficultyId,
  customName?: string,
  rng: RngFn = Math.random,
  lang: Language = 'en'
): GameState {
  const char = CHARACTERS[characterId];
  const locChar = getCharLocalized(characterId, lang);
  const diff = DIFFICULTIES[difficulty];

  const startingCash = Math.round(char.startingCash * diff.cashMultiplier);
  const startingDebt = Math.round(char.startingDebt * diff.debtMultiplier);

  const INITIAL_UNLOCKED_BY_CHARACTER: Partial<Record<CharacterId, string[]>> = {
    local_grad: ['auntie_lim'],
    indian_it: ['raju'],
    filipino_service: ['mateo'],
    european_expat: ['bernard'],
    malaysian: ['mei_ling'],
  };
  const startingUnlocked = new Set([
    'uncle_tan',
    ...(INITIAL_UNLOCKED_BY_CHARACTER[characterId] ?? []),
  ]);

  const npcs: Record<string, NpcState> = {};
  for (const n of NPCS) {
    npcs[n.id] = {
      relationship: n.initialRelationship + (characterId === 'filipino_service' ? 5 : 0),
      metCount: 0,
      lastMetDay: 0,
      lastFavorDay: 0,
      unlocked: startingUnlocked.has(n.id),
    };
  }

  const markets = generateDailyMarkets(null, 1, rng);
  const finalName = customName?.trim() || locChar.defaultName;

  const initialUncleLocation = pickWanderingUncleLocation(char.startingLocation, undefined, rng);
  const initialStreetEncounter = pickDailyStreetEncounter(initialUncleLocation, [], rng);

  return {
    version: 1,
    sessionId: generateSessionId(),
    phase: 'playing',
    playerName: finalName,
    characterId,
    difficulty,
    day: 1,
    maxDays: 40,
    timeRemaining: 12,
    maxTimePerDay: 12,
    currentLocation: char.startingLocation,
    homeLocation: char.startingLocation,
    cash: startingCash,
    bankSavings: 0,
    debt: startingDebt,
    rentArrearsDays: 0,
    tempRentSurcharge: 0,
    tempRentSurchargeDays: 0,
    travelBlockedDays: 0,
    tradeBlockedDays: 0,
    lastBulkRaidTradeVolume: 0,
    wanderingNpcLocation: initialUncleLocation,
    mysteryUncleHelpedCount: 0,
    dailyStreetEncounter: initialStreetEncounter,
    stats: { ...char.startingStats },
    lifestyle: {
      meal: characterId === 'european_expat' ? 'food_court' : 'hawker',
      transport: 'mrt_bus',
      mobile: 'sim_only',
      dailyRemittance: char.dailyRemittanceObligation,
    },
    housingId: char.startingHousing,
    ownedGearIds: [],
    inventory: {},
    marketsByLocation: markets,
    activeJob: null,
    upgradedToEp: false,
    demotedToSp: false,
    firedCount: 0,
    unemployedDaysStreak: 0,
    jobOffersBlockedToday: [],
    rejectedJobCooldowns: {},
    sideGigsDoneToday: 0,
    studentHoursWorkedThisCycle: 0,
    studentClassesAttended: 0,
    attendedClassToday: false,
    npcs,
    actionsDoneToday: [],
    seenEventIds: [],
    pendingEvent: null,
    queuedEvents: [],
    pendingInterview: null,
    lifetimeStats: {
      totalEarnedWork: 0,
      totalEarnedTrading: 0,
      totalTradingSpent: 0,
      totalRentPaid: 0,
      totalRemitted: 0,
      totalDebtPaid: 0,
      eventsResolved: 0,
      tripsTaken: 0,
      shiftsWorked: 0,
      gigsCompleted: 0,
      hawkerMealsCount: 0,
      privateStudioDays: 0,
      jbCommuteDays: 0,
      grabTaxiDays: 0,
      restaurantDays: 0,
      restActionsCount: 0,
      jobsHeldIds: [],
      rentHikesSurvived: 0,
      visitedLocations: [char.startingLocation],
      locationVisitCounts: {},
      locationStayDays: {},
      activityCounts: {},
      itemTradeCounts: {},
    },
    unlockedAchievements: [],
    todayLedger: createEmptyLedger(1),
    lastNightSummary: null,
    diary: [
      {
        id: 'init_1',
        day: 1,
        timeLabel: '08:00',
        type: 'info',
        text:
          lang === 'zh'
            ? `以「${locChar.title}」身份抵达新加坡，名字：${finalName}。初始现金：$${startingCash}，债务：$${startingDebt}。40天生存挑战正式开始！`
            : `Arrived in Singapore as ${finalName} (${locChar.title}). Starting Cash: $${startingCash}, Debt: $${startingDebt}. 40 days to make it work!`,
      },
    ],
    ending: null,
    lastSavedAt: null,
  };
}

export function upgradeHousing(
  state: GameState,
  targetHousingId: HousingTierId,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  if (state.housingId === targetHousingId) {
    return { state, ok: false, message: lang === 'zh' ? '你目前就住在这里。' : 'You already live here.' };
  }
  const currentIdx = HOUSING_ORDER.indexOf(state.housingId);
  const targetIdx = HOUSING_ORDER.indexOf(targetHousingId);
  const targetTier = getHousingLocalized(targetHousingId, lang);

  if (targetTier.allowedCharacters && !targetTier.allowedCharacters.includes(state.characterId)) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? '该房源仅限马来西亚籍与新加坡公民租住。'
          : 'This housing option is only available to Malaysian and Singaporean residents.',
    };
  }

  const movingUp = targetIdx > currentIdx;
  const depositNeeded = movingUp ? targetTier.depositCost : 0;

  if (!movingUp) {
    const usedStorage = getUsedStorage(state);
    const gearBonus = state.ownedGearIds.reduce((sum, gid) => {
      const g = ROOM_GEAR.find((x) => x.id === gid);
      return sum + (g?.storageBonus ?? 0);
    }, 0);
    const nextCapacity = targetTier.storageCapacity + gearBonus;
    if (usedStorage > nextCapacity) {
      return {
        state,
        ok: false,
        message:
          lang === 'zh'
            ? `储物空间不足：当前背包占用了 ${usedStorage} 格，搬入「${targetTier.name}」后上限仅 ${nextCapacity} 格，请先卖出部分商品。`
            : `Not enough storage: you're using ${usedStorage} slots, but ${targetTier.name} only holds ${nextCapacity}. Sell some inventory first.`,
      };
    }
  }

  if (state.cash < depositNeeded) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `需要 $${depositNeeded} 现金支付押金与搬家费。`
          : `Need $${depositNeeded} cash for security deposit & moving cost.`,
    };
  }

  return {
    state: {
      ...state,
      cash: state.cash - depositNeeded,
      housingId: targetHousingId,
      homeLocation: state.currentLocation,
      stats: applyStatsDelta(
        state.stats,
        {
          happiness: movingUp ? 10 : -5,
          stress: movingUp ? -8 : 3,
        },
        getStatCaps(state)
      ),
      todayLedger: {
        ...state.todayLedger,
        expenseOther: state.todayLedger.expenseOther + depositNeeded,
      },
    },
    ok: true,
    message: movingUp
      ? lang === 'zh'
        ? `升级入住「${targetTier.name}」（-$${depositNeeded} 押金）！`
        : `Upgraded housing to ${targetTier.name} (-$${depositNeeded} deposit)!`
      : lang === 'zh'
      ? `搬入「${targetTier.name}」以节省每日房租。`
      : `Downsized housing to ${targetTier.name} to cut daily rent.`,
  };
}

export function updateLifestyle(
  state: GameState,
  patch: Partial<{
    meal: MealTier;
    transport: TransportTier;
    mobile: MobilePlanTier;
    dailyRemittance: number;
  }>
): GameState {
  const minRemittance = CHARACTERS[state.characterId]?.dailyRemittanceObligation ?? 0;
  const nextRemittance =
    patch.dailyRemittance !== undefined
      ? Math.max(minRemittance, Math.min(80, Math.round(patch.dailyRemittance)))
      : Math.max(minRemittance, state.lifestyle.dailyRemittance);
  return {
    ...state,
    lifestyle: {
      ...state.lifestyle,
      ...patch,
      dailyRemittance: nextRemittance,
    },
  };
}

export function advanceToNextDay(
  state: GameState,
  rng: RngFn = Math.random,
  lang: Language = 'en'
): GameState {
  const diff = DIFFICULTIES[state.difficulty];
  const expenses = getDailyExpensesBreakdown(state);
  const housing = HOUSING_TIERS[state.housingId];
  const notes: string[] = [];

  let cash = state.cash;
  let bank = state.bankSavings;
  let debt = state.debt;
  let arrears = state.rentArrearsDays;

  const isNonCitizen = state.characterId !== 'local_grad';
  const isWorkPassHolder = state.characterId !== 'local_grad' && state.characterId !== 'intl_student';
  let firedCount = state.firedCount ?? 0;
  let firedToday = false;

  let activeJob = state.activeJob ? { ...state.activeJob } : null;
  let releasedSalary = 0;
  if (activeJob) {
    if (activeJob.salaryDelayedDays > 0) {
      activeJob.salaryDelayedDays -= 1;
      if (activeJob.salaryDelayedDays === 0 && activeJob.pendingDelayedPay > 0) {
        releasedSalary = activeJob.pendingDelayedPay;
        cash += releasedSalary;
        activeJob.pendingDelayedPay = 0;
        notes.push(
          lang === 'zh'
            ? `延迟薪资到账：+$${releasedSalary}`
            : `Delayed payroll arrived: +$${releasedSalary}`
        );
      }
    }

    if (!activeJob.workedToday && isNonCitizen) {
      const nextStreak = (activeJob.missedShiftsStreak ?? 0) + 1;
      const nextTotal = (activeJob.missedShiftsTotal ?? 0) + 1;
      if (nextStreak >= 3 || nextTotal >= 6) {
        activeJob = null;
        firedCount += 1;
        firedToday = true;
        notes.push(
          lang === 'zh'
            ? '因连续三天或累计六天未打卡上班，你已被公司辞退！未来求职面试难度将会提高。'
            : 'Dismissed for missing 3 consecutive shifts (or 6 total)! Future job interviews will be harder.'
        );
      } else {
        activeJob.missedShiftsStreak = nextStreak;
        activeJob.missedShiftsTotal = nextTotal;
        notes.push(
          lang === 'zh'
            ? `今日未上班打卡（连续缺勤 ${nextStreak}/3 天，累计 ${nextTotal}/6 天）。`
            : `Missed today’s shift (${nextStreak}/3 consecutive, ${nextTotal}/6 total before dismissal).`
        );
      }
    }

    if (activeJob) {
      if (!activeJob.workedToday) {
        activeJob.consecutiveShifts = 0;
      }
      activeJob.workedToday = false;
    }
  }

  let unemployedDaysStreak = state.unemployedDaysStreak ?? 0;
  if (!activeJob && isWorkPassHolder) {
    unemployedDaysStreak += 1;
    notes.push(
      lang === 'zh'
        ? `当前无工作准证担保（已连续待业 ${unemployedDaysStreak}/3 天）！`
        : `Unemployed without active pass sponsorship (${unemployedDaysStreak}/3 days before pass revocation)!`
    );
  } else if (activeJob) {
    unemployedDaysStreak = 0;
  }

  const mandatoryLivingCost = expenses.rent + expenses.food + expenses.transport + expenses.bills;
  let totalPaidLiving = 0;

  if (cash >= mandatoryLivingCost) {
    cash -= mandatoryLivingCost;
    totalPaidLiving = mandatoryLivingCost;
    arrears = 0;
  } else {
    const shortfall = mandatoryLivingCost - cash;
    if (bank >= shortfall) {
      bank -= shortfall;
      cash = 0;
      totalPaidLiving = mandatoryLivingCost;
      arrears = 0;
      notes.push(
        lang === 'zh'
          ? `手头现金不足，已从银行储蓄自动扣款 $${shortfall} 补足账单。`
          : `Auto-withdrew $${shortfall} from Bank Savings to cover bills.`
      );
    } else {
      totalPaidLiving = cash + bank;
      cash = 0;
      bank = 0;
      arrears += 1;
      notes.push(
        lang === 'zh'
          ? `资金不足支付全额日常房租水电！欠租警告（${arrears}/3）。`
          : `Insufficient funds for full daily rent/bills! Rent arrears warning (${arrears}/3).`
      );
    }
  }

  let paidRemittance = 0;
  let remittanceMissed = false;
  if (expenses.remittance > 0) {
    if (cash >= expenses.remittance) {
      cash -= expenses.remittance;
      paidRemittance = expenses.remittance;
    } else {
      remittanceMissed = true;
      notes.push(
        lang === 'zh'
          ? '现金不足，未能寄出今日的家庭汇款。'
          : 'Could not send today’s family remittance due to low cash.'
      );
    }
  }

  const bankInterest = bank > 0 ? Math.max(1, Math.floor(bank * 0.004)) : 0;
  bank += bankInterest;

  const debtInterest = debt > 0 ? Math.max(1, Math.round(debt * diff.dailyDebtInterestRate)) : 0;
  debt += debtInterest;

  const gearEnergy = state.ownedGearIds.reduce(
    (s, id) => s + (ROOM_GEAR.find((g) => g.id === id)?.nightlyEnergyBonus ?? 0),
    0
  );
  const gearStressRed = state.ownedGearIds.reduce(
    (s, id) => s + (ROOM_GEAR.find((g) => g.id === id)?.nightlyStressReduction ?? 0),
    0
  );
  const gearHappiness = state.ownedGearIds.reduce(
    (s, id) => s + (ROOM_GEAR.find((g) => g.id === id)?.nightlyHappinessBonus ?? 0),
    0
  );

  const mealInfo = MEAL_OPTIONS[state.lifestyle.meal];
  const mobileInfo = MOBILE_OPTIONS[state.lifestyle.mobile];

  const personaTraits = CHARACTERS[state.characterId]?.traits;
  const stressPenalty = state.stats.stress >= 75 ? -10 : 0;
  const highHappinessEnergyBonus = state.stats.happiness >= 80 ? 5 : 0;
  const happinessStressDelta =
    state.stats.happiness < 25 ? 6 : state.stats.happiness >= 80 ? -4 : 0;
  const stressHappinessPenalty = state.stats.stress >= 75 ? -6 : 0;

  const energyRecovery =
    44 +
    housing.nightlyEnergyBonus +
    gearEnergy +
    stressPenalty +
    highHappinessEnergyBonus +
    (personaTraits?.dailyEnergyBonus ?? 0);
  const stressChange =
    housing.nightlyStressDelta -
    gearStressRed +
    (arrears > 0 ? 14 : 0) +
    (remittanceMissed ? 8 : 0) +
    happinessStressDelta +
    (personaTraits?.dailyStressDelta ?? 0) -
    4;
  const happinessChange =
    housing.nightlyHappinessDelta +
    gearHappiness +
    mealInfo.happinessDelta +
    mobileInfo.happinessDelta +
    stressHappinessPenalty -
    (arrears > 0 ? 12 : 0) -
    (remittanceMissed ? 8 : 0);

  const stressHealthDelta =
    state.stats.stress >= 90 ? -14 : state.stats.stress >= 75 ? -8 : 1;
  if (state.stats.stress >= 75) {
    notes.push(
      lang === 'zh'
        ? `高压预警（压力 ${state.stats.stress}）：长期过劳导致昨晚健康 ${stressHealthDelta}、心情 -6、精力恢复 -10。`
        : `High-stress toll (Stress ${state.stats.stress}): Burnout drained ${Math.abs(stressHealthDelta)} Health, -6 Happiness, and cut Energy recovery by 10.`
    );
  }
  if (state.stats.happiness < 25) {
    notes.push(
      lang === 'zh'
        ? `情绪低谷（心情 ${state.stats.happiness}）：心情低落导致昨晚压力 +6。`
        : `Low morale (Happiness ${state.stats.happiness}): Feeling down added +6 Stress overnight.`
    );
  }

  const healthChange =
    mealInfo.healthDelta +
    stressHealthDelta +
    (arrears > 0 ? -4 : 0);

  const nextStats = applyStatsDelta(
    state.stats,
    {
      energy: energyRecovery,
      stress: stressChange + (firedToday ? 15 : 0),
      happiness: happinessChange + (personaTraits?.dailyHappinessDelta ?? 0) - (firedToday ? 12 : 0),
      health: healthChange,
      reputation: firedToday ? -20 : 0,
    },
    getStatCaps(state)
  );

  const completedSummary: DailyLedger = {
    ...state.todayLedger,
    incomeWork: state.todayLedger.incomeWork + releasedSalary,
    expenseRent: expenses.rent,
    expenseFood: expenses.food,
    expenseTransport: expenses.transport,
    expenseBills: expenses.bills,
    expenseRemittance: paidRemittance,
    debtInterestAdded: debtInterest,
    bankInterestEarned: bankInterest,
    netCashChange:
      state.todayLedger.incomeWork +
      releasedSalary +
      state.todayLedger.incomeTrading +
      state.todayLedger.incomeOther -
      totalPaidLiving -
      paidRemittance -
      state.todayLedger.expenseDebtPaid -
      state.todayLedger.expenseOther,
    notes,
  };

  const nextTempDays = Math.max(0, state.tempRentSurchargeDays - 1);
  const nextTempAmount = nextTempDays === 0 ? 0 : state.tempRentSurcharge;
  const survivedSurcharge =
    state.tempRentSurchargeDays === 1 && state.tempRentSurcharge > 0 && arrears === 0 ? 1 : 0;
  const hawkerMealToday = state.lifestyle.meal === 'hawker' ? 1 : 0;

  const provisionalState: GameState = {
    ...state,
    cash,
    bankSavings: bank,
    debt,
    rentArrearsDays: arrears,
    tempRentSurcharge: nextTempAmount,
    tempRentSurchargeDays: nextTempDays,
    travelBlockedDays: Math.max(0, (state.travelBlockedDays ?? 0) - 1),
    tradeBlockedDays: Math.max(0, (state.tradeBlockedDays ?? 0) - 1),
    stats: nextStats,
    activeJob,
    firedCount,
    unemployedDaysStreak,
    lastNightSummary: completedSummary,
    lifetimeStats: {
      ...state.lifetimeStats,
      totalRentPaid: state.lifetimeStats.totalRentPaid + expenses.rent,
      totalRemitted: state.lifetimeStats.totalRemitted + paidRemittance,
      hawkerMealsCount: (state.lifetimeStats.hawkerMealsCount ?? 0) + hawkerMealToday,
      privateStudioDays:
        (state.lifetimeStats.privateStudioDays ?? 0) +
        (state.housingId === 'private_studio' ? 1 : 0),
      jbCommuteDays:
        (state.lifetimeStats.jbCommuteDays ?? 0) +
        (state.housingId === 'jb_commute_flat' ? 1 : 0),
      grabTaxiDays:
        (state.lifetimeStats.grabTaxiDays ?? 0) +
        (state.lifestyle.transport === 'grab_taxi' ? 1 : 0),
      restaurantDays:
        (state.lifetimeStats.restaurantDays ?? 0) +
        (state.lifestyle.meal === 'restaurant' ? 1 : 0),
      rentHikesSurvived: (state.lifetimeStats.rentHikesSurvived ?? 0) + survivedSurcharge,
      locationStayDays: {
        ...(state.lifetimeStats.locationStayDays ?? {}),
        [state.currentLocation]:
          (state.lifetimeStats.locationStayDays?.[state.currentLocation] ?? 0) + 1,
      },
    },
  };

  const earlyFail = checkEarlyGameOver(provisionalState, lang);
  if (earlyFail) {
    return {
      ...provisionalState,
      phase: 'ended',
      ending: earlyFail,
    };
  }

  if (state.day >= state.maxDays) {
    const ending = evaluateDay40Ending(provisionalState, lang);
    return {
      ...provisionalState,
      phase: 'ended',
      ending,
    };
  }

  const nextDay = state.day + 1;

  // Mid-term Student Pass attendance audit happens via stu_midterm_attendance_audit event on Day 20
  if (state.characterId === 'intl_student' && nextDay === 20) {
    const attended = state.studentClassesAttended ?? 0;
    notes.push(
      lang === 'zh'
        ? `🎓 第 20 天期中出勤审查：当前已上课打卡 ${attended} 次（最低要求 10 次），请前往教务处核验。`
        : `🎓 Day 20 Mid-Term ICA Attendance Audit: ${attended} class check-ins recorded (minimum 10 required).`
    );
  }

  const nextMarkets = generateDailyMarkets(state.marketsByLocation, nextDay, rng);
  const resetStudentCycle = nextDay % 5 === 1 ? 0 : state.studentHoursWorkedThisCycle;

  const nextUncleLocation =
    provisionalState.npcs.uncle_ah_hock?.unlocked ||
    (provisionalState.mysteryUncleHelpedCount ?? 0) >= 6
      ? undefined
      : pickWanderingUncleLocation(
          provisionalState.currentLocation,
          state.wanderingNpcLocation,
          rng
        );
  const nextStreetEncounter = pickDailyStreetEncounter(
    nextUncleLocation,
    provisionalState.seenEventIds,
    rng
  );

  let nextState: GameState = {
    ...provisionalState,
    day: nextDay,
    timeRemaining: state.maxTimePerDay,
    actionsDoneToday: [],
    sideGigsDoneToday: 0,
    studentHoursWorkedThisCycle: resetStudentCycle,
    attendedClassToday: false,
    marketsByLocation: nextMarkets,
    wanderingNpcLocation: nextUncleLocation,
    dailyStreetEncounter: nextStreetEncounter,
    todayLedger: createEmptyLedger(nextDay),
  };

  const nightEvents = [];
  // 0) Enforced Day 20 Mid-Term Attendance Audit + Mid-Term Exam for Student Pass holders
  // Always queued even if a bulk trading raid triggers on Day 20
  if (nextState.characterId === 'intl_student' && nextDay === 20) {
    if (!nextState.seenEventIds.includes('stu_midterm_attendance_audit')) {
      const auditEv = GAME_EVENTS.find((ev) => ev.id === 'stu_midterm_attendance_audit');
      if (auditEv) {
        nightEvents.push(buildEventModal(nextState, auditEv, lang));
      }
    }
    if (!nextState.seenEventIds.includes('stu_midterm_exam')) {
      const midtermEv = GAME_EVENTS.find((ev) => ev.id === 'stu_midterm_exam');
      if (midtermEv) {
        nightEvents.push(buildEventModal(nextState, midtermEv, lang));
      }
    }
  }

  const raidChance = computeBulkTradingRaidChance(nextState);
  const raidEvent =
    raidChance > 0 && rng() < raidChance
      ? GAME_EVENTS.find((e) => e.id === 'ev_bulk_trading_raid')
      : undefined;

  if (raidEvent) {
    const totalTradeAmount =
      nextState.lifetimeStats.totalTradingSpent + nextState.lifetimeStats.totalEarnedTrading;
    nightEvents.push(buildEventModal(nextState, raidEvent, lang));
    nextState = {
      ...nextState,
      lastBulkRaidTradeVolume: totalTradeAmount,
      pendingEvent: nightEvents[0],
      queuedEvents: nightEvents.slice(1),
    };
  } else {
    // 1) Independent draw for location-specific event (35% chance if eligible)
    const locEv = pickRandomEvent(nextState, rng, { locationOnly: true });
    if (locEv && rng() < 0.35) {
      nightEvents.push(buildEventModal(nextState, locEv, lang));
    }
    // 2) Independent draw for general/non-location event (74% chance, or 100% if S Pass -> EP upgrade is guaranteed at Skills & Rep >= 95)
    const guaranteedEpUpgrade =
      !nextState.seenEventIds.includes('ev_spass_to_ep_upgrade') &&
      (nextState.characterId === 'malaysian' ||
        nextState.characterId === 'filipino_service' ||
        nextState.characterId === 'myanmar_exile') &&
      Boolean(nextState.activeJob) &&
      nextState.day >= 12 &&
      nextState.stats.skills >= 95 &&
      getEffectiveReputation(nextState) >= 95;
    if (guaranteedEpUpgrade || rng() < 0.74) {
      const genEv = pickRandomEvent(nextState, rng, { excludeLocationEvents: true });
      if (genEv) {
        nightEvents.push(buildEventModal(nextState, genEv, lang));
      }
    }
    if (nightEvents.length > 0) {
      nextState = {
        ...nextState,
        pendingEvent: nightEvents[0],
        queuedEvents: nightEvents.slice(1),
      };
    }
  }

  nextState = appendDiaryLog(
    nextState,
    arrears > 0 || unemployedDaysStreak > 0 ? 'warning' : 'info',
    lang === 'zh'
      ? `第 ${nextDay} 天开始。昨日生活支出：$${totalPaidLiving + paidRemittance}。现金：$${cash}，债务：$${debt}。`
      : `Day ${nextDay} begins. Yesterday's living expenses: $${totalPaidLiving + paidRemittance}. Cash: $${cash}, Debt: $${debt}.`
  );

  if (isWorkPassHolder && !nextState.activeJob && unemployedDaysStreak > 0) {
    const daysLeft = Math.max(1, 3 - unemployedDaysStreak);
    nextState = appendDiaryLog(
      nextState,
      'warning',
      lang === 'zh'
        ? `🚨 准证吊销倒计时：已连续待业 ${unemployedDaysStreak}/3 天，还剩 ${daysLeft} 天必须找到新工作，否则将被吊销准证遣返！`
        : `🚨 Pass Revocation Countdown: Unemployed ${unemployedDaysStreak}/3 days — ${daysLeft} day(s) left to find a job before pass revocation & deportation!`
    );
  }
  if (arrears > 0) {
    const daysLeft = Math.max(1, 3 - arrears);
    nextState = appendDiaryLog(
      nextState,
      'warning',
      lang === 'zh'
        ? `🚨 欠租退租倒计时：已连续欠租 ${arrears}/3 天，还剩 ${daysLeft} 天凑齐房租，否则将被房东退租！`
        : `🚨 Eviction Countdown: Rent unpaid ${arrears}/3 days — ${daysLeft} day(s) left before landlord eviction!`
    );
  }

  return nextState;
}
