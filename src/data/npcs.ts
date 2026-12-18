import type { NpcDef } from '../types/game';

export const NPCS: NpcDef[] = [
  {
    id: 'uncle_tan',
    name: 'Uncle Tan',
    role: 'The Singaporean Landlord',
    homeLocation: 'geylang',
    personality: 'Frugal, sharp-tongued, secretly caring once you pay rent on time.',
    background:
      'Owns two older HDB flats and measures tenant character by whether they switch off the water heater and air-con before leaving.',
    avatarEmoji: '🧓',
    initialRelationship: 20,
    quotes: {
      low: [
        '"Aiyo, air-con switch still on? You think SP Group belongs to my grandfather ah?"',
        '"Rent must be on time. No story, no drama, okay?"',
      ],
      mid: [
        '"Not bad lah, your room quite clean. Keep it up and I won’t raise rent so fast."',
        '"Need extra hanger or mop? Take from storeroom, don’t buy outside waste money."',
      ],
      high: [
        '"Eh, I bought extra char siew pao from Old Airport Road. Take two before go work!"',
        '"You very reliable lah. If you upgrade room next month, I give you good tenant discount."',
      ],
    },
    favorTitle: 'Rent Rebate ($30)',
    favorThreshold: 55,
    favorDescription: 'Uncle Tan knocks $30 off your next rent / cash buffer because you’re a model tenant.',
    favorCooldownDays: 6,
  },
  {
    id: 'mei_ling',
    name: 'Mei Ling',
    role: 'The Malaysian Colleague',
    homeLocation: 'woodlands',
    unlockHint: 'Travel to Woodlands or complete 1 work shift',
    unlockHintZh: '前往兀兰，或完成 1 次上班打卡',
    personality: 'Street-smart, caffeine-powered, knows every $3.50 lunch spot on the island.',
    background:
      'Has worked in Singapore for 4 years, crosses the Causeway every fortnight, and maintains a spreadsheet of cheapest cai fan stalls.',
    avatarEmoji: '👩🏻‍💼',
    initialRelationship: 30,
    quotes: {
      low: [
        '"Tip #1: never order fish at cai fan unless you got bonus this week."',
        '"First month is always blur. Just remember: kopi-O kosong, not kopi!"',
      ],
      mid: [
        '"Wah, you surviving better than I did! Wait till you try the Clementi chicken rice."',
        '"Need cheap snacks to resell? Woodlands wholesale auntie got stock every morning."',
      ],
      high: [
        '"Come, I jio you supper! Also my friend’s boss looking for reliable people — I put in a word."',
        '"We foreigners must look out for each other lah. Here, take my extra EZ-Link top-up voucher."',
      ],
    },
    favorTitle: 'Insider Lunch & Career Tip',
    favorThreshold: 50,
    favorDescription: 'Mei Ling treats you to budget lunch & coaches you (+12 Energy, -8 Stress, +4 Reputation).',
    favorCooldownDays: 4,
  },
  {
    id: 'muthu',
    name: 'Muthu',
    role: 'Indian Food Stall Owner',
    homeLocation: 'little_india',
    unlockHint: 'Travel to Little India or perform an activity there',
    unlockHintZh: '前往小印度，或在小印度参加当地活动',
    personality: 'Warm-hearted, philosophical, remembers everyone’s spice tolerance.',
    background:
      'Runs a beloved Tekka-side nasi briyani and teh tarik stall from 6 AM to 9 PM. Sees every wave of newcomers come and go.',
    avatarEmoji: '👨🏾‍🍳',
    initialRelationship: 28,
    quotes: {
      low: [
        '"Sit, sit! Don’t rush. Good tea needs pulling, good life in Singapore needs patience."',
        '"Spicy or mild? Today looks like you need extra gravy."',
      ],
      mid: [
        '"You’ve got good eyes, friend. Look after your health — hospital bill here no joke!"',
        '"If you ever short of a hot meal after work, Muthu’s kitchen still open."',
      ],
      high: [
        '"Brother/sister, today briyani on the house! Tell me how your plans are going."',
        '"A supplier left extra electronics flyers at my counter — go check Mustafa prices today!"',
      ],
    },
    favorTitle: 'Free Hot Briyani & Health Boost',
    favorThreshold: 45,
    favorDescription: 'Muthu serves a hearty complimentary meal (+22 Energy, +8 Health, +6 Happiness).',
    favorCooldownDays: 4,
  },
  {
    id: 'mateo',
    name: 'Mateo',
    role: 'The Filipino Roommate',
    homeLocation: 'paya_lebar',
    unlockHint: 'Travel to Paya Lebar or reach Day 3',
    unlockHintZh: '前往巴耶利峇，或生存至第 3 天',
    personality: 'Cheerful, resourceful, always plays acoustic guitar on Sunday evenings.',
    background:
      'Works hotel front-desk shifts, sends money home faithfully, and knows every remittance rate and budget weekend hangout.',
    avatarEmoji: '🧑🏽‍🎤',
    initialRelationship: 32,
    quotes: {
      low: [
        '"Hey! Need the laundry rack? Just leave space for my uniform shirt ah."',
        '"First week feels lonely, I know. Come join our Sunday Paya Lebar merienda sometime!"',
      ],
      mid: [
        '"Check the remittance rate at Lucky Plaza or Little India before sending — saves 2-3%!"',
        '"Man, double shift today. Let’s split a $10 family pizza tonight?"',
      ],
      high: [
        '"You’re basically family here now. Keep going — we’re both making it work!"',
        '"My cousin’s friend needs help moving boxes and pays cash — want me to pass the contact?"',
      ],
    },
    favorTitle: 'Morale Jam & Side Hustle Lead',
    favorThreshold: 50,
    favorDescription: 'Mateo boosts your spirits and passes a quick cash referral (+$45 cash, -12 Stress, +10 Happiness).',
    favorCooldownDays: 5,
  },
  {
    id: 'bernard',
    name: 'Bernard',
    role: 'Demanding Office Manager',
    homeLocation: 'raffles_place',
    unlockHint: 'Travel to Raffles Place or reach 25 Reputation',
    unlockHintZh: '前往莱佛士坊，或声望达到 25',
    personality: 'KPI-obsessed, speaks in corporate acronyms, respects results over excuses.',
    background:
      'Survived 15 years of Raffles Place restructuring. Tough as nails in meetings, yet genuinely rewards people who deliver cleanly.',
    avatarEmoji: '👔',
    initialRelationship: 12,
    quotes: {
      low: [
        '"Let’s circle back when your deck actually has actionable metrics, okay?"',
        '"In CBD, nobody pays for effort. They pay for turnaround time."',
      ],
      mid: [
        '"Your last deliverable was actually solid. Keep that standard and people notice."',
        '"Tip from me: never burn out silently. Manage expectations before Friday."',
      ],
      high: [
        '"Listen, a senior hiring manager asked me who’s sharp. I gave them your name."',
        '"Coffee’s on me. You’ve got proper Singapore hustle — respect."',
      ],
    },
    favorTitle: 'Executive Reference (+8 Rep & +4 Skills)',
    favorThreshold: 60,
    favorDescription: 'Bernard endorses you across CBD networks (+8 Reputation, +4 Skills).',
    favorCooldownDays: 6,
  },
  {
    id: 'raju',
    name: 'Raju',
    role: 'Experienced Foreign Engineer',
    homeLocation: 'jurong_east',
    unlockHint: 'Travel to Jurong East or complete 2 side gigs',
    unlockHintZh: '前往裕廊东，或完成 2 次兼职零工',
    personality: 'Calm, observant, knows every practical rule and scam to avoid.',
    background:
      'Eight years in Singapore’s logistics and engineering sector. Has helped dozens of newcomers navigate contracts, clinics, and landlords.',
    avatarEmoji: '👷🏽‍♂️',
    initialRelationship: 25,
    quotes: {
      low: [
        '"Always read your salary slip and keep photos of receipts. Trust, but verify."',
        '"Don’t borrow from shady unlicensed lenders — ever. Even if rent is tomorrow."',
      ],
      mid: [
        '"Jurong warehouses drop surplus appliances cheap on weekday mornings. Good side trade."',
        '"Take care of your back and knees. Money can earn back, body cannot."',
      ],
      high: [
        '"You handle yourself well. If you ever run low on cash for stock, I can spot you a bit."',
        '"Come, I introduce you to the Jurong wholesale supervisor — steady shifts there."',
      ],
    },
    favorTitle: 'Veteran Survival Aid (+$60 Cash, +5 Health)',
    favorThreshold: 55,
    favorDescription: 'Raju hooks you up with a vetted clearance buy & tonic (+$60 cash, +5 Health).',
    favorCooldownDays: 6,
  },
  {
    id: 'kelvin',
    name: 'Kelvin',
    role: 'The Recruitment Agent',
    homeLocation: 'orchard',
    unlockHint: 'Travel to Orchard or land any job',
    unlockHintZh: '前往乌节路，或成功入职任意工作',
    personality: 'Fast-talking, always checking two phones, knows every salary band.',
    background:
      'Places talent across Orchard retail, CBD tech, and Paya Lebar SMEs. Loves candidates who look presentable and know their worth.',
    avatarEmoji: '📱',
    initialRelationship: 18,
    quotes: {
      low: [
        '"Bro/sis, your CV needs punch! Right now hiring managers look at it for 4 seconds."',
        '"Pass quotas are tight this quarter — boost your Skills first then call me."',
      ],
      mid: [
        '"Okay, now your profile is competitive! Watch how you negotiate the base pay."',
        '"Orchard luxury counters pay extra if your Reputation is above 50."',
      ],
      high: [
        '"VIP headhunt alert! I coached the client to waive one round for you — go apply!"',
        '"You’re one of my top placements this month. Let’s get you that upgrade."',
      ],
    },
    favorTitle: 'Interview Coaching (+6 Rep, +3 Skills)',
    favorThreshold: 50,
    favorDescription: 'Kelvin polishes your CV and preps you for negotiations (+6 Reputation, +3 Skills).',
    favorCooldownDays: 5,
  },
  {
    id: 'auntie_lim',
    name: 'Auntie Lim',
    role: 'Helpful Local Neighbour',
    homeLocation: 'tampines',
    unlockHint: 'Travel to Tampines or rent an HDB/Condo/Studio',
    unlockHintZh: '前往淡滨尼，或升级租住组屋/公寓/单身公寓',
    personality: 'Talkative, fiercely kind, knows every neighbourhood discount and herbal soup.',
    background:
      'Retired clerk living two doors down in the HDB block. Adopts lonely newcomers with homemade soup and unsolicited life advice.',
    avatarEmoji: '👵🏻',
    initialRelationship: 30,
    quotes: {
      low: [
        '"Aiya, why you look so thin? Eat instant noodles again hor?"',
        '"FairPrice yellow-tag discount is after 7 PM, remember ah!"',
      ],
      mid: [
        '"Here, I boiled lotus root soup — bring container over later!"',
        '"My nephew selling his good study table cheap. You want or want to resell?"',
      ],
      high: [
        '"Singapore can feel cold sometimes, lah, but you got neighbour here already."',
        '"Take this red packet $38 for good luck — don’t argue with Auntie!"',
      ],
    },
    favorTitle: 'Auntie’s Herbal Soup & Red Packet',
    favorThreshold: 50,
    favorDescription: 'Auntie Lim feeds you nourishing soup & slips you a lucky angbao (+$38, +10 Health, +10 Happiness).',
    favorCooldownDays: 5,
  },
  {
    id: 'chloe',
    name: 'Chloe',
    role: 'Ambitious Entrepreneur',
    homeLocation: 'bugis',
    unlockHint: 'Travel to Bugis or complete your first market trade',
    unlockHintZh: '前往武吉士，或完成首次市集买卖交易',
    personality: 'Energetic, trend-obsessed, always pitching the next pop-up or e-commerce angle.',
    background:
      'Runs an indie lifestyle brand out of Bugis & Marina Bay weekend markets. Loves trading market intel and collaborating with hustlers.',
    avatarEmoji: '👩🏻‍🎨',
    initialRelationship: 22,
    quotes: {
      low: [
        '"Don’t just trade random stuff — watch what Marina Bay and Orchard folks actually crave!"',
        '"Margins live in the spread between heartland wholesale and CBD convenience."',
      ],
      mid: [
        '"Blind boxes and digital service packs are printing money this week if you time it."',
        '"Want to split a Bugis pop-up table sometime? Your hustle energy is legit."',
      ],
      high: [
        '"Partner! My corporate client wants digital packs fast — take this $95 commission!"',
        '"Honestly, you’ve got founder instincts. Don’t stay stuck in survival mode forever."',
      ],
    },
    favorTitle: 'Pop-Up Collaboration (+$90 Cash, +4 Skills)',
    favorThreshold: 60,
    favorDescription: 'Chloe cuts you in on a weekend pop-up commission (+$90 cash, +4 Skills, -4 Stress).',
    favorCooldownDays: 6,
  },
  {
    id: 'jiahao',
    name: 'Jiahao',
    role: 'Shy Software Engineer',
    homeLocation: 'marina_bay',
    hiddenUntilUnlocked: true,
    personality:
      'Shy, chubby Chinese software engineer who rarely speaks up in stand-ups, yet quietly rescues your toughest production bugs.',
    background:
      'Works in the corner cubicle at Marina FinTech Labs with a noisy mechanical keyboard, two iced Milos, and a tin of homemade pineapple tarts.',
    avatarEmoji: '🧑‍💻',
    initialRelationship: 35,
    quotes: {
      low: [
        '"Oh—hi! Sorry, I didn’t mean to startle you… your TypeScript types are really clean."',
        '"If the staging server throws 502 again, ping me anytime lah… I’m usually still here."',
      ],
      mid: [
        '"I brought extra iced Milo and pineapple tarts from my mom—want some while we debug?"',
        '"Honestly, having someone reliable in the next cubicle makes sprint week way less scary."',
      ],
      high: [
        '"Hey, anytime you need a referral or late-night hotfix buddy, I’ve got your back 100%!"',
        '"Let’s grab late-night prata after deploy—my treat this time!"',
      ],
    },
    favorTitle: 'Pair-Debug & Snack Care Pack',
    favorThreshold: 55,
    favorDescription:
      'Jiahao quietly pairs with you to squash a nasty bug and shares Milo (+10 Energy, -10 Stress, +4 Skills, +4 Reputation).',
    favorCooldownDays: 5,
  },
  {
    id: 'uncle_ah_hock',
    name: 'Uncle Ah Hock',
    role: 'Low-Key Shophouse Millionaire',
    homeLocation: 'chinatown',
    hiddenUntilUnlocked: true,
    personality:
      'Wears a $4 pagoda singlet and rubber flip-flops, yet quietly owns half a street of heritage shophouses and remembers everyone who was kind to him.',
    background:
      'Used to wander MRT exits looking lost with heavy plastic bags, testing who in busy Singapore would still stop to help an old man expecting nothing back.',
    avatarEmoji: '👴',
    initialRelationship: 75,
    quotes: {
      low: [
        '"Money can earn back anytime lah, good heart very hard to find."',
        '"Don’t call me Chairman—just call me Uncle Ah Hock can already!"',
      ],
      mid: [
        '"Come sit, I order kopi-O kosong for us. Tell Uncle how your work going."',
        '"When I started in the 1970s, I also slept in cramped room and counted every coin."',
      ],
      high: [
        '"You helped me time and again when you thought I had zero dollars. Uncle never forgets!"',
        '"Take this shophouse dividend angbao—invest in yourself and stay steady!"',
      ],
    },
    favorTitle: 'Shophouse Angel Blessing (+$180 Cash)',
    favorThreshold: 70,
    favorDescription:
      'Uncle Ah Hock slips you a $180 shophouse dividend packet and encouraging tea (+$180 cash, -8 Stress, +8 Happiness, +4 Reputation).',
    favorCooldownDays: 6,
  },
  {
    id: 'yuxin',
    name: 'Yu Xin',
    role: 'Gentle NUS Junior',
    homeLocation: 'clementi',
    unlockHint: 'Study at Campus Library in Clementi 3 times',
    unlockHintZh: '在金文泰校园图书馆自习 3 次',
    personality:
      'Soft-spoken, sweet, and thoughtful—always carries pastel highlighters, warm soy milk, and neatly color-coded study notes.',
    background:
      'A Year 2 NUS student who spends her afternoons at the Clementi campus library and quietly cheers on everyone working hard toward their dreams.',
    avatarEmoji: '👩🏻‍🎓',
    initialRelationship: 34,
    quotes: {
      low: [
        '"Um… hi! I saved a quiet seat by the window if you’re studying today too."',
        '"Don’t push yourself too hard, okay? Take a short break and drink some water!"',
      ],
      mid: [
        '"I bought an extra cup of warm soy milk from the canteen—here, for you!"',
        '"Seeing you focus so seriously every time makes me want to work harder too."',
      ],
      high: [
        '"Whenever you feel tired in Singapore, you can always come sit with me at the library."',
        '"I organized these career & tech notes just for you—I really believe you’ll do amazing!"',
      ],
    },
    favorTitle: 'Library Study Notes & Warm Milk Tea',
    favorThreshold: 50,
    favorDescription:
      'Yu Xin shares her neat notes and treats you to warm milk tea (+12 Energy, -12 Stress, +8 Happiness, +4 Skills).',
    favorCooldownDays: 4,
  },
  {
    id: 'dr_wei',
    name: 'Dr. Wei',
    role: 'Legend of Singapore’s High-Tech Circle',
    homeLocation: 'marina_bay',
    hiddenUntilUnlocked: true,
    personality:
      'Understated, mild-mannered, and razor-sharp—a legendary principal engineer and systems architect who dresses simply, speaks softly, yet sees straight to the heart of every problem.',
    background:
      'Quietly architected the core infrastructure behind two Southeast Asian unicorns and now mentors Singapore’s rarest technical minds over coffee around Marina Bay and One-North.',
    avatarEmoji: '🧠',
    initialRelationship: 42,
    quotes: {
      low: [
        '"True mastery never needs loud LinkedIn posts. Your craft speaks for itself."',
        '"Singapore rewards reliability first—and rare technical depth above everything else."',
      ],
      mid: [
        '"Let’s talk systems design over single-origin espresso—few people in town can keep up."',
        '"Whenever you’re ready to build something of your own, my syndicate door is open."',
      ],
      high: [
        '"You’ve earned a seat at the table that takes most people a decade in Singapore to reach."',
        '"Here—a private advisory retainer from my portfolio founders. Well deserved."',
      ],
    },
    favorTitle: 'Deep-Tech Advisory Retainer (+$220 Cash, +6 Rep)',
    favorThreshold: 60,
    favorDescription:
      'Dr. Wei connects you with a high-stakes advisory review (+$220 cash, +6 Reputation, -6 Stress).',
    favorCooldownDays: 6,
  },
];

export const NPCS_BY_ID: Record<string, NpcDef> = Object.fromEntries(NPCS.map((n) => [n.id, n]));
