import type { AchievementDef } from '../types/game';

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
];

export const ACHIEVEMENTS_BY_ID: Record<string, AchievementDef> = Object.fromEntries(
  ACHIEVEMENTS.map((a) => [a.id, a])
);
