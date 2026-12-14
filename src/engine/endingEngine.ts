import { HOUSING_ORDER } from '../data/items';
import { JOBS_BY_ID } from '../data/jobs';
import { ENDINGS_ZH } from '../i18n/dataZh';
import type { Language } from '../i18n/ui';
import type { CharacterId, DifficultyId, EndingResult, GameState } from '../types/game';
import { calculateSocialNetworkScore } from './characterEngine';
import { calculateNetWorth } from './economyEngine';

export const DIFFICULTY_SCORE_MULTIPLIERS: Record<DifficultyId, number> = {
  easy: 0.85,
  normal: 1.0,
  hard: 1.35,
};

export const PERSONA_SCORE_MULTIPLIERS: Record<CharacterId, number> = {
  european_expat: 0.95,
  indian_it: 1.0,
  local_grad: 1.0,
  malaysian: 1.05,
  intl_student: 1.12,
  filipino_service: 1.18,
  myanmar_exile: 1.22,
};

export function checkEarlyGameOver(state: GameState, lang: Language = 'en'): EndingResult | null {
  const netWorth = calculateNetWorth(state);
  const isCitizen = state.characterId === 'local_grad';

  if (state.stats.health <= 0) {
    if (lang === 'zh') {
      const zh = isCitizen ? ENDINGS_ZH.citizen_medical_exit : ENDINGS_ZH.medical_exit;
      return {
        id: 'financial_disaster',
        ...zh,
        isVictory: false,
        isEarlyGameOver: true,
        finalNetWorth: netWorth,
        score: Math.max(0, netWorth + state.day * 20),
      };
    }
    return {
      id: 'financial_disaster',
      title: isCitizen ? 'Medical Emergency Pause' : 'Medical Emergency Exit',
      subtitle: isCitizen
        ? 'Your body forced a full stop before Day 40'
        : 'Your body forced the pause button before Day 40',
      badge: '🏥 Health Collapse',
      isVictory: false,
      isEarlyGameOver: true,
      finalNetWorth: netWorth,
      score: Math.max(0, netWorth + state.day * 20),
      summary: isCitizen
        ? 'Pushing past exhaustion and ignoring illness landed you in A&E—forcing you to pause solo living and move back to your parents’ flat to recover.'
        : 'Pushing past exhaustion and ignoring illness led to an urgent hospital bill and a flight home to recover.',
      epilogue: isCitizen
        ? 'In Singapore, hustle means nothing if your health collapses. Mom’s herbal soup and a few weeks of real rest remind you to pace yourself next time.'
        : 'In Singapore, hustle means nothing if your health collapses. You pack your suitcase wiser—knowing next time you’ll rest before breaking.',
    };
  }

  if (
    state.characterId !== 'local_grad' &&
    state.characterId !== 'intl_student' &&
    (state.unemployedDaysStreak ?? 0) >= 3
  ) {
    if (lang === 'zh') {
      const zh = ENDINGS_ZH.pass_revoked_exit;
      return {
        id: 'financial_disaster',
        ...zh,
        isVictory: false,
        isEarlyGameOver: true,
        finalNetWorth: netWorth,
        score: Math.max(0, state.day * 15),
      };
    }
    return {
      id: 'financial_disaster',
      title: 'Work Pass Revoked & Evicted',
      subtitle: 'Three consecutive days unemployed cancelled your pass sponsorship',
      badge: '🛂 Pass Withdrawn',
      isVictory: false,
      isEarlyGameOver: true,
      finalNetWorth: netWorth,
      score: Math.max(0, state.day * 15),
      summary:
        'Remaining unemployed for three consecutive days triggered Work Pass cancellation and lease termination.',
      epilogue:
        'At Changi departure hall, you realize how unforgiving Singapore pass rules can be—securing and keeping steady employment is survival Rule #1.',
    };
  }

  if (state.rentArrearsDays >= 3) {
    if (lang === 'zh') {
      const zh = isCitizen ? ENDINGS_ZH.citizen_eviction_exit : ENDINGS_ZH.eviction_exit;
      return {
        id: 'financial_disaster',
        ...zh,
        isVictory: false,
        isEarlyGameOver: true,
        finalNetWorth: netWorth,
        score: Math.max(0, state.day * 15),
      };
    }
    return {
      id: 'financial_disaster',
      title: isCitizen ? 'Lease Terminated: Back to Parents’ Place' : 'Eviction & Early Departure',
      subtitle: isCitizen
        ? 'Three consecutive days of unpaid rent ended your solo-living attempt'
        : 'Three consecutive days of unpaid rent ended the lease',
      badge: isCitizen ? '📦 Moving Back Home' : '🚪 Eviction Notice',
      isVictory: false,
      isEarlyGameOver: true,
      finalNetWorth: netWorth,
      score: Math.max(0, state.day * 15),
      summary: isCitizen
        ? 'After falling behind on rent three days in a row without enough cash or bank savings to cover essentials, your landlord reclaimed the room and you had to call a GrabVan back to your parents’ HDB flat.'
        : 'After falling behind on rent three days in a row without enough cash or bank savings to cover essentials, your landlord reclaimed the room.',
      epilogue: isCitizen
        ? 'Unpacking your boxes in your old bedroom, you hear the familiar hum of the ceiling fan. Solo living in Singapore is brutally expensive—time to regroup, cut overhead earlier, and try again.'
        : 'At Changi Terminal 1, you watch the rain streak the glass. Sometimes surviving Singapore means cutting overhead earlier—or trying a sharper strategy next run.',
    };
  }

  return null;
}

export function evaluateDay40Ending(state: GameState, lang: Language = 'en'): EndingResult {
  const netWorth = calculateNetWorth(state);
  const social = calculateSocialNetworkScore(state);
  const housingIdx = HOUSING_ORDER.indexOf(state.housingId);
  const job = state.activeJob ? JOBS_BY_ID[state.activeJob.jobId] : null;

  const tradingProfit = state.lifetimeStats.totalEarnedTrading - state.lifetimeStats.totalTradingSpent;
  const isEntrepreneur =
    tradingProfit >= 1600 ||
    job?.category === 'online_business' ||
    job?.category === 'freelance_designer';

  const baseScore =
    netWorth +
    state.stats.health * 10 +
    state.stats.happiness * 12 +
    state.stats.reputation * 15 +
    state.stats.skills * 15 +
    social * 18 +
    housingIdx * 450;

  const scoreMultiplier =
    DIFFICULTY_SCORE_MULTIPLIERS[state.difficulty] *
    PERSONA_SCORE_MULTIPLIERS[state.characterId];

  const score =
    baseScore > 0 ? Math.round(baseScore * scoreMultiplier) : Math.round(baseScore);

  // 1. Financial Disaster
  if (netWorth < -1200 || (state.debt > 3500 && state.cash + state.bankSavings < 300)) {
    const isCitizen = state.characterId === 'local_grad';
    if (lang === 'zh') {
      return {
        id: 'financial_disaster',
        ...(isCitizen ? ENDINGS_ZH.citizen_financial_disaster : ENDINGS_ZH.financial_disaster),
        isVictory: false,
        isEarlyGameOver: false,
        finalNetWorth: netWorth,
        score,
      };
    }
    return {
      id: 'financial_disaster',
      title: isCitizen ? 'Financial Disaster: Solo Plan Derailed' : 'Financial Disaster',
      subtitle: isCitizen
        ? 'Drowned in high-interest debt & Singapore’s solo-living costs'
        : 'Drowned in high-interest debt & Singapore’s cost of living',
      badge: '💸 Crisis Mode',
      isVictory: false,
      isEarlyGameOver: false,
      finalNetWorth: netWorth,
      score,
      summary: `After 40 relentless days, debt ($${state.debt}) and relentless bills crushed your cash cushion, ending with a net worth of $${netWorth}.`,
      epilogue: isCitizen
        ? 'You haul your luggage back to your parents’ HDB flat with a bruised wallet and a notebook full of painful lessons. Living independently in Singapore taught you hard arithmetic—maybe round two will be yours.'
        : 'You board the midnight bus/flight with a bruised wallet and a notebook full of painful lessons. Singapore taught you hard arithmetic—maybe round two will be yours.',
    };
  }

  // 6. Building a Permanent Home in Singapore
  if (
    netWorth >= 5200 &&
    state.debt === 0 &&
    housingIdx >= 2 &&
    social >= 52 &&
    state.stats.reputation >= 58 &&
    state.stats.happiness >= 58
  ) {
    if (lang === 'zh') {
      return {
        id: 'permanent_home',
        ...ENDINGS_ZH.permanent_home,
        isVictory: true,
        isEarlyGameOver: false,
        finalNetWorth: netWorth,
        score,
      };
    }
    return {
      id: 'permanent_home',
      title: 'Building a Permanent Home in Singapore',
      subtitle: 'Debt-free, rooted in community, and thriving on the Little Red Dot',
      badge: '🏡 Permanent Roots',
      isVictory: true,
      isEarlyGameOver: false,
      finalNetWorth: netWorth,
      score,
      summary: `Debt completely cleared! With $${netWorth} net worth, upgraded housing, strong friendships, and high reputation, Singapore no longer feels temporary.`,
      epilogue:
        'The hawker uncle knows your exact black-coffee order, Uncle Tan calls you his best tenant, and friends save you a seat at supper. You didn’t just afford to stay—you built a life here.',
    };
  }

  // 5. Comfortable Expatriate Lifestyle
  if (
    netWorth >= 4800 &&
    (housingIdx >= 3 || (job && job.dailyPay >= 200)) &&
    state.stats.happiness >= 55
  ) {
    if (lang === 'zh') {
      return {
        id: 'comfortable_expat',
        ...ENDINGS_ZH.comfortable_expat,
        isVictory: true,
        isEarlyGameOver: false,
        finalNetWorth: netWorth,
        score,
      };
    }
    return {
      id: 'comfortable_expat',
      title: 'Comfortable Expatriate Lifestyle',
      subtitle: 'Condo breeze, solid career trajectory, and Marina Bay evenings',
      badge: '🥂 Cosmopolitan Success',
      isVictory: true,
      isEarlyGameOver: false,
      finalNetWorth: netWorth,
      score,
      summary: `Finishing Day 40 with $${netWorth} net worth and strong professional momentum, you’ve unlocked Singapore’s comfortable upper-tier lifestyle.`,
      epilogue:
        'Brunch doesn’t require a spreadsheet anymore, your savings earn steady interest, and weekend jogs by Marina Bay feel effortless.',
    };
  }

  // 4. Successful Entrepreneur
  if (netWorth >= 3000 && isEntrepreneur) {
    if (lang === 'zh') {
      return {
        id: 'successful_entrepreneur',
        ...ENDINGS_ZH.successful_entrepreneur,
        isVictory: true,
        isEarlyGameOver: false,
        finalNetWorth: netWorth,
        score,
      };
    }
    return {
      id: 'successful_entrepreneur',
      title: 'Successful Entrepreneur',
      subtitle: 'Turned side-hustles and market arbitrage into real independence',
      badge: '🚀 Hustle Founder',
      isVictory: true,
      isEarlyGameOver: false,
      finalNetWorth: netWorth,
      score,
      summary: `With $${netWorth} net worth and sharp trading/freelance income, you proved you don’t need a corporate safety net to make Singapore work.`,
      epilogue:
        'From hauling boxes across MRT interchanges to spotting high-margin deals before anyone else, your notebook of suppliers and clients is pure gold.',
    };
  }

  // 3. Stable Working Life
  if (netWorth >= 900 && state.stats.health >= 45) {
    if (lang === 'zh') {
      return {
        id: 'stable_worker',
        ...ENDINGS_ZH.stable_worker,
        isVictory: true,
        isEarlyGameOver: false,
        finalNetWorth: netWorth,
        score,
      };
    }
    return {
      id: 'stable_worker',
      title: 'Stable Working Life',
      subtitle: 'Rent paid, debt shrinking, and $20 left for chicken rice',
      badge: '💼 Solid Ground',
      isVictory: true,
      isEarlyGameOver: false,
      finalNetWorth: netWorth,
      score,
      summary: `You cleared the 40-day gauntlet with $${netWorth} net worth, steady footing, and real friendships across the island.`,
      epilogue:
        'You may not own a penthouse yet, but your rent is paid, your family got their remittance, and Friday night chicken rice tastes like victory.',
    };
  }

  // 2. Barely Surviving
  if (lang === 'zh') {
    return {
      id: 'barely_surviving',
      ...ENDINGS_ZH.barely_surviving,
      isVictory: true,
      isEarlyGameOver: false,
      finalNetWorth: netWorth,
      score,
    };
  }
  return {
    id: 'barely_surviving',
    title: 'Barely Surviving',
    subtitle: 'Hanging on by EZ-Link spare change and sheer grit',
    badge: '🍜 Scraped Through',
    isVictory: true,
    isEarlyGameOver: false,
    finalNetWorth: netWorth,
    score,
    summary: `You made it all 40 days with $${netWorth} net worth—exhausted and stretched thin, yet still standing in Singapore.`,
    epilogue:
      'Every dollar was a negotiation between rent, hawker noodles, and debt interest. You survived the hardest chapter; tomorrow starts lighter.',
  };
}
