export type DifficultyId = 'easy' | 'normal' | 'hard';

export type CharacterId =
  | 'malaysian'
  | 'indian_it'
  | 'filipino_service'
  | 'intl_student'
  | 'european_expat'
  | 'local_grad'
  | 'myanmar_exile';

export type WorkPassType =
  | 'Work Permit / S Pass'
  | 'Employment Pass'
  | 'S Pass (Hospitality)'
  | 'Student Pass (16h/wk limit)'
  | 'EP / EntrePass'
  | 'Singapore Citizen';

export type LocationId =
  | 'jurong_east'
  | 'woodlands'
  | 'tampines'
  | 'paya_lebar'
  | 'bugis'
  | 'chinatown'
  | 'little_india'
  | 'orchard'
  | 'raffles_place'
  | 'marina_bay'
  | 'geylang'
  | 'clementi';

export type NavTab =
  | 'map'
  | 'market'
  | 'employment'
  | 'inventory'
  | 'housing'
  | 'bank'
  | 'social'
  | 'diary'
  | 'achievements';

export type MealTier = 'hawker' | 'food_court' | 'restaurant';
export type TransportTier = 'mrt_bus' | 'grab_taxi';
export type MobilePlanTier = 'sim_only' | 'standard_5g';

export type HousingTierId =
  | 'jb_commute_flat'
  | 'shared_room'
  | 'small_hdb'
  | 'furnished_hdb'
  | 'shared_condo'
  | 'private_studio';

export type DemandLevel = 'Low' | 'Normal' | 'High' | 'Hot!';

export interface PlayerStats {
  health: number; // 0-100
  energy: number; // 0-100
  stress: number; // 0-100
  reputation: number; // 0-100
  skills: number; // 0-100
  happiness: number; // 0-100
}

export interface PersonaTraits {
  dailyEnergyBonus?: number;
  dailyStressDelta?: number;
  dailyHappinessDelta?: number;
  marketBuyDiscountPct?: number; // positive = cheaper buys, negative = pricier buys
  marketSellBonusPct?: number; // positive = higher sell prices
  npcBondMultiplier?: number; // e.g. 0.8 = 20% slower, 1.25 = 25% faster
  salaryBonusPct?: number; // e.g. 0.08 = +8% shift pay
}

export interface CharacterPreset {
  id: CharacterId;
  title: string;
  subtitle: string;
  defaultName: string;
  passType: WorkPassType;
  badgeColor: string;
  startingCash: number;
  startingDebt: number;
  startingLocation: LocationId;
  startingHousing: HousingTierId;
  dailyRemittanceObligation: number;
  startingStats: PlayerStats;
  strengths: string[];
  challenges: string[];
  backstory: string;
  passRulesNote: string;
  eligibleJobCategories: JobCategory[];
  /** Character-specific bonus e.g. cheaper Woodlands causeway visit or hospitality boost */
  perkId: string;
  /** Daily & gameplay mechanical advantages and weaknesses */
  traits?: PersonaTraits;
}

export interface DifficultyConfig {
  id: DifficultyId;
  label: string;
  tagline: string;
  cashMultiplier: number;
  debtMultiplier: number;
  expenseMultiplier: number;
  dailyDebtInterestRate: number;
  salaryMultiplier: number;
  eventSeverityMultiplier: number;
  negativeEventWeightMultiplier: number;
  interviewPassModifier: number;
}

export interface LocationAction {
  id: string;
  label: string;
  description: string;
  costCash: number;
  timeCost: number;
  energyDelta: number;
  healthDelta?: number;
  stressDelta?: number;
  happinessDelta?: number;
  skillsDelta?: number;
  reputationDelta?: number;
  oncePerDay?: boolean;
  /** Optional bonus tag for special effects */
  specialEffect?:
    | 'causeway_visit'
    | 'clinic_checkup'
    | 'skills_course'
    | 'networking_mixer'
    | 'mom_advisory'
    | 'remittance_centre'
    | 'temple_relax'
    | 'supper_deal'
    | 'campus_library';
}

export interface SingaporeLocation {
  id: LocationId;
  name: string;
  chineseName: string;
  mrtLines: ('EW' | 'NS' | 'NE' | 'DT' | 'CC' | 'TE')[];
  zone: 'West' | 'North' | 'East' | 'Central' | 'CBD';
  /** Coordinates on 1000x580 SVG map */
  mapX: number;
  mapY: number;
  tagline: string;
  description: string;
  rentModifier: number; // multiplier on housing cost if living/moving here or district vibe
  foodCostModifier: number;
  /** Item IDs cheaper or pricier here */
  cheapItems: string[];
  expensiveItems: string[];
  availableJobCategories: JobCategory[];
  actions: LocationAction[];
}

export interface MarketItemDef {
  id: string;
  name: string;
  category: 'Goods' | 'Service' | 'Specialty';
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  storageUnit: number;
  volatility: number; // 0.15 - 0.55
  description: string;
  icon: string;
}

export interface LocationMarketListing {
  itemId: string;
  buyPrice: number;
  sellPrice: number;
  stock: number;
  sellCap?: number;
  soldToday?: number;
  demand: DemandLevel;
  priceTrend: 'up' | 'down' | 'flat';
  /** Percentage vs basePrice */
  vsBasePct: number;
}

export interface InventoryEntry {
  itemId: string;
  quantity: number;
  avgBuyPrice: number;
}

export type JobCategory =
  | 'restaurant_crew'
  | 'retail_assistant'
  | 'warehouse_worker'
  | 'delivery_worker'
  | 'admin_assistant'
  | 'customer_service'
  | 'it_support'
  | 'software_developer'
  | 'marketing_exec'
  | 'freelance_designer'
  | 'online_business';

export interface JobDef {
  id: string;
  category: JobCategory;
  title: string;
  companyName: string;
  description: string;
  dailyPay: number;
  shiftTimeCost: number; // AP per shift
  energyCost: number;
  stressGain: number;
  minSkills: number;
  minReputation: number;
  stability: 'Casual' | 'Contract' | 'Full-Time' | 'Self-Employed';
  isPartTimeFriendly: boolean; // Student Pass compliant
  /** Passes allowed to hold this formal role */
  allowedCharacters: CharacterId[];
  promotionTargetId?: string;
  promotionDaysRequired?: number;
  skillGainPerShift: number;
  repGainPerShift: number;
}

export interface ActiveJobState {
  jobId: string;
  daysWorked: number;
  shiftsCompletedTotal: number;
  salaryBonusPct: number;
  workedToday: boolean;
  performanceScore: number; // 0-100
  contractRenewalWarning?: boolean;
  salaryDelayedDays: number;
  pendingDelayedPay: number;
  missedShiftsStreak?: number;
  missedShiftsTotal?: number;
  consecutiveShifts?: number;
}

export interface SideGigDef {
  id: string;
  title: string;
  description: string;
  payMin: number;
  payMax: number;
  timeCost: number;
  energyCost: number;
  stressGain: number;
  minSkills: number;
  minReputation: number;
  locations: LocationId[] | 'any';
  skillGain: number;
  repGain: number;
  /** Respects student pass / general freelance eligibility */
  legalNote: string;
}

export interface HousingTier {
  id: HousingTierId;
  name: string;
  dailyRent: number;
  storageCapacity: number;
  nightlyEnergyBonus: number;
  nightlyStressDelta: number;
  nightlyHappinessDelta: number;
  reputationBonus: number;
  depositCost: number;
  description: string;
  perks: string[];
  allowedCharacters?: CharacterId[];
}

export interface RoomGearDef {
  id: string;
  name: string;
  price: number;
  storageBonus: number;
  nightlyEnergyBonus: number;
  nightlyStressReduction: number;
  nightlyHappinessBonus: number;
  dailyFoodSavings: number;
  dailyUtilityCost?: number;
  description: string;
  icon: string;
}

export interface NpcDef {
  id: string;
  name: string;
  role: string;
  homeLocation: LocationId;
  personality: string;
  background: string;
  avatarEmoji: string;
  initialRelationship: number;
  quotes: {
    low: string[];
    mid: string[];
    high: string[];
  };
  favorTitle: string;
  favorThreshold: number;
  favorDescription: string;
  favorCooldownDays: number;
  hiddenUntilUnlocked?: boolean;
  unlockHint?: string;
  unlockHintZh?: string;
}

export interface NpcState {
  relationship: number; // -20 to 100
  metCount: number;
  lastMetDay: number;
  lastFavorDay: number;
  unlocked?: boolean;
}

export interface EventOutcome {
  narrative: string;
  narrativeEn?: string;
  narrativeZh?: string;
  cashDelta?: number;
  bankDelta?: number;
  debtDelta?: number;
  healthDelta?: number;
  energyDelta?: number;
  stressDelta?: number;
  reputationDelta?: number;
  skillsDelta?: number;
  skillsCapDelta?: number;
  reputationCapDelta?: number;
  happinessDelta?: number;
  timeDelta?: number;
  npcId?: string;
  npcRelDelta?: number;
  unlockNpcId?: string;
  upgradeToEp?: boolean;
  demoteToSp?: boolean;
  freeItem?: { itemId: string; qty: number };
  salaryDelayDays?: number;
  raiseSalaryPct?: number;
  rentSpikeDays?: number;
  rentSpikeAmount?: number;
  travelBlockDays?: number;
  tradeBlockDays?: number;
  triggerStudentPassRevoked?: boolean;
  marketShock?: { itemId: string; pct: number };
  loseJob?: boolean;
}

export interface EventChoice {
  id: string;
  label: string;
  hint: string;
  /** Optional minimum cash, storage, AP, energy, or stat check */
  requireCash?: number;
  requireStorage?: number;
  requireTime?: number;
  requireEnergy?: number;
  requireSkills?: number;
  requireReputation?: number;
  requireHealth?: number;
  requireHappiness?: number;
  maxStress?: number;
  requireStudentClasses?: number;
  maxStudentClasses?: number;
  requireStat?: { key: keyof PlayerStats; min: number };
  resolve: (ctx: {
    day: number;
    cash: number;
    dailyPay: number;
    stats: PlayerStats;
    effectiveReputation?: number;
  skillsCap?: number;
  reputationCap?: number;
    difficulty: DifficultyId;
    studentClassesAttended?: number;
  }) => EventOutcome;
}

export interface GameEventDef {
  id: string;
  title: string;
  category: 'Funny' | 'Financial' | 'Social' | 'Career' | 'Health' | 'Housing';
  description: string;
  locations?: LocationId[];
  allowedCharacters?: CharacterId[];
  minDay?: number;
  maxDay?: number;
  requireEmployed?: boolean;
  requireJobCategories?: JobCategory[];
  requireMeal?: MealTier;
  requireHousing?: HousingTierId | HousingTierId[];
  requireTransport?: TransportTier;
  requireEpHolder?: boolean;
  requireUnlockedNpcId?: string;
  minStress?: number;
  minSkills?: number;
  minReputation?: number;
  triggerOnce?: boolean;
  repeatable?: boolean;
  isNegative?: boolean;
  weight: number;
  choices: EventChoice[];
}

export interface ActiveEventModal {
  eventId: string;
  title: string;
  category: GameEventDef['category'];
  isNegative?: boolean;
  description: string;
  choices: {
    id: string;
    label: string;
    hint: string;
    disabled: boolean;
    disabledReason?: string;
  }[];
  resolvedChoiceId?: string;
  resolvedOutcome?: EventOutcome;
}

export interface InterviewModalState {
  jobId: string;
  jobTitle: string;
  companyName: string;
  stage: 'question' | 'negotiate' | 'result';
  questionPrompt: string;
  options: {
    id: string;
    label: string;
    style: 'confident' | 'practical' | 'humble';
    bonusChance: number;
  }[];
  passed?: boolean;
  offerSalary?: number;
  resultMessage?: string;
}

export interface DailyLedger {
  day: number;
  incomeWork: number;
  incomeTrading: number;
  incomeOther: number;
  expenseRent: number;
  expenseFood: number;
  expenseTransport: number;
  expenseBills: number;
  expenseRemittance: number;
  expenseDebtPaid: number;
  expenseOther: number;
  debtInterestAdded: number;
  bankInterestEarned: number;
  netCashChange: number;
  notes: string[];
}

export interface DiaryLogEntry {
  id: string;
  day: number;
  timeLabel: string;
  type: 'info' | 'money' | 'event' | 'job' | 'social' | 'warning';
  text: string;
}

export type EndingId =
  | 'financial_disaster'
  | 'barely_surviving'
  | 'stable_worker'
  | 'successful_entrepreneur'
  | 'comfortable_expat'
  | 'permanent_home';

export type AchievementTier = 'common' | 'rare' | 'epic' | 'legendary';

export interface AchievementDef {
  id: string;
  tier: AchievementTier;
  icon: string;
  title: string;
  description: string;
  check: (state: GameState) => boolean;
}

export interface EndingResult {
  id: EndingId;
  title: string;
  subtitle: string;
  badge: string;
  isVictory: boolean;
  isEarlyGameOver: boolean;
  earlyReason?: 'illegal_delivery' | 'illegal_student_fulltime' | 'student_attendance_revoked';
  summary: string;
  epilogue: string;
  finalNetWorth: number;
  score: number;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  characterId: CharacterId;
  difficulty: DifficultyId;
  endingId: EndingId;
  score: number;
  finalNetWorth: number;
  achievedAt: string;
}

export interface GameState {
  version: number;
  sessionId?: string;
  phase: 'setup' | 'playing' | 'ended';
  playerName: string;
  characterId: CharacterId;
  difficulty: DifficultyId;
  day: number;
  maxDays: number;
  timeRemaining: number; // AP per day (max 12)
  maxTimePerDay: number;

  currentLocation: LocationId;
  homeLocation: LocationId;

  cash: number;
  bankSavings: number;
  debt: number;
  /** Accumulated unpaid rent / bill warnings */
  rentArrearsDays: number;
  tempRentSurcharge: number;
  tempRentSurchargeDays: number;
  travelBlockedDays: number;
  tradeBlockedDays: number;
  lastBulkRaidTradeVolume?: number;
  wanderingNpcLocation?: LocationId;
  mysteryUncleHelpedCount?: number;
  dailyStreetEncounter?: {
    id:
      | 'street_lhl_granddaughter'
      | 'street_lady_gaga_hawker'
      | 'street_otter_crossing'
      | 'street_kopi_uncle_chess';
    location: LocationId;
  } | null;

  stats: PlayerStats;
  skillsCap?: number;
  reputationCap?: number;
  lifestyle: {
    meal: MealTier;
    transport: TransportTier;
    mobile: MobilePlanTier;
    dailyRemittance: number;
  };
  housingId: HousingTierId;
  ownedGearIds: string[];

  inventory: Record<string, InventoryEntry>;
  marketsByLocation: Record<LocationId, Record<string, LocationMarketListing>>;

  activeJob: ActiveJobState | null;
  upgradedToEp?: boolean;
  demotedToSp?: boolean;
  firedCount: number;
  unemployedDaysStreak: number;
  jobOffersBlockedToday: string[];
  rejectedJobCooldowns: Record<string, number>; // jobId -> day until can reapply
  sideGigsDoneToday: number;
  studentHoursWorkedThisCycle: number; // 5-day rolling/cycle cap for Student Pass compliance
  studentClassesAttended?: number;
  attendedClassToday?: boolean;
  studentFullTimeWarnings?: number;

  npcs: Record<string, NpcState>;
  actionsDoneToday: string[];
  seenEventIds: string[];
  pendingEvent: ActiveEventModal | null;
  queuedEvents?: ActiveEventModal[];
  pendingInterview: InterviewModalState | null;

  /** Financial & gameplay statistics */
  lifetimeStats: {
    totalEarnedWork: number;
    totalEarnedTrading: number;
    totalTradingSpent: number;
    totalRentPaid: number;
    totalRemitted: number;
    totalDebtPaid: number;
    eventsResolved: number;
    tripsTaken: number;
    shiftsWorked: number;
    gigsCompleted: number;
    hawkerMealsCount: number;
    privateStudioDays?: number;
    jbCommuteDays?: number;
    grabTaxiDays?: number;
    restaurantDays?: number;
    restActionsCount?: number;
    jobsHeldIds?: string[];
    chessUncleBeaten?: boolean;
    rentHikesSurvived: number;
    visitedLocations: LocationId[];
    locationVisitCounts?: Partial<Record<LocationId, number>>;
    locationStayDays?: Partial<Record<LocationId, number>>;
    activityCounts?: Record<string, number>;
    itemTradeCounts?: Record<string, number>;
  };

  unlockedAchievements: string[];
  todayLedger: DailyLedger;
  lastNightSummary: DailyLedger | null;
  diary: DiaryLogEntry[];
  ending: EndingResult | null;
  lastSavedAt: string | null;
}
