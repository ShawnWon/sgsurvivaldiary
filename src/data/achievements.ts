import type { AchievementDef, GameState } from '../types/game';

function isTopActivityOnVictory(state: GameState, targetIds: string[]): boolean {
  if (state.phase !== 'ended' || !state.ending?.isVictory) return false;
  const counts = state.lifetimeStats.activityCounts ?? {};
  const entries = Object.entries(counts).filter(([, count]) => count > 0);
  if (entries.length === 0) return false;
  const topEntry = entries.sort((a, b) => b[1] - a[1])[0];
  return targetIds.includes(topEntry[0]);
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_1500_deposit',
    tier: 'rare',
    icon: '🏠',
    title: 'First Time Paying $1,500 Deposit',
    description:
      'Welcome to Singapore renting: your wallet just felt the weight of $1,500+ in rent and housing deposits.',
    check: (state) =>
      state.lifetimeStats.totalRentPaid >= 1500 || state.housingId === 'private_studio',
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
      'After 25+ hawker meals, the auntie already scoops extra chili before you sit down.',
    check: (state) => state.lifetimeStats.hawkerMealsCount >= 25,
  },
  {
    id: 'cai_fan_economist',
    tier: 'common',
    icon: '🍛',
    title: 'Cai Fan Economist',
    description:
      'Mastered 12+ economy rice meals without triggering "fish price".',
    check: (state) => state.lifetimeStats.hawkerMealsCount >= 12,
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
    id: 'chope_specialist',
    tier: 'common',
    icon: '🧻',
    title: 'Tissue Packet Chope Specialist',
    description:
      'Built 85+ local Reputation across Singapore food courts, offices, and neighborhood corridors.',
    check: (state) => state.stats.reputation >= 85,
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
      'Upgraded out of shared bunks into a condominium suite or private studio apartment.',
    check: (state) =>
      state.housingId === 'shared_condo' || state.housingId === 'private_studio',
  },
  {
    id: 'lion_city_survivor',
    tier: 'legendary',
    icon: '🏆',
    title: 'Lion City 40-Day Survivor',
    description:
      'Completed all 40 days in Singapore and achieved a victorious ending.',
    check: (state) => state.phase === 'ended' && Boolean(state.ending?.isVictory),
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
    tier: 'legendary',
    icon: '🦾',
    title: 'Full Duty Hero',
    description:
      'Clocked a full work shift on all 40 days of your Singapore run without missing a single day.',
    check: (state) =>
      state.phase === 'ended' &&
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
      'Broke past the 100-point human limit in Skills or Reputation by the end of your 40-day run.',
    check: (state) =>
      state.phase === 'ended' &&
      (state.stats.skills > 100 || state.stats.reputation > 100),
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
];

export const ACHIEVEMENTS_BY_ID: Record<string, AchievementDef> = Object.fromEntries(
  ACHIEVEMENTS.map((a) => [a.id, a])
);

export const FINAL_ACHIEVEMENT_IDS = new Set<string>([
  'lion_city_survivor',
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
]);
