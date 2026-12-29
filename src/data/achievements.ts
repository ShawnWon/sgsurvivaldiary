import { ROOM_GEAR } from './items';
import { loadLeaderboard } from '../engine/saveSystem';
import { SEED_LEADERBOARD_ENTRIES } from '../engine/supabaseLeaderboard';
import type { AchievementDef, GameState } from '../types/game';

function isTopActivityOnVictory(state: GameState, targetIds: string[]): boolean {
  if (state.phase !== 'ended' || !state.ending?.isVictory) return false;
  const counts = state.lifetimeStats.activityCounts ?? {};
  const entries = Object.entries(counts).filter(([, count]) => count > 0);
  if (entries.length === 0) return false;
  const topEntry = entries.sort((a, b) => b[1] - a[1])[0];
  return topEntry[1] >= 3 && targetIds.includes(topEntry[0]);
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'capital_30k_tycoon',
    tier: 'epic',
    icon: '💰',
    title: '$30K Lion City Nest Egg',
    description:
      'Completed your 40-day Singapore journey with final net worth exceeding $30,000.',
    check: (state) => {
      const nw = state.ending?.finalNetWorth ?? 0;
      return state.phase === 'ended' && Boolean(state.ending?.isVictory) && nw >= 30000 && nw < 100000;
    },
  },
  {
    id: 'capital_100k_towkay',
    tier: 'legendary',
    icon: '💎',
    title: '$100K Crazy Rich Survivor',
    description:
      'Completed your 40-day Singapore journey with final net worth exceeding $100,000—true Lion City towkay status.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      (state.ending?.finalNetWorth ?? 0) >= 100000,
  },
  {
    id: 'kopi_language_certified',
    tier: 'common',
    icon: '☕',
    title: 'Kopi Language Certified',
    description:
      'Ordered "kopi-o kosong peng" without blinking and earned respect at the neighborhood drink stall.',
    check: (state) =>
      (state.npcs.uncle_tan?.relationship ?? 0) >= 65 &&
      (state.seenEventIds.includes('ev_kopi_order') ||
        state.seenEventIds.includes('eu_kopi_challenge') ||
        state.seenEventIds.includes('my_kopitiam_fluency')),
  },
  {
    id: 'survived_rental_increase',
    tier: 'rare',
    icon: '📈',
    title: 'Survived Another Rental Increase',
    description:
      'Your landlord raised the rent twice mid-lease, yet you kept a roof over your head without falling into arrears.',
    check: (state) => state.lifetimeStats.rentHikesSurvived >= 2,
  },
  {
    id: 'salary_in_salary_gone',
    tier: 'common',
    icon: '💸',
    title: 'Salary In, Salary Gone',
    description:
      'Clocked real paychecks ($1,500+ earned by Day 10+), only to watch rent, debt, and bills leave under $80 cash in hand.',
    check: (state) =>
      state.day >= 10 && state.lifetimeStats.totalEarnedWork >= 1500 && state.cash < 80,
  },
  {
    id: 'hawker_stall_pr',
    tier: 'legendary',
    icon: '👑',
    title: 'Singapore Permanent Resident of Your Favourite Hawker Stall',
    description:
      'Ate hawker meals on all 40 days of your Singapore run—the auntie already scoops extra chili before you sit down.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.lifetimeStats.hawkerMealsCount >= 40,
  },
  {
    id: 'cai_fan_economist',
    tier: 'common',
    icon: '🍛',
    title: 'Cai Fan Economist',
    description:
      'Mastered 12+ economy rice meals without triggering "fish price".',
    check: (state) =>
      state.lifetimeStats.hawkerMealsCount >= 12 &&
      !state.seenEventIds.includes('ev_caifan_fish_price'),
  },
  {
    id: 'mrt_circle_tourist',
    tier: 'common',
    icon: '🚇',
    title: 'MRT Line Hopper',
    description:
      'Visited at least 10 different Singapore districts without getting hopelessly lost at Dhoby Ghaut.',
    check: (state) => (state.lifetimeStats.visitedLocations?.length ?? 0) >= 10,
  },
  {
    id: 'carousell_flip_king',
    tier: 'rare',
    icon: '📦',
    title: 'Island-Wide Flipping Legend',
    description:
      'Bought low in the heartlands and sold high downtown for $4,500+ in total trading revenue.',
    check: (state) => state.lifetimeStats.totalEarnedTrading >= 4500,
  },
  {
    id: 'kampong_spirit',
    tier: 'rare',
    icon: '🤝',
    title: 'True Kampong Spirit',
    description:
      'Reached 80+ closeness with at least 4 local contacts across the island.',
    check: (state) =>
      Object.values(state.npcs).filter((n) => n.relationship >= 80).length >= 4,
  },
  {
    id: 'workaholic_ot',
    tier: 'rare',
    icon: '💼',
    title: 'OT King of Raffles Place',
    description:
      'Powered through 25 full job shifts without throwing in the towel.',
    check: (state) => state.lifetimeStats.shiftsWorked >= 25,
  },
  {
    id: 'zero_debt_freedom',
    tier: 'epic',
    icon: '🎉',
    title: 'Debt-Free in the Lion City',
    description:
      'Paid off every last dollar of your starting relocation debt.',
    check: (state) => state.debt === 0 && state.lifetimeStats.totalDebtPaid > 0,
  },
  {
    id: 'condo_pool_club',
    tier: 'epic',
    icon: '🏊',
    title: 'Condo Pool & BBQ Club',
    description:
      'Completed your 40-day journey after spending more than half the run (21+ days) living in a Private Studio Apartment.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      (state.lifetimeStats.privateStudioDays ?? 0) > state.maxDays / 2,
  },
  {
    id: 'lion_city_survivor',
    tier: 'epic',
    icon: '🏆',
    title: 'Top 10 Lion City Survivor',
    description:
      'Completed all 40 days in Singapore and broke into the Top 10 Survivors leaderboard.',
    check: (state) => {
      if (state.phase !== 'ended' || !state.ending?.isVictory) return false;
      const local = loadLeaderboard();
      const board = (local.length >= 10 ? local : SEED_LEADERBOARD_ENTRIES)
        .slice()
        .sort((a, b) => b.score - a.score);
      const tenthScore = board[9]?.score ?? 5000;
      return state.ending.score >= tenthScore;
    },
  },
  {
    id: 'toto_queue_survivor',
    tier: 'common',
    icon: '🎟️',
    title: 'Queueing at 6:55 PM',
    description:
      'Braved the neighborhood Toto snowball queue five minutes before cutoff.',
    check: (state) => state.seenEventIds.includes('ev_toto_snowball'),
  },
  {
    id: 'full_duty_hero',
    tier: 'rare',
    icon: '🦾',
    title: 'Full Duty Hero',
    description:
      'Clocked a full work shift on all 40 days of your Singapore run without missing a single day.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.day >= state.maxDays &&
      state.lifetimeStats.shiftsWorked >= 40,
  },
  {
    id: 'zero_duty_hero',
    tier: 'legendary',
    icon: '🕶️',
    title: 'Zero Duty Hero',
    description:
      'Survived all 40 days and achieved victory without ever checking in to a single regular job shift.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.lifetimeStats.shiftsWorked === 0,
  },
  {
    id: 'best_student_ever',
    tier: 'legendary',
    icon: '🎓',
    title: 'Best Student Ever',
    description:
      'Checked in to class on all 40 days on a Student Pass—the undisputed Dean’s List Legend.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.characterId === 'intl_student' &&
      (state.studentClassesAttended ?? 0) >= 40,
  },
  {
    id: 'worst_student_survivor',
    tier: 'epic',
    icon: '😅',
    title: 'Bare-Minimum Attendance Scholar',
    description:
      'Survived all 40 days on a Student Pass with the exact minimum 10 class check-ins.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.characterId === 'intl_student' &&
      (state.studentClassesAttended ?? 0) === 10,
  },
  {
    id: 'lone_wolf_survivor',
    tier: 'epic',
    icon: '🐺',
    title: 'Lone Wolf of the Lion City',
    description:
      'Completed all 40 days and achieved victory without ever meeting a single NPC contact.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      Object.values(state.npcs).every((n) => n.lastMetDay === 0),
  },
  {
    id: 'beyond_the_ceiling',
    tier: 'legendary',
    icon: '⚡',
    title: 'Beyond the Ceiling',
    description:
      'Broke past the 100-point human limit in both Skills and Reputation by the end of your 40-day run.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.stats.skills > 100 &&
      state.stats.reputation > 100,
  },
  {
    id: 'dr_wei_endorsed',
    tier: 'legendary',
    icon: '🧠',
    title: 'Recognized by Dr. Wei',
    description:
      'Impressed Singapore’s quiet high-tech legend at Marina Bay Tech Pitch Night and shattered your Skill ceiling.',
    check: (state) => (state.skillsCap ?? 100) > 100,
  },
  {
    id: 'minister_tan_endorsed',
    tier: 'legendary',
    icon: '🏛️',
    title: 'Minister Tan’s Civic Honour',
    description:
      'Earned Minister Tan’s public endorsement at Our Tampines Hub and shattered your Reputation ceiling.',
    check: (state) => (state.reputationCap ?? 100) > 100,
  },
  {
    id: 'zen_master_lion_city',
    tier: 'epic',
    icon: '🧘',
    title: 'Zen Master of the Lion City',
    description:
      'Completed your 40-day journey with Quiet Moment at Buddha Tooth Relic Temple as your #1 most participated activity.',
    check: (state) => isTopActivityOnVictory(state, ['ct_temple']),
  },
  {
    id: 'marina_barrage_marathoner',
    tier: 'rare',
    icon: '🏃',
    title: 'Marina Barrage Marathoner',
    description:
      'Completed your 40-day journey with Evening Jog by Marina Barrage as your #1 most participated activity. Free skyline breeze, zero gym membership.',
    check: (state) => isTopActivityOnVictory(state, ['mb_promenade']),
  },
  {
    id: 'east_side_best_side',
    tier: 'rare',
    icon: '🏊',
    title: 'East Side Best Side',
    description:
      'Completed your 40-day journey with Our Tampines Hub Jog & Swim as your #1 most participated activity.',
    check: (state) => isTopActivityOnVictory(state, ['tm_hub']),
  },
  {
    id: 'free_aircon_scholar',
    tier: 'rare',
    icon: '📚',
    title: 'Free Aircon Scholar',
    description:
      'Completed your 40-day journey with Campus Library or National Library Upskilling as your #1 most participated activity. Why pay PUB bills when the library is 18°C?',
    check: (state) => isTopActivityOnVictory(state, ['cl_study_hub', 'bg_library']),
  },
  {
    id: 'mom_favourite_visitor',
    tier: 'epic',
    icon: '📋',
    title: 'MOM’s Favourite Visitor',
    description:
      'Completed your 40-day journey with Career & Pass Advisory as your #1 most participated activity. The counter officer already knows your FIN by heart.',
    check: (state) => isTopActivityOnVictory(state, ['rp_mom_centre']),
  },
  {
    id: 'marina_bay_high_roller',
    tier: 'epic',
    icon: '🎰',
    title: 'Marina Bay High Roller',
    description:
      'Completed your 40-day journey with Marina Bay Casino as your #1 most participated activity. Came to Singapore for a career, stayed for the baccarat table.',
    check: (state) => isTopActivityOnVictory(state, ['ev_marina_bay_casino_loss']),
  },
  {
    id: 'geylang_night_owl',
    tier: 'epic',
    icon: '🏮',
    title: 'Geylang Night Owl',
    description:
      'Completed your 40-day journey with Geylang Street Lamp encounters as your #1 most participated activity. You know every lorong better than your own office.',
    check: (state) =>
      isTopActivityOnVictory(state, ['ev_geylang_street_lamp', 'ev_geylang_street_lamp_female']),
  },
  {
    id: 'peoples_park_reflexology_vip',
    tier: 'rare',
    icon: '🦶',
    title: 'People’s Park Reflexology VIP',
    description:
      'Completed your 40-day journey with People’s Park Foot Massage as your #1 most participated activity. The Chinatown auntie just points to your usual chair.',
    check: (state) => isTopActivityOnVictory(state, ['ev_chinatown_peoples_park_massage']),
  },
  {
    id: 'homebody_survivor',
    tier: 'epic',
    icon: '🛋️',
    title: 'Heartland Homebody',
    description:
      'Won your 40-day run having visited 5 or fewer Singapore districts. Why leave your estate when downstairs already has cai png and kopi?',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      (state.lifetimeStats.visitedLocations?.length ?? 1) <= 5,
  },
  {
    id: 'broke_but_alive',
    tier: 'epic',
    icon: '💸',
    title: 'Skin-of-Your-Teeth Survivor',
    description:
      'Won Day 40 with under $100 combined cash and bank savings. Made it to the finish line on loose change and pure vibes.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.cash + state.bankSavings < 100,
  },
  {
    id: 'no_market_purist',
    tier: 'rare',
    icon: '🚫',
    title: 'No-Flipping Purist',
    description:
      'Won Day 40 with zero market trades. Carousell flipping? Never touched it—honest hustle only.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.lifetimeStats.totalEarnedTrading === 0 &&
      (state.lifetimeStats.totalTradingSpent ?? 0) === 0,
  },
  {
    id: 'causeway_ironman',
    tier: 'epic',
    icon: '🚌',
    title: 'Causeway Ironman',
    description:
      'Won Day 40 after spending more than half the run (21+ days) commuting from the JB Commute Flat. 5 AM Woodlands Checkpoint queues built character.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      (state.lifetimeStats.jbCommuteDays ?? 0) > state.maxDays / 2,
  },
  {
    id: 'unbothered_legend',
    tier: 'legendary',
    icon: '🧊',
    title: 'Unbothered in the Lion City',
    description:
      'Won Day 40 with Stress ≤ 10 and Happiness ≥ 90. Singapore is stressful? Couldn’t be you.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.stats.stress <= 10 &&
      state.stats.happiness >= 90,
  },
  {
    id: 'burnout_finisher',
    tier: 'epic',
    icon: '🔥',
    title: 'Running on Kopi-O Gao',
    description:
      'Crossed the Day 40 victory line with Stress ≥ 85. Barely hanging on by caffeine and sheer stubbornness.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.stats.stress >= 85,
  },
  {
    id: 'room_gear_hoarder',
    tier: 'rare',
    icon: '🛒',
    title: 'Courts Megastore in 8m²',
    description:
      'Bought every single room gear item. Your tiny HDB room now has more appliances than an IKEA showroom.',
    check: (state) => state.ownedGearIds.length >= ROOM_GEAR.length,
  },
  {
    id: 'filial_remitter',
    tier: 'epic',
    icon: '💌',
    title: 'Filial Piety Champion',
    description:
      'Won Day 40 after remitting $1,500+ home. Mum already bragged about you in the entire family WhatsApp group.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.lifetimeStats.totalRemitted >= 1500,
  },
  {
    id: 'orchard_window_shopper',
    tier: 'rare',
    icon: '🛍️',
    title: 'Orchard Road Window Shopper',
    description:
      'Won Day 40 with Orchard Road window-shopping or matcha breaks as your #1 activity. Walked past ION ten times, bought zero luxury bags.',
    check: (state) =>
      isTopActivityOnVictory(state, ['or_brand_showcase', 'or_cafe', 'ev_orchard_skincare_ambush']),
  },
  {
    id: 'little_india_tekka_regular',
    tier: 'rare',
    icon: '🍛',
    title: 'Little India & Tekka Regular',
    description:
      'Won Day 40 with Tekka Teh Tarik & Prata or Mustafa midnight runs as your #1 activity. You can navigate Mustafa at 2 AM blindfolded.',
    check: (state) => isTopActivityOnVictory(state, ['li_teh_tarik', 'ev_loc_mustafa']),
  },
  {
    id: 'bugis_bargain_hunter',
    tier: 'rare',
    icon: '🎧',
    title: 'Bugis Street Bargain Hunter',
    description:
      'Won Day 40 with Haji Lane strolls or Bugis Street haggling as your #1 activity. Every stall uncle knows your opening counter-offer.',
    check: (state) =>
      isTopActivityOnVictory(state, ['bg_street_stroll', 'ev_bugis_street_earbuds_haggle']),
  },
  {
    id: 'west_side_best_side',
    tier: 'rare',
    icon: '🌲',
    title: 'West Side Best Side',
    description:
      'Won Day 40 with Jurong East or Clementi supper & heartland runs as your #1 activity. Proud defender of the Green Line West.',
    check: (state) =>
      isTopActivityOnVictory(state, [
        'je_hawker',
        'je_warehouse_temp',
        'cl_supper',
        'ev_jurong_east_imm_outlet_trap',
      ]),
  },
  {
    id: 'woodlands_causeway_gatekeeper',
    tier: 'rare',
    icon: '🌉',
    title: 'Causeway Gatekeeper',
    description:
      'Won Day 40 with JB Causeway runs or Causeway Point kopi as your #1 activity. You check Checkpoint.sg before checking the weather.',
    check: (state) =>
      isTopActivityOnVictory(state, ['wd_causeway_trip', 'wd_kopitiam', 'ev_loc_woodlands_jam']),
  },
  {
    id: 'grab_whale',
    tier: 'rare',
    icon: '🚗',
    title: 'Grab Whale',
    description:
      'Won Day 40 after taking Grab/Taxi for more than half the run (21+ days). Your EZ-Link card is still sealed in plastic.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      (state.lifetimeStats.grabTaxiDays ?? 0) > state.maxDays / 2,
  },
  {
    id: 'atas_foodie',
    tier: 'epic',
    icon: '🍽️',
    title: 'Restaurant Atas Foodie',
    description:
      'Won Day 40 after dining at restaurants for more than half the run (21+ days). Cai fan? Never heard of her.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      (state.lifetimeStats.restaurantDays ?? 0) > state.maxDays / 2,
  },
  {
    id: 'job_hopper',
    tier: 'rare',
    icon: '🦘',
    title: 'Job Hopper of the Year',
    description:
      'Won Day 40 after holding 3 or more different jobs in 40 days. HR’s favourite LinkedIn notification.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      (state.lifetimeStats.jobsHeldIds?.length ?? 0) >= 3,
  },
  {
    id: 'still_in_debt_survivor',
    tier: 'rare',
    icon: '✈️',
    title: 'Still Paying Off the Flight',
    description:
      'Won Day 40 while still carrying $1,000+ in debt. 40 days in Singapore and the bank still texts you first.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      state.debt >= 1000,
  },
  {
    id: 'professional_napper',
    tier: 'rare',
    icon: '😴',
    title: 'Professional Napping Consultant',
    description:
      'Won Day 40 after taking 15+ power naps in your room. Work-life balance? More like sleep-life balance.',
    check: (state) =>
      state.phase === 'ended' &&
      Boolean(state.ending?.isVictory) &&
      (state.lifetimeStats.restActionsCount ?? 0) >= 15,
  },
  {
    id: 'void_deck_chess_grandmaster',
    tier: 'epic',
    icon: '♟️',
    title: 'Void-Deck Chess Grandmaster',
    description:
      'Beat the Void-Deck Kopi Uncle at Chinese Chess with Skills > 100. He stared at the board for ten minutes and called you "sifu".',
    check: (state) => Boolean(state.lifetimeStats.chessUncleBeaten),
  },
];

export const ACHIEVEMENTS_BY_ID: Record<string, AchievementDef> = Object.fromEntries(
  ACHIEVEMENTS.map((a) => [a.id, a])
);

export const FINAL_ACHIEVEMENT_IDS = new Set<string>([
  'lion_city_survivor',
  'capital_30k_tycoon',
  'capital_100k_towkay',
  'hawker_stall_pr',
  'condo_pool_club',
  'full_duty_hero',
  'zero_duty_hero',
  'best_student_ever',
  'worst_student_survivor',
  'lone_wolf_survivor',
  'beyond_the_ceiling',
  'zen_master_lion_city',
  'marina_barrage_marathoner',
  'east_side_best_side',
  'free_aircon_scholar',
  'mom_favourite_visitor',
  'marina_bay_high_roller',
  'geylang_night_owl',
  'peoples_park_reflexology_vip',
  'homebody_survivor',
  'broke_but_alive',
  'no_market_purist',
  'causeway_ironman',
  'unbothered_legend',
  'burnout_finisher',
  'filial_remitter',
  'orchard_window_shopper',
  'little_india_tekka_regular',
  'bugis_bargain_hunter',
  'west_side_best_side',
  'woodlands_causeway_gatekeeper',
  'grab_whale',
  'atas_foodie',
  'job_hopper',
  'still_in_debt_survivor',
  'professional_napper',
]);
