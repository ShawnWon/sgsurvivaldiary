import { describe, expect, it } from 'vitest';
import { CHARACTER_LIST } from '../../data/characters';
import { LOCATION_LIST } from '../../data/locations';
import { MARKET_ITEMS } from '../../data/items';
import { ACHIEVEMENTS } from '../../data/achievements';
import { GAME_EVENTS } from '../../data/events';
import { JOBS_BY_ID } from '../../data/jobs';
import { evaluateAchievements } from '../achievementEngine';
import {
  calculateNetWorth,
  depositToBank,
  getDailyExpensesBreakdown,
  getEffectiveBuyPrice,
  getEffectiveSellPrice,
  repayDebt,
  withdrawFromBank,
} from '../economyEngine';
import { evaluateDay40Ending } from '../endingEngine';
import { askNpcFavor, buildEventModal, evaluateNpcUnlocks, meetNpc, pickRandomEvent, resolveEventChoice } from '../eventEngine';
import { advanceToNextDay, createNewGame, upgradeHousing } from '../gameController';
import { buyMarketItem, buyRoomGear, computeBulkTradingRaidChance, sellMarketItem } from '../inventoryEngine';
import {
  buildIllegalWorkEnding,
  checkJobEligibility,
  finalizeInterviewOffer,
  resolveInterviewAnswer,
  startJobInterview,
  workJobShift,
} from '../jobEngine';
import { helpMysteryUncle, ignoreMysteryUncle, performLocationAction, resolveStreetEncounterChoice, travelToLocation } from '../locationEngine';
import {
  buildLeaderboardEntry,
  loadLeaderboard,
  recordVictoryToLeaderboard,
} from '../saveSystem';
import {
  fetchLeaderboardPage,
  fetchRemoteLeaderboard,
  findBestRankByEntryIds,
  findPlayerBestRankOffset,
  submitVictoryToRemoteLeaderboard,
} from '../supabaseLeaderboard';
import { generateSessionId, syncSessionToSupabase } from '../supabaseSessions';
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

  it('warns Student Pass holders on full-time roles and can evict them if caught on shift', () => {
    const rng = createSeededRng(7);
    let student = createNewGame('intl_student', 'normal', 'Lin Xuan', rng);
    const devJob = JOBS_BY_ID['job_software_dev'];
    const designJob = JOBS_BY_ID['job_freelance_designer'];
    const crewJob = JOBS_BY_ID['job_restaurant_crew'];

    const devElig = checkJobEligibility({ ...student, stats: { ...student.stats, skills: 70, reputation: 50 } }, devJob);
    expect(devElig.eligible).toBe(true);
    expect(devElig.warning).toBeTruthy();
    expect(checkJobEligibility(student, crewJob).eligible).toBe(true);
    expect(checkJobEligibility(student, designJob).eligible).toBe(true);

    student = { ...student, stats: { ...student.stats, skills: 70, reputation: 50 } };
    student = startJobInterview(student, 'job_software_dev', rng).state;
    student = resolveInterviewAnswer(student, 'opt_practical', () => 0.05);
    student = finalizeInterviewOffer(student, false, rng);
    student = { ...student, pendingInterview: null };

    expect(workJobShift(student, 'en', () => 0.5).state.phase).toBe('playing');
    // 1st catch: warning, lose job, -25 reputation, still playing
    const firstCatch = workJobShift(student, 'en', () => 0.02);
    expect(firstCatch.state.phase).toBe('playing');
    expect(firstCatch.state.activeJob).toBeNull();
    expect(firstCatch.state.studentFullTimeWarnings).toBe(1);
    expect(firstCatch.state.stats.reputation).toBe(student.stats.reputation - 50);

    // 2nd catch: immediate pass revocation & eviction
    const rehired = { ...firstCatch.state, activeJob: student.activeJob };
    const secondCatch = workJobShift(rehired, 'en', () => 0.02);
    expect(secondCatch.state.phase).toBe('ended');
    expect(secondCatch.state.ending?.isEarlyGameOver).toBe(true);
    expect(secondCatch.state.ending?.isVictory).toBe(false);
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

    // Meet Muthu in Little India (unlock first)
    state = { ...state, npcs: { ...state.npcs, muthu: { ...state.npcs.muthu, unlocked: true } } };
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
    const rng = createSeededRng(2027);
    let state = createNewGame('indian_it', 'normal', 'Arjun', rng);

    // Land a Software Engineer role on Day 1
    state = startJobInterview(state, 'job_software_dev', rng).state;
    state = resolveInterviewAnswer(state, 'opt_practical', () => 0.05);
    state = finalizeInterviewOffer(state, false, rng);
    state = { ...state, pendingInterview: null };

    for (let d = 1; d <= 40 && state.phase === 'playing'; d++) {
      // Resolve morning event(s) if any
      while (state.pendingEvent) {
        const usable = state.pendingEvent.choices.find((c) => !c.disabled) ?? state.pendingEvent.choices[0];
        state = resolveEventChoice(state, usable.id);
        const [nextQueued, ...restQueued] = state.queuedEvents ?? [];
        state = { ...state, pendingEvent: nextQueued ?? null, queuedEvents: restQueued };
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

      // Re-interview if laid off so EP stays valid
      if (!state.activeJob && state.timeRemaining >= 2) {
        const iv = startJobInterview(state, 'job_software_dev', rng);
        if (iv.ok) {
          state = resolveInterviewAnswer(iv.state, 'opt_practical', () => 0.05);
          state = finalizeInterviewOffer(state, false, rng);
          state = { ...state, pendingInterview: null };
        }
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
      base.npcs[npcId] = { ...base.npcs[npcId], relationship: 70, unlocked: true };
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
    expect(personaEvents.length).toBe(64);

    for (const char of CHARACTER_LIST) {
      const ownEvents = personaEvents.filter((ev) =>
        ev.allowedCharacters?.includes(char.id)
      );
      expect(ownEvents.length).toBeGreaterThanOrEqual(5);

      const baseState = createNewGame(char.id, 'normal', undefined, createSeededRng(17));
      const state = {
        ...baseState,
        cash: 1000,
        stats: {
          ...baseState.stats,
          health: 90,
          energy: 90,
          stress: 10,
          happiness: 90,
          skills: 90,
          reputation: 90,
        },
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
          if (nextEn.phase === 'ended') {
            expect(nextEn.ending).toBeDefined();
            expect(nextZh.ending).toBeDefined();
            continue;
          }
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
      day: 12,
      cash: 45,
      seenEventIds: [...state.seenEventIds, 'ev_kopi_order'],
      npcs: {
        ...state.npcs,
        uncle_tan: { ...state.npcs.uncle_tan, relationship: 68 },
      },
      lifetimeStats: {
        ...state.lifetimeStats,
        totalRentPaid: 1550,
        totalEarnedWork: 1600,
        hawkerMealsCount: 25,
        rentHikesSurvived: 2,
      },
    };

    const resEn = evaluateAchievements(state, 'en');
    const unlockedIds = resEn.newlyUnlocked.map((a) => a.id);
    expect(unlockedIds).toContain('kopi_language_certified');
    expect(unlockedIds).toContain('survived_rental_increase');
    expect(unlockedIds).toContain('salary_in_salary_gone');
    expect(unlockedIds).not.toContain('hawker_stall_pr');
    expect(resEn.state.unlockedAchievements.length).toBe(resEn.newlyUnlocked.length);

    // hawker_stall_pr is a final achievement requiring all 40 days on hawker meals
    const hawker40Res = evaluateAchievements(
      {
        ...resEn.state,
        phase: 'ended',
        day: 40,
        ending: evaluateDay40Ending({ ...resEn.state, cash: 5000, debt: 0 }, 'en'),
        lifetimeStats: { ...resEn.state.lifetimeStats, hawkerMealsCount: 40 },
      },
      'en'
    );
    expect(hawker40Res.newlyUnlocked.map((a) => a.id)).toContain('hawker_stall_pr');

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
            finalNetWorth: ach.id === 'capital_30k_tycoon' ? 45000 : 120000,
            score: 10000,
          },
          day: 15,
          stats: { ...state.stats, reputation: 88 },
          seenEventIds: ['ev_kopi_order', 'ev_toto_snowball'],
          npcs: Object.fromEntries(
            Object.entries(state.npcs).map(([id, npc]) => [id, { ...npc, relationship: 82 }])
          ),
          lifetimeStats: {
            ...state.lifetimeStats,
            totalRentPaid: 2000,
            totalEarnedWork: 1800,
            totalEarnedTrading: 4800,
            totalDebtPaid: 1000,
            shiftsWorked: 26,
            hawkerMealsCount: 40,
            privateStudioDays: 21,
            rentHikesSurvived: 2,
            visitedLocations: [
              'woodlands',
              'jurong_east',
              'clementi',
              'bugis',
              'orchard',
              'marina_bay',
              'tampines',
              'paya_lebar',
              'chinatown',
              'little_india',
            ],
          },
        },
        'zh'
      );
      if (
        ach.id === 'full_duty_hero' ||
        ach.id === 'zero_duty_hero' ||
        ach.id === 'best_student_ever' ||
        ach.id === 'worst_student_survivor' ||
        ach.id === 'lone_wolf_survivor' ||
        ach.id === 'beyond_the_ceiling' ||
        ach.id === 'dr_wei_endorsed' ||
        ach.id === 'minister_tan_endorsed' ||
        ach.id === 'zen_master_lion_city' ||
        ach.id === 'marina_barrage_marathoner' ||
        ach.id === 'east_side_best_side' ||
        ach.id === 'free_aircon_scholar' ||
        ach.id === 'mom_favourite_visitor' ||
        ach.id === 'marina_bay_high_roller' ||
        ach.id === 'geylang_night_owl' ||
        ach.id === 'peoples_park_reflexology_vip' ||
        ach.id === 'homebody_survivor' ||
        ach.id === 'broke_but_alive' ||
        ach.id === 'no_market_purist' ||
        ach.id === 'causeway_ironman' ||
        ach.id === 'unbothered_legend' ||
        ach.id === 'burnout_finisher' ||
        ach.id === 'room_gear_hoarder' ||
        ach.id === 'filial_remitter' ||
        ach.id === 'orchard_window_shopper' ||
        ach.id === 'little_india_tekka_regular' ||
        ach.id === 'bugis_bargain_hunter' ||
        ach.id === 'west_side_best_side' ||
        ach.id === 'woodlands_causeway_gatekeeper' ||
        ach.id === 'grab_whale' ||
        ach.id === 'atas_foodie' ||
        ach.id === 'job_hopper' ||
        ach.id === 'still_in_debt_survivor' ||
        ach.id === 'professional_napper' ||
        ach.id === 'void_deck_chess_grandmaster'
      ) {
        continue;
      }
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
      for (let i = 0; i < 1200; i++) {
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

  it('fires non-Singaporean players after 3 missed shifts, penalizes future interviews, and revokes pass after 3 days unemployed', () => {
    const rng = createSeededRng(808);
    let state = createNewGame('malaysian', 'normal', 'Wei Jie', rng);

    // Land a job on Day 1
    state = startJobInterview(state, 'job_retail_assistant', rng).state;
    state = resolveInterviewAnswer(state, 'opt_practical', () => 0.05);
    state = finalizeInterviewOffer(state, false, rng);
    state = { ...state, pendingInterview: null };
    expect(state.activeJob).not.toBeNull();

    // Skip 3 consecutive shifts -> fired on Day 3 night
    state = advanceToNextDay(state, () => 0.99, 'en');
    expect(state.activeJob?.missedShiftsStreak).toBe(1);
    state = advanceToNextDay(state, () => 0.99, 'en');
    expect(state.activeJob?.missedShiftsStreak).toBe(2);
    state = advanceToNextDay(state, () => 0.99, 'en');
    expect(state.activeJob).toBeNull();
    expect(state.firedCount).toBe(1);
    expect(state.unemployedDaysStreak).toBe(1);

    // Firing penalty reduces interview pass chance on subsequent applications
    const cleanInterview = startJobInterview(
      { ...state, firedCount: 0, timeRemaining: 6, stats: { ...state.stats, energy: 80, reputation: 60 } },
      'job_retail_assistant',
      rng
    ).state;
    const firedTwiceInterview = startJobInterview(
      { ...state, firedCount: 2, timeRemaining: 6, stats: { ...state.stats, energy: 80, reputation: 60 } },
      'job_retail_assistant',
      rng
    ).state;
    expect(resolveInterviewAnswer(cleanInterview, 'opt_confident', () => 0.86).pendingInterview?.passed).toBe(true);
    expect(resolveInterviewAnswer(firedTwiceInterview, 'opt_confident', () => 0.86).pendingInterview?.passed).toBe(false);

    // Stay unemployed 2 more days (total 3 consecutive days) -> Work Pass revoked game over
    state = advanceToNextDay(state, () => 0.99, 'en');
    state = advanceToNextDay(state, () => 0.99, 'en');
    expect(state.phase).toBe('ended');
    expect(state.ending?.isEarlyGameOver).toBe(true);
    expect(state.ending?.isVictory).toBe(false);
  });

  it('warns non-citizens on delivery rider roles and can evict them if caught on shift', () => {
    const rng = createSeededRng(909);
    let state = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    const riderJob = JOBS_BY_ID.job_delivery_worker;
    const elig = checkJobEligibility(state, riderJob, 'en');
    expect(elig.eligible).toBe(true);
    expect(elig.warning).toBeTruthy();

    state = startJobInterview(state, 'job_delivery_worker', rng).state;
    state = resolveInterviewAnswer(state, 'opt_practical', () => 0.05);
    state = finalizeInterviewOffer(state, false, rng);
    state = { ...state, pendingInterview: null };

    // Safe roll (0.5 >= 0.08) works normally
    const safeShift = workJobShift(state, 'en', () => 0.5);
    expect(safeShift.ok).toBe(true);
    expect(safeShift.state.phase).toBe('playing');

    // Unlucky roll (0.02 < 0.08) gets caught and evicted
    const caughtShift = workJobShift(state, 'en', () => 0.02);
    expect(caughtShift.state.phase).toBe('ended');
    expect(caughtShift.state.ending?.isEarlyGameOver).toBe(true);
    expect(caughtShift.state.ending?.isVictory).toBe(false);
  });

  it('filters hawker cai fan events strictly to players with hawker daily meal tier', () => {
    const rng = createSeededRng(1212);
    const hawkerState = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    expect(hawkerState.lifestyle.meal).toBe('hawker');

    const restaurantState = {
      ...hawkerState,
      lifestyle: { ...hawkerState.lifestyle, meal: 'restaurant' as const },
    };

    let hawkerOnlyCount = 0;
    for (let i = 0; i < 200; i++) {
      const pickedRest = pickRandomEvent(restaurantState, rng);
      expect(pickedRest?.requireMeal).not.toBe('hawker');
      const pickedHawk = pickRandomEvent(hawkerState, rng);
      if (pickedHawk?.requireMeal === 'hawker') hawkerOnlyCount++;
    }
    expect(hawkerOnlyCount).toBeGreaterThan(0);
  });

  it('filters Shared Bunk Room events strictly to players in shared_room housing', () => {
    const rng = createSeededRng(1313);
    const bunkState = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    expect(bunkState.housingId).toBe('shared_room');

    const condoState = {
      ...bunkState,
      housingId: 'shared_condo' as const,
    };

    let bunkOnlyCount = 0;
    for (let i = 0; i < 200; i++) {
      const pickedCondo = pickRandomEvent(condoState, rng);
      expect(pickedCondo?.requireHousing).not.toBe('shared_room');
      const pickedBunk = pickRandomEvent(bunkState, rng);
      if (pickedBunk?.requireHousing === 'shared_room') bunkOnlyCount++;
    }
    expect(bunkOnlyCount).toBeGreaterThan(0);
  });

  it('filters other meal and housing tier events strictly to matching players', () => {
    const rng = createSeededRng(2026);
    const base = createNewGame('malaysian', 'normal', 'Wei Jie', rng);

    const restState = {
      ...base,
      lifestyle: { ...base.lifestyle, meal: 'restaurant' as const },
      housingId: 'private_studio' as const,
    };
    const foodCourtState = {
      ...base,
      lifestyle: { ...base.lifestyle, meal: 'food_court' as const },
      housingId: 'small_hdb' as const,
    };

    let sawPrivateStudio = false;
    let sawRestaurant = false;
    let sawSmallHdb = false;
    let sawFoodCourt = false;

    for (let i = 0; i < 1200; i++) {
      const pRest = pickRandomEvent(restState, rng);
      expect(pRest?.requireHousing).not.toBe('small_hdb');
      expect(pRest?.requireMeal).not.toBe('food_court');
      if (pRest?.requireHousing === 'private_studio') sawPrivateStudio = true;
      if (pRest?.requireMeal === 'restaurant') sawRestaurant = true;

      const pFc = pickRandomEvent(foodCourtState, rng);
      expect(pFc?.requireHousing).not.toBe('private_studio');
      expect(pFc?.requireMeal).not.toBe('restaurant');
      if (pFc?.requireHousing === 'small_hdb') sawSmallHdb = true;
      if (pFc?.requireMeal === 'food_court') sawFoodCourt = true;
    }

    expect(sawPrivateStudio).toBe(true);
    expect(sawRestaurant).toBe(true);
    expect(sawSmallHdb).toBe(true);
    expect(sawFoodCourt).toBe(true);
  });

  it('shows Singlish slang events to non-Singaporean characters and excludes local_grad', () => {
    const rng = createSeededRng(777);
    const expatState = createNewGame('european_expat', 'normal', 'Liam', rng);
    const localState = createNewGame('local_grad', 'normal', 'Jason', rng);

    const singlishIds = new Set([
      'ev_singlish_walao_sotong',
      'ev_singlish_kopi_code',
      'ev_singlish_can_or_not',
    ]);

    let sawSinglishForExpat = false;
    for (let i = 0; i < 600; i++) {
      const pickedLocal = pickRandomEvent(localState, rng);
      expect(singlishIds.has(pickedLocal?.id ?? '')).toBe(false);

      const pickedExpat = pickRandomEvent(expatState, rng);
      if (pickedExpat && singlishIds.has(pickedExpat.id)) {
        sawSinglishForExpat = true;
      }
    }
    expect(sawSinglishForExpat).toBe(true);
  });

  it('filters missed last MRT/bus OT event strictly to employed mrt_bus commuters', () => {
    const rng = createSeededRng(999);
    const base = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    const mrtEmployed = {
      ...base,
      activeJob: {
        jobId: 'fnb_crew',
        daysWorked: 2,
        shiftsCompletedTotal: 2,
        salaryBonusPct: 0,
        workedToday: false,
        performanceScore: 70,
        salaryDelayedDays: 0,
        pendingDelayedPay: 0,
      },
      lifestyle: { ...base.lifestyle, transport: 'mrt_bus' as const },
    };
    const grabEmployed = {
      ...mrtEmployed,
      lifestyle: { ...base.lifestyle, transport: 'grab_taxi' as const },
    };

    let sawMissedMrt = false;
    for (let i = 0; i < 600; i++) {
      const pickedGrab = pickRandomEvent(grabEmployed, rng);
      expect(pickedGrab?.id).not.toBe('ev_missed_last_mrt_ot');

      const pickedMrt = pickRandomEvent(mrtEmployed, rng);
      if (pickedMrt?.id === 'ev_missed_last_mrt_ot') sawMissedMrt = true;
    }
    expect(sawMissedMrt).toBe(true);
  });

  it('handles company restructure layoff event by clearing activeJob and granting severance', () => {
    const rng = createSeededRng(4242);
    const base = createNewGame('indian_it', 'normal', 'Arjun', rng);
    const employed = {
      ...base,
      day: 10,
      cash: 100,
      activeJob: {
        jobId: 'it_support',
        daysWorked: 5,
        shiftsCompletedTotal: 5,
        salaryBonusPct: 0,
        workedToday: false,
        performanceScore: 80,
        salaryDelayedDays: 0,
        pendingDelayedPay: 0,
      },
    };
    const ev = GAME_EVENTS.find((e) => e.id === 'ev_company_restructure_layoff')!;
    expect(ev).toBeDefined();

    const withModal = {
      ...employed,
      pendingEvent: buildEventModal(employed, ev, 'en'),
    };
    const resolved = resolveEventChoice(withModal, 'accept_severance_package', 'en');
    expect(resolved.activeJob).toBeNull();
    expect(resolved.cash).toBe(260);
  });

  it('scales bulk trading raid risk by trade amount and cash (capped at 20%) and fines all cash', () => {
    const rng = createSeededRng(3300);
    const base = createNewGame('local_grad', 'normal', 'Jason', rng);

    const noTradeChance = computeBulkTradingRaidChance(base);
    expect(noTradeChance).toBe(0);

    const belowThresholdHighCash = {
      ...base,
      cash: 10000,
      lifetimeStats: {
        ...base.lifetimeStats,
        totalTradingSpent: 4000,
        totalEarnedTrading: 3999,
      },
    };
    expect(computeBulkTradingRaidChance(belowThresholdHighCash)).toBe(0);

    const lowTrade = {
      ...base,
      cash: 200,
      lifetimeStats: {
        ...base.lifetimeStats,
        totalTradingSpent: 4200,
        totalEarnedTrading: 4200,
      },
    };
    const medTrade = {
      ...lowTrade,
      cash: 1200,
      lifetimeStats: {
        ...lowTrade.lifetimeStats,
        totalTradingSpent: 6000,
        totalEarnedTrading: 6500,
      },
    };
    const whaleTrade = {
      ...medTrade,
      cash: 9000,
      lifetimeStats: {
        ...medTrade.lifetimeStats,
        totalTradingSpent: 20000,
        totalEarnedTrading: 25000,
      },
    };

    const lowChance = computeBulkTradingRaidChance(lowTrade);
    const medChance = computeBulkTradingRaidChance(medTrade);
    const whaleChance = computeBulkTradingRaidChance(whaleTrade);

    expect(lowChance).toBeGreaterThan(0);
    expect(medChance).toBeGreaterThan(lowChance);
    expect(whaleChance).toBe(0.2);

    // After a raid at 45000, small additional trades (< 8000) won't re-trigger
    const postRaidSmallTrade = {
      ...whaleTrade,
      lastBulkRaidTradeVolume: 45000,
      lifetimeStats: {
        ...whaleTrade.lifetimeStats,
        totalTradingSpent: 23000,
        totalEarnedTrading: 26000, // +4000 since last raid
      },
    };
    expect(computeBulkTradingRaidChance(postRaidSmallTrade)).toBe(0);

    // Another huge trade (+8500 since last raid) re-enables raid chance
    const postRaidHugeTrade = {
      ...postRaidSmallTrade,
      lifetimeStats: {
        ...postRaidSmallTrade.lifetimeStats,
        totalTradingSpent: 25500,
        totalEarnedTrading: 28000, // +8500 since last raid
      },
    };
    expect(computeBulkTradingRaidChance(postRaidHugeTrade)).toBeGreaterThan(0);

    const raidEv = GAME_EVENTS.find((e) => e.id === 'ev_bulk_trading_raid')!;
    expect(raidEv).toBeDefined();
    const withModal = {
      ...whaleTrade,
      bankSavings: 500,
      pendingEvent: buildEventModal(whaleTrade, raidEv, 'en'),
    };
    const fined = resolveEventChoice(withModal, 'forfeit_all_cash', 'en');
    expect(fined.cash).toBe(0);
    expect(fined.bankSavings).toBe(500);
  });

  it('triggers Marina Bay casino loss event only in marina_bay and deducts 1/3, 1/2, or all cash', () => {
    const rng = createSeededRng(8888);
    const base = createNewGame('local_grad', 'normal', 'Jason', rng);
    const orchardState = { ...base, currentLocation: 'orchard' as const, cash: 600 };
    const mbState = { ...base, currentLocation: 'marina_bay' as const, cash: 600 };

    let sawCasinoInMb = false;
    for (let i = 0; i < 800; i++) {
      const pOrchard = pickRandomEvent(orchardState, rng);
      expect(pOrchard?.id).not.toBe('ev_marina_bay_casino_loss');
      const pMb = pickRandomEvent(mbState, rng);
      if (pMb?.id === 'ev_marina_bay_casino_loss') sawCasinoInMb = true;
    }
    expect(sawCasinoInMb).toBe(true);

    const casinoEv = GAME_EVENTS.find((e) => e.id === 'ev_marina_bay_casino_loss')!;
    expect(casinoEv.choices).toHaveLength(2);
    const modalState = { ...mbState, pendingEvent: buildEventModal(mbState, casinoEv, 'en') };

    const remainingCash = resolveEventChoice(modalState, 'roll_casino_dice', 'en').cash;
    expect([660, 540, 300, 1200]).toContain(remainingCash);

    const walkedAway = resolveEventChoice(modalState, 'walk_away_casino', 'en');
    expect(walkedAway.cash).toBe(600);
  });

  it('triggers Geylang street lamp event strictly in geylang', () => {
    const rng = createSeededRng(5150);
    const base = createNewGame('local_grad', 'normal', 'Jason', rng);
    const bugisState = { ...base, currentLocation: 'bugis' as const, cash: 200 };
    const geylangState = { ...base, currentLocation: 'geylang' as const, cash: 200 };

    let sawGeylangEvent = false;
    for (let i = 0; i < 600; i++) {
      const pBugis = pickRandomEvent(bugisState, rng);
      expect(pBugis?.id).not.toBe('ev_geylang_street_lamp');
      const pGeylang = pickRandomEvent(geylangState, rng);
      if (pGeylang?.id === 'ev_geylang_street_lamp') sawGeylangEvent = true;
    }
    expect(sawGeylangEvent).toBe(true);
  });

  it("triggers People's Park foot massage event strictly in chinatown", () => {
    const rng = createSeededRng(6161);
    const base = createNewGame('local_grad', 'normal', 'Jason', rng);
    const orchardState = { ...base, currentLocation: 'orchard' as const, cash: 100 };
    const chinatownState = { ...base, currentLocation: 'chinatown' as const, cash: 100 };

    let sawChinatownEvent = false;
    for (let i = 0; i < 600; i++) {
      const pOrchard = pickRandomEvent(orchardState, rng);
      expect(pOrchard?.id).not.toBe('ev_chinatown_peoples_park_massage');
      const pChinatown = pickRandomEvent(chinatownState, rng);
      if (pChinatown?.id === 'ev_chinatown_peoples_park_massage') sawChinatownEvent = true;
    }
    expect(sawChinatownEvent).toBe(true);
  });

  it('triggers Orchard skincare ambush event strictly in orchard', () => {
    const rng = createSeededRng(7171);
    const base = createNewGame('local_grad', 'normal', 'Jason', rng);
    const bugisState = { ...base, currentLocation: 'bugis' as const, cash: 100 };
    const orchardState = { ...base, currentLocation: 'orchard' as const, cash: 100 };

    let sawOrchardEvent = false;
    for (let i = 0; i < 600; i++) {
      const pBugis = pickRandomEvent(bugisState, rng);
      expect(pBugis?.id).not.toBe('ev_orchard_skincare_ambush');
      const pOrchard = pickRandomEvent(orchardState, rng);
      if (pOrchard?.id === 'ev_orchard_skincare_ambush') sawOrchardEvent = true;
    }
    expect(sawOrchardEvent).toBe(true);
  });

  it('triggers Bugis Street earbuds haggle event strictly in bugis', () => {
    const rng = createSeededRng(8181);
    const base = createNewGame('local_grad', 'normal', 'Jason', rng);
    const orchardState = { ...base, currentLocation: 'orchard' as const, cash: 100 };
    const bugisState = { ...base, currentLocation: 'bugis' as const, cash: 100 };

    let sawBugisEvent = false;
    for (let i = 0; i < 600; i++) {
      const pOrchard = pickRandomEvent(orchardState, rng);
      expect(pOrchard?.id).not.toBe('ev_bugis_street_earbuds_haggle');
      const pBugis = pickRandomEvent(bugisState, rng);
      if (pBugis?.id === 'ev_bugis_street_earbuds_haggle') sawBugisEvent = true;
    }
    expect(sawBugisEvent).toBe(true);
  });

  it('reads and writes leaderboard entries via Supabase PostgREST API with graceful fallback', async () => {
    const config = {
      url: 'https://demo.supabase.co',
      anonKey: 'anon-key-123',
      table: 'leaderboard',
    };

    const calls: Array<{ url: string; method: string; body?: string }> = [];
    const mockFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = init?.method ?? 'GET';
      calls.push({ url, method, body: typeof init?.body === 'string' ? init.body : undefined });

      if (method === 'POST') {
        return new Response(null, { status: 201 });
      }
      return new Response(
        JSON.stringify([
          {
            id: 'run_1',
            player_name: 'Mei',
            character_id: 'malaysian',
            difficulty: 'normal',
            ending_id: 'stable_worker',
            score: 3500,
            final_net_worth: 4200,
            achieved_at: '2026-12-07T14:00:00.000Z',
          },
        ]),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }) as typeof fetch;

    const ok = await submitVictoryToRemoteLeaderboard(
      {
        id: 'run_1',
        playerName: 'Mei',
        characterId: 'malaysian',
        difficulty: 'normal',
        endingId: 'stable_worker',
        score: 3500,
        finalNetWorth: 4200,
        achievedAt: '2026-12-07T14:00:00.000Z',
      },
      mockFetch,
      config
    );
    expect(ok).toBe(true);
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url).toBe('https://demo.supabase.co/rest/v1/leaderboard');
    expect(JSON.parse(calls[0].body!).player_name).toBe('Mei');

    const rows = await fetchRemoteLeaderboard(10, mockFetch, config);
    expect(rows).toHaveLength(1);
    expect(rows![0].playerName).toBe('Mei');
    expect(rows![0].finalNetWorth).toBe(4200);

    // Falls back to null/false when unconfigured
    expect(await fetchRemoteLeaderboard(10, mockFetch, null)).toBeNull();
    expect(
      await submitVictoryToRemoteLeaderboard(rows![0], mockFetch, null)
    ).toBe(false);
  });

  it('unlocks hidden NPC Jiahao after 3 consecutive Full-Stack Software Engineer shifts', () => {
    const rng = createSeededRng(2027);
    let state = createNewGame('local_grad', 'normal', 'Jason', rng);
    expect(state.npcs.jiahao?.unlocked).toBe(false);

    state = {
      ...state,
      cash: 500,
      stats: { ...state.stats, energy: 100, skills: 80, reputation: 60 },
      activeJob: {
        jobId: 'job_software_dev',
        daysWorked: 0,
        shiftsCompletedTotal: 0,
        salaryBonusPct: 0,
        workedToday: false,
        performanceScore: 70,
        salaryDelayedDays: 0,
        pendingDelayedPay: 0,
        consecutiveShifts: 0,
      },
    };

    // Day 1 shift -> consecutive 1
    let res = workJobShift(state, 'en', rng);
    expect(res.ok).toBe(true);
    expect(res.state.pendingEvent).toBeNull();
    expect(res.state.activeJob?.consecutiveShifts).toBe(1);

    // Day 2 shift -> consecutive 2
    // Days 2..5 shifts -> consecutive 2..5 do not trigger yet
    for (let day = 2; day <= 5; day++) {
      state = {
        ...res.state,
        day,
        timeRemaining: 12,
        stats: { ...res.state.stats, energy: 100, skills: 70 },
        activeJob: { ...res.state.activeJob!, workedToday: false },
      };
      res = workJobShift(state, 'en', rng);
      expect(res.ok).toBe(true);
      expect(res.state.pendingEvent).toBeNull();
      expect(res.state.activeJob?.consecutiveShifts).toBe(day);
    }

    // Day 6 shift with skills > 80 -> consecutive 6 triggers ev_jiahao_unexpected_friendship
    state = {
      ...res.state,
      day: 6,
      timeRemaining: 12,
      stats: { ...res.state.stats, energy: 100, skills: 85 },
      activeJob: { ...res.state.activeJob!, workedToday: false },
    };
    res = workJobShift(state, 'en', rng);
    expect(res.ok).toBe(true);
    expect(res.state.pendingEvent?.eventId).toBe('ev_jiahao_unexpected_friendship');

    const unlocked = resolveEventChoice(res.state, 'share_milo_and_debug', 'en');
    expect(unlocked.npcs.jiahao?.unlocked).toBe(true);
    // local_grad has npcBondMultiplier: 1.25 -> +10 * 1.25 = +13 (35 + 13 = 48)
    expect(unlocked.npcs.jiahao?.relationship).toBe(48);
  });

  it('triggers S Pass / Work Permit to EP upgrade once when skills and reputation reach threshold', () => {
    const rng = createSeededRng(9090);
    const base = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    const jobState = {
      jobId: 'admin_assistant',
      daysWorked: 5,
      shiftsCompletedTotal: 5,
      salaryBonusPct: 0,
      workedToday: false,
      performanceScore: 80,
      salaryDelayedDays: 0,
      pendingDelayedPay: 0,
    };

    const lowSkillState = {
      ...base,
      day: 12,
      activeJob: jobState,
      stats: { ...base.stats, skills: 55, reputation: 70 },
    };
    for (let i = 0; i < 400; i++) {
      expect(pickRandomEvent(lowSkillState, rng)?.id).not.toBe('ev_spass_to_ep_upgrade');
    }

    const readyState = {
      ...base,
      day: 12,
      activeJob: jobState,
      stats: { ...base.stats, skills: 70, reputation: 68 },
    };
    let sawEpUpgrade = false;
    for (let i = 0; i < 400; i++) {
      if (pickRandomEvent(readyState, rng)?.id === 'ev_spass_to_ep_upgrade') {
        sawEpUpgrade = true;
        break;
      }
    }
    expect(sawEpUpgrade).toBe(true);

    const epEv = GAME_EVENTS.find((e) => e.id === 'ev_spass_to_ep_upgrade')!;
    const softwareDev = JOBS_BY_ID['job_software_dev'];
    expect(checkJobEligibility(readyState, softwareDev, 'en').eligible).toBe(false);

    const upgraded = resolveEventChoice(
      { ...readyState, pendingEvent: buildEventModal(readyState, epEv, 'en') },
      'accept_ep_upgrade',
      'en'
    );
    expect(upgraded.activeJob?.salaryBonusPct).toBe(25);
    expect(upgraded.upgradedToEp).toBe(true);
    expect(checkJobEligibility(upgraded, softwareDev, 'en').eligible).toBe(true);
    expect(upgraded.seenEventIds).toContain('ev_spass_to_ep_upgrade');

    for (let i = 0; i < 400; i++) {
      expect(pickRandomEvent(upgraded, rng)?.id).not.toBe('ev_spass_to_ep_upgrade');
    }
  });

  it('checks MOM EP salary hike criteria and demotes below-$220/day EP holders to S Pass', () => {
    const rng = createSeededRng(4141);
    const base = createNewGame('indian_it', 'normal', 'Arjun', rng);
    const softwareDev = JOBS_BY_ID['job_software_dev']; // $275/day
    const adminRole = JOBS_BY_ID['job_admin_assistant']; // $145/day

    const lowPayEp = {
      ...base,
      day: 16,
      activeJob: {
        jobId: 'job_admin_assistant',
        daysWorked: 4,
        shiftsCompletedTotal: 4,
        salaryBonusPct: 0,
        workedToday: false,
        performanceScore: 75,
        salaryDelayedDays: 0,
        pendingDelayedPay: 0,
      },
    };
    expect(checkJobEligibility(lowPayEp, softwareDev, 'en').eligible).toBe(true);

    const momEv = GAME_EVENTS.find((e) => e.id === 'ev_mom_ep_salary_hike')!;
    const demoted = resolveEventChoice(
      { ...lowPayEp, pendingEvent: buildEventModal(lowPayEp, momEv, 'en') },
      'check_mom_ep_criteria',
      'en'
    );
    expect(demoted.demotedToSp).toBe(true);
    expect(demoted.upgradedToEp).toBe(false);
    expect(checkJobEligibility(demoted, softwareDev, 'en').eligible).toBe(false);
    expect(checkJobEligibility(demoted, adminRole, 'en').eligible).toBe(true);

    // High-pay EP holder ($275/day >= $220) keeps EP
    const highPayEp = {
      ...lowPayEp,
      activeJob: { ...lowPayEp.activeJob, jobId: 'job_software_dev' },
    };
    const kept = resolveEventChoice(
      { ...highPayEp, pendingEvent: buildEventModal(highPayEp, momEv, 'en') },
      'check_mom_ep_criteria',
      'en'
    );
    expect(kept.demotedToSp).toBe(false);
  });

  it('tracks visit counts, activity counts, and item trade counts in lifetimeStats', () => {
    const rng = createSeededRng(5555);
    let state = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    state = { ...state, cash: 2000, timeRemaining: 12 };

    const travelRes = travelToLocation(state, 'orchard', 'en');
    expect(travelRes.ok).toBe(true);
    expect(travelRes.state.lifetimeStats.locationVisitCounts?.orchard).toBe(1);

    const actRes = performLocationAction(travelRes.state, 'or_cafe', rng, 'en');
    expect(actRes.ok).toBe(true);
    expect(actRes.state.lifetimeStats.activityCounts?.or_cafe).toBe(1);

    const availItem = Object.values(actRes.state.marketsByLocation.orchard).find((l) => l.stock >= 2)!;
    const buyRes = buyMarketItem(actRes.state, availItem.itemId, 2, 'en');
    expect(buyRes.ok).toBe(true);
    expect(buyRes.state.lifetimeStats.itemTradeCounts?.[availItem.itemId]).toBe(2);
  });

  it('paginates leaderboard and locates current player highest rank page', async () => {
    const config = {
      url: 'https://demo.supabase.co',
      anonKey: 'anon-key',
      table: 'sg_survival_leaderboard',
    };
    const mockFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (init?.method === 'HEAD') {
        return new Response(null, { status: 200, headers: { 'content-range': '*/14' } });
      }
      if (url.includes('player_name=eq.Wei') || url.includes('id=in.')) {
        return new Response(
          JSON.stringify([{ id: 'r15', score: 4100, final_net_worth: 5000 }]),
          { status: 200 }
        );
      }
      return new Response(
        JSON.stringify([
          {
            id: 'r15',
            player_name: 'Wei',
            character_id: 'malaysian',
            difficulty: 'normal',
            ending_id: 'stable_worker',
            score: 4100,
            final_net_worth: 5000,
            achieved_at: '2026-12-08T00:00:00Z',
          },
        ]),
        { status: 200, headers: { 'content-range': '10-10/25' } }
      );
    }) as typeof fetch;

    const lookup = await findPlayerBestRankOffset('Wei', 10, mockFetch, config);
    expect(lookup).toEqual({ rank: 15, pageOffset: 10, entryId: 'r15' });

    // Brand-new browser with zero owned run IDs returns null instead of claiming #1
    expect(await findBestRankByEntryIds([], 10, mockFetch, config)).toBeNull();
    const byIdLookup = await findBestRankByEntryIds(['r15'], 10, mockFetch, config);
    expect(byIdLookup).toEqual({ rank: 15, pageOffset: 10, entryId: 'r15' });

    const page = await fetchLeaderboardPage(10, 10, mockFetch, config);
    expect(page?.totalCount).toBe(25);
    expect(page?.offset).toBe(10);
    expect(page?.entries[0].playerName).toBe('Wei');
  });

  it('syncs a Day 40 victory from advanceToNextDay to the remote leaderboard', async () => {
    const rng = createSeededRng(4040);
    let state = createNewGame('malaysian', 'normal', 'MeiMei', rng);
    state = {
      ...state,
      day: 40,
      cash: 3500,
      bankSavings: 5000,
      debt: 0,
      activeJob: {
        jobId: 'job_admin_assistant',
        daysWorked: 15,
        shiftsCompletedTotal: 15,
        salaryBonusPct: 0,
        workedToday: true,
        performanceScore: 85,
        salaryDelayedDays: 0,
        pendingDelayedPay: 0,
      },
    };

    const ended = advanceToNextDay(state, rng, 'en');
    expect(ended.phase).toBe('ended');
    expect(ended.ending?.isVictory).toBe(true);

    const entry = buildLeaderboardEntry(ended);
    expect(entry).not.toBeNull();
    expect(entry!.playerName).toBe('MeiMei');
    expect(entry!.score).toBeGreaterThanOrEqual(0);

    let postedBody: Record<string, unknown> | null = null;
    const mockFetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
      postedBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
      return new Response(null, { status: 201 });
    }) as typeof fetch;

    const synced = await submitVictoryToRemoteLeaderboard(entry!, mockFetch, {
      url: 'https://demo.supabase.co',
      anonKey: 'anon-key',
      table: 'sg_survival_leaderboard',
    });
    expect(synced).toBe(true);
    expect(postedBody).toMatchObject({
      player_name: 'MeiMei',
      character_id: 'malaysian',
      difficulty: 'normal',
      ending_id: ended.ending!.id,
      score: ended.ending!.score,
      final_net_worth: ended.ending!.finalNetWorth,
    });
  });

  it('reduces player health during Indonesia forest fire haze smog event', () => {
    const rng = createSeededRng(7070);
    const state = createNewGame('local_grad', 'normal', 'Jason', rng);
    const startHealth = state.stats.health;
    const hazeEv = GAME_EVENTS.find((e) => e.id === 'ev_indonesia_haze_smog')!;
    expect(hazeEv).toBeDefined();

    const modalState = { ...state, pendingEvent: buildEventModal(state, hazeEv, 'en') };
    const protectedRes = resolveEventChoice(modalState, 'buy_n95_and_stay_in', 'en');
    const unprotectedRes = resolveEventChoice(modalState, 'brave_the_haze', 'en');

    expect(protectedRes.stats.health).toBe(startHealth - 4);
    expect(unprotectedRes.stats.health).toBe(startHealth - 12);
  });

  it('excludes homesickness and overseas family video call events for local_grad citizens', () => {
    const rng = createSeededRng(1919);
    const localState = createNewGame('local_grad', 'normal', 'Jason', rng);
    for (let i = 0; i < 600; i++) {
      const ev = pickRandomEvent(localState, rng);
      expect(ev?.id).not.toBe('ev_homesickness');
      expect(ev?.id).not.toBe('ev_family_remit_call');
    }
  });

  it('supports Offer Help and Ignore on wandering lost old uncle and triggers millionaire reveal on 6th help', () => {
    const rng = createSeededRng(8888);
    let state = createNewGame('local_grad', 'normal', 'Jason', rng);
    expect(state.wanderingNpcLocation).toBeDefined();
    expect(state.npcs.uncle_ah_hock?.unlocked).toBe(false);

    // Helping when not in the uncle's district is blocked
    const wrongDistrict = LOCATION_LIST.find((loc) => loc.id !== state.wanderingNpcLocation)!.id;
    state = { ...state, currentLocation: wrongDistrict };
    const blocked = helpMysteryUncle(state, 'en');
    expect(blocked.ok).toBe(false);
    expect(blocked.state.mysteryUncleHelpedCount).toBe(0);

    // Choosing Ignore in his district costs 0 AP, leaves count at 0, and dismisses him for today
    state = { ...state, currentLocation: state.wanderingNpcLocation!, timeRemaining: 4 };
    const ignored = ignoreMysteryUncle(state, 'en');
    expect(ignored.ok).toBe(true);
    expect(ignored.state.timeRemaining).toBe(4);
    expect(ignored.state.mysteryUncleHelpedCount).toBe(0);
    expect(helpMysteryUncle(ignored.state, 'en').ok).toBe(false);
    state = advanceToNextDay({ ...ignored.state, pendingEvent: null, cash: Math.max(500, ignored.state.cash) }, rng, 'en');

    // Progress through 6 separate days of helping the wandering uncle
    const seenLocations = new Set<string>();
    for (let step = 1; step <= 6; step++) {
      expect(state.wanderingNpcLocation).toBeDefined();
      seenLocations.add(state.wanderingNpcLocation!);

      // Move to the uncle's current location with enough AP/energy
      state = {
        ...state,
        pendingEvent: null,
        currentLocation: state.wanderingNpcLocation!,
        timeRemaining: 3,
        stats: { ...state.stats, energy: 80, happiness: 50 },
      };
      const cashBefore = state.cash;
      const happinessBefore = state.stats.happiness;
      const res = helpMysteryUncle(state, 'en');
      expect(res.ok).toBe(true);
      state = res.state;
      expect(state.mysteryUncleHelpedCount).toBe(step);
      expect(res.rewardCash).toBe(0);
      expect(state.cash).toBe(cashBefore);
      expect(state.stats.happiness).toBe(happinessBefore + 1);

      // Cannot help twice on the same day
      const duplicateSameDay = helpMysteryUncle({ ...state, timeRemaining: 3 }, 'en');
      expect(duplicateSameDay.ok).toBe(false);
      expect(duplicateSameDay.state.mysteryUncleHelpedCount).toBe(step);

      if (step < 6) {
        expect(state.pendingEvent).toBeNull();
        state = advanceToNextDay({ ...state, pendingEvent: null, cash: Math.max(500, state.cash) }, rng, 'en');
      } else {
        expect(state.pendingEvent?.eventId).toBe('ev_mystery_uncle_millionaire');
      }
    }

    // Wandering location rotated across days
    expect(seenLocations.size).toBeGreaterThan(1);

    // Resolve millionaire reveal choice
    expect(state.wanderingNpcLocation).toBeUndefined();
    const cashBeforeReveal = state.cash;
    const resolved = resolveEventChoice(state, 'accept_millionaire_angbao', 'en');
    expect(resolved.cash).toBe(cashBeforeReveal + 3888);
    expect(resolved.npcs.uncle_ah_hock?.unlocked).toBe(true);

    // Subsequent mornings never spawn the wandering lost uncle again
    const nextDayState = advanceToNextDay({ ...resolved, pendingEvent: null }, rng, 'en');
    expect(nextDayState.wanderingNpcLocation).toBeUndefined();
  });

  it('resolves special street encounters like Lee Hsien Loong walking with his granddaughter', () => {
    const rng = createSeededRng(4242);
    const base = createNewGame('local_grad', 'normal', 'Jason', rng);
    const lhlState = {
      ...base,
      currentLocation: 'marina_bay' as const,
      timeRemaining: 5,
      stats: { ...base.stats, energy: 70, happiness: 50, reputation: 20, stress: 30 },
      dailyStreetEncounter: { id: 'street_lhl_granddaughter' as const, location: 'marina_bay' as const },
    };

    // Greet & chat grants +10 Happiness, +8 Reputation, -6 Stress, and marks encounter seen
    const greeted = resolveStreetEncounterChoice(lhlState, 'greet_wefie', 'en');
    expect(greeted.ok).toBe(true);
    expect(greeted.state.timeRemaining).toBe(4);
    expect(greeted.state.stats.happiness).toBe(55);
    expect(greeted.state.stats.reputation).toBe(25);
    expect(greeted.state.stats.stress).toBe(24);
    expect(greeted.state.seenEventIds).toContain('street_lhl_granddaughter');

    // Cannot resolve the same daily street encounter twice on the same day
    expect(resolveStreetEncounterChoice(greeted.state, 'respectful_nod', 'en').ok).toBe(false);

    // Busy errands dismisses for the day without marking seenEventIds
    const busy = resolveStreetEncounterChoice(lhlState, 'busy_errands', 'en');
    expect(busy.ok).toBe(true);
    expect(busy.state.timeRemaining).toBe(5);
    expect(busy.state.seenEventIds).not.toContain('street_lhl_granddaughter');

    // Lady Gaga at hawker centre encounter
    const gagaState = {
      ...base,
      currentLocation: 'chinatown' as const,
      cash: 100,
      timeRemaining: 4,
      stats: { ...base.stats, energy: 70, happiness: 50, reputation: 20, stress: 30 },
      dailyStreetEncounter: { id: 'street_lady_gaga_hawker' as const, location: 'chinatown' as const },
    };
    const treatedGaga = resolveStreetEncounterChoice(gagaState, 'treat_chicken_rice', 'en');
    expect(treatedGaga.ok).toBe(true);
    expect(treatedGaga.state.cash).toBe(95);
    expect(treatedGaga.state.stats.happiness).toBe(56);
    expect(treatedGaga.state.stats.reputation).toBe(25);
    expect(treatedGaga.state.seenEventIds).toContain('street_lady_gaga_hawker');
  });

  it('triggers ev_geylang_street_lamp on End Day and daytime location events (never night-only ones) on travel', () => {
    const rng = createSeededRng(101);
    const start = createNewGame('local_grad', 'normal', 'Jason', rng);
    let sawStreetLampOnEndDay = false;
    let probe = { ...start, cash: 500 };

    for (let i = 0; i < 20; i++) {
      probe = advanceToNextDay(
        { ...probe, currentLocation: 'geylang', pendingEvent: null, cash: 500 },
        rng,
        'en'
      );
      if (probe.pendingEvent?.eventId === 'ev_geylang_street_lamp') {
        sawStreetLampOnEndDay = true;
        break;
      }
    }
    expect(sawStreetLampOnEndDay).toBe(true);

    // Independent draws: both a location event and a general event can trigger in the same night
    let sawDoubleEventNight = false;
    let doubleProbe = { ...start, cash: 500 };
    for (let i = 0; i < 40; i++) {
      doubleProbe = advanceToNextDay(
        { ...doubleProbe, currentLocation: 'geylang', pendingEvent: null, queuedEvents: [], cash: 500 },
        rng,
        'en'
      );
      if (doubleProbe.pendingEvent && (doubleProbe.queuedEvents?.length ?? 0) > 0) {
        sawDoubleEventNight = true;
        expect(doubleProbe.pendingEvent.eventId).toBe('ev_geylang_street_lamp');
        expect(doubleProbe.queuedEvents![0].eventId).not.toBe('ev_geylang_street_lamp');
        break;
      }
    }
    expect(sawDoubleEventNight).toBe(true);

    // Traveling into Geylang, Marina Bay, or Little India must never trigger night-only events
    for (const dest of ['geylang', 'marina_bay', 'little_india'] as const) {
      for (let i = 0; i < 25; i++) {
        const res = travelToLocation(
          { ...start, currentLocation: 'bugis', cash: 500, timeRemaining: 10, actionsDoneToday: [] },
          dest,
          'en',
          rng
        );
        expect(res.state.pendingEvent?.eventId).not.toBe('ev_geylang_street_lamp');
        expect(res.state.pendingEvent?.eventId).not.toBe('ev_marina_bay_casino_loss');
        expect(res.state.pendingEvent?.eventId).not.toBe('ev_loc_mustafa');
      }
    }

    // Traveling into Chinatown triggers People's Park massage on arrival (max once/day)
    let sawChinatownArrival = false;
    for (let i = 0; i < 15; i++) {
      const res = travelToLocation(
        { ...start, currentLocation: 'bugis', cash: 500, timeRemaining: 10, actionsDoneToday: [] },
        'chinatown',
        'en',
        rng
      );
      if (res.state.pendingEvent?.eventId === 'ev_chinatown_peoples_park_massage') {
        sawChinatownArrival = true;
        const second = travelToLocation(
          { ...res.state, pendingEvent: null, timeRemaining: 8 },
          'orchard',
          'en',
          rng
        );
        expect(second.state.pendingEvent).toBeNull();
        break;
      }
    }
    expect(sawChinatownArrival).toBe(true);
  });

  it('restricts jb_commute_flat to Malaysian & Singaporean players and gates my_causeway_jam to JB renters', () => {
    const rng = createSeededRng(5555);
    const myPlayer = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    const sgPlayer = createNewGame('local_grad', 'normal', 'Jason', rng);
    const inPlayer = createNewGame('indian_it', 'normal', 'Arjun', rng);

    const myMove = upgradeHousing(myPlayer, 'jb_commute_flat', 'en');
    const sgMove = upgradeHousing(sgPlayer, 'jb_commute_flat', 'en');
    const inMove = upgradeHousing(inPlayer, 'jb_commute_flat', 'en');

    expect(myMove.ok).toBe(true);
    expect(myMove.state.housingId).toBe('jb_commute_flat');
    expect(sgMove.ok).toBe(true);
    expect(sgMove.state.housingId).toBe('jb_commute_flat');
    expect(inMove.ok).toBe(false);
    expect(inMove.state.housingId).not.toBe('jb_commute_flat');

    // Causeway jam never triggers in SG housing, and triggers when renting in JB
    let sawJamInJb = false;
    for (let i = 0; i < 400; i++) {
      const evSg = pickRandomEvent({ ...myPlayer, housingId: 'shared_room' }, rng);
      expect(evSg?.id).not.toBe('my_causeway_jam');
      const evJb = pickRandomEvent(myMove.state, rng);
      if (evJb?.id === 'my_causeway_jam') sawJamInJb = true;
    }
    expect(sawJamInJb).toBe(true);
  });

  it('starts with Uncle Tan plus persona-specific initial contacts unlocked and unlocks others via conditions', () => {
    const rng = createSeededRng(3131);
    const localState = createNewGame('local_grad', 'normal', 'Jason', rng);
    const inState = createNewGame('indian_it', 'normal', 'Arjun', rng);
    const phState = createNewGame('filipino_service', 'normal', 'Marco', rng);
    const euState = createNewGame('european_expat', 'normal', 'Lukas', rng);
    const myState = createNewGame('malaysian', 'normal', 'Wei Jie', rng);

    expect(localState.npcs.uncle_tan.unlocked).toBe(true);
    expect(localState.npcs.auntie_lim.unlocked).toBe(true);
    expect(localState.npcs.muthu.unlocked).toBe(false);
    expect(localState.npcs.chloe.unlocked).toBe(false);
    expect(localState.npcs.jiahao.unlocked).toBe(false);

    expect(inState.npcs.raju.unlocked).toBe(true);
    expect(phState.npcs.mateo.unlocked).toBe(true);
    expect(euState.npcs.bernard.unlocked).toBe(true);
    expect(myState.npcs.mei_ling.unlocked).toBe(true);

    // Locked contact cannot be met yet
    const blocked = meetNpc({ ...localState, currentLocation: 'little_india' }, 'muthu', false);
    expect(blocked.ok).toBe(false);

    // Traveling to Little India alone does NOT unlock Muthu; Tekka Market activity triggers ev_meet_muthu_tekka
    const traveled = travelToLocation({ ...localState, currentLocation: 'bugis', cash: 200 }, 'little_india', 'en', rng);
    const afterTravel = evaluateNpcUnlocks(traveled.state);
    expect(afterTravel.state.npcs.muthu.unlocked).toBe(false);

    const tekka = performLocationAction({ ...afterTravel.state, pendingEvent: null }, 'li_teh_tarik', rng, 'en');
    expect(tekka.ok).toBe(true);
    expect(tekka.state.pendingEvent?.eventId).toBe('ev_meet_muthu_tekka');

    const resolvedMuthu = resolveEventChoice(tekka.state, 'exchange_contact_muthu', 'en');
    expect(resolvedMuthu.npcs.muthu.unlocked).toBe(true);
    expect(resolvedMuthu.npcs.chloe.unlocked).toBe(false);

    // Mei Ling unlocks on 2nd travel to Woodlands via ev_meet_mei_ling_woodlands
    const wd1 = travelToLocation({ ...localState, currentLocation: 'bugis', cash: 200, timeRemaining: 10 }, 'woodlands', 'en', rng);
    expect(wd1.state.npcs.mei_ling.unlocked).toBe(false);
    expect(wd1.state.pendingEvent?.eventId).not.toBe('ev_meet_mei_ling_woodlands');
    const backOut = travelToLocation({ ...wd1.state, pendingEvent: null }, 'bugis', 'en', rng);
    const wd2 = travelToLocation({ ...backOut.state, pendingEvent: null }, 'woodlands', 'en', rng);
    expect(wd2.state.pendingEvent?.eventId).toBe('ev_meet_mei_ling_woodlands');
    const resolvedMeiLing = resolveEventChoice(wd2.state, 'chat_save_contact_mei_ling', 'en');
    expect(resolvedMeiLing.npcs.mei_ling.unlocked).toBe(true);

    // Mateo unlocks on 2nd travel to Paya Lebar via ev_meet_mateo_paya_lebar
    const pl1 = travelToLocation({ ...localState, currentLocation: 'bugis', cash: 200, timeRemaining: 10 }, 'paya_lebar', 'en', rng);
    expect(pl1.state.npcs.mateo.unlocked).toBe(false);
    const backPl = travelToLocation({ ...pl1.state, pendingEvent: null }, 'bugis', 'en', rng);
    const pl2 = travelToLocation({ ...backPl.state, pendingEvent: null }, 'paya_lebar', 'en', rng);
    expect(pl2.state.pendingEvent?.eventId).toBe('ev_meet_mateo_paya_lebar');
    const resolvedMateo = resolveEventChoice(pl2.state, 'listen_and_jam_mateo', 'en');
    expect(resolvedMateo.npcs.mateo.unlocked).toBe(true);

    // Bernard unlocks on 2nd Raffles Place After-Work Mixer (rp_networking) via ev_meet_bernard_mixer
    const rpBase = { ...localState, currentLocation: 'raffles_place' as const, cash: 200, timeRemaining: 10, stats: { ...localState.stats, energy: 90 } };
    const mix1 = performLocationAction(rpBase, 'rp_networking', rng, 'en');
    expect(mix1.ok).toBe(true);
    expect(mix1.state.npcs.bernard.unlocked).toBe(false);
    expect(mix1.state.pendingEvent?.eventId).not.toBe('ev_meet_bernard_mixer');
    const mix2 = performLocationAction({ ...mix1.state, actionsDoneToday: [], timeRemaining: 10 }, 'rp_networking', rng, 'en');
    expect(mix2.ok).toBe(true);
    expect(mix2.state.pendingEvent?.eventId).toBe('ev_meet_bernard_mixer');
    const resolvedBernard = resolveEventChoice(mix2.state, 'exchange_card_bernard', 'en');
    expect(resolvedBernard.npcs.bernard.unlocked).toBe(true);

    // Raju unlocks on 2nd travel to Jurong East via ev_meet_raju_jurong
    const je1 = travelToLocation({ ...localState, currentLocation: 'bugis', cash: 200, timeRemaining: 10 }, 'jurong_east', 'en', rng);
    expect(je1.state.npcs.raju.unlocked).toBe(false);
    const backJe = travelToLocation({ ...je1.state, pendingEvent: null }, 'bugis', 'en', rng);
    const je2 = travelToLocation({ ...backJe.state, pendingEvent: null }, 'jurong_east', 'en', rng);
    expect(je2.state.pendingEvent?.eventId).toBe('ev_meet_raju_jurong');
    const resolvedRaju = resolveEventChoice(je2.state, 'shake_hands_raju', 'en');
    expect(resolvedRaju.npcs.raju.unlocked).toBe(true);
    expect(resolvedRaju.npcs.raju.metCount).toBe(1);
  });

  it('excludes zero-weight events in pickRandomEvent, gates locked-NPC events, and requires 2 actual trips to starting district', () => {
    const rng = createSeededRng(4242);
    const euState = createNewGame('european_expat', 'normal', 'Lukas', rng);
    expect(euState.currentLocation).toBe('bugis');
    expect(euState.lifetimeStats.locationVisitCounts?.bugis).toBeUndefined();

    // Leaving Bugis and returning once is only trip #1 to Bugis (Chloe still locked)
    const out1 = travelToLocation({ ...euState, cash: 300, timeRemaining: 10 }, 'orchard', 'en', rng);
    const back1 = travelToLocation({ ...out1.state, pendingEvent: null }, 'bugis', 'en', rng);
    expect(back1.state.lifetimeStats.locationVisitCounts?.bugis).toBe(1);
    expect(back1.state.pendingEvent?.eventId).not.toBe('ev_meet_chloe_bugis');

    // Second trip to Bugis triggers ev_meet_chloe_bugis
    const out2 = travelToLocation({ ...back1.state, pendingEvent: null }, 'orchard', 'en', rng);
    const back2 = travelToLocation({ ...out2.state, pendingEvent: null }, 'bugis', 'en', rng);
    expect(back2.state.lifetimeStats.locationVisitCounts?.bugis).toBe(2);
    expect(back2.state.pendingEvent?.eventId).toBe('ev_meet_chloe_bugis');

    // Even when all positive-weight general events have been seen, zero-weight events never fire
    const allPositiveSeen = GAME_EVENTS.filter((e) => e.weight > 0).map((e) => e.id);
    const exhaustedState = { ...euState, seenEventIds: allPositiveSeen, tempRentSurchargeDays: 5 };
    expect(pickRandomEvent(exhaustedState, () => 0, { excludeLocationEvents: true })).toBeNull();

    // Illegal work endings re-localize cleanly between English and Chinese
    const endEn = buildIllegalWorkEnding(euState, 'illegal_delivery', 'en');
    const endZh = buildIllegalWorkEnding(euState, 'illegal_delivery', 'zh');
    expect(endEn.earlyReason).toBe('illegal_delivery');
    expect(endZh.title).not.toBe(endEn.title);
  });

  it('prevents double-resolving events, enforces Day 20 student audit even during raid, and syncs effective prices', () => {
    const rng = createSeededRng(777);
    // 1. Effective market buy/sell price matches inventoryEngine
    const mm = createNewGame('myanmar_exile', 'normal', 'Aung', rng);
    const listing = mm.marketsByLocation[mm.currentLocation]['imported_snacks'];
    const effBuy = getEffectiveBuyPrice('myanmar_exile', listing.buyPrice);
    expect(effBuy).toBeGreaterThan(listing.buyPrice);
    const bought = buyMarketItem({ ...mm, cash: effBuy }, 'imported_snacks', 1, 'en');
    expect(bought.ok).toBe(true);
    expect(bought.state.cash).toBe(0);

    const eu = createNewGame('european_expat', 'normal', 'Lukas', rng);
    const euListing = eu.marketsByLocation[eu.currentLocation]['imported_snacks'];
    const effSell = getEffectiveSellPrice('european_expat', euListing.sellPrice);
    expect(effSell).toBeGreaterThan(euListing.sellPrice);

    // 2. Event modal cannot be resolved twice or with a disabled choice
    const ev = GAME_EVENTS.find((e) => e.id === 'stu_midterm_exam')!;
    const lowSkillStudent = createNewGame('intl_student', 'normal', 'Lin Xuan', rng);
    const modal = buildEventModal(lowSkillStudent, ev, 'en');
    expect(modal.choices[0].disabled).toBe(true);
    const blockedRes = resolveEventChoice({ ...lowSkillStudent, pendingEvent: modal }, modal.choices[0].id, 'en');
    expect(blockedRes.pendingEvent?.resolvedOutcome).toBeUndefined();

    const firstRes = resolveEventChoice({ ...lowSkillStudent, pendingEvent: modal }, modal.choices[1].id, 'en');
    expect(firstRes.pendingEvent?.resolvedOutcome).toBeDefined();
    expect(firstRes.pendingEvent?.resolvedChoiceId).toBe(modal.choices[1].id);
    const secondRes = resolveEventChoice(firstRes, modal.choices[1].id, 'en');
    expect(secondRes).toBe(firstRes);

    // 3. Day 20 Student Pass audit & exam still queue even when bulk trading raid triggers
    const day19Student = {
      ...lowSkillStudent,
      day: 19,
      cash: 5000,
      studentClassesAttended: 10,
      lifetimeStats: {
        ...lowSkillStudent.lifetimeStats,
        totalTradingSpent: 20000,
        totalEarnedTrading: 20000,
      },
    };
    const day20 = advanceToNextDay(day19Student, () => 0.01, 'en');
    const queuedIds = [
      day20.pendingEvent?.eventId,
      ...(day20.queuedEvents ?? []).map((e) => e.eventId),
    ];
    expect(queuedIds).toContain('stu_midterm_attendance_audit');
    expect(queuedIds).toContain('stu_midterm_exam');
    expect(queuedIds).toContain('ev_bulk_trading_raid');

    // 4. Student attendance revocation ending supports clean bilingual re-localization
    const stuEndEn = buildIllegalWorkEnding(day19Student, 'student_attendance_revoked', 'en');
    const stuEndZh = buildIllegalWorkEnding(day19Student, 'student_attendance_revoked', 'zh');
    expect(stuEndEn.earlyReason).toBe('student_attendance_revoked');
    expect(stuEndZh.title).not.toBe(stuEndEn.title);
  });

  it('enforces Dr. Wei and Minister Tan composure gates (Energy>=70, Stress<=35, Happiness>=70) and effective reputation', () => {
    const rng = createSeededRng(888);
    const base = createNewGame('indian_it', 'normal', 'Arjun', rng);

    const drWeiEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_dr_wei_legend')!;
    // High skills (>95) but stressed (>35) -> fails composure check, no cap increase
    const burntOutState = {
      ...base,
      stats: { ...base.stats, skills: 98, energy: 80, stress: 40, happiness: 80 },
    };
    const drWeiFail = resolveEventChoice(
      { ...burntOutState, pendingEvent: buildEventModal(burntOutState, drWeiEv, 'zh') },
      'approach_dr_wei',
      'zh'
    );
    expect(drWeiFail.skillsCap ?? 100).toBe(100);
    expect(drWeiFail.pendingEvent?.resolvedOutcome?.narrativeZh).toContain('状态调好');
    expect(drWeiFail.pendingEvent?.resolvedOutcome?.narrativeEn).toContain('burnout shows');

    // High skills + composed -> succeeds (+20 Skill Cap)
    const composedState = {
      ...base,
      stats: { ...base.stats, skills: 96, energy: 70, stress: 35, happiness: 70 },
    };
    const drWeiPass = resolveEventChoice(
      { ...composedState, pendingEvent: buildEventModal(composedState, drWeiEv, 'en') },
      'approach_dr_wei',
      'en'
    );
    expect(drWeiPass.skillsCap).toBe(120);

    // Minister Tan respects effective reputation (housing bonus pushes raw 93 + 5 condo -> 98 > 95)
    const ministerEv = GAME_EVENTS.find((e) => e.id === 'ev_meet_minister_tan')!;
    const condoRepState = {
      ...base,
      housingId: 'shared_condo' as const,
      stats: { ...base.stats, reputation: 93, energy: 75, stress: 30, happiness: 75 },
    };
    const minPass = resolveEventChoice(
      { ...condoRepState, pendingEvent: buildEventModal(condoRepState, ministerEv, 'en') },
      'approach_minister_tan',
      'en'
    );
    expect(minPass.reputationCap).toBe(120);

    // Same effective rep but low happiness (<70) -> fails
    const lowHappyState = {
      ...condoRepState,
      stats: { ...condoRepState.stats, happiness: 65 },
    };
    const minFail = resolveEventChoice(
      { ...lowHappyState, pendingEvent: buildEventModal(lowHappyState, ministerEv, 'en') },
      'approach_minister_tan',
      'en'
    );
    expect(minFail.reputationCap ?? 100).toBe(100);
  });

  it('runs street_kopi_uncle_chess as a mandatory 0 AP trap with hidden Skills > 100 win', () => {
    const rng = createSeededRng(889);
    const base = createNewGame('malaysian', 'normal', 'Wei Jie', rng);
    const chessState = {
      ...base,
      timeRemaining: 0,
      stats: { ...base.stats, energy: 20, stress: 20, happiness: 50, reputation: 40, skills: 100 },
      dailyStreetEncounter: {
        id: 'street_kopi_uncle_chess' as const,
        location: base.currentLocation,
      },
    };

    // Cannot walk away from the chess trap
    const walkAway = resolveStreetEncounterChoice(chessState, 'busy_errands', 'en');
    expect(walkAway.ok).toBe(false);

    // Works at 0 AP and inflicts heavy penalty when Skills <= 100
    const lost = resolveStreetEncounterChoice(chessState, 'play_chess', 'en');
    expect(lost.ok).toBe(true);
    expect(lost.state.timeRemaining).toBe(0);
    expect(lost.state.stats.energy).toBe(10);
    expect(lost.state.stats.stress).toBe(36);
    expect(lost.state.stats.happiness).toBe(38);
    expect(lost.state.stats.reputation).toBe(36);

    // Skills > 100 unlocks the secret win (+$80, +6 actual Happiness after halving)
    const grandmasterState = {
      ...chessState,
      skillsCap: 120,
      stats: { ...chessState.stats, skills: 105 },
    };
    const won = resolveStreetEncounterChoice(grandmasterState, 'play_chess', 'en');
    expect(won.ok).toBe(true);
    expect(won.state.cash).toBe(grandmasterState.cash + 80);
    expect(won.state.stats.happiness).toBe(56);
    expect(won.message).toContain('+6 Happiness');
  });

  it('enforces all 7 pure-trap events (single choice, penalty on fail, hidden escape) and 2x job-category boost', () => {
    const rng = createSeededRng(890);
    const base = createNewGame('indian_it', 'normal', 'Arjun', rng);
    const trapIds = [
      'ev_trap_hawker_mynah',
      'ev_trap_mrt_door_snag',
      'ev_trap_mall_massage_chair',
      'ev_trap_bus_tapout_fail',
      'ev_caifan_fish_price',
      'ev_sg_tropical_downpour_fever',
      'ev_sg_hdb_renovation_drill',
    ];

    for (const id of trapIds) {
      const ev = GAME_EVENTS.find((e) => e.id === id)!;
      expect(ev).toBeDefined();
      expect(ev.isNegative).toBe(true);
      expect(ev.triggerOnce).toBe(true);
      expect(ev.choices).toHaveLength(1);
      expect(ev.choices[0].hint).toBe('');

      // Typical stats fail the trap
      const normalState = {
        ...base,
        cash: 200,
        stats: { health: 70, energy: 60, stress: 50, reputation: 60, skills: 60, happiness: 60 },
      };
      const failRes = resolveEventChoice(
        { ...normalState, pendingEvent: buildEventModal(normalState, ev, 'en') },
        ev.choices[0].id,
        'en'
      );
      expect(failRes.stats.stress).toBeGreaterThan(normalState.stats.stress);

      // Peak/breakthrough stats trigger the hidden escape
      const peakState = {
        ...base,
        cash: 200,
        reputationCap: 120,
        housingId: 'shared_condo' as const,
        stats: { health: 98, energy: 95, stress: 10, reputation: 98, skills: 95, happiness: 90 },
      };
      const passRes = resolveEventChoice(
        { ...peakState, pendingEvent: buildEventModal(peakState, ev, 'en') },
        ev.choices[0].id,
        'en'
      );
      expect(passRes.stats.stress).toBeLessThanOrEqual(peakState.stats.stress);
    }

    // 2x job-category weight boost surfaces IT job events reliably
    const itRng = createSeededRng(991);
    const itState = {
      ...base,
      day: 5,
      seenEventIds: [] as string[],
      activeJob: {
        jobId: 'job_software_dev',
        daysWorked: 3,
        shiftsCompletedTotal: 3,
        salaryBonusPct: 0,
        workedToday: false,
        performanceScore: 80,
        salaryDelayedDays: 0,
        pendingDelayedPay: 0,
        missedShiftsStreak: 0,
      },
    };
    let itEventDraws = 0;
    for (let i = 0; i < 300; i++) {
      const picked = pickRandomEvent(itState, itRng, { excludeLocationEvents: true });
      if (picked?.requireJobCategories?.includes('software_developer')) {
        itEventDraws++;
      }
    }
    expect(itEventDraws).toBeGreaterThan(35);
  });

  it('syncs Day 1 and latest session status via Supabase RPC with earlyReason and keepalive', async () => {
    const rng = createSeededRng(777);
    const day1 = createNewGame('intl_student', 'normal', 'Jia Yi', rng);
    expect(day1.sessionId).toMatch(/^sess_/);
    expect(generateSessionId().length).toBeGreaterThanOrEqual(16);

    const calls: Array<{ url: string; init?: RequestInit }> = [];
    const mockFetch = (async (url: RequestInfo | URL, init?: RequestInit) => {
      calls.push({ url: String(url), init });
      return new Response(null, { status: 204 });
    }) as typeof fetch;

    const cfg = {
      url: 'https://example.supabase.co',
      anonKey: 'anon-key-test',
      rpc: 'upsert_sg_survival_session',
    };

    const okDay1 = await syncSessionToSupabase(day1, 'en', mockFetch, cfg);
    expect(okDay1).toBe(true);
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe('https://example.supabase.co/rest/v1/rpc/upsert_sg_survival_session');
    const body1 = JSON.parse(String(calls[0].init?.body));
    expect(body1.p_session_id).toBe(day1.sessionId);
    expect(body1.p_day).toBe(1);
    expect(body1.p_phase).toBe('playing');
    expect(body1.p_ending_id).toBeNull();
    expect(body1.p_early_reason).toBeNull();
    expect(body1.p_is_victory).toBeNull();

    // Ended session with earlyReason and keepalive
    const evicted = {
      ...day1,
      day: 14,
      phase: 'ended' as const,
      ending: buildIllegalWorkEnding(day1, 'illegal_student_fulltime', 'zh'),
    };
    const okEnd = await syncSessionToSupabase(evicted, 'zh', mockFetch, cfg, { keepalive: true });
    expect(okEnd).toBe(true);
    expect(calls[1].init?.keepalive).toBe(true);
    const body2 = JSON.parse(String(calls[1].init?.body));
    expect(body2.p_day).toBe(14);
    expect(body2.p_phase).toBe('ended');
    expect(body2.p_lang).toBe('zh');
    expect(body2.p_ending_id).toBe('financial_disaster');
    expect(body2.p_early_reason).toBe('illegal_student_fulltime');
    expect(body2.p_is_victory).toBe(false);

    // Skips setup phase, missing sessionId, and swallows network failures gracefully
    expect(await syncSessionToSupabase({ ...day1, phase: 'setup' }, 'en', mockFetch, cfg)).toBe(false);
    expect(await syncSessionToSupabase({ ...day1, sessionId: undefined }, 'en', mockFetch, cfg)).toBe(false);
    const failFetch = (async () => {
      throw new Error('offline');
    }) as typeof fetch;
    expect(await syncSessionToSupabase(day1, 'en', failFetch, cfg)).toBe(false);
  });
});
