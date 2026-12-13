export type Language = 'en' | 'zh';

const LANG_KEY = 'sg_survival_diaries_lang_v1';

export function detectSystemLanguage(
  input?: readonly string[] | string
): Language {
  const candidates: string[] = [];
  if (typeof input === 'string') {
    candidates.push(input);
  } else if (Array.isArray(input)) {
    candidates.push(...input);
  } else if (typeof navigator !== 'undefined') {
    if (Array.isArray(navigator.languages)) {
      candidates.push(...navigator.languages);
    }
    if (navigator.language) {
      candidates.push(navigator.language);
    }
  }

  for (const tag of candidates) {
    const lower = tag.toLowerCase();
    if (lower.startsWith('zh')) return 'zh';
    if (lower.startsWith('en')) return 'en';
  }
  return 'en';
}

export function hasSavedLanguageOverride(): boolean {
  try {
    const val = localStorage.getItem(LANG_KEY);
    return val === 'zh' || val === 'en';
  } catch {
    return false;
  }
}

export function getSavedLanguage(): Language {
  try {
    const val = localStorage.getItem(LANG_KEY);
    if (val === 'zh' || val === 'en') return val;
  } catch {
    // ignore storage access errors
  }
  return detectSystemLanguage();
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ignore
  }
}

export interface UiStrings {
  appTitle: string;
  appSubtitle: string;
  tagline: string;
  challengeBadge: string;
  langSwitchLabel: string;

  // Setup
  continueSaved: string;
  dayShort: string;
  netShort: string;
  chooseStory: string;
  arrivesIn: string;
  nameLabel: string;
  startingAdvantages: string;
  realLifePressures: string;
  selectDifficulty: string;
  startingCash: string;
  outstandingDebt: string;
  dailyRemittanceTarget: string;
  perDay: string;
  startDay1: string;
  viewDetailsBtn: string;
  selectThisStory: string;
  backBtn: string;
  selectedStoryLabel: string;
  swipeHint: string;
  menuBtn: string;
  hidePanelBtn: string;
  menuSelectHint: string;
  tabHiring: string;
  tabSideGigs: string;
  tabLifestyle: string;
  tabAccommodation: string;
  tabRoomGear: string;
  footerNoJob: string;
  footerNightBill: string;
  footerProgress: string;
  footerHome: string;

  // Top Dashboard
  save: string;
  saved: string;
  saveFailed: string;
  newGame: string;
  buyMeCoffee: string;
  leaderboardTitle: string;
  leaderboardSubtitle: string;
  leaderboardEmpty: string;
  leaderboardCols: {
    rank: string;
    player: string;
    mode: string;
    netWorth: string;
    score: string;
  };
  timeline: string;
  apLeft: string;
  district: string;
  cashOnHand: string;
  bankLabel: string;
  debtNetWorth: string;
  netLabel: string;
  health: string;
  energy: string;
  stressMood: string;
  stressShort: string;
  happyShort: string;
  skillsShort: string;
  repShort: string;
  endDay: string;
  finishDay40: string;
  payBillsSleep: string;

  // Sidebar
  nav: {
    map: string;
    market: string;
    employment: string;
    inventory: string;
    housing: string;
    bank: string;
    social: string;
    diary: string;
    achievements: string;
  };
  achievementBadge: string;
  achievementLegendaryBadge: string;
  achievementsTitle: string;
  achievementsSubtitle: string;
  achievementUnlockedTag: string;
  achievementLockedTag: string;
  achievementTierLabels: {
    common: string;
    rare: string;
    epic: string;
    legendary: string;
  };
  hireBadge: string;
  dueBadge: string;
  powerNap: string;
  sidebarTip: string;

  // Map
  mapHeader: string;
  modeLabel: string;
  tripUnit: string;
  localActivitiesIn: string;
  doneTag: string;
  freeLabel: string;
  districtMarketBias: string;
  openMarket: string;
  oftenCheaper: string;
  generalBaseline: string;
  highDemandPricier: string;
  standardDemand: string;
  contactsBasedHere: string;
  socialTabBtn: string;
  noContactsHere: string;
  relLabel: string;
  interact: string;
  straitNorth: string;
  straitSouth: string;

  // Market
  marketSuffix: string;
  storageLabel: string;
  slots: string;
  islandCompare: string;
  backToLocal: string;
  marketTip: string;
  tradingLawWarning: string;
  boothOpen: string;
  firstTradeCost: string;
  itemCol: string;
  buyCol: string;
  sellCol: string;
  marketCol: string;
  stockCol: string;
  ownedCol: string;
  actionsCol: string;
  digitalZeroSlots: string;
  slotPerUnit: string;
  avgLabel: string;
  buy1: string;
  maxBtn: string;
  sell1: string;
  allBtn: string;
  compareHeader: string;
  buyLowLabel: string;
  sellHighLabel: string;
  maxMargin: string;
  demandLabels: Record<'Low' | 'Normal' | 'High' | 'Hot!', string>;

  // Employment
  currentEmploymentTitle: string;
  studentCompliance: string;
  hrsUsed: string;
  perShift: string;
  negotiated: string;
  shiftsCompleted: string;
  promotionTrack: string;
  toward: string;
  payrollDelayNotice: string;
  queued: string;
  shiftDoneToday: string;
  workShift: string;
  resignRole: string;
  currentlyUnemployed: string;
  unemployedHint: string;
  quickSideGigs: string;
  todayLabel: string;
  takeGig: string;
  wrongDistrict: string;
  jobBoardTitle: string;
  respectsPass: string;
  hiringNearby: string;
  currentRole: string;
  eligibleInterview: string;
  applyBtn: string;
  stabilityLabels: Record<'Casual' | 'Contract' | 'Full-Time' | 'Self-Employed', string>;

  // Inventory
  roomStorageTitle: string;
  estValueIn: string;
  capacityUsed: string;
  shelfEmpty: string;
  shelfEmptyHint: string;
  browseMarket: string;
  avgCost: string;
  hereLabel: string;
  ownedGearTitle: string;
  noGearYet: string;

  // Housing & Lifestyle
  dailyCostTitle: string;
  estNightlyBill: string;
  dailyMeals: string;
  commuteMode: string;
  mobileRemittance: string;
  dailyFamilyRemittance: string;
  accommodationTitle: string;
  upgradeNote: string;
  currentHome: string;
  upgradeDeposit: string;
  downsizeFree: string;
  gearShopTitle: string;
  installedInRoom: string;
  buyFor: string;
  perTrip: string;

  // Bank
  bankTitle: string;
  bankInterestRate: string;
  bankSavings: string;
  deposit: string;
  withdraw: string;
  bankHint: string;
  debtTitle: string;
  dailyInterestSuffix: string;
  remainingDebt: string;
  totalNetWorth: string;
  debtFreeBanner: string;
  payWithCash: string;
  payWithBank: string;
  clearAll: string;
  debtHint: string;
  tonightDeductions: string;
  housingRent: string;
  inclUtilitySpike: string;
  standardLabel: string;
  transportBaseline: string;
  mobileInternet: string;
  familyRemittance: string;
  totalTonight: string;
  todayLedgerTitle: string;
  workGigIncome: string;
  marketSalesRev: string;
  otherWindfalls: string;
  transitFaresToday: string;
  debtPaidToday: string;
  otherSpendingToday: string;

  // Social
  contactsTitle: string;
  socialScoreLabel: string;
  saysLabel: string;
  relationshipLabel: string;
  favorPrefix: string;
  relShort: string;
  metToday: string;
  chatBtn: string;
  kopiBtn: string;
  goToMeet: string;
  unlockAt: string;
  cooldownPrefix: string;

  // Diary
  attributesTitle: string;
  workEarned: string;
  tradingSales: string;
  rentPaid: string;
  debtPaid: string;
  remittedHome: string;
  diaryLogTitle: string;
  attrLabels: {
    wealth: string;
    health: string;
    energy: string;
    stress: string;
    reputation: string;
    skills: string;
    social: string;
    happiness: string;
  };

  // Modals
  eventTag: string;
  howRespond: string;
  lockedPrefix: string;
  outcomeLabel: string;
  continueBtn: string;
  interviewTitle: string;
  acceptSafely: string;
  negotiateRaise: string;
  closeBtn: string;
  nightlySettlement: string;
  workGigEarnings: string;
  tradingRevenue: string;
  bankInterestWindfalls: string;
  rentDeducted: string;
  foodTransportBills: string;
  debtInterestAdded: string;
  debtSuffix: string;
  startNextMorning: string;

  // Ending
  earlyJourneyEnd: string;
  complete40Days: string;
  scoreLabel: string;
  characterLabel: string;
  finalNetWorth: string;
  housingReached: string;
  finalCondition: string;
  playAgainBtn: string;

  // Ticker
  newsBadge: string;
  urgentArrearsTicker: string;
  defaultDayTicker: string;

  // Misc
  welcomeToast: string;
  loadedToast: string;
  resignedToast: string;
  lifestyleUpdated: string;
  depositedToast: string;
  withdrewToast: string;
  repaidToast: string;
  unableAmount: string;
  unableDebt: string;
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  en: {
    appTitle: 'Singapore Survival Diaries',
    appSubtitle: 'Life & Hustle Simulator',
    tagline: '“You came to Singapore for a better life. Can you afford to stay?”',
    challengeBadge: '40-DAY CHALLENGE',
    langSwitchLabel: '中文',

    continueSaved: 'Continue Saved Diary',
    dayShort: 'Day',
    netShort: 'Net',
    chooseStory: '1. Choose Your Arrival Story',
    arrivesIn: 'Arrives in',
    nameLabel: 'Name:',
    startingAdvantages: 'Starting Advantages',
    realLifePressures: 'Real-Life Pressures',
    selectDifficulty: '2. Select Difficulty',
    startingCash: 'Starting Cash:',
    outstandingDebt: 'Outstanding Debt:',
    dailyRemittanceTarget: 'Daily Remittance Target:',
    perDay: '/day',
    startDay1: 'Start Day 1 in Singapore',
    viewDetailsBtn: 'Inspect Story →',
    selectThisStory: 'Select This Character',
    backBtn: 'Back',
    selectedStoryLabel: 'Selected Story:',
    swipeHint: 'Swipe or click any card to inspect details and choose your start',
    menuBtn: 'Take Action',
    hidePanelBtn: 'Hide View',
    menuSelectHint: 'Open Menu to pick an activity (Map, Market, Work, Housing, Bank, Social, Diary)',
    tabHiring: 'Hiring & Jobs',
    tabSideGigs: 'Side Gigs',
    tabLifestyle: 'Daily Cost & Lifestyle',
    tabAccommodation: 'Housing Tiers',
    tabRoomGear: 'Room Gear',
    footerNoJob: 'Unemployed',
    footerNightBill: 'Nightly Bill:',
    footerProgress: '40-Day Progress',
    footerHome: 'Home:',

    save: 'Save',
    saved: 'Saved!',
    saveFailed: 'Save Failed',
    newGame: 'New Game',
    buyMeCoffee: 'Buy Me a Coffee',
    leaderboardTitle: 'Lion City Hall of Survivors',
    leaderboardSubtitle: 'Highest-scoring players who conquered all 40 days with a victorious ending.',
    leaderboardEmpty: 'No 40-day survivors recorded yet — finish Day 40 with a victory to claim #1!',
    leaderboardCols: {
      rank: 'Rank',
      player: 'Survivor',
      mode: 'Mode',
      netWorth: 'Net Worth',
      score: 'Score',
    },
    timeline: 'Timeline',
    apLeft: 'AP left',
    district: 'District',
    cashOnHand: 'Cash on Hand',
    bankLabel: 'Bank:',
    debtNetWorth: 'Debt / Net Worth',
    netLabel: 'Net:',
    health: 'Health',
    energy: 'Energy',
    stressMood: 'Stress / Mood',
    stressShort: 'Str',
    happyShort: 'Hap',
    skillsShort: 'Skl',
    repShort: 'Rep',
    endDay: 'End Day',
    finishDay40: 'Finish Day 40',
    payBillsSleep: 'Pay bills & sleep',

    nav: {
      map: 'Travel & Explore',
      market: 'Buy & Sell Goods',
      employment: 'Work & Find Jobs',
      inventory: 'Check Bag & Stock',
      housing: 'Manage Rent & Lifestyle',
      bank: 'Save & Repay Debt',
      social: 'Meet Contacts',
      diary: 'Read Survival Diary',
      achievements: 'View Achievements',
    },
    achievementBadge: 'Achievement Unlocked',
    achievementLegendaryBadge: 'Legendary Achievement',
    achievementsTitle: 'Singapore Survival Achievements',
    achievementsSubtitle: 'Milestones, inside jokes, and legendary Lion City badges earned across your run.',
    achievementUnlockedTag: 'Unlocked',
    achievementLockedTag: 'Locked',
    achievementTierLabels: {
      common: 'Common',
      rare: 'Rare',
      epic: 'Epic',
      legendary: 'Legendary',
    },
    hireBadge: 'Hire',
    dueBadge: 'Due!',
    powerNap: 'Power Nap (-2 AP)',
    sidebarTip: 'Tip: Buy low in heartlands or Clementi, sell high in Orchard, Raffles Place & Marina Bay.',

    mapHeader: 'Interactive Singapore Transit Map (Click any station to travel)',
    modeLabel: 'Mode:',
    tripUnit: '/trip',
    localActivitiesIn: 'Local Activities in',
    doneTag: 'Done',
    freeLabel: 'Free',
    districtMarketBias: 'District Market Bias',
    openMarket: 'Open Market →',
    oftenCheaper: 'Often Cheaper Here: ',
    generalBaseline: 'General baseline pricing',
    highDemandPricier: 'High Demand / Pricier: ',
    standardDemand: 'Standard local demand',
    contactsBasedHere: 'Contacts Based Here',
    socialTabBtn: 'Social Tab →',
    noContactsHere: 'No regular contacts hang out here permanently—check other stations on the map!',
    relLabel: 'Rel',
    interact: 'Interact',
    straitNorth: 'JOHOR STRAIT (CAUSEWAY NORTH)',
    straitSouth: 'SINGAPORE STRAIT',

    marketSuffix: 'Street & Wholesale Market',
    storageLabel: 'Storage:',
    slots: 'slots',
    islandCompare: 'Island Price Compare',
    backToLocal: 'Back to Local Market',
    marketTip: 'Buy low in wholesale/heartland hubs, sell high in Orchard, Raffles Place & Marina Bay.',
    tradingLawWarning: 'Personal use only — bulk trading & unlicensed resale is against the law.',
    boothOpen: 'Market booth open here (0 AP extra trades today)',
    firstTradeCost: 'First trade here costs 1 AP',
    itemCol: 'Item',
    buyCol: 'Buy',
    sellCol: 'Sell',
    marketCol: 'Market',
    stockCol: 'Stock',
    ownedCol: 'Owned',
    actionsCol: 'Actions',
    digitalZeroSlots: 'Digital (0 slots)',
    slotPerUnit: 'slot/unit',
    avgLabel: 'Avg',
    buy1: 'Buy 1',
    maxBtn: 'Max',
    sell1: 'Sell 1',
    allBtn: 'All',
    compareHeader: 'Today’s Cheapest Buy & Best Sell Locations Across Singapore (updates every midnight):',
    buyLowLabel: 'Buy low:',
    sellHighLabel: 'Sell high:',
    maxMargin: 'Max Margin',
    demandLabels: {
      Low: 'Low',
      Normal: 'Normal',
      High: 'High',
      'Hot!': 'Hot!',
    },

    currentEmploymentTitle: 'Current Employment & Pass Status',
    studentCompliance: 'Student Pass Compliance: Legal part-time cap is 16 hours per 5-day cycle (creative/online micro-projects remain flexible).',
    hrsUsed: 'hrs used',
    perShift: '/shift',
    negotiated: 'negotiated',
    shiftsCompleted: 'Shifts completed:',
    promotionTrack: 'Promotion track:',
    toward: 'shifts toward',
    payrollDelayNotice: 'Payroll migration delay:',
    queued: 'Queued:',
    shiftDoneToday: 'Shift Done Today',
    workShift: 'Work Shift',
    resignRole: 'Resign Role',
    currentlyUnemployed: 'Currently Unemployed',
    unemployedHint: 'Apply for a role below (interviews cost 2 AP) or earn instant cash via side gigs & market trading.',
    quickSideGigs: 'Quick Side Gigs in',
    todayLabel: 'today',
    takeGig: 'Take Gig',
    wrongDistrict: 'Wrong District',
    jobBoardTitle: 'Singapore Job & Venture Board',
    respectsPass: 'Respects pass authorisation:',
    hiringNearby: 'Hiring Nearby',
    currentRole: 'Current Role',
    eligibleInterview: 'Eligible — Interview (2 AP)',
    applyBtn: 'Apply',
    stabilityLabels: {
      Casual: 'Casual',
      Contract: 'Contract',
      'Full-Time': 'Full-Time',
      'Self-Employed': 'Self-Employed',
    },

    roomStorageTitle: 'Room Storage & Trading Stock',
    estValueIn: 'Est. Value in',
    capacityUsed: 'Capacity Used',
    shelfEmpty: 'Your shelf is empty!',
    shelfEmptyHint: 'Buy undervalued goods in wholesale districts like Jurong East, Woodlands, Little India, or Geylang and flip them in high-demand areas.',
    browseMarket: 'Browse Market',
    avgCost: 'Avg cost:',
    hereLabel: 'here',
    ownedGearTitle: 'Owned Room Appliances & Personal Gear',
    noGearYet: 'No personal room gear yet. Visit the Housing & Life tab to buy fans, rice cookers, storage racks, or air-conditioning!',

    dailyCostTitle: 'Daily Cost-of-Living Choices',
    estNightlyBill: 'Est. Nightly Bill:',
    dailyMeals: 'Daily Meals',
    commuteMode: 'Commute Mode',
    mobileRemittance: 'Mobile & Remittance',
    dailyFamilyRemittance: 'Daily Family Remittance',
    accommodationTitle: 'Accommodation Progression',
    upgradeNote: 'Upgrading uses current district as your new home base',
    currentHome: 'Current Home',
    upgradeDeposit: 'Upgrade',
    downsizeFree: 'Downsize (Free move)',
    gearShopTitle: 'Appliances & Room Upgrades (Keep when moving!)',
    installedInRoom: 'Installed in Room',
    buyFor: 'Buy for',
    perTrip: '/trip',

    bankTitle: 'POSB / DBS Digital Savings',
    bankInterestRate: '+0.4% daily interest',
    bankSavings: 'Bank Savings',
    deposit: 'Deposit',
    withdraw: 'Withdraw',
    bankHint: 'Bank savings earn daily interest and automatically cover rent/bills if your wallet runs dry at midnight.',
    debtTitle: 'Personal Loan & Relocation Debt',
    dailyInterestSuffix: '%/day interest',
    remainingDebt: 'Remaining Debt',
    totalNetWorth: 'Total Net Worth',
    debtFreeBanner: 'Congratulations! You are completely debt-free in Singapore!',
    payWithCash: 'Pay w/ Cash',
    payWithBank: 'Pay w/ Bank',
    clearAll: 'Clear All',
    debtHint: 'Clearing debt early stops compounding daily interest and is required for the top “Permanent Home” ending.',
    tonightDeductions: 'Tonight’s Scheduled Deductions',
    housingRent: 'Housing Rent',
    inclUtilitySpike: 'incl. utility spike',
    standardLabel: 'standard',
    transportBaseline: 'Transport Baseline:',
    mobileInternet: 'Mobile & Internet:',
    familyRemittance: 'Family Remittance:',
    totalTonight: 'Total Tonight:',
    todayLedgerTitle: 'Today’s Activity Ledger',
    workGigIncome: 'Work & Gig Income:',
    marketSalesRev: 'Market Sales Revenue:',
    otherWindfalls: 'Other Windfalls / Favours:',
    transitFaresToday: 'Transit Fares Today:',
    debtPaidToday: 'Debt Paid Today:',
    otherSpendingToday: 'Other Spending Today:',

    contactsTitle: 'Singapore Contacts & Community',
    socialScoreLabel: 'Social Network Score:',
    saysLabel: 'says:',
    relationshipLabel: 'Relationship',
    favorPrefix: 'Favor',
    relShort: 'Rel',
    metToday: 'Met Today',
    chatBtn: 'Chat (-1 AP)',
    kopiBtn: 'Coffee ($6)',
    goToMeet: 'Go to Meet',
    unlockAt: 'Unlock at',
    cooldownPrefix: 'Cooldown',

    attributesTitle: 'Character Attributes & Lifetime Scorecard',
    workEarned: 'Work Earned',
    tradingSales: 'Trading Sales',
    rentPaid: 'Rent Paid',
    debtPaid: 'Debt Paid',
    remittedHome: 'Remitted Home',
    diaryLogTitle: 'Singapore Survival Diary Log',
    attrLabels: {
      wealth: 'Wealth (Net Worth)',
      health: 'Health',
      energy: 'Energy',
      stress: 'Stress (lower is better)',
      reputation: 'Reputation (incl. housing)',
      skills: 'Skills',
      social: 'Social Network',
      happiness: 'Happiness',
    },

    eventTag: 'Event',
    howRespond: 'How do you respond?',
    lockedPrefix: 'Locked:',
    outcomeLabel: 'Outcome',
    continueBtn: 'Continue',
    interviewTitle: 'Job Interview',
    acceptSafely: 'Accept safely',
    negotiateRaise: 'Negotiate +10% (Uses Reputation)',
    closeBtn: 'Close',
    nightlySettlement: 'Nightly Settlement',
    workGigEarnings: 'Work & Gig Earnings:',
    tradingRevenue: 'Trading Revenue:',
    bankInterestWindfalls: 'Bank Interest & Windfalls:',
    rentDeducted: 'Rent Deducted:',
    foodTransportBills: 'Food, Transport & Bills:',
    debtInterestAdded: 'Debt Interest Added:',
    debtSuffix: 'debt',
    startNextMorning: 'Start Next Morning',

    earlyJourneyEnd: 'Early Journey End',
    complete40Days: '40-Day Singapore Survival Complete',
    scoreLabel: 'Score:',
    characterLabel: 'Character',
    finalNetWorth: 'Final Net Worth',
    housingReached: 'Housing Reached',
    finalCondition: 'Final Condition',
    playAgainBtn: 'Play Another Background or Strategy',

    newsBadge: 'SG Daily',
    urgentArrearsTicker: 'URGENT ALERT: Landlord WhatsApp status updated to "Rent due today, no excuses!"',
    defaultDayTicker: 'BULLETIN: COE prices keep climbing; plain black coffee remains inflation-proof.',

    welcomeToast: 'Welcome to Singapore! Manage your cash, energy, and time wisely.',
    loadedToast: 'Loaded saved diary.',
    resignedToast: 'You resigned from your job. Freedom—and zero steady paycheck.',
    lifestyleUpdated: 'Updated daily lifestyle settings.',
    depositedToast: 'Deposited into Bank Savings.',
    withdrewToast: 'Withdrew to Cash.',
    repaidToast: 'Repaid toward debt!',
    unableAmount: 'Unable to process that amount.',
    unableDebt: 'Unable to process debt payment.',
  },

  zh: {
    appTitle: '新加坡浮生记',
    appSubtitle: '南洋生存与创业模拟',
    tagline: '“你来到新加坡追寻更好的生活。但你，负担得起留下吗？”',
    challengeBadge: '40天生存挑战',
    langSwitchLabel: 'EN',

    continueSaved: '继续已保存的日记',
    dayShort: '第',
    netShort: '净资产',
    chooseStory: '1. 选择你的南洋开局身份',
    arrivesIn: '抵达地点：',
    nameLabel: '姓名：',
    startingAdvantages: '开局优势',
    realLifePressures: '现实压力',
    selectDifficulty: '2. 选择难度',
    startingCash: '初始现金：',
    outstandingDebt: '未偿债务：',
    dailyRemittanceTarget: '每日汇款目标：',
    perDay: '/天',
    startDay1: '开启新加坡第1天',
    viewDetailsBtn: '查看详情 →',
    selectThisStory: '选择此身份开局',
    backBtn: '返回',
    selectedStoryLabel: '已选身份：',
    swipeHint: '左右滑动或点击卡片查看详情并选择开局身份',
    menuBtn: '今日行动',
    hidePanelBtn: '收起界面',
    menuSelectHint: '点击菜单选择要打开的功能（地图、市集、打工、仓库、租房、银行、人脉或日志）',
    tabHiring: '正式职位招聘',
    tabSideGigs: '临时零工',
    tabLifestyle: '日常消费选择',
    tabAccommodation: '居住环境升级',
    tabRoomGear: '房间装备商店',
    footerNoJob: '待业中',
    footerNightBill: '今晚预计账单：',
    footerProgress: '40天进度',
    footerHome: '住所：',

    save: '存档',
    saved: '已保存！',
    saveFailed: '存档失败',
    newGame: '重新开始',
    buyMeCoffee: '请我喝杯咖啡',
    leaderboardTitle: '狮城四十天幸存者风云榜',
    leaderboardSubtitle: '收录顺利熬过四十天并达成正向结局的最高分玩家记录。',
    leaderboardEmpty: '暂无四十天通关记录——完成第 40 天正向结局即可登上榜首！',
    leaderboardCols: {
      rank: '排名',
      player: '幸存者',
      mode: '难度',
      netWorth: '净资产',
      score: '总分',
    },
    timeline: '时间线',
    apLeft: '行动力剩余',
    district: '当前区域',
    cashOnHand: '手头现金',
    bankLabel: '银行：',
    debtNetWorth: '债务 / 净资产',
    netLabel: '净值：',
    health: '健康',
    energy: '精力',
    stressMood: '压力 / 心情',
    stressShort: '压力',
    happyShort: '心情',
    skillsShort: '技能',
    repShort: '声望',
    endDay: '结束今天',
    finishDay40: '结算第40天',
    payBillsSleep: '结算账单并休息',

    nav: {
      map: '全岛出行与探索',
      market: '进货与倒卖商品',
      employment: '上班与求职应聘',
      inventory: '查看背包与库存',
      housing: '调整租房与生活',
      bank: '存取款与还债',
      social: '联络街坊与好友',
      diary: '翻看浮生日志',
      achievements: '查看成就徽章',
    },
    achievementBadge: '成就解锁',
    achievementLegendaryBadge: '传说成就',
    achievementsTitle: '新加坡生存成就图鉴',
    achievementsSubtitle: '记录你在狮城闯荡途中触发的搞笑瞬间、硬核里程碑与传说级勋章。',
    achievementUnlockedTag: '已解锁',
    achievementLockedTag: '未解锁',
    achievementTierLabels: {
      common: '普通',
      rare: '稀有',
      epic: '史诗',
      legendary: '传说',
    },
    hireBadge: '待业',
    dueBadge: '欠租！',
    powerNap: '回房小憩 (-2 行动力)',
    sidebarTip: '提示：在邻里或金文泰低价进货，到乌节路、莱佛士坊或滨海湾高价卖出。',

    mapHeader: '新加坡地铁互动地图（点击站点即可乘车前往）',
    modeLabel: '出行方式：',
    tripUnit: '/次',
    localActivitiesIn: '当地活动：',
    doneTag: '已完成',
    freeLabel: '免费',
    districtMarketBias: '区域行情倾向',
    openMarket: '进入市场 →',
    oftenCheaper: '常见低价货品：',
    generalBaseline: '价格整体接近基准线',
    highDemandPricier: '高需求/高价区：',
    standardDemand: '需求较为平稳',
    contactsBasedHere: '常驻当地的人脉',
    socialTabBtn: '人脉面板 →',
    noContactsHere: '这里暂无常驻联系人，可去其他地铁站逛逛！',
    relLabel: '好感',
    interact: '去互动',
    straitNorth: '柔佛海峡（北接长堤）',
    straitSouth: '新加坡海峡',

    marketSuffix: '街头与批发市集',
    storageLabel: '仓库容量：',
    slots: '格',
    islandCompare: '全岛比价雷达',
    backToLocal: '返回本地市场',
    marketTip: '在批发区或邻里低买，在乌节路、莱佛士坊和滨海湾高卖赚取差价。',
    tradingLawWarning: '仅供个人自用——大宗倒卖与无证转售属违法行为。',
    boothOpen: '今日已在此开摊（同区继续交易不扣行动力）',
    firstTradeCost: '今日首次在此区交易消耗 1 点行动力',
    itemCol: '货品',
    buyCol: '买入价',
    sellCol: '卖出价',
    marketCol: '行情',
    stockCol: '库存',
    ownedCol: '持有',
    actionsCol: '操作',
    digitalZeroSlots: '数字服务（0格）',
    slotPerUnit: '格/件',
    avgLabel: '均价',
    buy1: '买1件',
    maxBtn: '全买',
    sell1: '卖1件',
    allBtn: '全卖',
    compareHeader: '今日全岛最低进货地与最高出货地一览（每日凌晨刷新）：',
    buyLowLabel: '最低买入：',
    sellHighLabel: '最高卖出：',
    maxMargin: '最大价差',
    demandLabels: {
      Low: '冷清',
      Normal: '平稳',
      High: '抢手',
      'Hot!': '爆火！',
    },

    currentEmploymentTitle: '当前工作与准证状态',
    studentCompliance: '学生准证合规提示：每5天周期内合法兼职上限为16小时（创意与线上微项目不受此限）。',
    hrsUsed: '小时已用',
    perShift: '/班',
    negotiated: '已谈薪',
    shiftsCompleted: '累计出勤班次：',
    promotionTrack: '晋升进度：',
    toward: '班，下一目标：',
    payrollDelayNotice: '发薪延迟通知：',
    queued: '待发薪资：',
    shiftDoneToday: '今日已上班',
    workShift: '去上班',
    resignRole: '辞去工作',
    currentlyUnemployed: '当前待业中',
    unemployedHint: '可向下方职位投递简历参加面试（消耗2点行动力），或先接零工与倒卖商品周转现金。',
    quickSideGigs: '当地临时零工：',
    todayLabel: '今日次数',
    takeGig: '接单',
    wrongDistrict: '不在该区',
    jobBoardTitle: '新加坡招聘与自由职业布告栏',
    respectsPass: '严格遵守准证工作权限：',
    hiringNearby: '本区热招',
    currentRole: '当前职位',
    eligibleInterview: '符合资格 — 面试 (2 行动力)',
    applyBtn: '申请面试',
    stabilityLabels: {
      Casual: '零工',
      Contract: '合约',
      'Full-Time': '全职',
      'Self-Employed': '自雇创业',
    },

    roomStorageTitle: '房间储物与囤货清单',
    estValueIn: '当前区域估值',
    capacityUsed: '已用空间',
    shelfEmpty: '你的货架空空如也！',
    shelfEmptyHint: '可以去裕廊东、兀兰、小印度或芽笼低价扫货，再到商业区高价抛售。',
    browseMarket: '逛逛当地市场',
    avgCost: '平均成本：',
    hereLabel: '当地卖价',
    ownedGearTitle: '已购房间家电与个人装备',
    noGearYet: '还没有置办房间装备。前往“租房与生活”分页购买电风扇、电饭煲、储物架或冷气机吧！',

    dailyCostTitle: '每日生活消费标准',
    estNightlyBill: '预计今晚账单：',
    dailyMeals: '日常饮食',
    commuteMode: '通勤方式',
    mobileRemittance: '手机套餐与汇款',
    dailyFamilyRemittance: '每日寄钱回家',
    accommodationTitle: '居住环境升级路线',
    upgradeNote: '升级住房后，当前所在区域将成为你的新住址',
    currentHome: '当前住所',
    upgradeDeposit: '升级入住',
    downsizeFree: '搬去更省钱房型（免押金）',
    gearShopTitle: '家电与房间装备商店（搬家可带走！）',
    installedInRoom: '已安装在房间内',
    buyFor: '购买：',
    perTrip: '/趟',

    bankTitle: '本地银行数字储蓄账户',
    bankInterestRate: '每日 +0.4% 利息',
    bankSavings: '银行存款',
    deposit: '存入',
    withdraw: '取出',
    bankHint: '银行存款每日计息，且在凌晨手头现金不足支付房租水电时会自动垫付。',
    debtTitle: '个人贷款与赴新启动债务',
    dailyInterestSuffix: '% 日息',
    remainingDebt: '剩余债务',
    totalNetWorth: '当前总净资产',
    debtFreeBanner: '恭喜！你在新加坡已经彻底还清所有债务！',
    payWithCash: '现金还款',
    payWithBank: '银行卡还款',
    clearAll: '一键清零',
    debtHint: '尽早还清债务能止住滚雪球日息，也是达成最高“在狮城安家”结局的必要条件。',
    tonightDeductions: '今晚预计自动扣费明细',
    housingRent: '每日房租',
    inclUtilitySpike: '含临时水电涨价',
    standardLabel: '标准房租',
    transportBaseline: '基础交通费：',
    mobileInternet: '手机与网络：',
    familyRemittance: '家庭汇款：',
    totalTonight: '今晚总计支出：',
    todayLedgerTitle: '今日收支流水账',
    workGigIncome: '工作与零工收入：',
    marketSalesRev: '市集售货收入：',
    otherWindfalls: '其他进账/人脉相助：',
    transitFaresToday: '今日乘车路费：',
    debtPaidToday: '今日已还债务：',
    otherSpendingToday: '今日其他消费：',

    contactsTitle: '新加坡人脉与邻里圈子',
    socialScoreLabel: '社交网络评分：',
    saysLabel: '说道：',
    relationshipLabel: '好感度',
    favorPrefix: '专属人情',
    relShort: '好感',
    metToday: '今日已聊过',
    chatBtn: '叙旧 (-1 行动力)',
    kopiBtn: '请喝咖啡 ($6)',
    goToMeet: '乘车去拜访',
    unlockAt: '需好感度',
    cooldownPrefix: '冷却中',

    attributesTitle: '个人属性与累计生涯成绩单',
    workEarned: '打工总收入',
    tradingSales: '倒卖总营收',
    rentPaid: '累计房租',
    debtPaid: '累计还债',
    remittedHome: '累计汇款回家',
    diaryLogTitle: '新加坡浮生记事本',
    attrLabels: {
      wealth: '财富（净资产）',
      health: '身体健康',
      energy: '每日精力',
      stress: '精神压力（越低越好）',
      reputation: '社会声望（含住所加成）',
      skills: '职业技能',
      social: '社交人脉',
      happiness: '幸福指数',
    },

    eventTag: '随机事件',
    howRespond: '你会如何应对？',
    lockedPrefix: '未满足条件：',
    outcomeLabel: '事件结果',
    continueBtn: '继续',
    interviewTitle: '求职面试',
    acceptSafely: '稳妥接受该薪资',
    negotiateRaise: '尝试谈薪 +10%（依赖声望）',
    closeBtn: '关闭',
    nightlySettlement: '夜间生活结算',
    workGigEarnings: '打工与零工入账：',
    tradingRevenue: '市集倒卖入账：',
    bankInterestWindfalls: '银行利息与其他进账：',
    rentDeducted: '扣除房租：',
    foodTransportBills: '餐饮、交通与话费：',
    debtInterestAdded: '债务新增利息：',
    debtSuffix: '债务',
    startNextMorning: '迎接明天早晨',

    earlyJourneyEnd: '旅程提前结束',
    complete40Days: '40天新加坡生存挑战完成',
    scoreLabel: '综合评分：',
    characterLabel: '角色身份',
    finalNetWorth: '最终净资产',
    housingReached: '最终居住环境',
    finalCondition: '最终身心状态',
    playAgainBtn: '换个身份或策略再来一局',

    newsBadge: '狮城日报',
    urgentArrearsTicker: '紧急提醒：房东签名已改为“今天不交租就别废话！”',
    defaultDayTicker: '今日快讯：拥车证价格再创新高，只有楼下无糖黑咖啡依然抗通胀。',

    welcomeToast: '欢迎来到新加坡！请合理分配现金、精力与每天的行动力。',
    loadedToast: '已读取保存的游戏进度。',
    resignedToast: '你辞去了当前工作。自由了——但也暂时没了固定工资。',
    lifestyleUpdated: '已更新每日生活消费设置。',
    depositedToast: '已存入银行储蓄账户。',
    withdrewToast: '已从银行取出现金。',
    repaidToast: '已偿还部分债务！',
    unableAmount: '无法完成该金额操作。',
    unableDebt: '无法完成该笔还款。',
  },
};
