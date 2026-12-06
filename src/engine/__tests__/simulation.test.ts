import { describe, expect, it } from 'vitest';
import { CHARACTER_LIST } from '../../data/characters';
import { LOCATION_LIST } from '../../data/locations';
import { MARKET_ITEMS } from '../../data/items';
import { ACHIEVEMENTS } from '../../data/achievements';
import { GAME_EVENTS } from '../../data/events';
import { JOBS_BY_ID } from '../../data/jobs';
import { evaluateAchievements } from '../achievementEngine';
import { calculateNetWorth, depositToBank, getDailyExpensesBreakdown, repayDebt, withdrawFromBank } from '../economyEngine';
import { evaluateDay40Ending } from '../endingEngine';
import { askNpcFavor, buildEventModal, meetNpc, pickRandomEvent, resolveEventChoice } from '../eventEngine';
import { advanceToNextDay, createNewGame, upgradeHousing } from '../gameController';
import { buyMarketItem, buyRoomGear, sellMarketItem } from '../inventoryEngine';
import {
  checkJobEligibility,
  finalizeInterviewOffer,
  resolveInterviewAnswer,
  startJobInterview,
  workJobShift,
} from '../jobEngine';
import { performLocationAction, travelToLocation } from '../locationEngine';
import { loadLeaderboard, recordVictoryToLeaderboard } from '../saveSystem';
import { detectSystemLanguage } from '../../i18n/ui';

function createSeededRng(seed = 42): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('Singapore Survival Diaries Engines', () => {
  it('initializes all 5 characters and 12 Singapore location markets', () => {
    const rng = createSeededRng(101);
    for (const char of CHARACTER_LIST) {
      const state = createNewGame(char.id, 'normal', undefined, rng);
      expect(state.day).toBe(1);
      expect(state.maxDays).toBe(40);
      expect(state.phase).toBe('playing');
      expect(Object.keys(state.marketsByLocation)).toHaveLength(12);
      for (const loc of LOCATION_LIST) {
        expect(Object.keys(state.marketsByLocation[loc.id]).length).toBeGreaterThanOrEqual(10);
      }
    }
  });

  it('enforces Student Pass eligibility rules while permitting student-friendly roles', () => {
    const rng = createSeededRng(7);
    const student = createNewGame('intl_student', 'normal', 'Lin Xuan', rng);
    const devJob = JOBS_BY_ID['job_software_dev'];
    const designJob = JOBS_BY_ID['job_freelance_designer'];
    const crewJob = JOBS_BY_ID['job_restaurant_crew'];

    expect(checkJobEligibility(student, devJob).eligible).toBe(false);
    expect(checkJobEligibility(student, crewJob).eligible).toBe(true);
    expect(checkJobEligibility(student, designJob).eligible).toBe(true);
  });

  it('supports buying low in one district, traveling, and selling in another', () => {
    const rng = createSeededRng(12);
    let state = createNewGame('european_expat', 'normal', 'Lukas', rng);
    // Travel to Chinatown/Woodlands/Bugis and trade
    const travel = travelToLocation(state, 'woodlands');
    expect(travel.ok).toBe(true);
    state = travel.state;

    const buy = buyMarketItem(state, 'imported_snacks', 3);
    expect(buy.ok).toBe(true);
    state = buy.state;
    expect(state.inventory['imported_snacks']?.quantity).toBe(3);

    const travelCBD = travelToLocation(state, 'raffles_place');
    expect(travelCBD.ok).toBe(true);
    state = travelCBD.state;

    const sell = sellMarketItem(state, 'imported_snacks', 3);
    expect(sell.ok).toBe(true);
    expect(sell.state.inventory['imported_snacks']).toBeUndefined();
  });

  it('supports bank deposits, withdrawals, debt repayment, room gear, and housing upgrades', () => {
    const rng = createSeededRng(21);
    let state = createNewGame('indian_it', 'easy', 'Arjun', rng);
    const initialCash = state.cash;

    state = depositToBank(state, 500);
    expect(state.bankSavings).toBe(500);
    expect(state.cash).toBe(initialCash - 500);

    state = withdrawFromBank(state, 200);
    expect(state.bankSavings).toBe(300);

    const prevDebt = state.debt;
    state = repayDebt(state, 400, 'cash');
    expect(state.debt).toBe(prevDebt - 400);

    const gear = buyRoomGear(state, 'storage_rack');
    expect(gear.ok).toBe(true);
    state = gear.state;
    expect(state.ownedGearIds).toContain('storage_rack');

    const upg = upgradeHousing(state, 'furnished_hdb');
    expect(upg.ok).toBe(true);
    expect(upg.state.housingId).toBe('furnished_hdb');
  });

  it('handles interviews, shifts, NPC meetings, and random events cleanly', () => {
    const rng = createSeededRng(99);
    let state = createNewGame('indian_it', 'normal', 'Arjun', rng);

    const iv = startJobInterview(state, 'job_software_dev', rng);
    expect(iv.ok).toBe(true);
    state = iv.state;
    expect(state.pendingInterview).not.toBeNull();

    // Force pass via high-seed/deterministic test
    state = resolveInterviewAnswer(state, 'opt_practical', () => 0.1);
    expect(state.pendingInterview?.passed).toBe(true);

    state = finalizeInterviewOffer(state, true, () => 0.1);
    expect(state.activeJob?.jobId).toBe('job_software_dev');
    state = { ...state, pendingInterview: null };

    const shift = workJobShift(state);
    expect(shift.ok).toBe(true);
    state = shift.state;
    expect(state.todayLedger.incomeWork).toBeGreaterThan(0);

    // Meet Muthu in Little India
    const meet = meetNpc(state, 'muthu', true);
    expect(meet.ok).toBe(true);
    state = meet.state;
    expect(state.npcs['muthu'].relationship).toBeGreaterThan(28);

    // Trigger location action
    const act = performLocationAction(state, 'li_teh_tarik', rng);
    expect(act.ok).toBe(true);
    state = act.state;

    // Advance day and resolve any generated event
    state = advanceToNextDay(state, () => 0.2);
    expect(state.day).toBe(2);
    if (state.pendingEvent) {
      const choiceId = state.pendingEvent.choices.find((c) => !c.disabled)?.id ?? state.pendingEvent.choices[0].id;
      state = resolveEventChoice(state, choiceId);
      expect(state.pendingEvent?.resolvedOutcome).toBeDefined();
    }
  });

  it('completes a full 40-day career & debt-payoff simulation with a valid positive ending', () => {
    const rng = createSeededRng(2026);
    let state = createNewGame('indian_it', 'normal', 'Arjun', rng);

    // Land a Software Engineer role on Day 1
    state = startJobInterview(state, 'job_software_dev', rng).state;
    state = resolveInterviewAnswer(state, 'opt_practical', () => 0.05);
    state = finalizeInterviewOffer(state, false, rng);
    state = { ...state, pendingInterview: null };

    for (let d = 1; d <= 40 && state.phase === 'playing'; d++) {
      // Resolve morning event if any
      if (state.pendingEvent) {
        const usable = state.pendingEvent.choices.find((c) => !c.disabled) ?? state.pendingEvent.choices[0];
        state = resolveEventChoice(state, usable.id);
        state = { ...state, pendingEvent: null };
      }

      // Visit clinic if health drops or stress gets dangerous
      if (
        state.currentLocation === 'little_india' &&
        (state.stats.health < 65 || state.stats.stress > 75) &&
        state.timeRemaining >= 1 &&
        state.cash >= 25
      ) {
        const clinic = performLocationAction(state, 'li_remit_clinic', rng);
        if (clinic.ok) state = clinic.state;
      }

      // Work shift if energy allows and not burned out
      if (
        state.activeJob &&
        !state.activeJob.workedToday &&
        state.stats.energy >= 26 &&
        state.stats.health >= 45
      ) {
        const res = workJobShift(state);
        if (res.ok) state = res.state;
      }

      // Eat cheap if energy low
      if (state.stats.energy < 40 && state.timeRemaining >= 1 && state.cash >= 5) {
        if (state.currentLocation === 'little_india') {
          const eat = performLocationAction(state, 'li_teh_tarik', rng);
          if (eat.ok) state = eat.state;
        }
      }

      // Meet Muthu to build social network & ask favor when ready
      if (state.currentLocation === 'little_india' && state.timeRemaining >= 1) {
        const m = meetNpc(state, 'muthu', state.cash > 200);
        if (m.ok) state = m.state;
        const fav = askNpcFavor(state, 'muthu');
        if (fav.ok) state = fav.state;
      }

      // Pay down debt aggressively while keeping $400 buffer
      if (state.debt > 0 && state.cash > 450) {
        state = repayDebt(state, Math.min(state.debt, state.cash - 400), 'cash');
      }

      state = advanceToNextDay(state, rng);
    }

    expect(state.phase).toBe('ended');
    expect(state.ending).not.toBeNull();
    expect(state.ending?.isVictory).toBe(true);
    expect(calculateNetWorth(state)).toBeGreaterThan(2000);
  });

  it('triggers early eviction game over if cash & savings are zero for 3 days', () => {
    const rng = createSeededRng(55);
    let state = createNewGame('filipino_service', 'hard', 'Clarissa', rng);
    state = { ...state, cash: 0, bankSavings: 0 };

    for (let i = 0; i < 4 && state.phase === 'playing'; i++) {
      state = advanceToNextDay(state, rng);
      if (state.pendingEvent) {
        state = { ...state, pendingEvent: null };
      }
    }

    expect(state.phase).toBe('ended');
    expect(state.ending?.isEarlyGameOver).toBe(true);
  });

  it('resolves every random event and choice without runtime errors', () => {
    const rng = createSeededRng(77);
    let base = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    base = { ...base, cash: 500, stats: { ...base.stats, reputation: 60, skills: 60 } };

    for (const npcId of Object.keys(base.npcs)) {
      base.npcs[npcId] = { ...base.npcs[npcId], relationship: 70 };
      const fav = askNpcFavor(base, npcId);
      expect(fav.ok).toBe(true);
    }

    // Exercise Day 40 trading entrepreneur path
    let trader = createNewGame('european_expat', 'easy', 'Lukas', rng);
    trader = {
      ...trader,
      day: 40,
      cash: 4500,
      debt: 0,
      lifetimeStats: {
        ...trader.lifetimeStats,
        totalEarnedTrading: 4200,
        totalTradingSpent: 2000,
      },
    };
    const endState = advanceToNextDay(trader, rng);
    expect(endState.phase).toBe('ended');
    expect(endState.ending?.id).toBe('successful_entrepreneur');
  });

  it('produces pure Chinese text in zh mode without breaking gameplay', () => {
    const rng = createSeededRng(33);
    const zhState = createNewGame('malaysian', 'normal', undefined, rng, 'zh');
    expect(zhState.playerName).toBe('伟杰');
    expect(zhState.diary[0].text).toContain('抵达新加坡');

    const travel = travelToLocation(zhState, 'jurong_east', 'zh');
    expect(travel.ok).toBe(true);
    expect(travel.message).toContain('裕廊东');

    const next = advanceToNextDay(travel.state, () => 0.1, 'zh');
    expect(next.day).toBe(2);
    if (next.pendingEvent) {
      expect(next.pendingEvent.title).not.toMatch(/[A-Za-z]{4,}/);
    }
  });

  it('detects system language preference accurately', () => {
    expect(detectSystemLanguage(['zh-SG', 'en-US'])).toBe('zh');
    expect(detectSystemLanguage('zh-CN')).toBe('zh');
    expect(detectSystemLanguage(['en-SG', 'zh-CN'])).toBe('en');
    expect(detectSystemLanguage('fr-FR')).toBe('en');
  });

  it('prevents buying any item beyond room storage capacity', () => {
    const rng = createSeededRng(88);
    const state = createNewGame('malaysian', 'easy', 'Wei Jie', rng);
    const richState = { ...state, cash: 50000 };
    for (const item of MARKET_ITEMS) {
      expect(item.storageUnit).toBeGreaterThanOrEqual(1);
      const listing = richState.marketsByLocation[richState.currentLocation][item.id];
      if (listing.stock >= 11) {
        const res = buyMarketItem(richState, item.id, 11);
        expect(res.ok).toBe(false);
      }
    }
    const overDigital = buyMarketItem(richState, 'digital_services', 13);
    expect(overDigital.ok).toBe(false);
  });

  it('filters and resolves persona-specific events cleanly in English and Chinese', () => {
    const personaEvents = GAME_EVENTS.filter(
      (ev) => ev.allowedCharacters && ev.allowedCharacters.length > 0
    );
    expect(personaEvents.length).toBe(38);

    for (const char of CHARACTER_LIST) {
      const ownEvents = personaEvents.filter((ev) =>
        ev.allowedCharacters?.includes(char.id)
      );
      expect(ownEvents.length).toBeGreaterThanOrEqual(5);

      const state = {
        ...createNewGame(char.id, 'normal', undefined, createSeededRng(17)),
        cash: 1000,
      };

      const rng = createSeededRng(500);
      for (let i = 0; i < 120; i++) {
        const picked = pickRandomEvent(state, rng);
        if (picked?.allowedCharacters) {
          expect(picked.allowedCharacters).toContain(char.id);
        }
      }

      for (const ev of ownEvents) {
        const modalEn = buildEventModal(state, ev, 'en');
        const modalZh = buildEventModal(state, ev, 'zh');
        expect(modalZh.title).not.toMatch(/[A-Za-z]{4,}/);
        expect(modalZh.description).not.toMatch(/[A-Za-z]{4,}/);

        const stateWithModalEn = { ...state, pendingEvent: modalEn };
        const stateWithModalZh = { ...state, pendingEvent: modalZh };
        for (const choice of ev.choices) {
          const nextEn = resolveEventChoice(stateWithModalEn, choice.id, 'en');
          const nextZh = resolveEventChoice(stateWithModalZh, choice.id, 'zh');
          expect(nextEn.pendingEvent?.resolvedOutcome).toBeDefined();
          expect(nextZh.pendingEvent?.resolvedOutcome).toBeDefined();
          expect(nextEn.pendingEvent?.resolvedOutcome?.narrative).toBeTruthy();
          expect(nextZh.pendingEvent?.resolvedOutcome?.narrative).not.toMatch(/[A-Za-z]{4,}/);
        }
      }
    }
  });

  it('evaluates and unlocks funny & legendary Singapore achievements idempotently', () => {
    const rng = createSeededRng(321);
    let state = createNewGame('malaysian', 'normal', 'Wei Jie', rng);

    state = {
      ...state,
      cash: 45,
      seenEventIds: [...state.seenEventIds, 'ev_kopi_order'],
      lifetimeStats: {
        ...state.lifetimeStats,
        totalRentPaid: 1550,
        totalEarnedWork: 240,
        hawkerMealsCount: 12,
        rentHikesSurvived: 1,
      },
    };

    const resEn = evaluateAchievements(state, 'en');
    const unlockedIds = resEn.newlyUnlocked.map((a) => a.id);
    expect(unlockedIds).toContain('first_1500_deposit');
    expect(unlockedIds).toContain('kopi_language_certified');
    expect(unlockedIds).toContain('survived_rental_increase');
    expect(unlockedIds).toContain('salary_in_salary_gone');
    expect(unlockedIds).toContain('hawker_stall_pr');
    expect(resEn.state.unlockedAchievements.length).toBe(resEn.newlyUnlocked.length);

    // Calling again should not duplicate already-unlocked achievements
    const secondPass = evaluateAchievements(resEn.state, 'en');
    expect(secondPass.newlyUnlocked.length).toBe(0);

    // Verify all achievements have Chinese localization without mixed long English tokens
    for (const ach of ACHIEVEMENTS) {
      const zhRes = evaluateAchievements(
        {
          ...createNewGame('indian_it', 'easy', 'Arjun', rng),
          unlockedAchievements: ACHIEVEMENTS.filter((a) => a.id !== ach.id).map((a) => a.id),
          cash: 20,
          debt: 0,
          housingId: 'private_studio',
          phase: 'ended',
          ending: {
            id: 'permanent_home',
            title: 'Home',
            subtitle: 'Home',
            badge: 'Home',
            isVictory: true,
            isEarlyGameOver: false,
            summary: 'Home',
            epilogue: 'Home',
            finalNetWorth: 8000,
            score: 10000,
          },
          stats: { ...state.stats, reputation: 80 },
          seenEventIds: ['ev_kopi_order', 'ev_toto_snowball'],
          npcs: Object.fromEntries(
            Object.entries(state.npcs).map(([id, npc]) => [id, { ...npc, relationship: 80 }])
          ),
          lifetimeStats: {
            ...state.lifetimeStats,
            totalRentPaid: 2000,
            totalEarnedWork: 500,
            totalEarnedTrading: 1200,
            totalDebtPaid: 1000,
            shiftsWorked: 15,
            hawkerMealsCount: 15,
            rentHikesSurvived: 1,
            visitedLocations: [
              'woodlands',
              'jurong_east',
              'clementi',
              'bugis',
              'orchard',
              'marina_bay',
            ],
          },
        },
        'zh'
      );
      expect(zhRes.newlyUnlocked.length).toBe(1);
      expect(zhRes.newlyUnlocked[0].title).not.toMatch(/[A-Za-z]{4,}/);
    }
  });

  it('enforces low-health shift block, high-stress pay penalty, and layoff events', () => {
    const rng = createSeededRng(404);
    let state = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    state = startJobInterview(state, 'job_retail_assistant', rng).state;
    state = resolveInterviewAnswer(state, 'opt_practical', () => 0.05);
    state = finalizeInterviewOffer(state, false, rng);
    state = { ...state, pendingInterview: null };
    expect(state.activeJob).not.toBeNull();

    // Low health (< 30) blocks working
    const sickState = { ...state, stats: { ...state.stats, health: 25 } };
    const sickShift = workJobShift(sickState, 'en');
    expect(sickShift.ok).toBe(false);

    // High stress (>= 85) cuts shift pay by 20%
    const normalShift = workJobShift(state, 'en');
    const burnoutShift = workJobShift(
      { ...state, stats: { ...state.stats, stress: 88 } },
      'en'
    );
    expect(normalShift.ok).toBe(true);
    expect(burnoutShift.ok).toBe(true);
    expect(burnoutShift.state.todayLedger.incomeWork).toBeLessThan(
      normalShift.state.todayLedger.incomeWork
    );

    // Restructuring severance fires player & grants $180
    const ev = GAME_EVENTS.find((e) => e.id === 'ev_company_restructuring')!;
    const withModal = { ...state, pendingEvent: buildEventModal(state, ev, 'en') };
    const laidOff = resolveEventChoice(withModal, 'accept_severance', 'en');
    expect(laidOff.activeJob).toBeNull();
    expect(laidOff.cash).toBe(state.cash + 180);
  });

  it('scales negative event frequency from easy to normal to hard difficulty', () => {
    const countNegativeRolls = (difficulty: 'easy' | 'normal' | 'hard') => {
      const rng = createSeededRng(777);
      const base = createNewGame('malaysian', difficulty, 'Wei Jie', createSeededRng(10));
      const testState = {
        ...base,
        day: 20,
        stats: { ...base.stats, stress: 70 },
        activeJob: {
          jobId: 'job_retail_assistant',
          daysWorked: 10,
          shiftsCompletedTotal: 10,
          salaryBonusPct: 0,
          workedToday: false,
          performanceScore: 70,
          salaryDelayedDays: 0,
          pendingDelayedPay: 0,
        },
      };
      let negCount = 0;
      for (let i = 0; i < 400; i++) {
        const picked = pickRandomEvent(testState, rng);
        if (picked?.isNegative) negCount++;
      }
      return negCount;
    };

    const easyNeg = countNegativeRolls('easy');
    const normalNeg = countNegativeRolls('normal');
    const hardNeg = countNegativeRolls('hard');

    expect(easyNeg).toBeLessThan(normalNeg);
    expect(normalNeg).toBeLessThan(hardNeg);
  });

  it('adds nightly electricity cost to bills when portable air-con is owned', () => {
    const rng = createSeededRng(12);
    const state = {
      ...createNewGame('malaysian', 'normal', 'Wei Jie', rng),
      cash: 1000,
    };
    const before = getDailyExpensesBreakdown(state);
    const bought = buyRoomGear(state, 'portable_aircon');
    expect(bought.ok).toBe(true);
    const after = getDailyExpensesBreakdown(bought.state);
    expect(after.bills).toBe(before.bills + 4);
  });

  it('records only victorious runs in Top 10 leaderboard sorted by score', () => {
    const store: Record<string, string> = {};
    const prevStorage = globalThis.localStorage;
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: {
        getItem: (k: string) => store[k] ?? null,
        setItem: (k: string, v: string) => {
          store[k] = v;
        },
        removeItem: (k: string) => {
          delete store[k];
        },
      },
    });

    try {
      const rng = createSeededRng(15);
      const base = createNewGame('malaysian', 'normal', 'Wei Jie', rng);

      // Non-victory run should be ignored
      const lossList = recordVictoryToLeaderboard({
        ...base,
        phase: 'ended',
        ending: {
          id: 'financial_disaster',
          title: 'Loss',
          subtitle: 'Loss',
          badge: 'Loss',
          isVictory: false,
          isEarlyGameOver: false,
          summary: 'Loss',
          epilogue: 'Loss',
          finalNetWorth: -500,
          score: 1000,
        },
      });
      expect(lossList.length).toBe(0);

      // Record 12 victorious runs with varying scores
      for (let i = 1; i <= 12; i++) {
        recordVictoryToLeaderboard({
          ...base,
          playerName: `Player ${i}`,
          phase: 'ended',
          ending: {
            id: 'stable_worker',
            title: 'Win',
            subtitle: 'Win',
            badge: 'Win',
            isVictory: true,
            isEarlyGameOver: false,
            summary: 'Win',
            epilogue: 'Win',
            finalNetWorth: 3000 + i * 100,
            score: 4000 + i * 250,
          },
        });
      }

      const top10 = loadLeaderboard();
      expect(top10.length).toBe(10);
      expect(top10[0].playerName).toBe('Player 12');
      expect(top10[0].score).toBe(7000);
      expect(top10[9].playerName).toBe('Player 3');
    } finally {
      Object.defineProperty(globalThis, 'localStorage', {
        configurable: true,
        value: prevStorage,
      });
    }
  });

  it('weights Day 40 score by difficulty and persona challenge multiplier', () => {
    const rng = createSeededRng(99);
    const easyExpat = {
      ...createNewGame('european_expat', 'easy', 'Lukas', rng),
      day: 40,
      cash: 3500,
      debt: 0,
    };
    const hardFilipino = {
      ...createNewGame('filipino_service', 'hard', 'Clarissa', rng),
      day: 40,
      cash: 3500,
      debt: 0,
      stats: { ...easyExpat.stats },
      housingId: easyExpat.housingId,
      npcs: easyExpat.npcs,
    };

    const easyScore = evaluateDay40Ending(easyExpat, 'en').score;
    const hardScore = evaluateDay40Ending(hardFilipino, 'en').score;
    expect(hardScore).toBeGreaterThan(easyScore);
  });

  it('blocks travel and market trading during pandemic/transit restriction days and clears after N days', () => {
    const rng = createSeededRng(505);
    let state = createNewGame('local_grad', 'normal', 'Ryan', rng);

    const ev = GAME_EVENTS.find((e) => e.id === 'ev_pandemic_circuit_breaker')!;
    const withModal = { ...state, pendingEvent: buildEventModal(state, ev, 'en') };
    state = resolveEventChoice(withModal, 'comply_stock_up', 'en');
    state = { ...state, pendingEvent: null };

    expect(state.tradeBlockedDays).toBe(3);
    expect(state.travelBlockedDays).toBe(2);

    const blockedTravel = travelToLocation(state, 'orchard', 'en');
    expect(blockedTravel.ok).toBe(false);

    const blockedBuy = buyMarketItem(state, 'phone_accessories', 1, 'en');
    expect(blockedBuy.ok).toBe(false);

    // Advance 2 days: travel restriction clears, trade restriction still has 1 day left
    state = advanceToNextDay(state, () => 0.99, 'en');
    state = advanceToNextDay(state, () => 0.99, 'en');
    expect(state.travelBlockedDays).toBe(0);
    expect(state.tradeBlockedDays).toBe(1);

    const openTravel = travelToLocation(state, 'orchard', 'en');
    expect(openTravel.ok).toBe(true);
    expect(buyMarketItem(openTravel.state, 'phone_accessories', 1, 'en').ok).toBe(false);

    // Advance 1 more day: trade restriction clears
    state = advanceToNextDay(openTravel.state, () => 0.99, 'en');
    expect(state.tradeBlockedDays).toBe(0);
  });

  it('applies overnight market bubble surge and flash crash shocks across all districts', () => {
    const rng = createSeededRng(606);
    const base = createNewGame('european_expat', 'normal', 'Lukas', rng);
    const beforeCollectible = base.marketsByLocation.orchard.collectibles.sellPrice;
    const beforeElec = base.marketsByLocation.bugis.secondhand_electronics.sellPrice;

    const surgeEv = GAME_EVENTS.find((e) => e.id === 'ev_market_bubble_surge')!;
    const surged = resolveEventChoice(
      { ...base, pendingEvent: buildEventModal(base, surgeEv, 'en') },
      'ride_bubble_today',
      'en'
    );
    expect(surged.marketsByLocation.orchard.collectibles.sellPrice).toBeGreaterThan(
      beforeCollectible
    );
    expect(surged.marketsByLocation.orchard.collectibles.priceTrend).toBe('up');

    const crashEv = GAME_EVENTS.find((e) => e.id === 'ev_market_overnight_crash')!;
    const crashed = resolveEventChoice(
      { ...base, pendingEvent: buildEventModal(base, crashEv, 'en') },
      'absorb_market_crash',
      'en'
    );
    expect(crashed.marketsByLocation.bugis.secondhand_electronics.sellPrice).toBeLessThan(
      beforeElec
    );
    expect(crashed.marketsByLocation.bugis.secondhand_electronics.priceTrend).toBe('down');
  });

  it('enforces per-district daily sell caps and delivers NPC market rumors at high closeness', () => {
    const rng = createSeededRng(707);
    let state = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    state = {
      ...state,
      inventory: {
        phone_accessories: { itemId: 'phone_accessories', quantity: 10, avgBuyPrice: 20 },
      },
    };
    const cap = state.marketsByLocation[state.currentLocation].phone_accessories.sellCap ?? 5;
    const overCapSell = sellMarketItem(state, 'phone_accessories', cap + 1, 'en');
    expect(overCapSell.ok).toBe(false);

    const validSell = sellMarketItem(state, 'phone_accessories', cap, 'en');
    expect(validSell.ok).toBe(true);
    expect(sellMarketItem(validSell.state, 'phone_accessories', 1, 'en').ok).toBe(false);

    // High-closeness NPC shares a Hot! market tip
    const uncleState = {
      ...state,
      currentLocation: 'geylang' as const,
      npcs: {
        ...state.npcs,
        uncle_tan: { ...state.npcs.uncle_tan, relationship: 65 },
      },
    };
    const chat = meetNpc(uncleState, 'uncle_tan', false, 'en');
    expect(chat.ok).toBe(true);
    expect(chat.quote).toContain('Market Tip:');
  });
});
