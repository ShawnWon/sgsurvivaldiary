import type { GameEventDef } from '../types/game';

export const GAME_EVENTS: GameEventDef[] = [
  // FUNNY EVENTS
  {
    id: 'ev_kopi_order',
    title: 'The Kopi Vocabulary Ambush',
    category: 'Funny',
    description:
      'Half-asleep at the kopitiam, you order "iced coffee" instead of "kopi-O kosong peng". The uncle pours condensed milk, evaporated milk, sugar, and judgment into a cup—and rings up an artisanal surcharge.',
    weight: 10,
    choices: [
      {
        id: 'pay_smile',
        label: 'Pay $5.50 quietly and learn the lingo',
        hint: '-$5 cash, +2 Reputation, +2 Happiness (sweet caffeine!) ',
        requireCash: 5,
        resolve: () => ({
          narrative:
            'You sip the sugar-bomb quietly while rehearsing "kopi-C siew dai" in your head. The uncle nods approvingly at your humility.',
          cashDelta: -5,
          reputationDelta: 2,
          happinessDelta: 2,
          energyDelta: 6,
        }),
      },
      {
        id: 'ask_teach',
        label: 'Ask the uncle to teach you proper ordering',
        hint: '-$4 cash, +3 Reputation, +4 Happiness',
        resolve: () => ({
          narrative:
            'Uncle laughs and gives you a 90-second crash course in Kopi, Teh, C, O, Kosong, and Peng. You unlock true local survival literacy.',
          cashDelta: -4,
          reputationDelta: 3,
          happinessDelta: 4,
          energyDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_cai_fan_paradise',
    title: 'The $3.50 Cai Fan Miracle',
    category: 'Funny',
    requireUnlockedNpcId: 'mei_ling',
    description:
      'Mei Ling drags you down an unassuming HDB corridor to a hidden economy-rice stall. Two veg, one generous ladle of braised pork, and curry gravy — all for $3.50. Your worldview shifts.',
    weight: 10,
    choices: [
      {
        id: 'buy_two',
        label: 'Eat one now and dabao dinner too ($7)',
        hint: '-$7 cash, +18 Energy, +8 Happiness, -5 Stress',
        requireCash: 7,
        resolve: () => ({
          narrative:
            'Two full meals for $7 in Singapore feels like finding an exploit in the matrix. You walk out glowing.',
          cashDelta: -7,
          energyDelta: 18,
          happinessDelta: 8,
          stressDelta: -5,
          npcId: 'mei_ling',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'thank_colleague',
        label: 'Eat one plate and treat Mei Ling to kopi ($5)',
        hint: '-$5 cash, +12 Energy, +8 Relationship with Mei Ling',
        resolve: () => ({
          narrative:
            '"Next time I show you the $2.50 wanton mee!" Mei Ling grins. Best $5 investment this week.',
          cashDelta: -5,
          energyDelta: 12,
          happinessDelta: 6,
          npcId: 'mei_ling',
          npcRelDelta: 8,
        }),
      },
    ],
  },
  {
    id: 'ev_wrong_mrt_line',
    title: 'Wrong MRT Platform Blues',
    category: 'Funny',
    description:
      'You dash onto a waiting train without checking the signboard. 45 minutes later you emerge blinking at an unfamiliar terminal wondering how East-West became North-South.',
    weight: 9,
    choices: [
      {
        id: 'ride_back',
        label: 'Sigh and take the MRT all the way back',
        hint: '-1 Time (AP), -$2 fare, +5 Stress',
        resolve: () => ({
          narrative:
            'You stand squished beside someone’s giant umbrella all the way back. At least you memorised the interchange map.',
          timeDelta: -1,
          cashDelta: -2,
          stressDelta: 5,
          happinessDelta: -3,
        }),
      },
      {
        id: 'explore_station',
        label: 'Grab a snack & turn it into mini sightseeing',
        hint: '-$6 cash, -1 Time, -4 Stress, +5 Happiness',
        requireCash: 6,
        resolve: () => ({
          narrative:
            'You buy an egg tart near the exit, watch a sunset over HDB blocks, and decide getting lost isn’t the worst.',
          timeDelta: -1,
          cashDelta: -6,
          stressDelta: -4,
          happinessDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_landlord_cleaning_fee',
    title: 'The Mysterious "Corridor Dust Fee"',
    category: 'Funny',
    isNegative: true,
    description:
      'Your landlord texts a blurry photo of three grains of dust near the shoe rack and announces a "mandatory monthly corridor sanitation levy" of $45.',
    weight: 8,
    choices: [
      {
        id: 'negotiate_clean',
        label: 'Offer to scrub the corridor yourself instead',
        hint: '-12 Energy, +3 Reputation, Uncle Tan +5 Relationship',
        resolve: () => ({
          narrative:
            'Twenty minutes with a mop and Dettol later, Uncle Tan mutters "okay lah, good tenant" and drops the fee.',
          energyDelta: -12,
          reputationDelta: 3,
          stressDelta: 4,
          npcId: 'uncle_tan',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'pay_fee',
        label: 'Just pay the $65 to avoid drama',
        hint: '-$65 cash, +8 Stress, -6 Happiness',
        requireCash: 65,
        resolve: () => ({
          narrative:
            'You PayNow $65 with a tight smile. Your bank app whispers "emotional damage".',
          cashDelta: -65,
          stressDelta: 8,
          happinessDelta: -6,
        }),
      },
      {
        id: 'cite_tenancy',
        label: 'Politely point out your written tenancy agreement',
        hint: 'Requires Reputation >= 40; -2 AP, +6 Stress, -3 Uncle Tan rel (saves $45)',
        requireStat: { key: 'reputation', min: 40 },
        resolve: () => ({
          narrative:
            'You spend two tense hours screenshotting clauses and debating the landlord. Fee waived, though the argument leaves you drained.',
          timeDelta: -2,
          stressDelta: 6,
          npcId: 'uncle_tan',
          npcRelDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_moving_chicken_rice',
    title: 'Paid in Chicken Rice',
    category: 'Funny',
    requireUnlockedNpcId: 'mateo',
    description:
      'An acquaintance asks if you can spend your Saturday afternoon helping them move four wardrobes and 18 boxes. "Can belanja you roasted chicken rice after!"',
    weight: 8,
    choices: [
      {
        id: 'help_move',
        label: 'Help haul the boxes (for chicken rice & goodwill)',
        hint: '-22 Energy, -2 Time, +4 Reputation, +6 Social/Mateo rel, +6 Happiness',
        requireTime: 1,
        requireEnergy: 22,
        resolve: () => ({
          narrative:
            'Your arms feel like noodles, but the roasted chicken rice with extra chili hits different—and they insist on slipping you $25 for Grab.',
          energyDelta: -22,
          timeDelta: -1,
          cashDelta: 25,
          reputationDelta: 4,
          happinessDelta: 6,
          npcId: 'mateo',
          npcRelDelta: 7,
        }),
      },
      {
        id: 'decline_politely',
        label: 'Politely decline — your spine needs rest',
        hint: '+4 Energy, -2 Reputation',
        resolve: () => ({
          narrative:
            'You send a polite "sorry got errands" sticker and enjoy your afternoon in peace.',
          energyDelta: 4,
          reputationDelta: -2,
        }),
      },
    ],
  },
  {
    id: 'ev_carousell_lowballer',
    title: '"Bro Can $15 Fast Deal Tonight?"',
    category: 'Funny',
    isNegative: true,
    description:
      'You listed a perfectly good gadget online for $85. Within 4 minutes, someone messages: "Hi bro $15 cash fast deal at Boon Lay MRT 11pm? Student pls."',
    weight: 8,
    choices: [
      {
        id: 'counter_offer',
        label: 'Haggle calmly like a Carousell grandmaster',
        hint: '+$75 cash if Skills >= 40, +2 Skills',
        resolve: ({ stats }) => {
          if (stats.skills >= 40) {
            return {
              narrative:
                'You counter at $78 firm, attach crisp photos, and another buyer snaps it up within an hour!',
              narrativeZh: '你果断还价 $78 一口价并补上高清实拍图，不到一小时就被另一位爽快买家秒拍带走！',
              cashDelta: 75,
              skillsDelta: 2,
              happinessDelta: 5,
            };
          }
          return {
            narrative:
              'You go back and forth for 20 messages before they ghost you. At least you learned negotiation patience.',
            narrativeZh: '你和对方来回拉扯了二十条消息，结果对方直接已读不回。好歹练出了几分砍价耐心。',
            stressDelta: 4,
            skillsDelta: 2,
          };
        },
      },
      {
        id: 'block_ignore',
        label: 'Reply "no thanks" and mute notifications',
        hint: '-1 AP, +4 Stress, -3 Happiness',
        resolve: () => ({
          narrative: 'You block the lowballer after they spam ten angry messages—no sale tonight, and your evening mood is soured.',
          timeDelta: -1,
          stressDelta: 4,
          happinessDelta: -3,
        }),
      },
    ],
  },

  // FINANCIAL EVENTS
  {
    id: 'ev_salary_delayed',
    title: 'Payroll "System Upgrade" Delay',
    category: 'Financial',
    isNegative: true,
    description:
      'HR sends a cheerful email titled "Exciting Payroll Migration!" — buried in paragraph four is news that your next salary payout is delayed by 2 days.',
    requireEmployed: true,
    weight: 8,
    choices: [
      {
        id: 'absorb_calmly',
        label: 'Budget tightly and wait out the delay',
        hint: 'Salary delayed 2 days, +8 Stress, +3 Reputation',
        resolve: () => ({
          narrative:
            'You switch to instant noodles and cai fan spreadsheets for two days. Management appreciates your composure.',
          salaryDelayDays: 2,
          stressDelta: 8,
          reputationDelta: 3,
          happinessDelta: -5,
        }),
      },
      {
        id: 'request_advance',
        label: 'Politely ask HR for a partial $120 advance',
        hint: '+$120 cash now, salary delayed 1 day, -2 Reputation',
        resolve: () => ({
          narrative:
            'You explain your rent cycle clearly. HR approves a $120 cash advance from petty cash—awkward, but rent is safe.',
          cashDelta: 120,
          salaryDelayDays: 1,
          reputationDelta: -2,
          stressDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_rent_hike_notice',
    title: 'Landlord Mentions "Market Rates"',
    category: 'Financial',
    isNegative: true,
    repeatable: true,
    description:
      'Your landlord casually sends a screenshot of property listings nearby. "Everything going up lah, next 5 days utility surcharge +$12/day unless we adjust."',
    weight: 7,
    choices: [
      {
        id: 'accept_surcharge',
        label: 'Accept the temporary +$10/day utility adjustment',
        hint: '+$10/day rent for 5 days, Uncle Tan +3 rel',
        resolve: () => ({
          narrative:
            'It stings, though you keep the roof over your head without burning bridges.',
          rentSpikeAmount: 10,
          rentSpikeDays: 5,
          stressDelta: 6,
          npcId: 'uncle_tan',
          npcRelDelta: 3,
        }),
      },
      {
        id: 'offer_upkeep',
        label: 'Offer bulk cleaning & minor fixes to freeze rent',
        hint: '-20 Energy, -1 Time, +$0 rent hike!',
        resolve: () => ({
          narrative:
            'You descale the kettle, fix a squeaky hinge, and clean the fan blades. Landlord grunts "okay okay, keep old rate."',
          energyDelta: -20,
          timeDelta: -1,
          skillsDelta: 2,
          happinessDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_below_market_find',
    title: 'Clearance Crate Treasure!',
    category: 'Financial',
    requireUnlockedNpcId: 'chloe',
    description:
      'A small shop shutting down near your block is clearing unopened GaN chargers and phone accessories at half price—cash only, right now.',
    weight: 9,
    choices: [
      {
        id: 'buy_bundle',
        label: 'Buy 4 packs at wholesale ($55)',
        hint: '-$55 cash, get 4 Phone Accessories (worth ~$112+)',
        requireCash: 55,
        resolve: () => ({
          narrative:
            'Score! You pack 4 brand-new charger sets into your bag, ready to flip in Orchard or Raffles Place.',
          cashDelta: -55,
          freeItem: { itemId: 'phone_accessories', qty: 4 },
          happinessDelta: 6,
        }),
      },
      {
        id: 'tip_off_chloe',
        label: 'Pass the tip to Chloe instead',
        hint: '+$20 finder fee, +8 Relationship with Chloe',
        resolve: () => ({
          narrative:
            'Chloe sweeps the whole shelf and Venmos/PayNows you a $20 thank-you cut immediately.',
          cashDelta: 20,
          npcId: 'chloe',
          npcRelDelta: 8,
          reputationDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_phone_breaks',
    title: 'Cracked Screen Disaster',
    category: 'Financial',
    isNegative: true,
    description:
      'Your phone slips while tapping your EZ-Link card at the gantry. Spiderweb glass—and half the touchscreen refuses to register PayNow.',
    weight: 8,
    choices: [
      {
        id: 'sim_lim_repair',
        label: 'Budget screen repair in Little India / Sim Lim ($120)',
        hint: '-$120 cash, -1 Time, fixed fast',
        requireCash: 120,
        resolve: () => ({
          narrative:
            'A friendly technician swaps the glass in 35 minutes for $120. Crisis averted, wallet bruised!',
          cashDelta: -120,
          timeDelta: -1,
          stressDelta: 5,
        }),
      },
      {
        id: 'cracked_limp',
        label: 'Put clear tape over it and endure',
        hint: '$0 spent, +10 Stress, -6 Happiness, -3 Reputation',
        resolve: () => ({
          narrative:
            'Every QR payment takes four tries and a mild cut on your thumb, but your wallet stays intact.',
          stressDelta: 10,
          happinessDelta: -6,
          reputationDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_medical_bill',
    title: 'Sudden Tropical Flu & Clinic Visit',
    category: 'Health',
    isNegative: true,
    description:
      'Going from 34°C humid heat into 17°C office air-con gave you a splitting fever and cough. Ignoring it could tank your health.',
    weight: 8,
    choices: [
      {
        id: 'proper_gp',
        label: 'Visit neighbourhood GP & buy meds ($45)',
        hint: '-$45 cash, +16 Health, -6 Stress',
        requireCash: 45,
        resolve: () => ({
          narrative:
            'Three packets of pills and an official MC later, you sweat out the fever and wake up human again.',
          cashDelta: -45,
          healthDelta: 16,
          stressDelta: -6,
        }),
      },
      {
        id: 'herbal_rest',
        label: 'Drink Pei Pa Koa, herbal tea & sleep early ($10)',
        hint: '-$10 cash, -1 Time, +5 Health, -10 Energy',
        requireCash: 10,
        resolve: () => ({
          narrative:
            'Cheap traditional remedies take the edge off, though recovery is slower.',
          cashDelta: -10,
          timeDelta: -1,
          healthDelta: 5,
          energyDelta: -10,
        }),
      },
      {
        id: 'power_through',
        label: 'Ignore it and push through',
        hint: '-14 Health, -12 Energy, +10 Stress',
        resolve: () => ({
          narrative:
            'Bad call. You shiver through the afternoon and lose productivity all day.',
          healthDelta: -14,
          energyDelta: -12,
          stressDelta: 10,
        }),
      },
    ],
  },
  {
    id: 'ev_business_opportunity',
    title: 'Pop-Up Bulk Snack Order',
    category: 'Financial',
    description:
      'A local office pantry coordinator wants 6 boxes of artisanal snacks before tomorrow’s townhall—and offers $35 per box if you can source them.',
    weight: 7,
    choices: [
      {
        id: 'source_and_flip',
        label: 'Front $110 wholesale and deliver tonight',
        hint: '-$110 cash -> immediate +$210 revenue (+$100 profit!), -2 Time',
        requireCash: 110,
        requireTime: 2,
        requireEnergy: 14,
        resolve: () => ({
          narrative:
            'You grab cartons from a distributor, deliver them before closing, and pocket $100 net profit on the spot!',
          cashDelta: 100,
          timeDelta: -2,
          energyDelta: -14,
          reputationDelta: 3,
        }),
      },
      {
        id: 'pass_for_now',
        label: 'Too stretched right now — skip it',
        hint: 'No cost, save energy',
        resolve: () => ({
          narrative: 'You let the lead pass. Live to hustle another day.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },

  // SOCIAL EVENTS
  {
    id: 'ev_supper_invite',
    title: 'Late-Night Prata & Teh Tarik Invite',
    category: 'Social',
    requireUnlockedNpcId: 'mei_ling',
    description:
      'After a long day, local colleagues ask: "Eh, going Jalan Kayu / Geylang for supper lah. Come or not?" Your wallet whispers no, your soul whispers yes.',
    weight: 10,
    choices: [
      {
        id: 'join_supper',
        label: 'Go for supper and split the bill ($14)',
        hint: '-$14 cash, +12 Happiness, -12 Stress, +3 Reputation, +6 Mei Ling rel',
        requireCash: 14,
        resolve: () => ({
          narrative:
            'Over crispy tissue prata at 11 PM, everyone trades landlord horror stories. You realise you’re not alone in this city.',
          cashDelta: -14,
          happinessDelta: 12,
          stressDelta: -12,
          reputationDelta: 3,
          energyDelta: 6,
          npcId: 'mei_ling',
          npcRelDelta: 6,
        }),
      },
      {
        id: 'just_drink',
        label: 'Come along for just $2 Teh O Limau',
        hint: '-$2 cash, +6 Happiness, -6 Stress, +3 Reputation',
        requireCash: 2,
        resolve: () => ({
          narrative:
            'Smart compromise! You spend $2, laugh for an hour, and still protect your budget.',
          cashDelta: -2,
          happinessDelta: 6,
          stressDelta: -6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'skip_sleep',
        label: 'Stay home and sleep early',
        hint: '+10 Energy, -3 Happiness',
        resolve: () => ({
          narrative: 'You save every cent and crash early, staring briefly at the ceiling fan.',
          energyDelta: 10,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_family_remit_call',
    title: 'Late-Night Video Call from Home',
    category: 'Social',
    allowedCharacters: [
      'malaysian',
      'indian_it',
      'filipino_service',
      'intl_student',
      'european_expat',
      'myanmar_exile',
    ],
    description:
      'Your family calls on WhatsApp video. Everyone says they’re fine, though you catch your mother mentioning a sudden roof/medical bill back home.',
    weight: 8,
    choices: [
      {
        id: 'send_extra_120',
        label: 'Send an extra $120 home right away',
        hint: '-$120 cash, +14 Happiness, +3 Reputation, -6 Stress',
        requireCash: 120,
        resolve: () => ({
          narrative:
            'Watching their shoulders drop with relief over video makes every overtime hour feel worth it.',
          cashDelta: -120,
          happinessDelta: 14,
          reputationDelta: 3,
          stressDelta: -6,
        }),
      },
      {
        id: 'send_50',
        label: 'Send $50 and promise more after payday',
        hint: '-$50 cash, +6 Happiness, +3 Stress',
        requireCash: 50,
        resolve: () => ({
          narrative:
            'You transfer what you can safely spare without risking eviction. They tell you to eat properly first.',
          cashDelta: -50,
          happinessDelta: 6,
          stressDelta: 3,
        }),
      },
      {
        id: 'explain_tight',
        label: 'Be honest about tight finances this week',
        hint: '$0 spent, +8 Stress, -8 Happiness',
        resolve: () => ({
          narrative:
            'They reassure you gently, yet the guilt lingers after the call ends.',
          stressDelta: 8,
          happinessDelta: -8,
        }),
      },
    ],
  },
  {
    id: 'ev_homesickness',
    title: 'The Quiet Sunday Homesickness Wave',
    category: 'Social',
    requireUnlockedNpcId: 'auntie_lim',
    requireHousing: ['small_hdb', 'furnished_hdb'],
    allowedCharacters: [
      'malaysian',
      'indian_it',
      'filipino_service',
      'intl_student',
      'european_expat',
      'myanmar_exile',
    ],
    description:
      'Sunday rain patters against the HDB window while neighbours cook family dinner next door. For a moment, Singapore feels vast, loud, and impossibly far from home.',
    weight: 9,
    choices: [
      {
        id: 'cook_comfort_meal',
        label: 'Buy home ingredients & cook a comfort dish ($16)',
        hint: '-$16 cash, +14 Happiness, -14 Stress, +4 Health',
        requireCash: 16,
        resolve: () => ({
          narrative:
            'You share a portion with Mateo and Auntie Lim. Good food turns a rented room into a tiny home.',
          cashDelta: -16,
          happinessDelta: 14,
          stressDelta: -14,
          healthDelta: 4,
          npcId: 'auntie_lim',
          npcRelDelta: 6,
        }),
      },
      {
        id: 'walk_free',
        label: 'Walk through the park & call an old friend',
        hint: '$0 spent, -8 Stress, +7 Happiness',
        resolve: () => ({
          narrative:
            'An hour under tropical rain trees and a funny voice note from home steady your heartbeat.',
          stressDelta: -8,
          happinessDelta: 7,
        }),
      },
    ],
  },
  {
    id: 'ev_helpful_contact',
    title: 'Connection at the MRT Queue',
    category: 'Social',
    requireUnlockedNpcId: 'chloe',
    description:
      'During a minor train delay, you spot Chloe juggling a dropped folder of pop-up design boards and rush over to help her gather them.',
    weight: 7,
    choices: [
      {
        id: 'exchange_linkedin',
        label: 'Catch up warmly and brainstorm her upcoming freelance drop',
        hint: '+3 Reputation, +6 Chloe rel',
        requireReputation: 30,
        resolve: () => ({
          narrative:
            'By the time the train arrives, you’ve landed a warm contact and a neat $30 micro-referral.',
          cashDelta: 30,
          reputationDelta: 3,
          npcId: 'chloe',
          npcRelDelta: 6,
        }),
      },
      {
        id: 'quick_nod',
        label: 'Hand it over with a polite smile',
        hint: '+3 Reputation, +3 Happiness',
        resolve: () => ({
          narrative: 'A tiny moment of kindness in rush-hour Singapore.',
          reputationDelta: 3,
          happinessDelta: 3,
        }),
      },
    ],
  },

  // CAREER EVENTS
  {
    id: 'ev_manager_overtime',
    title: 'Urgent Overtime Request',
    category: 'Career',
    description:
      'Your supervisor asks if you can stay late to rescue an urgent client shipment/report. Overtime pays well—if your energy holds.',
    requireEmployed: true,
    requireUnlockedNpcId: 'bernard',
    weight: 9,
    choices: [
      {
        id: 'accept_ot',
        label: 'Take the overtime shift (+$95)',
        hint: '+$95 cash, -24 Energy, +12 Stress, +3 Reputation, +4 Bernard rel',
        requireEnergy: 24,
        resolve: () => ({
          narrative:
            'By 9:30 PM your eyes blur, but the extra $95 hits immediately and management remembers who stepped up.',
          cashDelta: 95,
          energyDelta: -24,
          stressDelta: 12,
          reputationDelta: 3,
          npcId: 'bernard',
          npcRelDelta: 4,
        }),
      },
      {
        id: 'decline_ot',
        label: 'Explain you have personal commitments tonight',
        hint: '-2 Stress, protect health & energy',
        resolve: () => ({
          narrative: 'You set a healthy boundary and leave on time. Tomorrow’s energy matters too.',
                            }),
      },
    ],
  },
  {
    id: 'ev_salary_raise_review',
    title: 'Mid-Contract Performance Check-In',
    category: 'Career',
    description:
      'Your manager pulls you into a glass meeting room for an impromptu performance review.',
    requireEmployed: true,
    minDay: 6,
    weight: 6,
    choices: [
      {
        id: 'pitch_raise',
        label: 'Present your track record & ask for a 10% raise',
        hint: 'Succeeds if Reputation >= 45 or Skills >= 55',
        resolve: ({ stats }) => {
          if (stats.reputation >= 45 || stats.skills >= 55) {
            return {
              narrative:
                'Your manager checks your metrics and nods: "Fair point—we’ll bump your daily rate by 10% starting today!"',
              narrativeZh: '主管看完你的业绩数据点点头：“有理有据——从今天起给你涨薪 10%！”',
              raiseSalaryPct: 10,
              happinessDelta: 10,
              reputationDelta: 3,
            };
          }
          return {
            narrative:
              'Manager smiles awkwardly: "Let’s hit a few more milestones first, okay?" Still, they appreciate the initiative.',
            narrativeZh: '主管略显尴尬地笑笑：“我们先再冲几个里程碑好吗？”不过对方依然认可你的进取心。',
            reputationDelta: 1,
            stressDelta: 4,
          };
        },
      },
      {
        id: 'ask_training',
        label: 'Ask for mentorship & skill training instead',
        hint: '+3 Skills, -3 Stress',
        resolve: () => ({
          narrative:
            'Your manager pairs you with a senior lead for a hands-on workshop. Skills surge!',
          skillsDelta: 3,
          stressDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_freelance_commission',
    title: 'Surprise Side Commission',
    category: 'Career',
    requireUnlockedNpcId: 'kelvin',
    description:
      'An acquaintance running a small neighbourhood cafe needs someone to fix their menu/spreadsheet/site urgently tonight for $110.',
    weight: 8,
    choices: [
      {
        id: 'do_commission',
        label: 'Take the rush job tonight',
        hint: '+$110 cash, -1 Time, -18 Energy, +3 Skills',
        requireTime: 1,
        requireEnergy: 18,
        resolve: () => ({
          narrative:
            'Two hours of laser focus over iced kopi and the cafe owner PayNows $110 with three fire emojis.',
          cashDelta: 110,
          timeDelta: -1,
          energyDelta: -18,
          stressDelta: 6,
          skillsDelta: 3,
        }),
      },
      {
        id: 'refer_friend',
        label: 'Refer Mateo/Kelvin for goodwill',
        hint: '+$25 referral cut, +7 Kelvin rel',
        resolve: () => ({
          narrative:
            'You connect them seamlessly and earn a $25 referral thank-you while keeping your evening free.',
          cashDelta: 25,
          npcId: 'kelvin',
          npcRelDelta: 7,
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_burnout_warning',
    title: 'Running on Fumes',
    category: 'Health',
    isNegative: true,
    description:
      'You catch yourself trying to tap your room key against the MRT gantry. Your stress levels are flashing red.',
    minStress: 60,
    weight: 10,
    choices: [
      {
        id: 'take_spa_rest',
        label: 'Book a proper rest & foot reflexology ($35)',
        hint: '-$35 cash, -22 Stress, +20 Energy, +10 Happiness',
        requireCash: 35,
        resolve: () => ({
          narrative:
            'One hour of shoulder massage and quiet breathing resets your nervous system completely.',
          cashDelta: -35,
          stressDelta: -22,
          energyDelta: 20,
          happinessDelta: 10,
          healthDelta: 5,
        }),
      },
      {
        id: 'park_breather',
        label: 'Sit quietly at East Coast / Marina lawn ($0)',
        hint: '-2 AP, -12 Stress, +8 Energy, +5 Happiness',
        resolve: () => ({
          narrative:
            'Sea breeze, container ships on the horizon, zero notifications for two hours.',
          timeDelta: -2,
          stressDelta: -12,
          energyDelta: 8,
          happinessDelta: 5,
        }),
      },
    ],
  },

  // LOCATION-SPECIFIC EVENTS
  {
    id: 'ev_loc_mustafa',
    title: '2 AM Mustafa Shopping Spiral',
    category: 'Funny',
    locations: ['little_india'],
    requireUnlockedNpcId: 'muthu',
    description:
      'You walked into Mustafa Centre for a $3 toothbrush and emerged holding bulk chocolates, a voltage adapter, and a surprisingly well-priced appliance.',
    weight: 11,
    choices: [
      {
        id: 'flip_snack_box',
        label: 'Grab 3 discounted snack packs to resell ($30)',
        hint: '-$30 cash, +3 Imported Snacks',
        requireCash: 30,
        resolve: () => ({
          narrative:
            'You spot an unbelievable bulk promotion and bag 3 snack boxes before heading out!',
          cashDelta: -30,
          freeItem: { itemId: 'imported_snacks', qty: 3 },
          happinessDelta: 5,
        }),
      },
      {
        id: 'visit_muthu',
        label: 'Stop by Muthu’s stall for $3 Teh Tarik instead',
        hint: '-$3 cash, +10 Energy, +6 Muthu rel',
        resolve: () => ({
          narrative:
            'Muthu laughs at your shopping restraint and pulls an extra-frothy cup.',
          cashDelta: -3,
          energyDelta: 10,
          happinessDelta: 6,
          npcId: 'muthu',
          npcRelDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'ev_loc_orchard_sticker',
    title: 'Orchard Street Survey Ambush',
    category: 'Funny',
    locations: ['orchard', 'bugis'],
    triggerOnce: true,
    description:
      'A hyper-enthusiastic promo team corners you outside Ngee Ann City offering a "free skincare sample" that turns into a 20-minute VIP package pitch.',
    weight: 10,
    choices: [
      {
        id: 'use_singapore_no',
        label: 'Master the polite Singaporean "Cannot, rushing!" and power-walk away',
        hint: '-4 Energy, +4 Stress',
        resolve: () => ({
          narrative:
            'You weave briskly past the clipboard ambush—your wallet is safe, though dodging aggressive pitches leaves you tense.',
          energyDelta: -4,
          stressDelta: 4,
        }),
      },
      {
        id: 'observe_sales',
        label: 'Endure the 5-minute pitch to study their persuasion tactics',
        hint: '-1 AP, -5 Energy, +5 Stress, +2 Skills',
        resolve: () => ({
          narrative:
            'Your patience is tested under bright mall spotlights, but you walk away with two sharp persuasion notes.',
          timeDelta: -1,
          energyDelta: -5,
          stressDelta: 5,
          skillsDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_loc_woodlands_jam',
    title: 'Causeway Queue Intel',
    category: 'Financial',
    locations: ['woodlands'],
    requireUnlockedNpcId: 'mei_ling',
    description:
      'Cross-border shoppers outside Woodlands MRT are offloading unopened Malaysian biscuits and supplements because their bags are too heavy.',
    weight: 11,
    choices: [
      {
        id: 'buy_excess',
        label: 'Buy 2 health tonic packs at distress price ($40)',
        hint: '-$40 cash, +2 Health Supplements (worth ~$110+)',
        requireCash: 40,
        resolve: () => ({
          narrative:
            'Instant arbitrage! You stash two sealed boxes of herbal tonics to sell in Chinatown or CBD.',
          cashDelta: -40,
          freeItem: { itemId: 'health_supplements', qty: 2 },
          happinessDelta: 6,
        }),
      },
      {
        id: 'just_chat',
        label: 'Trade traffic tips & move on',
        hint: '+4 Mei Ling rel, +2 Happiness',
        resolve: () => ({
          narrative: 'Useful tips on avoiding Friday 6 PM checkpoint gridlock.',
          npcId: 'mei_ling',
          npcRelDelta: 4,
          happinessDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_loc_cbd_pitch',
    title: 'Raffles Place Elevator Pitch',
    category: 'Career',
    locations: ['raffles_place', 'marina_bay'],
    requireUnlockedNpcId: 'bernard',
    description:
      'While waiting for coffee in a CBD lobby, Bernard introduces you to a visiting startup director and invites you to pitch what you’ve been building in Singapore.',
    weight: 10,
    choices: [
      {
        id: 'sharp_pitch',
        label: 'Deliver a crisp 20-second pitch',
        hint: '+3 Reputation, +5 Bernard rel',
        requireSkills: 40,
        resolve: () => ({
          narrative:
            'They hand you a business card and invite you to message next time roles open.',
          reputationDelta: 3,
          npcId: 'bernard',
          npcRelDelta: 5,
          happinessDelta: 5,
        }),
      },
      {
        id: 'humble_chat',
        label: 'Chat casually about surviving CBD lunch prices',
        hint: '+4 Happiness, -4 Stress, +3 Reputation',
        resolve: () => ({
          narrative:
            'They laugh at your $16 salad joke and insist on buying your coffee.',
          happinessDelta: 4,
          stressDelta: -4,
          reputationDelta: 3,
          cashDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'ev_loc_clementi_grad',
    title: 'Graduating Senior Moving-Out Sale',
    category: 'Financial',
    locations: ['clementi', 'jurong_east'],
    description:
      'An international senior flying home tomorrow posts on the dorm board: foldable bicycle + study gear going ultra-cheap tonight.',
    weight: 11,
    choices: [
      {
        id: 'snag_bike',
        label: 'Buy the foldable bike for $75',
        hint: '-$75 cash, +1 Foldable Bike (takes 3 storage, sells ~$165+)',
        requireCash: 75,
        resolve: () => ({
          narrative:
            'Brakes work great, folds cleanly! You can flip it in Marina Bay or Paya Lebar for solid profit.',
          cashDelta: -75,
          freeItem: { itemId: 'bicycles', qty: 1 },
          happinessDelta: 6,
        }),
      },
      {
        id: 'help_pack_free',
        label: 'Help them pack and get a free charger',
        hint: '-10 Energy, +1 Phone Accessory',
        resolve: () => ({
          narrative:
            'They thank you profusely and hand you a brand-new spare GaN charger.',
          energyDelta: -10,
          freeItem: { itemId: 'phone_accessories', qty: 1 },
          reputationDelta: 3,
        }),
      },
    ],
  },
  // Persona-specific events (2 per character preset)
  {
    id: 'my_causeway_jam',
    title: 'Causeway Two-Hour Crawl',
    category: 'Funny',
    allowedCharacters: ['malaysian', 'local_grad'],
    requireHousing: 'jb_commute_flat',
    description:
      'Morning traffic across the Causeway stalls past Woodlands Checkpoint, and your supervisor texts asking for an ETA.',
    weight: 10,
    choices: [
      {
        id: 'walk_causeway',
        label: 'Power-walk across the link and sprint for the MRT',
        hint: '-15 Energy, +5 Stress, +3 Reputation',
        requireEnergy: 15,
        resolve: () => ({
          narrative:
            'You clear immigration on foot in humid air and still clock in before standup. Your boss nods with respect.',
          energyDelta: -15,
          stressDelta: 5,
          reputationDelta: 3,
        }),
      },
      {
        id: 'grab_carpool',
        label: 'Split a cross-border carpool ride once past customs',
        hint: '-$28 cash, -3 Stress, +2 Energy',
        requireCash: 28,
        resolve: () => ({
          narrative:
            'Splitting the fare with three fellow commuters saves your legs and gets you in dry and calm.',
          cashDelta: -28,
          stressDelta: -3,
          energyDelta: 2,
        }),
      },
      {
        id: 'honest_leave',
        label: 'Send a timestamped traffic photo and take half-day leave',
        hint: '-$35 cash, -6 Stress, +5 Happiness',
        resolve: () => ({
          narrative:
            'Your manager accepts the photo proof. You grab slow kaya toast at Marsiling instead of stressing on the highway.',
          cashDelta: -35,
          stressDelta: -6,
          happinessDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'my_weekend_snack_haul',
    title: 'Johor Bahru Weekend Restock',
    category: 'Financial',
    allowedCharacters: ['malaysian'],
    description:
      'During a quick trip home across the border, you spot wholesale coffee packs and festive snacks that colleagues in Singapore always ask for.',
    weight: 10,
    choices: [
      {
        id: 'bring_snacks',
        label: 'Pack two duty-compliant batches for resale',
        hint: '-$42 cash, +2 Imported Snacks',
        requireCash: 42,
        resolve: () => ({
          narrative:
            'Everything clears customs cleanly inside your backpack. Office mates are already eyeing your stash.',
          cashDelta: -42,
          freeItem: { itemId: 'imported_snacks', qty: 2 },
        }),
      },
      {
        id: 'home_cooked_break',
        label: 'Skip reselling and enjoy home-cooked dinner with family',
        hint: '+10 Energy, -12 Stress, +10 Happiness',
        resolve: () => ({
          narrative:
            'A warm home meal and zero luggage weight leave you genuinely recharged for the week ahead.',
          energyDelta: 10,
          stressDelta: -12,
          happinessDelta: 10,
        }),
      },
    ],
  },
  {
    id: 'in_oncall_outage',
    title: '2 AM Production Pager Alert',
    category: 'Career',
    requireJobCategories: ['it_support', 'software_developer'],
    requireUnlockedNpcId: 'raju',
    description:
      'Your regional cluster throws memory spikes right before a client review, and Slack lights up asking who can jump on the incident bridge.',
    weight: 10,
    choices: [
      {
        id: 'solo_hotfix',
        label: 'Ship the hotfix solo overnight for an emergency bonus',
        hint: '-18 Energy, +12 Stress, +3 Skills, +$120 cash',
        requireEnergy: 18,
        resolve: () => ({
          narrative:
            'You trace the connection pool leak at 3:40 AM and deploy a clean patch. Management sends a spot bonus.',
          energyDelta: -18,
          stressDelta: 12,
          skillsDelta: 3,
          cashDelta: 120,
        }),
      },
      {
        id: 'pair_with_raju',
        label: 'Ring Raju to debug it together over masala tea',
        hint: '-10 Energy, +2 Skills, +4 Happiness, +6 Raju Affinity',
        resolve: () => ({
          narrative:
            'Two pairs of eyes spot the bad config in twenty minutes, and Raju insists on treating you at breakfast.',
          energyDelta: -10,
          skillsDelta: 2,
          happinessDelta: 4,
          npcId: 'raju',
          npcRelDelta: 6,
        }),
      },
      {
        id: 'clean_handoff',
        label: 'Stabilize alerts and hand off a tidy runbook',
        hint: '-8 Energy, +3 Reputation',
        resolve: () => ({
          narrative:
            'No heroics needed—your disciplined rollback checklist keeps SLA intact and protects your sleep.',
          energyDelta: -8,
          reputationDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'in_deepavali_tiffin',
    title: 'Tekka Home-Cooked Tiffin Drop',
    category: 'Social',
    allowedCharacters: ['indian_it'],
    description:
      'A family friend passing through Little India drops off a stacked steel tiffin filled with fresh biryani, dhal, and gulab jamun.',
    weight: 10,
    choices: [
      {
        id: 'share_tiffin',
        label: 'Host a flatmate potluck around the tiffin',
        hint: '-$15 cash for drinks, -10 Stress, +10 Happiness, +3 Reputation, +8 Energy',
        requireCash: 15,
        resolve: () => ({
          narrative:
            'You pick up cold drinks downstairs and everyone gathers around the table. Your whole corridor is in a better mood.',
          cashDelta: -15,
          stressDelta: -10,
          happinessDelta: 10,
          reputationDelta: 3,
          energyDelta: 8,
        }),
      },
      {
        id: 'savor_alone',
        label: 'Portion it neatly for three days of comfort lunches',
        hint: '+12 Energy, -8 Stress, +7 Happiness, +2 Health',
        resolve: () => ({
          narrative:
            'Proper home spices beat hurried food-court meals all week long, lifting your energy and mood.',
          energyDelta: 12,
          stressDelta: -8,
          happinessDelta: 7,
          healthDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ph_remittance_rate',
    title: 'Lucky Plaza Strong Exchange Window',
    category: 'Financial',
    allowedCharacters: ['filipino_service'],
    requireUnlockedNpcId: 'mateo',
    description:
      'Remittance counters at Lucky Plaza post a rare spike in the peso rate just as school fees and family bills come due back home.',
    weight: 10,
    choices: [
      {
        id: 'send_home',
        label: 'Remit $120 while the rate is at its peak',
        hint: '-$120 cash, -12 Stress, +14 Happiness, +3 Reputation',
        requireCash: 120,
        resolve: () => ({
          narrative:
            'Your family texts a relieved thank-you minutes after pickup. Knowing they are covered lifts a huge weight off your shoulders.',
          cashDelta: -120,
          stressDelta: -12,
          happinessDelta: 14,
          reputationDelta: 3,
        }),
      },
      {
        id: 'pool_balikbayan',
        label: 'Split a care parcel batch with Mateo and coworkers',
        hint: '-$55 cash, +1 Imported Snacks, +8 Happiness, +5 Mateo Affinity',
        requireCash: 55,
        resolve: () => ({
          narrative:
            'Buying treats in bulk leaves extra snacks in your bag and cements strong camaraderie with your crew.',
          cashDelta: -55,
          freeItem: { itemId: 'imported_snacks', qty: 1 },
          happinessDelta: 8,
          npcId: 'mateo',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'hold_buffer',
        label: 'Keep your Singapore rent buffer intact this week',
        hint: '+4 Stress, +2 Skills',
        resolve: () => ({
          narrative:
            'You explain the timing to family and protect your cash reserve against upcoming rent.',
          stressDelta: 4,
          skillsDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ph_sunday_choir',
    title: 'Sunday Lawn Potluck & Jam',
    category: 'Social',
    allowedCharacters: ['filipino_service'],
    requireUnlockedNpcId: 'mateo',
    description:
      'After six straight shifts on your feet, community friends invite you to an afternoon picnic with acoustic guitar, adobo, and karaoke.',
    weight: 10,
    choices: [
      {
        id: 'join_jam',
        label: 'Bring iced drinks and sing until sunset',
        hint: '-$22 cash, -16 Stress, +14 Happiness, +6 Energy, +5 Mateo Affinity',
        requireCash: 22,
        resolve: () => ({
          narrative:
            'Laughter, home-style dishes, and acoustic classics wipe away an entire week of customer-service fatigue.',
          cashDelta: -22,
          stressDelta: -16,
          happinessDelta: 14,
          energyDelta: 6,
          npcId: 'mateo',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'rest_dorm',
        label: 'Stay in for quiet laundry and deep sleep',
        hint: '+16 Energy, -8 Stress, +3 Health',
        resolve: () => ({
          narrative:
            'Uninterrupted rest lets your feet recover completely before Monday morning roster starts.',
          energyDelta: 16,
          stressDelta: -8,
          healthDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'stu_parttime_cap',
    title: 'Term-Time Work Hour Audit',
    category: 'Career',
    allowedCharacters: ['intl_student'],
    description:
      'Student services emails a compliance check reminding Student Pass holders not to exceed the 16-hour weekly term-time part-time limit.',
    weight: 10,
    choices: [
      {
        id: 'campus_tutoring',
        label: 'Keep shifts strictly within cap and tutor underclassmen',
        hint: '+$45 cash, -4 Stress, +3 Skills',
        requireSkills: 35,
        resolve: () => ({
          narrative:
            'Your hour logs pass cleanly and your junior tutees gladly pay for a clean exam walkthrough.',
          cashDelta: 45,
                    skillsDelta: 3,
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
      {
        id: 'package_notes',
        label: 'Turn your lab notes into a sellable digital study pack',
        hint: '-10 Energy, +3 Skills, +1 Digital Services',
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'You polish diagrams and code snippets into a crisp template bundle ready to sell across the island.',
          energyDelta: -10,
          skillsDelta: 3,
          freeItem: { itemId: 'digital_services', qty: 1 },
        }),
      },
      {
        id: 'grind_labs',
        label: 'Pause side shifts and focus wholly on graded lab prep',
        hint: '-12 Energy, +3 Skills, +5 Stress',
        resolve: () => ({
          narrative:
            'Intense library hours boost your technical mastery sharply, though your shoulders feel the tension.',
          energyDelta: -12,
          skillsDelta: 3,
          stressDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'stu_hall_supper',
    title: 'Midnight Clementi Supper Run',
    category: 'Health',
    allowedCharacters: ['intl_student'],
    description:
      'Your project group finally fixes the last bug at 11:45 PM and votes to hit the 24-hour prata and teh tarik stall.',
    weight: 10,
    choices: [
      {
        id: 'join_supper',
        label: 'Split crispy cheese prata and teh halia with the crew',
        hint: '-$12 cash, -12 Stress, +10 Happiness, +4 Energy, +3 Reputation',
        requireCash: 12,
        resolve: () => ({
          narrative:
            'Warm prata at midnight turns stressed teammates into lifelong friends.',
          cashDelta: -12,
          stressDelta: -12,
          happinessDelta: 10,
          energyDelta: 4,
          reputationDelta: 3,
        }),
      },
      {
        id: 'sleep_early',
        label: 'Head straight back to hostel for eight real hours of sleep',
        hint: '+15 Energy, +4 Health, -6 Stress',
        resolve: () => ({
          narrative:
            'Skipping greasy midnight snacks pays off at 8 AM when you wake up sharp and refreshed.',
          energyDelta: 15,
          healthDelta: 4,
          stressDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'eu_aircon_shock',
    title: 'SP Utilities Sticker Shock',
    category: 'Housing',
    allowedCharacters: ['european_expat'],
    description:
      'Your bright Bugis apartment felt breezy until the quarterly electricity bill arrives after running the air-con through humid afternoons.',
    weight: 10,
    choices: [
      {
        id: 'pay_and_audit',
        label: 'Settle the bill and switch to standing fan plus timer mode',
        hint: '-$110 cash, +3 Skills, -4 Stress',
        requireCash: 110,
        resolve: () => ({
          narrative:
            'Ouch—but setting smart sleep timers cuts future burn fast without losing sleep.',
          cashDelta: -110,
          skillsDelta: 3,
          stressDelta: -4,
        }),
      },
      {
        id: 'cowork_library',
        label: 'Trim utility usage by working out of public libraries',
        hint: '-$45 cash, +3 Skills, +4 Happiness',
        requireCash: 45,
        resolve: () => ({
          narrative:
            'You pay a partial installment and discover quiet heritage reading rooms with free cold air.',
          cashDelta: -45,
          skillsDelta: 3,
          happinessDelta: 4,
        }),
      },
      {
        id: 'defer_bill',
        label: 'Defer payment until your next client retainer clears',
        hint: '+10 Stress, -6 Happiness, -3 Reputation',
        resolve: () => ({
          narrative:
            'The overdue reminder sits awkwardly on your kitchen counter, nagging at you every morning.',
          stressDelta: 10,
          happinessDelta: -6,
          reputationDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'eu_design_pitch',
    title: 'Kampong Glam Boutique Coffee Pitch',
    category: 'Career',
    allowedCharacters: ['european_expat'],
    requireUnlockedNpcId: 'chloe',
    description:
      'A creative founder Chloe introduced you to asks for a fast brand moodboard deck over flat whites along Haji Lane.',
    weight: 10,
    choices: [
      {
        id: 'deliver_deck',
        label: 'Sprint an afternoon deck for an immediate consulting fee',
        hint: '-14 Energy, +$180 cash, +3 Reputation, +5 Chloe Affinity',
        requireEnergy: 14,
        requireSkills: 45,
        resolve: () => ({
          narrative:
            'Your clean typography lands the brief on the spot, and Chloe adds you to her go-to freelance roster.',
          energyDelta: -14,
          cashDelta: 180,
          reputationDelta: 3,
          npcId: 'chloe',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'barter_studio_gear',
        label: 'Trade quick direction for surplus studio fashion samples',
        hint: '-8 Energy, +1 Fashion Accessories, +4 Chloe Affinity',
        resolve: () => ({
          narrative:
            'They happily swap a boutique tote and accessory pack worth plenty in Orchard or Marina Bay.',
          energyDelta: -8,
          freeItem: { itemId: 'fashion_accessories', qty: 1 },
          npcId: 'chloe',
          npcRelDelta: 4,
        }),
      },
    ],
  },
  // Additional persona-specific events (3 more per character preset = 5 each)
  {
    id: 'my_kopitiam_fluency',
    title: 'Kopitiam Ordering Wizardry',
    category: 'Social',
    allowedCharacters: ['malaysian'],
    description:
      'During lunch rush, two bewildered newcomers freeze in front of a fast-talking drink stall uncle while the queue grows restless.',
    weight: 10,
    choices: [
      {
        id: 'translate_orders',
        label: 'Translate their requests into crisp kopi-o kosong peng',
        hint: '-6 Energy, +3 Reputation, +8 Happiness, +5 Uncle Tan Affinity',
        requireEnergy: 6,
        resolve: () => ({
          narrative:
            'The uncle grins at your speed and slips an extra piece of kaya toast onto your saucer.',
          energyDelta: -6,
          reputationDelta: 3,
          happinessDelta: 8,
          npcId: 'uncle_tan',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'treat_teh_chat',
        label: 'Buy a $3 teh tarik and swap hometown banter with the uncle',
        hint: '-$3 cash, -8 Stress, +6 Happiness, +6 Uncle Tan Affinity',
        resolve: () => ({
          narrative:
            'Five minutes of easy Hokkien-and-Malay banter feels just like home across the border.',
          cashDelta: -3,
          stressDelta: -8,
          happinessDelta: 6,
          npcId: 'uncle_tan',
          npcRelDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'my_spass_quota_squeeze',
    title: 'S Pass Quota Renewal Crunch',
    category: 'Career',
    allowedCharacters: ['malaysian'],
    description:
      'HR quietly warns that S Pass headcount quotas are tightening this quarter, so versatile multi-role staff get priority at renewal.',
    weight: 10,
    choices: [
      {
        id: 'cross_train',
        label: 'Volunteer to master POS and warehouse stock software',
        hint: '-14 Energy, +6 Stress, +3 Skills',
        requireEnergy: 14,
        resolve: () => ({
          narrative:
            'Covering two extra stations makes you indispensable when the quota spreadsheet is reviewed.',
          energyDelta: -14,
          stressDelta: 6,
          skillsDelta: 3,
        }),
      },
      {
        id: 'evening_course',
        label: 'Buy a certified spreadsheet & ops handbook for night study',
        hint: '-$38 cash, +3 Skills, +4 Reputation',
        requireCash: 38,
        resolve: () => ({
          narrative:
            'Your automated shift tracker catches management’s eye the very next Monday.',
          cashDelta: -38,
          skillsDelta: 3,
        }),
      },
      {
        id: 'stay_steady',
        label: 'Keep a steady pace and avoid burning out mid-week',
        hint: '+4 Energy, -4 Stress',
        resolve: () => ({
          narrative:
            'You stick cleanly to your duties without volunteering away your health.',
                            }),
      },
    ],
  },
  {
    id: 'my_bak_kwa_errand',
    title: 'Festive Bak Kwa Courier Favor',
    category: 'Financial',
    allowedCharacters: ['malaysian'],
    description:
      'A Singapore teammate begs you to bring back a sealed gift box of roasted snacks on your return trip and insists on paying an errand bonus.',
    weight: 10,
    choices: [
      {
        id: 'deliver_favor',
        label: 'Pick up the parcel and collect the errand bonus',
        hint: '-10 Energy, +$25 cash, +1 Imported Snacks, +3 Reputation',
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'Your teammate covers your transport tip and insists you keep the spare factory-sealed pack for yourself.',
          energyDelta: -10,
          cashDelta: 25,
          freeItem: { itemId: 'imported_snacks', qty: 1 },
          reputationDelta: 3,
        }),
      },
      {
        id: 'polite_raincheck',
        label: 'Decline politely to travel light this week',
        hint: '+4 Energy, -3 Stress',
        resolve: () => ({
          narrative:
            'Walking through customs hands-free saves you twenty minutes in the bus bay.',
                            }),
      },
    ],
  },
  {
    id: 'in_mustafa_midnight',
    title: 'Midnight Clearance at Mustafa',
    category: 'Financial',
    allowedCharacters: ['indian_it'],
    description:
      'Strolling down Syed Alwi Road at 11:30 PM, you notice boxed power banks, travel adapters, and herbal desk balms marked down.',
    weight: 10,
    choices: [
      {
        id: 'grab_electronics',
        label: 'Snag a discounted boxed power-gear bundle',
        hint: '-$85 cash, -6 Energy, +1 Secondhand Electronics',
        requireCash: 85,
        requireEnergy: 6,
        resolve: () => ({
          narrative:
            'You inspect the seals under fluorescent lights and score hardware ready to flip uptown.',
          cashDelta: -85,
          energyDelta: -6,
          freeItem: { itemId: 'secondhand_electronics', qty: 1 },
        }),
      },
      {
        id: 'herbal_balm',
        label: 'Pick up masala tea tins and temple-grade neck balm',
        hint: '-$18 cash, +6 Health, -8 Stress',
        requireCash: 18,
        resolve: () => ({
          narrative:
            'Ten minutes after getting home, warm ginger chai and balm melt away your monitor stiffness.',
          cashDelta: -18,
          healthDelta: 6,
          stressDelta: -8,
        }),
      },
      {
        id: 'window_shop',
        label: 'Browse the vibrant aisles and head home empty-handed',
        hint: '-5 Stress, +4 Happiness',
        resolve: () => ({
          narrative:
            'Just soaking in midnight Little India without spending a cent resets your mood.',
                            }),
      },
    ],
  },
  {
    id: 'in_cert_voucher',
    title: 'Cloud Certification Exam Window',
    category: 'Career',
    requireJobCategories: ['it_support', 'software_developer'],
    requireUnlockedNpcId: 'raju',
    description:
      'Your engineering lead announces subsidized exam slots for a cloud architecture certification expiring at the end of the month.',
    weight: 10,
    choices: [
      {
        id: 'cram_and_sit',
        label: 'Pay the co-pay, cram practice labs, and sit the exam',
        hint: '-$60 cash, -16 Energy, +6 Stress, +4 Skills, +4 Reputation',
        requireCash: 60,
        requireEnergy: 16,
        resolve: () => ({
          narrative:
            'Pass badge unlocked! Your team lead forwards your score straight to senior leadership.',
          cashDelta: -60,
          energyDelta: -16,
          stressDelta: 6,
          skillsDelta: 4,
          reputationDelta: 4,
        }),
      },
      {
        id: 'study_group_raju',
        label: 'Run free whiteboard mock drills with Raju instead',
        hint: '-10 Energy, +3 Skills, +5 Raju Affinity',
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'Sketching distributed architectures on cafe napkins sharpens both of your interview instincts.',
          energyDelta: -10,
          skillsDelta: 3,
          npcId: 'raju',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'skip_cycle',
        label: 'Save your cash and defer to next quarter',
        hint: '+6 Energy, -4 Stress',
        resolve: () => ({
          narrative:
            'You protect your weekend sleep and keep your budget steady.',
                            }),
      },
    ],
  },
  {
    id: 'in_cricket_turf',
    title: 'Sunday Kallang Tennis-Ball Cricket',
    category: 'Health',
    allowedCharacters: ['indian_it'],
    requireUnlockedNpcId: 'muthu',
    description:
      'Neighbors from Serangoon Road book a dawn open-field match near Kallang before the afternoon sun gets brutal.',
    weight: 10,
    choices: [
      {
        id: 'play_match',
        label: 'Bowl six brisk overs and sprint the boundary',
        hint: '-12 Energy, +6 Health, -14 Stress, +12 Happiness, +5 Muthu Affinity',
        requireEnergy: 12,
        requireHealth: 50,
        resolve: () => ({
          narrative:
            'Two diving catches draw loud cheers, and Muthu invites the whole squad for dosai afterwards.',
          energyDelta: -12,
          healthDelta: 6,
          stressDelta: -14,
          happinessDelta: 12,
          npcId: 'muthu',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'spectate_chai',
        label: 'Bring cold lime juice and keep score from the shade',
        hint: '-$10 cash, -8 Stress, +8 Happiness, +4 Muthu Affinity',
        resolve: () => ({
          narrative:
            'Keeping the scoreboard lively under the trees feels refreshing without straining your knees.',
          cashDelta: -10,
          stressDelta: -8,
          happinessDelta: 8,
          npcId: 'muthu',
          npcRelDelta: 4,
        }),
      },
    ],
  },
  {
    id: 'ph_double_shift_vip',
    title: 'Tour Group Check-In Crunch',
    category: 'Career',
    allowedCharacters: ['filipino_service'],
    requireUnlockedNpcId: 'mateo',
    description:
      'Two tour buses arrive ahead of schedule during a short-staffed afternoon, filling the lobby with tired travelers.',
    weight: 10,
    choices: [
      {
        id: 'lead_floor',
        label: 'Take charge of express check-ins and earn overtime incentive',
        hint: '-16 Energy, +8 Stress, +$85 cash, +4 Reputation',
        requireEnergy: 16,
        resolve: () => ({
          narrative:
            'Guests compliment your warmth by name, and the duty manager logs a crisp service bonus.',
          energyDelta: -16,
          stressDelta: 8,
          cashDelta: 85,
          reputationDelta: 4,
        }),
      },
      {
        id: 'team_huddle',
        label: 'Split baggage tags and queue triage cleanly with Mateo’s crew',
        hint: '-10 Energy, +3 Reputation, +6 Happiness, +4 Mateo Affinity',
        resolve: () => ({
          narrative:
            'Working in sync turns potential chaos into a smooth twenty-minute turnaround.',
          energyDelta: -10,
          reputationDelta: 3,
          happinessDelta: 6,
          npcId: 'mateo',
          npcRelDelta: 4,
        }),
      },
    ],
  },
  {
    id: 'ph_balut_karaoke_night',
    title: 'Payday Karaoke & Skewers Night',
    category: 'Social',
    allowedCharacters: ['filipino_service'],
    requireUnlockedNpcId: 'mateo',
    description:
      'Your Paya Lebar circle books a cozy karaoke room for grilled skewers, pancit noodles, and classic power ballads.',
    weight: 10,
    choices: [
      {
        id: 'host_round',
        label: 'Chip in for the full spread and belt out top hits',
        hint: '-$28 cash, -18 Stress, +15 Happiness, +5 Mateo Affinity',
        requireCash: 28,
        resolve: () => ({
          narrative:
            'Two hours of laughter and choruses send everyone back with lighter hearts.',
          cashDelta: -28,
          stressDelta: -18,
          happinessDelta: 15,
          npcId: 'mateo',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'drop_by_briefly',
        label: 'Stop by for one song and split a small snack plate',
        hint: '-$8 cash, -8 Stress, +8 Happiness',
        requireCash: 8,
        resolve: () => ({
          narrative:
            'You catch the best company without overspending your weekly allowance.',
          cashDelta: -8,
          stressDelta: -8,
          happinessDelta: 8,
        }),
      },
      {
        id: 'video_call_home',
        label: 'Stay in and share dinner over video call with family',
        hint: '+8 Energy, -6 Stress, +10 Happiness',
        resolve: () => ({
          narrative:
            'Hearing everyone’s jokes from back home recharges you for zero dollars.',
          energyDelta: 8,
          stressDelta: -6,
          happinessDelta: 10,
        }),
      },
    ],
  },
  {
    id: 'ph_standing_shift_care',
    title: 'Ten-Hour Shift Arch Relief',
    category: 'Health',
    allowedCharacters: ['filipino_service'],
    description:
      'Back-to-back shifts on marble floors leave your heels throbbing right before another busy weekend roster.',
    weight: 10,
    choices: [
      {
        id: 'orthopedic_insoles',
        label: 'Pick up cushioned insoles and cooling muscle gel',
        hint: '-$32 cash, +10 Health, +8 Energy, -6 Stress',
        requireCash: 32,
        resolve: () => ({
          narrative:
            'Your shoes feel brand new the next morning, sparing your knees all week.',
          cashDelta: -32,
          healthDelta: 10,
          energyDelta: 8,
          stressDelta: -6,
        }),
      },
      {
        id: 'hot_salt_soak',
        label: 'Do a warm Epsom salt foot soak and calf stretches',
        hint: '+6 Health, +10 Energy, -5 Stress',
        resolve: () => ({
          narrative:
            'Twenty quiet minutes with warm water and stretching eases the tightness fast.',
          healthDelta: 6,
          energyDelta: 10,
          stressDelta: -5,
        }),
      },
    ],
  },
  {
    id: 'stu_cca_fair',
    title: 'Campus Club & Case Comp Rush',
    category: 'Social',
    allowedCharacters: ['intl_student'],
    requireUnlockedNpcId: 'kelvin',
    description:
      'Student club booths line the concourse, recruiting coordinators for an inter-university startup showcase with industry judges.',
    weight: 10,
    choices: [
      {
        id: 'join_organizing',
        label: 'Step up as logistics lead and network with Kelvin',
        hint: '-12 Energy, +4 Reputation, +5 Kelvin Affinity',
        requireEnergy: 12,
        resolve: () => ({
          narrative:
            'Running the stage timer puts you on first-name terms with two hiring panelists and Kelvin.',
          energyDelta: -12,
          reputationDelta: 4,
          npcId: 'kelvin',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'grab_freebies',
        label: 'Grab sponsor tote bags and spare USB-C cables at the booths',
        hint: '-4 Energy, +1 Phone Accessories, +4 Happiness',
        requireEnergy: 4,
        resolve: () => ({
          narrative:
            'Freshmen leave empty-handed while you walk away with a mint branded fast-charging cable.',
          energyDelta: -4,
          freeItem: { itemId: 'phone_accessories', qty: 1 },
          happinessDelta: 4,
        }),
      },
      {
        id: 'skip_crowds',
        label: 'Slip into a quiet study pod to catch your breath',
        hint: '+5 Energy, -6 Stress',
        resolve: () => ({
          narrative:
            'An hour away from flyers and megaphones clears your mind nicely.',
                            }),
      },
    ],
  },
  {
    id: 'stu_textbook_flip',
    title: 'Graduating Senior’s Study Desk Deal',
    category: 'Financial',
    allowedCharacters: ['intl_student'],
    description:
      'A departing final-year student posts a scientific calculator, desk lamp, and clean lab kit in the hall group for $30.',
    weight: 10,
    choices: [
      {
        id: 'buy_and_resell',
        label: 'Pick up the bundle right away for resale or lab use',
        hint: '-$30 cash, +3 Skills, +1 Secondhand Electronics',
        requireCash: 30,
        resolve: () => ({
          narrative:
            'The programmable calculator alone is worth quadruple what you paid.',
          cashDelta: -30,
          skillsDelta: 3,
          freeItem: { itemId: 'secondhand_electronics', qty: 1 },
        }),
      },
      {
        id: 'borrow_library',
        label: 'Stick to university library e-reserves and save the $30',
        hint: '+3 Skills, -2 Stress',
        resolve: () => ({
          narrative:
            'You bookmark every digital course pack in ten minutes without spending a cent.',
          skillsDelta: 3,
          stressDelta: -2,
        }),
      },
    ],
  },
  {
    id: 'stu_dengue_fogging',
    title: 'Hostel Block Dengue Fogging',
    category: 'Health',
    allowedCharacters: ['intl_student'],
    description:
      'Two dengue cases near Clementi trigger mandatory corridor checks and dense late-afternoon estate fogging.',
    weight: 10,
    choices: [
      {
        id: 'repellent_net',
        label: 'Buy lemongrass patches and clear potted saucers thoroughly',
        hint: '-$14 cash, +6 Health, +3 Reputation',
        requireCash: 14,
        resolve: () => ({
          narrative:
            'Inspectors give your doorway a clean nod, and mosquito bites stop overnight.',
          cashDelta: -14,
          healthDelta: 6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'library_shelter',
        label: 'Camp in the air-conditioned central library until fogging clears',
        hint: '-6 Energy, +3 Skills, +2 Health',
        resolve: () => ({
          narrative:
            'You dodge every whiff of fogging smoke and finish an entire problem set in comfort.',
          energyDelta: -6,
          skillsDelta: 3,
          healthDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'eu_networking_rooftop',
    title: 'Boat Quay Creative Agency Mixer',
    category: 'Social',
    allowedCharacters: ['european_expat'],
    requireUnlockedNpcId: 'chloe',
    description:
      'Chloe forwards an invite to a breezy riverside agency mixer where independent founders trade briefs and referrals.',
    weight: 10,
    choices: [
      {
        id: 'attend_open_bar',
        label: 'Join for craft sodas and pitch three creative leads',
        hint: '-$40 cash, -8 Energy, +4 Reputation, +6 Chloe Affinity',
        requireCash: 40,
        requireEnergy: 8,
        resolve: () => ({
          narrative:
            'Two founders ask for your card before dessert, and Chloe introduces you around the whole terrace.',
          cashDelta: -40,
          energyDelta: -8,
          reputationDelta: 4,
          npcId: 'chloe',
          npcRelDelta: 6,
        }),
      },
      {
        id: 'coffee_followup',
        label: 'Skip the pricey bar tab and book morning coffee chats instead',
        hint: '-4 Energy, +3 Reputation, +4 Chloe Affinity',
        requireEnergy: 4,
        resolve: () => ({
          narrative:
            'Quiet 9 AM chats prove far more memorable—and cost a fraction of riverside bar prices.',
          energyDelta: -4,
          reputationDelta: 3,
          npcId: 'chloe',
          npcRelDelta: 4,
        }),
      },
      {
        id: 'evening_walk',
        label: 'Take a solo sunset walk along the quay to unwind',
        hint: '-10 Stress, +8 Happiness',
        resolve: () => ({
          narrative:
            'Watching bumboats glide past lit shophouses reminds you why you moved here.',
                            }),
      },
    ],
  },
  {
    id: 'eu_tropical_rain_ruin',
    title: 'Sumatra Squall Window Leak',
    category: 'Housing',
    allowedCharacters: ['european_expat'],
    description:
      'A fierce pre-dawn Sumatra squall drives sideways rain against your Bugis louvre windows, leaving damp edges along the sill.',
    weight: 10,
    choices: [
      {
        id: 'buy_dehumidifier',
        label: 'Buy moisture-trap tubs and weather-sealing tape',
        hint: '-$48 cash, +5 Health, -6 Stress, +3 Reputation',
        requireCash: 48,
        resolve: () => ({
          narrative:
            'Your flat stays crisp and mold-free, and the landlord appreciates your proactive upkeep.',
          cashDelta: -48,
          healthDelta: 5,
          stressDelta: -6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'wipe_and_ventilate',
        label: 'Mop up immediately and run cross-ventilation all morning',
        hint: '-12 Energy, +2 Health, -3 Stress',
        resolve: () => ({
          narrative:
            'Elbow grease saves your rug just before the afternoon humidity climbs again.',
          energyDelta: -12,
          healthDelta: 2,
          stressDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'eu_kopi_challenge',
    title: 'Mastering the Kopitiam Uncle Test',
    category: 'Funny',
    allowedCharacters: ['european_expat'],
    requireUnlockedNpcId: 'bernard',
    description:
      'Refusing to pay $8 for another boutique flat white, you step up to a brisk neighborhood kopi stall to test your local vocabulary.',
    weight: 10,
    choices: [
      {
        id: 'order_kopi_c_kosong',
        label: 'Call out "Kopi-C kosong peng, dabao!" without blinking',
        hint: '-$2 cash, -6 Stress, +8 Happiness, +3 Reputation',
        requireCash: 2,
        resolve: () => ({
          narrative:
            'The uncle raises an approving eyebrow and hands over icy evaporated-milk perfection for two dollars.',
          cashDelta: -2,
          stressDelta: -6,
          happinessDelta: 8,
          reputationDelta: 3,
        }),
      },
      {
        id: 'ask_bernard_tip',
        label: 'Laugh and ask Bernard in queue to coach your order',
        hint: '-4 Stress, +6 Happiness, +4 Bernard Affinity',
        resolve: () => ({
          narrative:
            'Bernard breaks down "siew dai" versus "ga dai" in sixty seconds flat while laughing heartily.',
          stressDelta: -4,
          happinessDelta: 6,
          npcId: 'bernard',
          npcRelDelta: 4,
        }),
      },
    ],
  },
  // Routine-disrupting negative curveball events
  {
    id: 'ev_company_restructuring',
    title: 'Sudden Company Restructuring',
    category: 'Career',
    isNegative: true,
    requireEmployed: true,
    minDay: 12,
    description:
      'Management calls a sudden town hall: your department is downsizing immediately to cut quarterly burn.',
    weight: 7,
    choices: [
      {
        id: 'take_paycut',
        label: 'Accept a 15% temporary pay cut to keep your seat',
        hint: '-15% Salary, +12 Stress, -10 Energy',
        resolve: () => ({
          narrative:
            'Your role survives the ax, though seeing 15% shaved off every shift stings.',
          raiseSalaryPct: -15,
          stressDelta: 12,
          energyDelta: -10,
        }),
      },
      {
        id: 'accept_severance',
        label: 'Take $180 severance and start hunting for a better role',
        hint: '+$180 cash, Lose current job, +10 Stress',
        resolve: () => ({
          narrative:
            'You pack your laptop cleanly with $180 severance in hand—time to pivot fast.',
          cashDelta: 180,
          loseJob: true,
          stressDelta: 10,
        }),
      },
      {
        id: 'leverage_reputation',
        label: 'Pitch your cross-team impact to protect full pay (60+ Rep)',
        hint: 'Requires 60+ Reputation · -12 Energy, +8 Stress, Keep full salary',
        requireStat: { key: 'reputation', min: 60 },
        resolve: () => ({
          narrative:
            'Your solid reputation saves your full contract while others are reassigned.',
          energyDelta: -12,
          stressDelta: 8,
        }),
      },
    ],
  },
  {
    id: 'ev_flu_outbreak',
    title: 'Office & MRT Flu Wave',
    category: 'Health',
    isNegative: true,
    minDay: 8,
    description:
      'Half your MRT carriage and office floor is coughing, and by afternoon you wake up with a feverish chill.',
    weight: 8,
    choices: [
      {
        id: 'gp_and_rest',
        label: 'See a neighborhood GP for proper meds and rest',
        hint: '-$55 cash, -10 Energy, +4 Health',
        requireCash: 55,
        resolve: () => ({
          narrative:
            'Expensive consultation, but you nip the flu early before it wrecks your week.',
          cashDelta: -55,
          energyDelta: -10,
          healthDelta: 4,
        }),
      },
      {
        id: 'otc_meds',
        label: 'Grab pharmacy lozenges and keep pushing lightly',
        hint: '-$18 cash, -4 Health, +5 Stress',
        requireCash: 18,
        resolve: () => ({
          narrative:
            'Symptomatic relief helps you limp through the day, though your throat stays scratchy.',
          cashDelta: -18,
          healthDelta: -4,
          stressDelta: 5,
        }),
      },
      {
        id: 'ignore_flu',
        label: 'Ignore the fever and tough it out without spending',
        hint: '-18 Health, -10 Energy, +8 Stress',
        resolve: () => ({
          narrative:
            'Running a fever through humid commutes knocks your health sharply downward.',
          healthDelta: -18,
          energyDelta: -10,
          stressDelta: 8,
        }),
      },
    ],
  },
  {
    id: 'ev_lease_renewal_shock',
    title: 'Mid-Lease Utility & Rent Adjustment',
    category: 'Housing',
    isNegative: true,
    repeatable: true,
    minDay: 18,
    description:
      'Your landlord texts a utility tariff notice: electricity and air-con servicing jumped, and they want tenants to cover the difference.',
    weight: 7,
    choices: [
      {
        id: 'absorb_weekly_hike',
        label: 'Accept a +$14/day rent surcharge for 7 days',
        hint: '+$14/day rent for 7 days, +6 Stress',
        resolve: () => ({
          narrative:
            'Daily living expenses just got noticeably heavier for the next week.',
          rentSpikeDays: 7,
          rentSpikeAmount: 14,
          stressDelta: 6,
        }),
      },
      {
        id: 'pay_lump_settlement',
        label: 'Pay a $95 one-time utility settlement to freeze rent',
        hint: '-$95 cash, +3 Stress',
        requireCash: 95,
        resolve: () => ({
          narrative:
            'Your wallet hurts today, but at least your nightly rent stays predictable.',
          cashDelta: -95,
          stressDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_market_crackdown',
    title: 'Unlicensed Pop-Up Compliance Check',
    category: 'Financial',
    isNegative: true,
    minDay: 10,
    description:
      'An estate inspector checks your sidewalk resale meetup and flags missing vendor paperwork.',
    weight: 6,
    choices: [
      {
        id: 'pay_compliance_fine',
        label: 'Settle the $65 administrative fee quietly',
        hint: '-$65 cash, +4 Stress',
        requireCash: 65,
        resolve: () => ({
          narrative:
            'Painful fine, but the inspector closes the case on the spot without further trouble.',
          cashDelta: -65,
          stressDelta: 4,
        }),
      },
      {
        id: 'eat_rep_hit',
        label: 'Pack up fast and take a formal warning',
        hint: '-8 Reputation, +10 Stress',
        resolve: () => ({
          narrative:
            'Word spreads around the neighborhood chat, bruising your local standing.',
          reputationDelta: -8,
          stressDelta: 10,
        }),
      },
    ],
  },
  // Local Fresh Grad persona-specific events (5)
  {
    id: 'lg_mom_tupperware',
    title: 'Mom’s Surprise Tupperware Drop-Off',
    category: 'Social',
    allowedCharacters: ['local_grad'],
    description:
      'Your mom shows up outside your MRT station with two stacked lunchboxes of homemade curry chicken and cut papaya, insisting "outside food got no nutrition."',
    weight: 10,
    choices: [
      {
        id: 'accept_tupperware',
        label: 'Hug her, take the curry, and promise to eat properly',
        hint: '+12 Energy, -10 Stress, +10 Happiness, +2 Health',
        resolve: () => ({
          narrative:
            'Three meals of home-cooked curry chicken remind you why leaving home is tough—and how loved you are.',
          energyDelta: 12,
          stressDelta: -10,
          happinessDelta: 10,
          healthDelta: 2,
        }),
      },
      {
        id: 'treat_parents_zichar',
        label: 'Insist on treating your parents to $28 zi char nearby',
        hint: '-$28 cash, -8 Stress, +12 Happiness, +3 Reputation',
        requireCash: 28,
        resolve: () => ({
          narrative:
            'Seeing your parents smile when you pick up the bill makes every long shift worth it.',
          cashDelta: -28,
          stressDelta: -8,
          happinessDelta: 12,
          reputationDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'lg_bto_peer_pressure',
    title: 'Uni Friends’ Salary & BTO Flex',
    category: 'Funny',
    allowedCharacters: ['local_grad'],
    description:
      'At an East Coast supper meetup, old classmates start comparing graduate starting salaries, BTO queue numbers, and investment portfolios.',
    weight: 10,
    choices: [
      {
        id: 'laugh_and_focus',
        label: 'Laugh it off and stick to your own 40-day survival pace',
        hint: '-6 Stress, +5 Happiness, +3 Skills',
        resolve: () => ({
          narrative:
            'Everyone runs their own race. You go home calm and sharpen your own side hustle.',
          stressDelta: -6,
          happinessDelta: 5,
          skillsDelta: 3,
        }),
      },
      {
        id: 'split_supper_tab',
        label: 'Chip in $24 for sambal stingray and stay connected',
        hint: '-$24 cash, +3 Reputation, +5 Happiness',
        requireCash: 24,
        resolve: () => ({
          narrative:
            'Between jokes, a friend drops a solid lead on freelance gigs and market demand.',
          cashDelta: -24,
          reputationDelta: 3,
          happinessDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'lg_first_utility_bill',
    title: 'Solo Living Reality Check: Laundry & Groceries',
    category: 'Housing',
    allowedCharacters: ['local_grad'],
    description:
      'Running out of detergent, dish soap, and snacks in the same week hits differently when your parents’ pantry isn’t ten steps away.',
    weight: 10,
    choices: [
      {
        id: 'meal_prep_sunday',
        label: 'Learn budget meal-prep and batch-iron your own shirts',
        hint: '-10 Energy, +3 Skills, -4 Stress',
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'A Sunday afternoon of adulting leaves your week organized and your wallet intact.',
          energyDelta: -10,
          skillsDelta: 3,
          stressDelta: -4,
        }),
      },
      {
        id: 'stock_up_tampines',
        label: 'Grab bulk household essentials at a heartland value store',
        hint: '-$32 cash, +1 Household Appliances',
        resolve: () => ({
          narrative:
            'You score a clearance mini kettle and household bundle you can keep or flip uptown.',
          cashDelta: -32,
          freeItem: { itemId: 'household_appliances', qty: 1 },
        }),
      },
    ],
  },
  {
    id: 'lg_alumni_referral',
    title: 'Poly / Uni Alumni Referral Ping',
    category: 'Career',
    allowedCharacters: ['local_grad'],
    requireUnlockedNpcId: 'kelvin',
    description:
      'A senior from your capstone group messages the alumni Telegram chat asking for reliable grads to interview or help on short sprints.',
    weight: 10,
    choices: [
      {
        id: 'polish_portfolio',
        label: 'Stay up late polishing your portfolio and send it over',
        hint: '-12 Energy, +3 Skills',
        requireEnergy: 12,
        resolve: () => ({
          narrative:
            'Your clean case-study writeup gets shared straight to two hiring managers.',
          energyDelta: -12,
          skillsDelta: 3,
        }),
      },
      {
        id: 'coffee_with_kelvin',
        label: 'Meet Kelvin for $12 kopi and mock interview prep',
        hint: '-$12 cash, -6 Stress, +3 Skills, +6 Kelvin Affinity',
        resolve: () => ({
          narrative:
            'Kelvin points out two blind spots in your resume and boosts your confidence.',
          cashDelta: -12,
          stressDelta: -6,
          skillsDelta: 3,
          npcId: 'kelvin',
          npcRelDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'lg_roommate_chore_friction',
    title: 'Shared Kitchen Chore Friction',
    category: 'Social',
    allowedCharacters: ['local_grad'],
    description:
      'After growing up with family rules, sharing a sink with three strangers who leave unwashed mugs overnight tests your patience.',
    weight: 10,
    choices: [
      {
        id: 'chill_chore_chart',
        label: 'Buy $10 cleaning wipes and suggest a chill kitchen rota',
        hint: '-$10 cash, -6 Stress, +3 Reputation',
        requireCash: 10,
        resolve: () => ({
          narrative:
            'Keeping it friendly instead of passive-aggressive turns your flatmates into allies.',
          cashDelta: -10,
          stressDelta: -6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'headphones_zen',
        label: 'Put on noise-canceling headphones and let it go tonight',
        hint: '+4 Stress, +3 Energy',
        resolve: () => ({
          narrative:
            'You save your energy for tomorrow’s hustle, though the messy sink still bugs you.',
          stressDelta: 4,
          energyDelta: 3,
        }),
      },
    ],
  },
  // Exiled Burmese Newcomer persona-specific events (5)
  {
    id: 'mm_peninsula_mohinga',
    title: 'Sunday Mohinga at Peninsula Plaza',
    category: 'Social',
    allowedCharacters: ['myanmar_exile'],
    description:
      'On Sunday afternoon, compatriots gather near Peninsula Plaza over steaming bowls of mohinga, sharing job leads and quiet encouragement.',
    weight: 10,
    choices: [
      {
        id: 'share_mohinga',
        label: 'Split a $10 bowl of mohinga and swap local job leads',
        hint: '-$10 cash, -12 Stress, +12 Happiness, +3 Reputation',
        requireCash: 10,
        resolve: () => ({
          narrative:
            'Familiar lemongrass broth and shared resilience lift a heavy weight off your chest.',
          cashDelta: -10,
          stressDelta: -12,
          happinessDelta: 12,
          reputationDelta: 3,
        }),
      },
      {
        id: 'help_translate_form',
        label: 'Help a newly arrived family fill out clinic paperwork',
        hint: '-8 Energy, +3 Reputation, +8 Happiness',
        resolve: () => ({
          narrative:
            'They thank you with tears in their eyes; helping someone else reminds you of your own strength.',
          energyDelta: -8,
          reputationDelta: 3,
          happinessDelta: 8,
        }),
      },
    ],
  },
  {
    id: 'mm_pass_renewal_anxiety',
    title: 'Late-Night Document & Pass Check',
    category: 'Health',
    allowedCharacters: ['myanmar_exile'],
    description:
      'Memories of sudden border checks keep you awake at 1 AM, double-checking your passport expiry, Work Pass card, and digital backups.',
    weight: 10,
    choices: [
      {
        id: 'organize_docs',
        label: 'Scan and back up every document neatly, then sleep',
        hint: '-8 Energy, -8 Stress, +3 Skills',
        requireEnergy: 8,
        resolve: () => ({
          narrative:
            'Having encrypted cloud copies and clean folders lets you finally exhale and rest.',
          energyDelta: -8,
          stressDelta: -8,
          skillsDelta: 3,
        }),
      },
      {
        id: 'doomscroll_news',
        label: 'Stay up scrolling news from Yangon until 3 AM',
        hint: '-12 Energy, +12 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'Watching distant turmoil on a glowing screen leaves your eyes burning before sunrise.',
          energyDelta: -12,
          stressDelta: 12,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'mm_hundi_transfer_delay',
    title: 'Delayed Family Transfer Confirmation',
    category: 'Financial',
    allowedCharacters: ['myanmar_exile'],
    description:
      'Power cuts back home delay confirmation of the weekly support you sent to your parents, leaving your phone silent.',
    weight: 10,
    choices: [
      {
        id: 'use_licensed_counter',
        label: 'Pay $15 extra via a reliable licensed remittance counter',
        hint: '-$15 cash, -8 Stress, +6 Happiness',
        requireCash: 15,
        resolve: () => ({
          narrative:
            'Two hours later, your sister texts a receipt photo—everyone back home is safe and covered.',
          cashDelta: -15,
          stressDelta: -8,
          happinessDelta: 6,
        }),
      },
      {
        id: 'wait_anxiously',
        label: 'Hold your cash and wait nervously for signal to return',
        hint: '+10 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'You pace your room checking your messages every ten minutes until confirmation finally trickles in.',
          stressDelta: 10,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'mm_burmese_tea_gift',
    title: 'Lahpet Thoke & Tea Care Package',
    category: 'Social',
    allowedCharacters: ['myanmar_exile'],
    description:
      'A friend flying in from Bangkok brings you sealed packets of pickled tea leaves and Burmese milk-tea sachets.',
    weight: 10,
    choices: [
      {
        id: 'host_corridor_tea',
        label: 'Toss a plate of lahpet thoke for your roommates',
        hint: '-6 Energy, -8 Stress, +10 Happiness, +3 Reputation',
        requireEnergy: 6,
        resolve: () => ({
          narrative:
            'Your flatmates fall in love with the crunchy roasted beans and tea-leaf salad.',
          energyDelta: -6,
          stressDelta: -8,
          happinessDelta: 10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'sell_spare_packs',
        label: 'Keep half and pack spare imported sachets for resale',
        hint: '+1 Imported Snacks, +4 Happiness',
        resolve: () => ({
          narrative:
            'Nostalgic specialty snacks are easy to trade across Chinatown or Bugis for extra cash.',
          freeItem: { itemId: 'imported_snacks', qty: 1 },
                  }),
      },
    ],
  },
  {
    id: 'mm_freelance_translation',
    title: 'Urgent Community Translation Request',
    category: 'Career',
    allowedCharacters: ['myanmar_exile'],
    description:
      'A local legal clinic needs an urgent Burmese-to-English document translation overnight for a newly displaced worker.',
    weight: 10,
    choices: [
      {
        id: 'take_translation',
        label: 'Burn an evening translating clearly for an honorarium',
        hint: '-14 Energy, +$95 cash, +3 Skills',
        requireEnergy: 14,
        resolve: () => ({
          narrative:
            'Your precise translation clears the worker’s paperwork, and the clinic pays you $95 gratefully.',
          energyDelta: -14,
          cashDelta: 95,
          skillsDelta: 3,
        }),
      },
      {
        id: 'decline_for_rest',
        label: 'Refer another translator and protect your own sleep',
        hint: '+8 Energy, -6 Stress',
        resolve: () => ({
          narrative:
            'You connect them with a reliable friend and give your exhausted mind a quiet night.',
                            }),
      },
    ],
  },
  // Island-wide accident & restriction events (blocking travel / trading for N days)
  {
    id: 'ev_pandemic_circuit_breaker',
    title: 'Public Health Circuit Breaker Alert',
    category: 'Health',
    isNegative: true,
    minDay: 14,
    description:
      'A sudden respiratory outbreak triggers strict safe-distancing rules: street market meetups and non-essential inter-district travel are suspended.',
    weight: 5,
    choices: [
      {
        id: 'comply_stock_up',
        label: 'Stock $45 of essentials and comply from your district',
        hint: '-$45 cash, No trading for 3 days, No travel for 2 days, +6 Stress',
        requireCash: 45,
        resolve: () => ({
          narrative:
            'Queues clear out by nightfall. Trading and cross-island travel pause temporarily while clinics trace clusters.',
          cashDelta: -45,
          tradeBlockDays: 3,
          travelBlockDays: 2,
          stressDelta: 6,
        }),
      },
      {
        id: 'stay_put_bunk',
        label: 'Stay put in your room without extra spending',
        hint: 'No trading for 3 days, No travel for 3 days, +10 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'Three quiet days locked down in your district test your patience and halt market flipping.',
          tradeBlockDays: 3,
          travelBlockDays: 3,
          stressDelta: 10,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'ev_mrt_signal_disruption',
    title: 'Major MRT Signal Breakdown & Storm',
    category: 'Housing',
    isNegative: true,
    minDay: 8,
    description:
      'A fierce monsoon storm triggers island-wide MRT signaling faults, shutting down cross-district transit until repairs finish.',
    weight: 6,
    choices: [
      {
        id: 'shelter_in_district',
        label: 'Stay in your current district until trains resume tomorrow',
        hint: 'No travel for 1 day, +4 Stress',
        resolve: () => ({
          narrative:
            'You skip the chaotic shuttle bus queues and wait for overnight MRT repairs.',
          travelBlockDays: 1,
          stressDelta: 4,
        }),
      },
      {
        id: 'pay_surge_cab',
        label: 'Pay $50 surge fare for an emergency private ride pass',
        hint: '-$50 cash, +6 Stress, Keep travel open',
        requireCash: 50,
        resolve: () => ({
          narrative:
            'Your wallet takes a sharp hit, but you stay mobile while commuters wait at packed stations.',
          cashDelta: -50,
          stressDelta: 6,
        }),
      },
    ],
  },
  // Market volatility accident events (surge today, crash overnight)
  {
    id: 'ev_market_bubble_surge',
    title: 'Viral Collectibles Craze (+85% Surge Today)',
    category: 'Financial',
    minDay: 6,
    description:
      'A viral unboxing clip sets Carousell and Orchard collectors ablaze—Limited Collectibles jump +85% across Singapore today before tomorrow’s inevitable cool-off.',
    weight: 6,
    choices: [
      {
        id: 'ride_bubble_today',
        label: 'Watch the +85% surge hit every district market today',
        hint: 'Collectibles +85% price today (resets tomorrow), +4 Stress',
        resolve: () => ({
          narrative:
            'Buyers are bidding wildly across Marina Bay and Orchard—if you hold or flip Collectibles today, cash in before tonight’s reset!',
          marketShock: { itemId: 'collectibles', pct: 85 },
          stressDelta: 4,
        }),
      },
      {
        id: 'stay_calm_observer',
        label: 'Stay out of the FOMO frenzy and study market fundamentals',
        hint: '-3 Stress, +3 Skills',
        resolve: () => ({
          narrative:
            'You resist chasing overpriced hype and sharpen your long-term instincts instead.',
          stressDelta: -3,
          skillsDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_market_overnight_crash',
    title: 'Overnight Electronics Flash Crash (-50%)',
    category: 'Financial',
    isNegative: true,
    minDay: 10,
    description:
      'A warehouse liquidation floods Singapore overnight, crashing Secondhand Electronics prices by 50% across every district.',
    weight: 6,
    choices: [
      {
        id: 'absorb_market_crash',
        label: 'Hold steady as electronics prices plunge -50% island-wide',
        hint: 'Secondhand Electronics -50% today, +10 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'Resellers panic-dump inventory at half price. Anyone holding electronics takes a painful hit today.',
          marketShock: { itemId: 'secondhand_electronics', pct: -50 },
          stressDelta: 10,
          happinessDelta: -4,
        }),
      },
      {
        id: 'buy_distressed_dip',
        label: 'Snap up 1 distressed unit at $65 clearance during the crash',
        hint: '-$65 cash, +1 Secondhand Electronics, Electronics -50% today, +6 Stress',
        requireCash: 65,
        resolve: () => ({
          narrative:
            'You grab a discounted unit right in the panic—tomorrow’s market rebound could pay off nicely.',
          cashDelta: -65,
          freeItem: { itemId: 'secondhand_electronics', qty: 1 },
          marketShock: { itemId: 'secondhand_electronics', pct: -50 },
          stressDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'ev_cdc_vouchers',
    title: 'CDC & Heartland Voucher Drop',
    category: 'Financial',
    allowedCharacters: ['local_grad'],
    minDay: 5,
    description:
      'A fresh tranche of digital CDC Vouchers rolls out to Singaporean households, redeemable at heartland hawkers and supermarkets.',
    weight: 7,
    choices: [
      {
        id: 'offset_daily_bills',
        label: 'Claim & apply vouchers toward groceries and daily essentials',
        hint: '+$110 cash saved, -6 Stress',
        resolve: () => ({
          narrative:
            'Redeeming your digital CDC Vouchers at neighborhood supermarkets frees up $110 in cash for rent and study loans.',
          cashDelta: 110,
          stressDelta: -6,
        }),
      },
    ],
  },
  // 4D / Toto, Anti-Scam / Loan Shark, and Mid-Game Milestone Events
  {
    id: 'ev_toto_snowball',
    title: '$8M Toto Snowball Queue at 6:55 PM',
    category: 'Funny',
    minDay: 7,
    description:
      'A massive $8 million Toto Hongbao snowball triggers a 40-person queue outside the neighborhood betting booth five minutes before draw cutoff.',
    weight: 6,
    choices: [
      {
        id: 'buy_quick_pick',
        label: 'Queue up and buy a $10 Quick Pick ticket for the thrill',
        hint: '-$10 cash, +6 Happiness, -4 Stress',
        requireCash: 10,
        resolve: () => ({
          narrative:
            'No $8M mansion tonight—though matching two numbers lands a $25 mini consolation (+$15 net) and peak Singapore bonding!',
          cashDelta: 15,
          happinessDelta: 6,
          stressDelta: -4,
        }),
      },
      {
        id: 'skip_toto_line',
        label: 'Smile at the queue and keep your $10 for dinner',
        hint: '+2 Skills, -2 Stress',
        resolve: () => ({
          narrative:
            'You let everyone else dream of Sentosa Cove and grab a crisp $4 plate of chicken rice instead.',
          skillsDelta: 2,
          stressDelta: -2,
        }),
      },
    ],
  },
  {
    id: 'ev_scamshield_trap',
    title: 'Suspicious "Bank & Parcel Verify" SMS',
    category: 'Financial',
    isNegative: true,
    minDay: 6,
    description:
      'While rushing between MRT transfers, an urgent SMS claims your bank card is suspended unless you verify a $2.90 parcel fee immediately.',
    weight: 6,
    choices: [
      {
        id: 'report_scamshield',
        label: 'Pause, lock your card temporarily, and file a ScamShield report',
        hint: '-2 AP, -6 Energy, +5 Stress (avoids $140 loss)',
        resolve: () => ({
          narrative:
            'Zero cash lost, though calling the bank hotline and filing the ScamShield report eats up two hours and frays your nerves.',
          timeDelta: -2,
          energyDelta: -6,
          stressDelta: 5,
        }),
      },
      {
        id: 'tap_link_rushed',
        label: 'Tap the link half-asleep before realizing it’s a phishing trap',
        hint: '-$140 cash, +12 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'An unauthorized transfer slips through before you freeze your account. Painful lesson—never click SMS links!',
          cashDelta: -140,
          stressDelta: 12,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_ah_long_flyer',
    title: '"Instant Cash, No Docs" Flyer',
    category: 'Financial',
    isNegative: true,
    minDay: 12,
    description:
      'A sleek WhatsApp message promises "$250 fast cash in 10 minutes, zero paperwork"—with fine print hiding brutal daily interest.',
    weight: 5,
    choices: [
      {
        id: 'block_and_ignore',
        label: 'Block the number and report the illegal flyer',
        hint: '-1 AP, +6 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'You block the unlicensed lender and report the flyer, though the creepy spam messages still rattle you all evening.',
          timeDelta: -1,
          stressDelta: 6,
          happinessDelta: -3,
        }),
      },
      {
        id: 'take_predatory_cash',
        label: 'Grab $250 emergency cash (adds $360 to your total debt)',
        hint: '+$250 cash, +$360 Debt, +14 Stress, -6 Reputation',
        resolve: () => ({
          narrative:
            'The cash hits fast, but your total debt balloons by $360 overnight.',
          cashDelta: 250,
          debtDelta: 360,
          stressDelta: 14,
          reputationDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_pass_renewal_review',
    title: 'Mid-Run Work Pass & Performance Review',
    category: 'Career',
    requireEmployed: true,
    allowedCharacters: ['malaysian', 'indian_it', 'filipino_service', 'european_expat', 'myanmar_exile'],
    minDay: 18,
    maxDay: 26,
    description:
      'HR schedules a mid-cycle Work Pass & quota review to evaluate whether your team deserves a retention bump.',
    weight: 7,
    choices: [
      {
        id: 'present_track_record',
        label: 'Present your strong local reputation & shift record (55+ Rep)',
        hint: 'Requires 55+ Reputation · +10% Salary, +6 Reputation, -6 Stress',
        requireStat: { key: 'reputation', min: 55 },
        requireReputation: 55,
        resolve: () => ({
          narrative:
            'Your supervisor endorses your pass renewal with a clean 10% retention raise!',
          raiseSalaryPct: 10,
          reputationDelta: 3,
          stressDelta: -6,
        }),
      },
      {
        id: 'commit_extra_hustle',
        label: 'Commit to extra weekend coverage to secure your spot',
        hint: '-12 Energy, +8 Stress, +3 Reputation',
        resolve: () => ({
          narrative:
            'Your pass paperwork clears smoothly, though the extra commitment adds pressure.',
          energyDelta: -12,
          stressDelta: 8,
          reputationDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_ict_reservist_notice',
    title: 'Civic Duty & ICT Call-Up Week',
    category: 'Social',
    allowedCharacters: ['local_grad'],
    minDay: 16,
    maxDay: 28,
    description:
      'Your annual call-up notification arrives right in the middle of your independent hustle—time to balance duty, work handoffs, and old camp mates.',
    weight: 7,
    choices: [
      {
        id: 'serve_and_network',
        label: 'Report smoothly and reconnect with old squadmates',
        hint: '-10 Energy, +3 Reputation, +4 Happiness',
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'Catching up over cookhouse kopi with your platoon mates lifts your spirits.',
          energyDelta: -10,
          reputationDelta: 3,
          happinessDelta: 4,
        }),
      },
      {
        id: 'prep_clean_handoff',
        label: 'Stay up wrapping clean work handoffs before reporting',
        hint: '-14 Energy, +3 Reputation',
        resolve: () => ({
          narrative:
            'Your manager appreciates the spotless handover checklist.',
          energyDelta: -14,
          reputationDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_istana_open_house',
    title: 'Istana Open House & Lawn Picnic',
    category: 'Social',
    minDay: 3,
    description:
      'The Istana gates off Orchard Road swing open for a festive Open House! Live brass bands play under giant rain trees as crowds picnic across the manicured green lawn.',
    weight: 8,
    choices: [
      {
        id: 'picnic_and_band',
        label: 'Join the lawn picnic and enjoy the live brass band',
        hint: '-$10 cash, -16 Stress, +16 Happiness, +5 Reputation, +4 Health',
        requireCash: 10,
        resolve: () => ({
          narrative:
            'Spreading a mat under the rain trees with cold drinks and festive music melts away weeks of Singapore hustle.',
          cashDelta: -10,
          stressDelta: -16,
          happinessDelta: 16,
          reputationDelta: 5,
          healthDelta: 4,
        }),
      },
      {
        id: 'tour_heritage_trees',
        label: 'Stroll the shaded heritage garden and snap golden-hour photos',
        hint: '-4 Energy, -12 Stress, +12 Happiness, +3 Reputation',
        resolve: () => ({
          narrative:
            'Wandering the quiet swans pond and colonial verandas feels like a mini holiday right in the heart of the city.',
          energyDelta: -4,
          stressDelta: -12,
          happinessDelta: 12,
          reputationDelta: 3,
        }),
      },
      {
        id: 'volunteer_usher',
        label: 'Lend a hand at the shaded community guide booth',
        hint: '-10 Energy, -6 Stress, +10 Happiness, +8 Reputation',
        resolve: () => ({
          narrative:
            'Helping visiting families find the cultural stage earns heartfelt smiles and strong local goodwill.',
          energyDelta: -10,
          stressDelta: -6,
          happinessDelta: 10,
          reputationDelta: 8,
        }),
      },
    ],
  },
  // Funny Hawker / Cai Fan Meal-Specific Events
  {
    id: 'ev_caifan_fish_price',
    title: 'The $16 "Wait, That Counts as Fish?!" Cai Fan',
    category: 'Funny',
    isNegative: true,
    triggerOnce: true,
    requireMeal: 'hawker',
    description:
      'You innocently point at a tiny fillet bathed in curry gravy—and the stall auntie punches $16 into the calculator without blinking while twelve people queue right behind you.',
    weight: 8,
    choices: [
      {
        id: 'pay_silently',
        label: 'Swallow your pride and face the calculator',
        hint: '',
        resolve: (state) => {
          const rep = state.effectiveReputation ?? state.stats.reputation;
          if (rep > 100) {
            const vipCost = Math.min(state.cash, 4);
            return {
              narrative:
                'The auntie suddenly recognizes you from the neighbourhood! "Aiya, you ah! Regular price, $4 only!" She even scoops an extra spoon of curry gravy.',
              narrativeZh:
                '阿姨突然认出你是社区里的老熟人：“哎呀是你啊！熟客价，收你 4 块就好！”还顺手多淋了一勺咖喱汁！',
              cashDelta: -vipCost,
              happinessDelta: 4,
              stressDelta: -3,
            };
          }
          const loss = Math.min(state.cash, 16);
          return {
            narrative:
              'Too paiseh to put it back with twelve people staring. Expensive lesson in Singapore hawker economics—your wallet weeps.',
            narrativeZh:
              '身后十几双眼睛盯着，实在不好意思退菜。这堂狮城杂菜饭经济学课实在太贵了，钱包当场大出血。',
            cashDelta: -loss,
            stressDelta: 12,
            happinessDelta: -10,
          };
        },
      },
    ],
  },
  {
    id: 'ev_caifan_auntie_doublescoop',
    title: 'Closing-Time "Shuai Ge / Mei Nv" Double Scoop',
    category: 'Funny',
    requireMeal: 'hawker',
    description:
      'At 8:15 PM before shutters come down, the cai fan auntie flashes a wink, calls you "handsome/pretty," and heaps extra braised pork onto your rice.',
    weight: 8,
    choices: [
      {
        id: 'feast_happily',
        label: 'Accept the closing-time mountain of meat gratefully',
        hint: '+12 Energy, -8 Stress, +10 Happiness, +2 Health',
        resolve: () => ({
          narrative:
            'Two meat portions for the price of one—nothing beats closing-hour cai fan magic.',
          energyDelta: 12,
          stressDelta: -8,
          happinessDelta: 10,
          healthDelta: 2,
        }),
      },
      {
        id: 'share_with_flatmate',
        label: 'Bring the giant box home and split it with your roommate',
        hint: '+6 Energy, -6 Stress, +10 Happiness, +3 Reputation',
        resolve: () => ({
          narrative:
            'Splitting the unexpected feast turns a tired evening into instant flatmate camaraderie.',
          energyDelta: 6,
          stressDelta: -6,
          happinessDelta: 10,
          reputationDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_caifan_chope_standoff',
    title: 'The Tissue-Packet Chope Standoff',
    category: 'Funny',
    requireMeal: 'hawker',
    description:
      'Balancing a piping-hot cai fan tray, you spot one empty 4-seater—guarded solely by a lone $0.20 tissue packet in the center.',
    weight: 7,
    choices: [
      {
        id: 'share_table_ask',
        label: 'Wait politely and ask the returning office worker to share',
        hint: '-4 Stress, +6 Happiness, +3 Reputation',
        resolve: () => ({
          narrative:
            '"Sure, sit lah!" Friendly small talk over lunch makes the hawker crowd feel warmer.',
                              reputationDelta: 3,
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
      {
        id: 'respect_sacred_chope',
        label: 'Respect the sacred chope law and stand-eat by the pillar',
        hint: '-4 Energy, +3 Reputation, +3 Happiness',
        requireEnergy: 4,
        resolve: () => ({
          narrative:
            'You never violate the tissue packet code in Singapore. True local assimilation unlocked.',
          energyDelta: -4,
          reputationDelta: 3,
          happinessDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_caifan_curry_overflow',
    title: 'Extra Curry Tsunami in Your Bag',
    category: 'Funny',
    requireMeal: 'hawker',
    description:
      'You asked for "more curry zhup" on your takeaway cai fan, and the thin plastic knot pops loose inside your work bag on the MRT.',
    weight: 7,
    choices: [
      {
        id: 'wet_wipes_rescue',
        label: 'Grab $4 wet wipes at the station mart and rescue your laptop',
        hint: '-$4 cash, +4 Stress, +2 Skills',
        requireCash: 4,
        resolve: () => ({
          narrative:
            'Quick damage control saves your gear, though your tote smells faintly of laksa-curry all week.',
          cashDelta: -4,
          stressDelta: 4,
          skillsDelta: 2,
        }),
      },
      {
        id: 'rinse_and_eat',
        label: 'Laugh it off, wipe with pantry napkins, and eat the rice anyway',
        hint: '-6 Energy, +5 Stress, +4 Happiness',
        resolve: () => ({
          narrative:
            'Waste not, want not—the rice is still delicious even after a minor curry spill.',
          energyDelta: -6,
          stressDelta: 5,
          happinessDelta: 4,
        }),
      },
    ],
  },
  // Funny / Sour Shared Bunk Room Events
  {
    id: 'ev_bunk_snoring_symphony',
    title: 'Top-Bunk Snoring Symphony at 2 AM',
    category: 'Funny',
    requireHousing: 'shared_room',
    description:
      'Your top-bunk roommate hits chainsaw decibels at 2:15 AM while the ceiling fan clicks rhythmically on every third spin.',
    weight: 8,
    choices: [
      {
        id: 'buy_earplugs',
        label: 'Walk downstairs for $6 foam earplugs at the 24h mart',
        hint: '-$6 cash, +4 Energy, -2 Stress',
        requireCash: 6,
        resolve: () => ({
          narrative:
            'Best $6 you ever spent—sweet silence finally lets you catch four solid hours.',
          cashDelta: -6,
          energyDelta: 4,
          stressDelta: -2,
        }),
      },
      {
        id: 'pillow_over_ears',
        label: 'Clamp a pillow over your ears and toss until dawn',
        hint: '-10 Energy, +8 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'You wake up groggy with a stiff neck, dreaming of the day you upgrade to a private room.',
          energyDelta: -10,
          stressDelta: 8,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_bunk_laundry_war',
    title: 'Missing Socks & Drying Rack Turf War',
    category: 'Housing',
    requireHousing: 'shared_room',
    description:
      'Three roommates did laundry on the same humid night, leaving zero rack space—and your left work sock is now mysteriously neon pink.',
    weight: 7,
    choices: [
      {
        id: 'buy_hanger_wheel',
        label: 'Buy a $14 clip-on hanger wheel for your own bunk rail',
        hint: '-$14 cash, -3 Stress, +4 Happiness',
        requireCash: 14,
        resolve: () => ({
          narrative:
            'Claiming vertical airspace above your pillow solves the shared-rack war cleanly.',
          cashDelta: -14,
          stressDelta: -3,
          happinessDelta: 4,
        }),
      },
      {
        id: 'wear_mismatched_socks',
        label: 'Wear mismatched socks under long pants and shrug it off',
        hint: '+4 Stress, +2 Happiness',
        resolve: () => ({
          narrative:
            'Nobody at the office notices, though it quietly reminds you why shared bunks are tough.',
          stressDelta: 4,
          happinessDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_bunk_midnight_call',
    title: 'Speakerphone Video Call Behind the Curtain',
    category: 'Housing',
    requireHousing: 'shared_room',
    description:
      'Just as you drift off, a roommate takes a full-volume speakerphone call inches away on the other side of your thin bed curtain.',
    weight: 7,
    choices: [
      {
        id: 'polite_nudge',
        label: 'Politely ask them to continue in the living room',
        hint: '-4 Energy, +3 Reputation, -2 Stress',
        resolve: () => ({
          narrative:
            'They apologize and step out promptly—setting gentle boundaries works.',
          energyDelta: -4,
          reputationDelta: 3,
          stressDelta: -2,
        }),
      },
      {
        id: 'silent_suffering',
        label: 'Bite your tongue to avoid awkwardness and stare at the ceiling',
        hint: '-8 Energy, +8 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'You hear every detail of their cousin’s wedding plans before finally falling asleep at 3 AM.',
          energyDelta: -8,
          stressDelta: 8,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'ev_bunk_midnight_supper',
    title: 'Shared-Room $3 Maggi Goreng Bond',
    category: 'Social',
    requireHousing: 'shared_room',
    description:
      'After a brutal shift, two bunkmates tap your curtain offering half a steaming plate of Maggi Goreng and iced milo—cramped room, warm hearts.',
    weight: 7,
    choices: [
      {
        id: 'join_bunk_supper',
        label: 'Pitch in $3 and swap survival stories until midnight',
        hint: '-$3 cash, +6 Energy, -10 Stress, +10 Happiness, +3 Reputation',
        requireCash: 3,
        resolve: () => ({
          narrative:
            'Sharing $3 noodles on plastic stools makes the tiny bunk room feel a little less lonely.',
          cashDelta: -3,
          energyDelta: 6,
          stressDelta: -10,
          happinessDelta: 10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'thank_and_sleep',
        label: 'Thank them warmly and turn in early for rest',
        hint: '+6 Energy, -4 Stress, +4 Happiness',
        resolve: () => ({
          narrative:
            'Knowing your roommates look out for you makes sleeping in a shared bunk much easier.',
          energyDelta: 6,
          stressDelta: -4,
          happinessDelta: 4,
        }),
      },
    ],
  },
  {
    id: 'ev_bunk_toilet_siege',
    title: 'Two-Hour Midnight Toilet Siege',
    category: 'Funny',
    requireHousing: 'shared_room',
    description:
      'It is 12:30 AM and your shared-room roommate has been locked inside the only bathroom for two hours—scrolling videos at full blast while you desperately need to brush and go.',
    weight: 8,
    choices: [
      {
        id: 'knock_and_negotiate',
        label: 'Knock politely and ask how many more reels are left',
        hint: '-3 Energy, +3 Stress, +2 Reputation',
        resolve: () => ({
          narrative:
            'They sheepishly wrap up ten minutes later—awkward, but at least you get your turn before 1 AM.',
          energyDelta: -3,
          stressDelta: 3,
          reputationDelta: 2,
        }),
      },
      {
        id: 'walk_to_kopitiam_toilet',
        label: 'Give up, grab a $2 teh bing downstairs, and use the 24h kopitiam washroom',
        hint: '-$2 cash, -6 Energy, +6 Stress, -2 Happiness',
        requireCash: 2,
        resolve: () => ({
          narrative:
            'Nothing humbles a renter faster than trekking to a 24-hour coffeeshop at 1 AM just for a sink.',
          cashDelta: -2,
          energyDelta: -6,
          stressDelta: 6,
          happinessDelta: -2,
        }),
      },
    ],
  },
  // Other Meal & Housing Tier Events
  {
    id: 'ev_foodcourt_chope_tissue',
    title: 'Tissue-Packet Chope War at Lunch Peak',
    category: 'Funny',
    requireMeal: 'food_court',
    description:
      'Every table in the air-conditioned mall food court is guarded by a lonely $0.20 packet of tissue paper while you balance a steaming tray of ban mian.',
    weight: 8,
    choices: [
      {
        id: 'hover_for_seat',
        label: 'Wait politely by the corner until a group stands up',
        hint: '-4 Energy, +3 Stress, +2 Happiness',
        resolve: () => ({
          narrative:
            'Ten minutes later you finally score an icy AC seat—worth the wait to escape the noon heat.',
          energyDelta: -4,
          stressDelta: 3,
          happinessDelta: 2,
        }),
      },
      {
        id: 'share_long_table',
        label: 'Ask a solo diner if you can share the opposite end of their table',
        hint: '-2 Energy, +4 Happiness, +3 Reputation',
        resolve: () => ({
          narrative:
            'They smile and slide their bag aside—a brief nod of lunchtime solidarity in the CBD.',
          energyDelta: -2,
          happinessDelta: 4,
          reputationDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_restaurant_service_charge',
    title: 'The "10% + 9% GST" Reality Check',
    category: 'Funny',
    requireMeal: 'restaurant',
    description:
      'Your $24 pasta looked reasonable on the menu, until ++ service charge, 9% GST, and "$2 iced water" turn the bill into $31.20.',
    weight: 8,
    choices: [
      {
        id: 'split_and_laugh',
        label: 'Pay up gracefully and enjoy the quiet AC ambiance',
        hint: '-$8 cash, +6 Happiness, -4 Stress',
        requireCash: 8,
        resolve: () => ({
          narrative:
            'Expensive, yes—but crisp linen napkins and zero hawker sweat recharge your mood.',
          cashDelta: -8,
          happinessDelta: 6,
          stressDelta: -4,
        }),
      },
      {
        id: 'skip_dessert_and_water',
        label: 'Make a mental note to check for "++" next time',
        hint: '+4 Stress, +2 Reputation',
        resolve: () => ({
          narrative:
            'You smile at the waiter while quietly swearing off $2 tap water for the rest of the month.',
          stressDelta: 4,
          reputationDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_small_hdb_landlord_rules',
    title: 'Landlord’s Sticky-Note Rulebook',
    category: 'Housing',
    requireHousing: 'small_hdb',
    description:
      'Your HDB landlord pastes a laminated notice on the fridge: "Aircon ONLY 10pm–6am, no cooking with oil, laundry once a week."',
    weight: 7,
    choices: [
      {
        id: 'follow_rules_quietly',
        label: 'Stick to boiling dumplings and fan-only afternoons',
        hint: '-4 Energy, +5 Stress, +3 Reputation',
        resolve: () => ({
          narrative:
            'Staying on the landlord’s good side keeps your rent safe, even if the room feels like a sauna at 3 PM.',
          energyDelta: -4,
          stressDelta: 5,
          reputationDelta: 3,
        }),
      },
      {
        id: 'negotiate_aircon_addon',
        label: 'Offer $35/month extra for daytime weekend aircon',
        hint: '-$35 cash, +6 Energy, -6 Stress, +5 Happiness',
        requireCash: 35,
        resolve: () => ({
          narrative:
            'The landlord agrees with a nod—cool Sunday naps feel worth every dollar.',
          cashDelta: -35,
          energyDelta: 6,
          stressDelta: -6,
          happinessDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_furnished_hdb_towncouncil',
    title: 'Morning Grass-Cutter & Void Deck Renovation',
    category: 'Housing',
    requireHousing: 'furnished_hdb',
    description:
      'At 8:15 AM sharp, a Town Council grass-cutter revs outside your HDB window while the upstairs neighbor begins hacking bathroom tiles.',
    weight: 7,
    choices: [
      {
        id: 'escape_to_library',
        label: 'Pack your laptop and camp at the nearest NLB public library',
        hint: '-3 Energy, -4 Stress, +4 Happiness',
        resolve: () => ({
          narrative:
            'Free Wi-Fi, icy AC, and total silence—Singapore’s public libraries save the day again.',
          energyDelta: -3,
          stressDelta: -4,
          happinessDelta: 4,
        }),
      },
      {
        id: 'noise_cancelling_push',
        label: 'Put on headphones and power through indoors',
        hint: '-6 Energy, +6 Stress',
        resolve: () => ({
          narrative:
            'By noon the drilling finally pauses for lunch, leaving your ears ringing slightly.',
          energyDelta: -6,
          stressDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'ev_shared_condo_pool_bbq',
    title: 'Condo Poolside & BBQ Pit Envy',
    category: 'Social',
    requireHousing: 'shared_condo',
    description:
      'Your condo flatmates booked the clubhouse BBQ pit for Saturday night and invited you to bring skewers and mingle with neighbors.',
    weight: 7,
    choices: [
      {
        id: 'join_condo_bbq',
        label: 'Bring $18 of satay and drinks to join the poolside BBQ',
        hint: '-$18 cash, -6 Stress, +10 Happiness, +3 Reputation',
        requireCash: 18,
        resolve: () => ({
          narrative:
            'Fairy lights over the lap pool and great company make the steep condo rent feel briefly worth it.',
          cashDelta: -18,
          stressDelta: -6,
          happinessDelta: 10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'quick_lap_only',
        label: 'Skip the party and swim 20 quiet laps before bed',
        hint: '+6 Energy, -5 Stress, +4 Happiness',
        resolve: () => ({
          narrative:
            'Having a 50m pool downstairs is the one condo perk you never take for granted.',
          energyDelta: 6,
          stressDelta: -5,
          happinessDelta: 4,
        }),
      },
    ],
  },
  {
    id: 'ev_private_studio_bliss',
    title: 'Total Silence & Own Kitchen Sunday',
    category: 'Housing',
    requireHousing: 'private_studio',
    description:
      'No roommate alarms, no bathroom queue, no fridge thief—you wake up in your private studio with sunlight pouring across your own desk.',
    weight: 7,
    choices: [
      {
        id: 'meal_prep_sunday',
        label: 'Spend $12 on groceries and meal-prep four lunches in peace',
        hint: '-$12 cash, +6 Energy, -8 Stress, +8 Happiness',
        requireCash: 12,
        resolve: () => ({
          narrative:
            'Cooking at your own pace with music playing feels like pure luxury in Singapore.',
          cashDelta: -12,
          energyDelta: 6,
          stressDelta: -8,
          happinessDelta: 8,
        }),
      },
      {
        id: 'sleep_in_late',
        label: 'Enjoy guilt-free total privacy and sleep in an extra two hours',
        hint: '+12 Energy, -10 Stress, +8 Happiness',
        resolve: () => ({
          narrative:
            'Your bank balance feels the studio rent, but your sanity has never been higher.',
          energyDelta: 12,
          stressDelta: -10,
          happinessDelta: 8,
        }),
      },
    ],
  },
  // Funny Singlish Slang Events for Non-Singaporean Players
  {
    id: 'ev_singlish_walao_sotong',
    title: '"Walao Eh, Why So Sotong?!"',
    category: 'Funny',
    allowedCharacters: [
      'malaysian',
      'indian_it',
      'filipino_service',
      'intl_student',
      'european_expat',
      'myanmar_exile',
    ],
    description:
      'Your team lead drops three sentences in rapid-fire Singlish: "Walao eh, don’t blur like sotong—chope the meeting room first, confirm plus chop by 3 PM!" Everyone nods except you.',
    weight: 8,
    choices: [
      {
        id: 'ask_colleague_translate',
        label: 'Quietly ask a friendly colleague to decode "sotong" and "chope"',
        hint: '-2 Energy, +5 Happiness, +3 Reputation',
        resolve: () => ({
          narrative:
            'Turns out "sotong" means squid (clueless) and "chope" means reserve. You laugh together and nail the 3 PM prep.',
          energyDelta: -2,
          happinessDelta: 5,
          reputationDelta: 3,
        }),
      },
      {
        id: 'nod_and_guess',
        label: 'Nod confidently, say "Steady lah!" and hope for the best',
        hint: '-4 Energy, +6 Stress, +2 Happiness',
        resolve: () => ({
          narrative:
            'You accidentally book the pantry instead of Boardroom B—cue a chorus of "Alamak!" from the whole team.',
          energyDelta: -4,
          stressDelta: 6,
          happinessDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_singlish_kopi_code',
    title: 'The Kopi Ordering Code Meltdown',
    category: 'Funny',
    allowedCharacters: [
      'malaysian',
      'indian_it',
      'filipino_service',
      'intl_student',
      'european_expat',
      'myanmar_exile',
    ],
    description:
      'At the hawker coffee stall, the uncle stares impatiently as you try to order iced black coffee without sugar. Behind you, someone rattles off "Kopi O Kosong Peng, dabao!" in half a second.',
    weight: 8,
    choices: [
      {
        id: 'practice_kopi_lingo',
        label: 'Bravely attempt "Kopi O Kosong Peng" with full local confidence',
        hint: '-$2 cash, +6 Happiness, +3 Reputation',
        requireCash: 2,
        resolve: () => ({
          narrative:
            'The uncle grins: "Wah, steady!" You walk away clutching your plastic bag of iced coffee like a graduation trophy.',
          cashDelta: -2,
          happinessDelta: 6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'point_and_smile',
        label: 'Point at the menu board and say "Iced coffee, no sugar, please"',
        hint: '-$2 cash, +3 Stress, +2 Happiness',
        requireCash: 2,
        resolve: () => ({
          narrative:
            'You still get your caffeine fix, though the uncle mutters "Kopi O Kosong Peng lah" as a free mini-lesson.',
          cashDelta: -2,
          stressDelta: 3,
          happinessDelta: 2,
        }),
      },
      {
        id: 'skip_kopi_for_water',
        label: 'Panic, mutter "paiseh", and retreat to drink plain water',
        hint: '+3 Stress',
        resolve: () => ({
          narrative:
            'You vow to memorize the Kopi-C-Siu-Dai chart before tomorrow morning.',
          stressDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_singlish_can_or_not',
    title: '"Can Is Can, Just A Bit Leceh"',
    category: 'Funny',
    allowedCharacters: [
      'malaysian',
      'indian_it',
      'filipino_service',
      'intl_student',
      'european_expat',
      'myanmar_exile',
    ],
    description:
      'You ask a vendor if the delivery can arrive today. They reply: "Can lah, can—just a bit leceh only, later I see how first." You have no idea if that means yes, no, or next Tuesday.',
    weight: 7,
    choices: [
      {
        id: 'reply_with_lah',
        label: 'Reply "Okay, thanks ah, later update me!" like a seasoned local',
        hint: '-3 Stress, +5 Happiness, +3 Reputation',
        resolve: () => ({
          narrative:
            'Mirroring the "lah" and "ah" works like magic—the parcel actually shows up at 4:30 PM sharp.',
                              reputationDelta: 3,
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
      {
        id: 'follow_up_formally',
        label: 'Send a polite three-paragraph confirmation email with timestamps',
        hint: '-4 Energy, +4 Stress',
        requireEnergy: 4,
        resolve: () => ({
          narrative:
            'They reply with a single thumbs-up emoji and "settled already lah". Message received.',
          energyDelta: -4,
          stressDelta: 4,
        }),
      },
    ],
  },
  {
    id: 'ev_missed_last_mrt_ot',
    title: 'Missed the Last MRT After Midnight OT',
    category: 'Career',
    requireEmployed: true,
    requireTransport: 'mrt_bus',
    isNegative: true,
    description:
      'You finally wrap up overtime at 11:52 PM, sprint to the MRT gantry—only to watch the shutter roll down on the last train and the last feeder bus tail-lights disappear.',
    weight: 8,
    choices: [
      {
        id: 'midnight_surge_grab',
        label: 'Bite the bullet and book a midnight-surge Grab home',
        hint: '-$28 cash, -4 Energy, +4 Stress',
        requireCash: 28,
        resolve: () => ({
          narrative:
            'The $28 midnight surcharge stings almost as much as the overtime, but at least you collapse into bed by 12:30 AM.',
          cashDelta: -28,
          energyDelta: -4,
          stressDelta: 4,
        }),
      },
      {
        id: 'night_walk_home',
        label: 'Save the fare and walk 50 minutes along quiet HDB void decks',
        hint: '-12 Energy, +8 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'Passing stray cats and 24-hour prata stalls at 1 AM, you finally drag your aching legs home past 1:15 AM.',
          energyDelta: -12,
          stressDelta: 8,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_company_restructure_layoff',
    title: 'Sudden Company Restructuring & Layoff',
    category: 'Career',
    requireEmployed: true,
    minDay: 6,
    isNegative: true,
    description:
      'A 9:30 AM calendar invite titled "Org Update" pops up with HR on the call. Your department is being restructured—your role is eliminated effective today.',
    weight: 4,
    choices: [
      {
        id: 'accept_severance_package',
        label: 'Sign the retrenchment release and take the $160 severance payout',
        hint: '+$160 cash, +12 Stress, -10 Happiness, Lose current job',
        resolve: () => ({
          narrative:
            'You hand back your access pass with dignity. At least $160 in severance cushions your hunt for the next role.',
          cashDelta: 160,
          stressDelta: 12,
          happinessDelta: -10,
          loseJob: true,
        }),
      },
      {
        id: 'negotiate_reference_letter',
        label: 'Ask HR for a strong referral letter and $100 notice pay',
        hint: '+$100 cash, +10 Stress, -6 Happiness, +3 Reputation, Lose current job',
        resolve: () => ({
          narrative:
            'HR agrees to a written recommendation plus $100 notice pay—small comfort, but helpful for your next interview.',
          cashDelta: 100,
          stressDelta: 10,
          happinessDelta: -6,
          reputationDelta: 3,
          loseJob: true,
        }),
      },
    ],
  },
  {
    id: 'ev_bulk_trading_raid',
    title: 'Enforcement Raid: Unlicensed Bulk Trading Fine',
    category: 'Financial',
    isNegative: true,
    description:
      'Enforcement officers intercept your street-resale stash after spotting your high trade volume and thick wad of cash. Personal use only—unlicensed bulk trading is illegal!',
    weight: 0,
    choices: [
      {
        id: 'forfeit_all_cash',
        label: 'Cooperate with officers and forfeit all cash in hand as a statutory fine',
        hint: 'Lose 100% cash in hand, +15 Stress, -12 Happiness, -20 Reputation',
        resolve: ({ cash }) => ({
          narrative:
            cash > 0
              ? `Every dollar of your $${cash} cash in hand is confiscated on the spot. Lesson learned: keep trades small and bank your savings.`
              : 'Officers issue a stern final warning after finding your wallet empty.',
          cashDelta: -cash,
          stressDelta: 15,
          happinessDelta: -12,
          reputationDelta: -20,
        }),
      },
    ],
  },
  {
    id: 'ev_marina_bay_casino_loss',
    title: 'Desperate Night at Marina Bay Casino',
    category: 'Financial',
    locations: ['marina_bay'],
    isNegative: true,
    description:
      'Passing by the glowing chandeliers of the Marina Bay casino floor at night, the clatter of chips tempts you to try your luck. Will you roll the dice or walk away?',
    weight: 20,
    choices: [
      {
        id: 'roll_casino_dice',
        label: '🎲 Step up to the table and gamble tonight',
        hint: 'High-stakes gamble with your cash in hand',
        resolve: ({ cash }) => {
          const r = Math.random();
          if (r < 0.33) {
            const win = Math.round(cash * 0.1);
            return {
              narrative: `🎲 Lucky streak! You cash out $${win} ahead (+10% cash in hand) before the dealer heats up.`,
              narrativeZh: `🎲 手气不错！见好就收，净赢 $${win}（手头现金 +10%）全身而退。`,
              cashDelta: win,
              stressDelta: -4,
              happinessDelta: 6,
            };
          }
          if (r < 0.66) {
            const loss = Math.round(cash * 0.1);
            return {
              narrative: `🎲 Cold table: You step back $${loss} lighter (-10% cash in hand). Could have been worse.`,
              narrativeZh: `🎲 牌桌偏冷：小输 $${loss}（手头现金 -10%）后及时抽身，幸好没上头。`,
              cashDelta: -loss,
              stressDelta: 5,
              happinessDelta: -4,
            };
          }
          if (r < 0.99) {
            const loss = Math.round(cash * 0.5);
            return {
              narrative: `🎲 Brutal tilt! Chasing your losses at roulette costs you $${loss}—half your cash in hand vanishes.`,
              narrativeZh: `🎲 彻底上头！在轮盘桌一路追损，瞬间亏掉 $${loss}——手头一半现金打了水漂。`,
              cashDelta: -loss,
              stressDelta: 12,
              happinessDelta: -9,
            };
          }
          return {
            narrative:
              cash > 0
                ? `🎰 JACKPOT! Against 1% odds you hit a massive run and double your wallet (+$${cash} cash)!`
                : '🎰 You hit a lucky streak on free promo chips, though with $0 cash on hand there was nothing to double.',
            narrativeZh:
              cash > 0
                ? `🎰 超级大奖！撞上 1% 的逆天手气，手头现金直接翻倍（+$${cash}）！`
                : '🎰 免费体验筹码连赢几把，可惜手头现金是 $0，没能翻倍变现。',
            cashDelta: cash,
            stressDelta: -12,
            happinessDelta: 18,
          };
        },
      },
      {
        id: 'walk_away_casino',
        label: 'Force yourself to walk away from the glittering tables',
        hint: '-6 Energy, +6 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'You drag yourself past the glowing tables and head home—your wallet stays safe, though the late-night fatigue and FOMO linger.',
          energyDelta: -6,
          stressDelta: 6,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'ev_geylang_street_lamp',
    title: 'Neon Glow Under the Geylang Street Lamp',
    category: 'Social',
    locations: ['geylang'],
    allowedCharacters: ['malaysian', 'indian_it', 'local_grad', 'myanmar_exile', 'intl_student'],
    description:
      'Walking down a dim Geylang lorong after supper, a glamorous stranger in heels steps under the warm street lamp and flashes you a wink: "Lonely tonight? Come chill upstairs for a bit."',
    weight: 22,
    choices: [
      {
        id: 'follow_the_wink',
        label: 'Give in to temptation and follow her into the shophouse stairwell',
        hint: '-$120 cash, -10 Energy, -12 Stress, +10 Happiness, -6 Reputation',
        requireCash: 120,
        resolve: () => ({
          narrative:
            'An hour later you step back onto the lorong $120 lighter—your stress melted away, though your wallet and reputation both took a hit.',
          cashDelta: -120,
          energyDelta: -10,
          stressDelta: -12,
          happinessDelta: 10,
          reputationDelta: -6,
        }),
      },
      {
        id: 'sprint_to_mrt',
        label: 'Keep your head down and power-walk all the way to the MRT',
        hint: '-10 Energy, +8 Stress, -5 Happiness',
        resolve: () => ({
          narrative:
            'You save every dollar by hurrying out on foot, arriving back at your room tense and drained.',
          energyDelta: -10,
          stressDelta: 8,
          happinessDelta: -5,
        }),
      },
    ],
  },
  {
    id: 'ev_geylang_street_lamp_female',
    title: 'Neon Glow Under the Geylang Street Lamp',
    category: 'Social',
    locations: ['geylang'],
    allowedCharacters: ['filipino_service', 'european_expat'],
    description:
      'Walking down a dim Geylang lorong after supper, a smooth-talking young host in a crisp unbuttoned shirt leans under the warm street lamp and flashes a charming smile: "Long week, miss? Come upstairs to our VIP lounge—let me pour you a drink and help you unwind."',
    weight: 22,
    choices: [
      {
        id: 'follow_the_wink',
        label: 'Give in to temptation and follow him up to the velvet-lit lounge',
        hint: '-$120 cash, -10 Energy, -12 Stress, +10 Happiness, -6 Reputation',
        requireCash: 120,
        resolve: () => ({
          narrative:
            'An hour of flattery, karaoke, and overpriced cocktails later, you step back onto the lorong $120 lighter—your stress melted away, though your wallet and reputation both took a hit.',
          cashDelta: -120,
          energyDelta: -10,
          stressDelta: -12,
          happinessDelta: 10,
          reputationDelta: -6,
        }),
      },
      {
        id: 'sprint_to_mrt',
        label: 'Keep your head down and brisk-walk straight to Aljunied MRT',
        hint: '-10 Energy, +8 Stress, -5 Happiness',
        resolve: () => ({
          narrative:
            'You save every dollar by hurrying out on foot, arriving back at your room tense and drained.',
          energyDelta: -10,
          stressDelta: 8,
          happinessDelta: -5,
        }),
      },
    ],
  },
  {
    id: 'ev_chinatown_peoples_park_massage',
    title: "People's Park Foot Massage Pitch",
    category: 'Health',
    locations: ['chinatown'],
    description:
      'Outside People’s Park Complex, an energetic reflexology auntie spots your tired walk and waves a laminated price board: "Aiya, you look so tired! Come 30 minutes foot massage—your feet really cannot take it anymore!"',
    weight: 6,
    choices: [
      {
        id: 'get_foot_massage',
        label: 'Treat your aching feet to a $28 People’s Park reflexology session',
        hint: '-$28 cash, +6 Energy, -5 Stress, +2 Happiness',
        requireCash: 28,
        resolve: () => ({
          narrative:
            'The master presses every sore spot on your soles until you nearly yell—painful for both feet and wallet, though you walk out a little lighter.',
          cashDelta: -28,
          energyDelta: 6,
          stressDelta: -5,
          happinessDelta: 2,
        }),
      },
      {
        id: 'smile_and_keep_walking',
        label: 'Smile, pat your wallet, and keep briskly walking toward the MRT',
        hint: '-6 Energy, +6 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'You dodge three more massage flyers on aching feet before finally reaching the escalator.',
          energyDelta: -6,
          stressDelta: 6,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_orchard_skincare_ambush',
    title: 'Orchard Road "Free Sample" Skincare Ambush',
    category: 'Social',
    locations: ['orchard'],
    description:
      'Outside a shiny Orchard mall, a smooth-talking promoter thrusts a tiny foil sachet into your hand: "Wait! You have amazing skin potential—just 2 minutes inside for a free VIP analysis!"',
    weight: 6,
    choices: [
      {
        id: 'polite_escape_wave',
        label: 'Put on your best deadpan face, say "Rushing!" and power-walk past',
        hint: '-6 Energy, +6 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'You break eye contact and weave briskly through the Orchard crowd—your wallet is safe, though the ambush leaves you tense and drained.',
          energyDelta: -6,
          stressDelta: 6,
          happinessDelta: -3,
        }),
      },
      {
        id: 'trapped_buy_mini_serum',
        label: 'Politely take the sample and end up guilted into a $18 mini serum',
        hint: '-$18 cash, -4 Energy, +6 Stress, +2 Happiness',
        requireCash: 18,
        resolve: () => ({
          narrative:
            'Twenty minutes of bright spotlights and hard-selling later, you escape with a tiny bottle and a lighter wallet.',
          cashDelta: -18,
          energyDelta: -4,
          stressDelta: 6,
          happinessDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_bugis_street_earbuds_haggle',
    title: 'Bugis Street "Original Factory" Earbuds Haggle',
    category: 'Funny',
    locations: ['bugis'],
    description:
      'Squeezing past packed racks in Bugis Street, a stall uncle leans in whispering: "Boss, original factory wireless earbuds—outside $180, today last box $18 only!"',
    weight: 6,
    choices: [
      {
        id: 'buy_bugis_earbuds',
        label: 'Risk $18 on the "original factory" earbuds and test your luck',
        hint: '-$18 cash, 50% bargain (+8 Happiness, -4 Stress) or 50% dud (+6 Stress)',
        requireCash: 18,
        resolve: () => {
          if (Math.random() < 0.5) {
            return {
              narrative:
                'Surprisingly crisp bass and zero static—you actually scored a Bugis Street miracle for $18!',
              narrativeZh: '低音居然意外地浑厚清晰、毫无杂音——$18 在武吉士街捡到宝了！',
              cashDelta: -18,
              happinessDelta: 8,
              stressDelta: -4,
            };
          }
          return {
            narrative:
              'The left earbud dies two MRT stops later while the right one announces "Bloo-toos connected" at max volume.',
            narrativeZh: '地铁才坐两站左耳就彻底没声了，右耳还以最大音量循环播报“蓝牙已连接”……',
            cashDelta: -18,
            stressDelta: 6,
            happinessDelta: -4,
          };
        },
      },
      {
        id: 'squeeze_past_crowd',
        label: 'Keep your hands in your pockets and push through the packed alley',
        hint: '-6 Energy, +6 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'You save every dollar by squeezing past the humid Bugis crowd, emerging sweaty and drained.',
          energyDelta: -6,
          stressDelta: 6,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_jiahao_unexpected_friendship',
    title: 'Unexpected Friendship Around the Corner',
    category: 'Social',
    description:
      'As the office empties out after a productive evening shift, you spot Jun Wei—a chubby Chinese developer from the corner cubicle — holding two cups of iced Milo: "Uh… your PR was super clean. Want one?"',
    weight: 0,
    choices: [
      {
        id: 'share_milo_and_debug',
        label: 'Accept the iced Milo warmly and nerd out over keyboards & code',
        hint: '+6 Energy, -8 Stress, +8 Happiness, +2 Skills, Unlock Contact: Jun Wei',
        resolve: () => ({
          narrative:
            'Jun Wei lights up immediately. An hour later you’ve traded debugging tricks, laughed over sprint horror stories, and gained a genuine friend in Singapore.',
          unlockNpcId: 'jiahao',
          npcId: 'jiahao',
          npcRelDelta: 10,
          energyDelta: 6,
          stressDelta: -8,
          happinessDelta: 8,
          skillsDelta: 2,
        }),
      },
      {
        id: 'swap_wechat_and_tarts',
        label: 'Swap contacts, laugh together, and split his mom’s pineapple tarts',
        hint: '+4 Energy, -6 Stress, +10 Happiness, +3 Reputation, Unlock Contact: Jun Wei',
        resolve: () => ({
          narrative:
            'Behind the quiet corner cubicle was the warmest teammate in the office. Jun Wei is now in your Contacts whenever you visit Clementi!',
          unlockNpcId: 'jiahao',
          npcId: 'jiahao',
          npcRelDelta: 12,
          energyDelta: 4,
          stressDelta: -6,
          happinessDelta: 10,
          reputationDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_spass_to_ep_upgrade',
    title: 'Employer Sponsors Employment Pass (EP) Upgrade!',
    category: 'Career',
    allowedCharacters: ['malaysian', 'filipino_service', 'myanmar_exile'],
    requireEmployed: true,
    minDay: 12,
    minSkills: 68,
    minReputation: 65,
    triggerOnce: true,
    description:
      'Impressed by your growing skills and rock-solid workplace reputation, HR calls you into the glass meeting room: "Management wants to sponsor your upgrade from Work Permit / S Pass to an Employment Pass!"',
    weight: 80,
    choices: [
      {
        id: 'accept_ep_upgrade',
        label: 'Sign the EP sponsorship papers and step up to executive pay',
        hint: '+25% job salary, +15 Happiness, +8 Reputation, -10 Stress',
        resolve: () => ({
          narrative:
            'Your Employment Pass approval comes through! No more quota headaches, a 25% raise on your current role, and real long-term footing in Singapore.',
          raiseSalaryPct: 25,
          upgradeToEp: true,
          happinessDelta: 15,
          reputationDelta: 8,
          stressDelta: -10,
        }),
      },
      {
        id: 'negotiate_ep_plus_bonus',
        label: 'Negotiate a $220 signing bonus alongside the EP sponsorship',
        hint: '+$220 cash, +15% job salary, +12 Happiness, +5 Reputation, -6 Stress',
        resolve: () => ({
          narrative:
            'HR smiles at your confidence and approves both the EP sponsorship and a $220 upgrade bonus!',
          cashDelta: 220,
          raiseSalaryPct: 15,
          upgradeToEp: true,
          happinessDelta: 12,
          reputationDelta: 5,
          stressDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_mom_ep_salary_hike',
    title: 'MOM Raises Employment Pass Qualifying Salary',
    category: 'Career',
    requireEpHolder: true,
    minDay: 14,
    triggerOnce: true,
    isNegative: true,
    description:
      'MOM announces a sudden increase in the minimum Employment Pass qualifying salary to $220/day equivalent. HR checks your current payroll record on the spot.',
    weight: 6,
    choices: [
      {
        id: 'check_mom_ep_criteria',
        label: 'Submit your current payroll record for MOM verification',
        hint: 'Daily pay >= $220 keeps EP (+6 Happiness); below $220 falls back to S Pass',
        resolve: ({ dailyPay }) => {
          if (dailyPay >= 220) {
            return {
              narrative: `Your $${dailyPay}/day pay clears MOM’s new $220/day EP threshold! Your Employment Pass status remains completely intact.`,
              narrativeZh: `你目前 $${dailyPay}/天 的薪资顺利达到人力部 $220/天 的新 EP 门槛，就业准证资格稳稳保住！`,
              happinessDelta: 6,
              reputationDelta: 3,
            };
          }
          return {
            narrative: `At $${dailyPay}/day, your current pay falls short of MOM’s new $220/day EP floor. Your pass falls back to S Pass and EP-only roles are locked until you qualify again.`,
            narrativeZh: `你目前 $${dailyPay}/天 的薪资未达到人力部 $220/天 的新 EP 门槛，准证被降级为 S 准证，EP 专属岗位暂时锁定。`,
            demoteToSp: true,
            stressDelta: 12,
            happinessDelta: -10,
            reputationDelta: -4,
          };
        },
      },
    ],
  },
  {
    id: 'ev_indonesia_haze_smog',
    title: 'PSI 300+ Haze Blankets Singapore',
    category: 'Health',
    isNegative: true,
    description:
      'Thick smoky haze from regional forest fires drifts across the Straits, turning the skyline milky grey and pushing PSI past 300. Everyone’s throat scratches and health takes a hit.',
    weight: 5,
    choices: [
      {
        id: 'buy_n95_and_stay_in',
        label: 'Buy $8 N95 masks & air-purifier refills and stay indoors',
        hint: '-$8 cash, -4 Health, -2 Energy, +4 Stress',
        requireCash: 8,
        resolve: () => ({
          narrative:
            'Sealing the windows and masking up limits the damage, though the burning smell still lingers.',
          cashDelta: -8,
          healthDelta: -4,
          energyDelta: -2,
          stressDelta: 4,
        }),
      },
      {
        id: 'brave_the_haze',
        label: 'Brave the smoky commute without buying extra gear',
        hint: '-12 Health, -8 Energy, +8 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'By evening your eyes sting and a dry cough sets in—haze season in Singapore never plays fair.',
          healthDelta: -12,
          energyDelta: -8,
          stressDelta: 8,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'ev_mystery_uncle_millionaire',
    title: 'The Singlet Millionaire’s Secret',
    category: 'Social',
    description:
      'Right after you help the lost old uncle carry his plastic bags yet again, a gleaming black chauffeured sedan pulls up. A suited assistant bows: "Chairman Lim, the Chinatown shophouse board is waiting!" The uncle chuckles warmly in his flip-flops: "Time and again you helped a blur old man expecting nothing. Let Uncle bless your Singapore journey!"',
    weight: 0,
    choices: [
      {
        id: 'accept_millionaire_angbao',
        label: 'Humbly accept Uncle Ah Hock’s $3,888 gratitude cheque',
        hint: '+$3,888 cash, +15 Happiness, +10 Reputation, -12 Stress, Unlock Contact: Uncle Ah Hock',
        resolve: () => ({
          narrative:
            'Uncle Ah Hock presses a crisp $3,888 cheque and his private Chinatown tea-room card into your hand: "Stay kind in this busy city, young friend!"',
          cashDelta: 3888,
          happinessDelta: 15,
          reputationDelta: 10,
          stressDelta: -12,
          unlockNpcId: 'uncle_ah_hock',
          npcId: 'uncle_ah_hock',
          npcRelDelta: 10,
        }),
      },
      {
        id: 'accept_debt_clearance_mentorship',
        label: 'Let him clear up to $3,000 debt, gift $1,800 cash, and mentor you',
        hint: '-$3,000 debt, +$1,800 cash, +8 Skills, +12 Reputation, +15 Happiness, Unlock Contact',
        resolve: () => ({
          narrative:
            'With one phone call his family office wipes $3,000 off your debt, hands you $1,800 working capital, and invites you to his Chinatown shophouse anytime!',
          debtDelta: -3000,
          cashDelta: 1800,
          skillsDelta: 8,
          reputationDelta: 12,
          happinessDelta: 15,
          stressDelta: -12,
          unlockNpcId: 'uncle_ah_hock',
          npcId: 'uncle_ah_hock',
          npcRelDelta: 12,
        }),
      },
    ],
  },
  {
    id: 'ev_mrt_morning_poem',
    title: 'Poem on the Morning MRT',
    category: 'Social',
    requireTransport: 'mrt_bus',
    description:
      'Packed into the morning MRT carriage, you look up at the in-train poem panel and read: "In twilight\'s gentle shade, A grace both old and new emerges; Wisdom blossoms, Life ahead still holds wonders." For a brief moment, the rush-hour noise softens.',
    weight: 7,
    choices: [
      {
        id: 'savor_poem_reflect',
        label: 'Read it twice, take a deep breath, and carry the calm into your day',
        hint: '-8 Stress, +8 Happiness, +2 Skills',
        resolve: () => ({
          narrative:
            'You pocket your phone and watch the skyline glide past the MRT window, feeling unexpectedly grounded.',
          stressDelta: -8,
          happinessDelta: 8,
          skillsDelta: 2,
        }),
      },
      {
        id: 'snap_photo_share',
        label: 'Snap a photo of the poem and share it with your friends',
        hint: '-4 Stress, +6 Happiness, +3 Reputation',
        resolve: () => ({
          narrative:
            'Several friends reply that they needed those exact words this morning too.',
          stressDelta: -4,
          happinessDelta: 6,
          reputationDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_east_coast_park_bbq',
    title: 'Weekend BBQ at East Coast Park',
    category: 'Social',
    description:
      'Friends booked an East Coast Park BBQ pit by the sea breeze! Satay, sambal stingray, and chicken wings are sizzling over charcoal while cargo ships twinkle on the horizon.',
    weight: 8,
    choices: [
      {
        id: 'chip_in_bbq_feast',
        label: 'Chip in $18 for satay, sambal stingray & cold drinks and grill till late',
        hint: '-$18 cash, +12 Happiness, -12 Stress, +6 Energy, +3 Reputation',
        requireCash: 18,
        resolve: () => ({
          narrative:
            'Smoky hair, full stomach, and loud laughter by the waves—pure Singapore weekend therapy.',
          cashDelta: -18,
          happinessDelta: 12,
          stressDelta: -12,
          energyDelta: 6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'volunteer_fire_starter',
        label: 'Skip chipping in cash—volunteer to fan the charcoal & grill for everyone',
        hint: '-6 Energy, +8 Happiness, -6 Stress, +3 Reputation',
        requireEnergy: 6,
        resolve: () => ({
          narrative:
            'You heroically conquer the stubborn charcoal pit in 10 minutes flat; everyone crowns you Pit Master.',
          energyDelta: -6,
          happinessDelta: 8,
          stressDelta: -6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'skip_bbq_save_cash',
        label: 'Politely pass this time to rest and protect your budget',
        hint: '+5 Energy, -2 Stress',
        resolve: () => ({
          narrative:
            'You send your regards in the group chat and enjoy a quiet, zero-spend evening at home.',
                            }),
      },
    ],
  },
  {
    id: 'ev_rail_corridor_hike',
    title: 'Morning Hike Along the Rail Corridor',
    category: 'Health',
    description:
      "A crisp morning breeze invites you onto Singapore's lush green Rail Corridor—passing the old Bukit Timah Railway Station, rusty steel truss bridges, and chirping hornbills above the canopy.",
    weight: 8,
    choices: [
      {
        id: 'hike_full_corridor',
        label: 'Power-hike the full 10 km stretch past the steel truss bridge',
        hint: '-10 Energy, +10 Health, -12 Stress, +9 Happiness',
        requireEnergy: 10,
        requireHealth: 55,
        resolve: () => ({
          narrative:
            'Your shirt is soaked through by the end, yet your mind feels clearer than it has all month.',
          energyDelta: -10,
          healthDelta: 10,
          stressDelta: -12,
          happinessDelta: 9,
        }),
      },
      {
        id: 'stroll_and_kopi',
        label: 'Take an easy stroll to Bukit Timah Station and grab a $4 iced kopi',
        hint: '-$4 cash, -3 Energy, +4 Health, -7 Stress, +6 Happiness',
        resolve: () => ({
          narrative:
            'Golden light through the trees plus an ice-cold kopi peng—zero rush, pure heartland peace.',
          cashDelta: -4,
          energyDelta: -3,
          healthDelta: 4,
          stressDelta: -7,
          happinessDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_muthu_tekka',
    title: "Warm Welcome at Muthu's Tekka Stall",
    category: 'Social',
    description:
      'As you sit down with your crispy prata and frothy teh tarik at Tekka Centre, the cheerful stall owner slides over an extra ladle of fish curry with a booming laugh: "Enjoy the meal, friend! I\'m Muthu—whenever you\'re hungry or tired in Little India, come find me!"',
    weight: 0,
    choices: [
      {
        id: 'exchange_contact_muthu',
        label: 'Thank Muthu warmly and save his number in your Contacts',
        hint: '+6 Happiness, -4 Stress, Unlock Contact: Muthu',
        resolve: () => ({
          narrative:
            'Muthu beams and waves from behind the hot griddle—you now have a warm friend in Little India!',
          happinessDelta: 6,
          stressDelta: -4,
          unlockNpcId: 'muthu',
          npcId: 'muthu',
          npcRelDelta: 5,
        }),
      },
      {
        id: 'praise_teh_tarik',
        label: 'Praise his teh tarik foam and chat about Little India life',
        hint: '+4 Happiness, +3 Reputation, -3 Stress, Unlock Contact: Muthu',
        resolve: () => ({
          narrative:
            'Muthu laughs proudly and shares his favourite Little India tips as you add him to your Contacts!',
          happinessDelta: 4,
          reputationDelta: 3,
          stressDelta: -3,
          unlockNpcId: 'muthu',
          npcId: 'muthu',
          npcRelDelta: 8,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_mei_ling_woodlands',
    title: 'Familiar Face at Woodlands Kopitiam',
    category: 'Social',
    description:
      'Stopping by a bustling Woodlands coffeeshop near the MRT, you spot a friendly Malaysian commuter waving you over to share her table: "Eh, I think I\'ve seen you around Woodlands before! I\'m Mei Ling—sit down, let\'s kopi and chat!"',
    weight: 0,
    choices: [
      {
        id: 'share_kopi_mei_ling',
        label: 'Share a $3 kopi with Mei Ling and swap Singapore survival tips',
        hint: '-$3 cash, +6 Happiness, -4 Stress, Unlock Contact: Mei Ling',
        requireCash: 3,
        resolve: () => ({
          narrative:
            'Over kopi-C kosong, Mei Ling shares her best heartland bargains and saves her number in your phone!',
          cashDelta: -3,
          happinessDelta: 6,
          stressDelta: -4,
          unlockNpcId: 'mei_ling',
          npcId: 'mei_ling',
          npcRelDelta: 8,
        }),
      },
      {
        id: 'chat_save_contact_mei_ling',
        label: 'Chat briefly and exchange contacts before heading out',
        hint: '+4 Happiness, -2 Stress, Unlock Contact: Mei Ling',
        resolve: () => ({
          narrative:
            'Mei Ling grins warmly as you exchange numbers: "Next time you\'re in Woodlands, text me lah!"',
          happinessDelta: 4,
          stressDelta: -2,
          unlockNpcId: 'mei_ling',
          npcId: 'mei_ling',
          npcRelDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_mateo_paya_lebar',
    title: 'Acoustic Guitar at Paya Lebar Plaza',
    category: 'Social',
    description:
      'Outside Paya Lebar Quarter, you hear warm acoustic guitar chords and recognize a cheerful Filipino guy strumming on a bench. He grins and waves: "Hey, I\'ve seen you around Paya Lebar before! I\'m Mateo—need a friend in this busy city?"',
    weight: 0,
    choices: [
      {
        id: 'listen_and_jam_mateo',
        label: 'Sit for a song and add Mateo to your Contacts',
        hint: '+7 Happiness, -5 Stress, Unlock Contact: Mateo',
        resolve: () => ({
          narrative:
            'Mateo strums an upbeat chorus as you trade stories about surviving in Singapore—instant friendship!',
          happinessDelta: 7,
          stressDelta: -5,
          unlockNpcId: 'mateo',
          npcId: 'mateo',
          npcRelDelta: 8,
        }),
      },
      {
        id: 'wave_and_exchange_mateo',
        label: 'Give a friendly wave and swap phone numbers',
        hint: '+4 Happiness, -3 Stress, Unlock Contact: Mateo',
        resolve: () => ({
          narrative:
            'Mateo smiles warmly as you save his number: "Drop by Paya Lebar anytime, friend!"',
          happinessDelta: 4,
          stressDelta: -3,
          unlockNpcId: 'mateo',
          npcId: 'mateo',
          npcRelDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_bernard_mixer',
    title: 'Noticed by Bernard at Boat Quay',
    category: 'Career',
    description:
      'At the Raffles Place after-work mixer, a sharp-eyed CBD manager in a tailored shirt clinks your glass: "I\'ve noticed you working this room—I respect consistency. I\'m Bernard. Keep my card if you\'re serious about climbing in Singapore."',
    weight: 0,
    choices: [
      {
        id: 'exchange_card_bernard',
        label: "Accept Bernard's business card and pitch your career goals",
        hint: '+3 Reputation, +4 Happiness, Unlock Contact: Bernard',
        resolve: () => ({
          narrative:
            'Bernard nods approvingly at your crisp pitch and saves your contact—you now have an insider in Raffles Place!',
          reputationDelta: 3,
          happinessDelta: 4,
          unlockNpcId: 'bernard',
          npcId: 'bernard',
          npcRelDelta: 8,
        }),
      },
      {
        id: 'toast_and_connect_bernard',
        label: 'Clink glasses politely and add him to your Contacts',
        hint: '+3 Reputation, +4 Happiness, -3 Stress, Unlock Contact: Bernard',
        resolve: () => ({
          narrative:
            'Bernard offers a rare, genuine smile: "Drop by Raffles Place when you want real career advice."',
          reputationDelta: 3,
          happinessDelta: 4,
          stressDelta: -3,
          unlockNpcId: 'bernard',
          npcId: 'bernard',
          npcRelDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_raju_jurong',
    title: 'Friendly Hand at Jurong East',
    category: 'Social',
    description:
      'Outside Jurong East interchange, a seasoned worker carrying a thermos and safety vest nods warmly as you pass: "Good to see you hustling out west! I\'m Raju—been in Singapore seven years. Anytime you need advice on surviving out here, call me!"',
    weight: 0,
    choices: [
      {
        id: 'share_teh_raju',
        label: 'Grab a quick $2 teh-O with Raju and hear his survival tips',
        hint: '-$2 cash, +6 Happiness, -4 Stress, +2 Skills, Unlock Contact: Raju',
        requireCash: 2,
        resolve: () => ({
          narrative:
            'Raju shares practical tips on overtime pay, cheap meals, and staying healthy—you add a reliable friend to your Contacts!',
          cashDelta: -2,
          happinessDelta: 6,
          stressDelta: -4,
          skillsDelta: 2,
          unlockNpcId: 'raju',
          npcId: 'raju',
          npcRelDelta: 8,
        }),
      },
      {
        id: 'shake_hands_raju',
        label: "Shake hands warmly and save Raju's number",
        hint: '+4 Happiness, -3 Stress, Unlock Contact: Raju',
        resolve: () => ({
          narrative:
            'Raju grins and taps his phone: "Take care of yourself out there, friend!"',
          happinessDelta: 4,
          stressDelta: -3,
          unlockNpcId: 'raju',
          npcId: 'raju',
          npcRelDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_auntie_lim_tampines',
    title: 'Warm Welcome at Tampines',
    category: 'Social',
    description:
      'Near Our Tampines Hub, a cheerful neighborhood auntie carrying a thermal flask of homemade lotus root soup spots you passing by: "Hello, young friend! I\'m Auntie Lim—everyone in the estate knows me! Come, save my number in case you ever need a warm meal or heartland advice."',
    weight: 0,
    choices: [
      {
        id: 'chat_auntie_lim_soup',
        label: 'Accept a cup of lotus root soup and chat with Auntie Lim',
        hint: '+6 Health, +6 Happiness, -4 Stress, Unlock Contact: Auntie Lim',
        resolve: () => ({
          narrative:
            'The simmering lotus root soup warms you right up, and Auntie Lim insists on adding you to her heartland contacts!',
          healthDelta: 6,
          happinessDelta: 6,
          stressDelta: -4,
          unlockNpcId: 'auntie_lim',
          npcId: 'auntie_lim',
          npcRelDelta: 8,
        }),
      },
      {
        id: 'save_auntie_lim_number',
        label: "Thank her warmly and save Auntie Lim's number",
        hint: '+4 Happiness, -3 Stress, Unlock Contact: Auntie Lim',
        resolve: () => ({
          narrative:
            'Auntie Lim pats your shoulder with a bright smile: "Remember to eat on time, okay? Text me anytime!"',
          happinessDelta: 4,
          stressDelta: -3,
          unlockNpcId: 'auntie_lim',
          npcId: 'auntie_lim',
          npcRelDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_chloe_bugis',
    title: 'Pop-Up Encounter at Bugis',
    category: 'Social',
    description:
      'Outside a lively Bugis street pop-up stall, a stylish young founder juggling tote bags and a ring light recognizes you: "Hey, I\'ve seen you around Bugis! I\'m Chloe—I run indie pop-ups and resale drops here. Let\'s swap contacts!"',
    weight: 0,
    choices: [
      {
        id: 'chat_chloe_popup',
        label: 'Grab a quick $4 bubble tea with Chloe and talk side-hustles',
        hint: '-$4 cash, +6 Happiness, -3 Stress, +2 Skills, Unlock Contact: Chloe',
        requireCash: 4,
        resolve: () => ({
          narrative:
            'Chloe shares sharp tips on trending items and weekend pop-up margins—you add a savvy hustler to your Contacts!',
          cashDelta: -4,
          happinessDelta: 6,
          stressDelta: -3,
          skillsDelta: 2,
          unlockNpcId: 'chloe',
          npcId: 'chloe',
          npcRelDelta: 8,
        }),
      },
      {
        id: 'follow_chloe_contact',
        label: "Swap socials and save Chloe's number",
        hint: '+4 Happiness, -2 Stress, Unlock Contact: Chloe',
        resolve: () => ({
          narrative:
            'Chloe flashes a peace sign as she packs up her booth: "DM me anytime if you spot good deals!"',
          happinessDelta: 4,
          stressDelta: -2,
          unlockNpcId: 'chloe',
          npcId: 'chloe',
          npcRelDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_kelvin_orchard',
    title: 'Coffee Chat on Orchard Road',
    category: 'Social',
    description:
      'Outside an Orchard Road specialty cafe, a sharp-dressed tech recruiter closing his laptop nods at you: "Nice running into you on Orchard! I\'m Kelvin—I help folks land better roles and polish their resumes. Let\'s stay in touch."',
    weight: 0,
    choices: [
      {
        id: 'coffee_with_kelvin',
        label: 'Buy a $5 kopi and get quick resume tips from Kelvin',
        hint: '-$5 cash, +5 Happiness, -3 Stress, +3 Skills, Unlock Contact: Kelvin',
        requireCash: 5,
        resolve: () => ({
          narrative:
            'Kelvin marks up your career pitch on a napkin with crisp hiring insights—you add a well-connected recruiter to your Contacts!',
          cashDelta: -5,
          happinessDelta: 5,
          stressDelta: -3,
          skillsDelta: 3,
          unlockNpcId: 'kelvin',
          npcId: 'kelvin',
          npcRelDelta: 8,
        }),
      },
      {
        id: 'take_kelvin_card',
        label: "Take Kelvin's business card and save his number",
        hint: '+4 Happiness, -2 Stress, Unlock Contact: Kelvin',
        resolve: () => ({
          narrative:
            'Kelvin hands over his card with a confident smile: "Ping me whenever you\'re ready to level up!"',
          happinessDelta: 4,
          stressDelta: -2,
          unlockNpcId: 'kelvin',
          npcId: 'kelvin',
          npcRelDelta: 5,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_yuxin_nus',
    title: 'A Gentle Smile at the NUS Library',
    category: 'Social',
    description:
      'While studying at the Clementi campus library, a cute, soft-spoken NUS junior at the next desk shyly slides a sticky note and a small pack of biscuits over: "You always study so hard here! I\'m Yu Xin—if you ever want a study buddy or warm tea, feel free to text me."',
    weight: 0,
    choices: [
      {
        id: 'study_together_yuxin',
        label: 'Thank her warmly, share notes, and grab a $3 soy milk together',
        hint: '-$3 cash, +8 Happiness, -6 Stress, +3 Skills, Unlock Contact: Yu Xin',
        requireCash: 3,
        resolve: () => ({
          narrative:
            'Yu Xin smiles brightly as you compare notes over warm soy milk—you add a sweet, supportive junior to your Contacts!',
          cashDelta: -3,
          happinessDelta: 8,
          stressDelta: -6,
          skillsDelta: 3,
          unlockNpcId: 'yuxin',
          npcId: 'yuxin',
          npcRelDelta: 10,
        }),
      },
      {
        id: 'save_yuxin_contact',
        label: "Smile back, accept the biscuits, and save Yu Xin's number",
        hint: '+6 Happiness, -4 Stress, Unlock Contact: Yu Xin',
        resolve: () => ({
          narrative:
            'Yu Xin waves softly as she packs her pastel notebooks: "See you at the library next time, senior!"',
          happinessDelta: 6,
          stressDelta: -4,
          unlockNpcId: 'yuxin',
          npcId: 'yuxin',
          npcRelDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'ev_deepavali_colleague_invite',
    title: "Deepavali Open House Invitation",
    category: 'Social',
    triggerOnce: true,
    description:
      'Your Indian colleague beams as Deepavali lights glow across the neighbourhood: "Come over tonight for our Deepavali open house! Fresh mutton biryani, murukku, laddoo, and sparklers on the corridor—everyone is welcome!"',
    weight: 8,
    choices: [
      {
        id: 'bring_sweets_and_feast',
        label: 'Bring a $12 box of festive mithai sweets and join the celebration',
        hint: '-$12 cash, +14 Energy, +12 Happiness, -10 Stress, +3 Reputation',
        requireCash: 12,
        resolve: () => ({
          narrative:
            'Your colleague’s family greets you like an old friend! Over fragrant biryani, crispy murukku, and glowing oil lamps, Singapore truly feels like home.',
          cashDelta: -12,
          energyDelta: 14,
          happinessDelta: 12,
          stressDelta: -10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'drop_by_warm_wishes',
        label: 'Drop by for a plate of snacks and heartfelt Deepavali wishes',
        hint: '+8 Energy, +8 Happiness, -6 Stress, +3 Reputation',
        resolve: () => ({
          narrative:
            'Warm smiles, sweet gulab jamun, and lively music wash away a week of stress without costing a cent.',
          energyDelta: 8,
          happinessDelta: 8,
          stressDelta: -6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'send_greetings_rest',
        label: 'Send a warm "Happy Deepavali!" message and catch up on sleep',
        hint: '+10 Energy, -4 Stress, +2 Happiness',
        resolve: () => ({
          narrative:
            'Your colleague replies with a heart emoji and promises to save you a box of murukku at work tomorrow.',
          energyDelta: 10,
          stressDelta: -4,
          happinessDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_hari_raya_colleague_invite',
    title: 'Hari Raya Open House Invitation',
    category: 'Social',
    triggerOnce: true,
    description:
      'Your Malay colleague grins warmly as festive ketupat lanterns sway along the HDB corridor: "Selamat Hari Raya! Come over to our open house tonight—homemade beef rendang, lontong, satay, and fresh pineapple tarts are waiting!"',
    weight: 8,
    choices: [
      {
        id: 'bring_kuih_and_feast',
        label: 'Bring a $12 tin of festive cookies and join the Hari Raya feast',
        hint: '-$12 cash, +14 Energy, +12 Happiness, -10 Stress, +3 Reputation',
        requireCash: 12,
        resolve: () => ({
          narrative:
            'The whole extended family welcomes you in matching baju kurung! Over rich beef rendang, ketupat, and melt-in-your-mouth pineapple tarts, you feel the true kampong spirit of Singapore.',
          cashDelta: -12,
          energyDelta: 14,
          happinessDelta: 12,
          stressDelta: -10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'visit_warm_wishes',
        label: 'Drop by for rendang, kuih, and heartfelt Selamat Hari Raya wishes',
        hint: '+8 Energy, +8 Happiness, -6 Stress, +3 Reputation',
        resolve: () => ({
          narrative:
            'Warm hospitality, fragrant lontong, and cheerful laughter melt away your fatigue without spending a cent.',
          energyDelta: 8,
          happinessDelta: 8,
          stressDelta: -6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'send_raya_greetings',
        label: 'Send a warm "Selamat Hari Raya!" message and rest early',
        hint: '+10 Energy, -4 Stress, +2 Happiness',
        resolve: () => ({
          narrative:
            'Your colleague replies warmly and promises to bring a jar of homemade pineapple tarts to the office next week.',
          energyDelta: 10,
          stressDelta: -4,
          happinessDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_cny_colleague_invite',
    title: 'Lunar New Year Lo Hei Invitation',
    category: 'Social',
    triggerOnce: true,
    description:
      'Red lanterns sway along the HDB block as your Chinese colleague waves two bright mandarin oranges at you: "Gong Xi Fa Cai! Come over tonight for our Lunar New Year open house—we’re tossing Yu Sheng (Lo Hei), firing up steamboat, and slicing warm bak kwa!"',
    weight: 8,
    choices: [
      {
        id: 'bring_oranges_and_lohei',
        label: 'Bring a $12 pair of mandarin oranges & bak kwa and toss Lo Hei',
        hint: '-$12 cash, +14 Energy, +12 Happiness, -10 Stress, +3 Reputation',
        requireCash: 12,
        resolve: () => ({
          narrative:
            'Everyone shouts "Huat ah!" tossing Yu Sheng sky-high around the steamboat table—your colleague’s elders even slip you a lucky red packet smile and endless pineapple tarts!',
          cashDelta: -12,
          energyDelta: 14,
          happinessDelta: 12,
          stressDelta: -10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'drop_by_cny_wishes',
        label: 'Drop by for Lo Hei, love letters, and warm New Year wishes',
        hint: '+8 Energy, +8 Happiness, -6 Stress, +3 Reputation',
        resolve: () => ({
          narrative:
            'Laughter, crispy kueh kapit, and a hearty bowl of reunion steamboat chase away all your work fatigue without spending a cent.',
          energyDelta: 8,
          happinessDelta: 8,
          stressDelta: -6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'send_cny_greetings',
        label: 'Send a cheerful "Gong Xi Fa Cai!" message and rest early',
        hint: '+10 Energy, -4 Stress, +2 Happiness',
        resolve: () => ({
          narrative:
            'Your colleague replies with firecracker emojis and promises to share homemade love letters at the office.',
          energyDelta: 10,
          stressDelta: -4,
          happinessDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_mrt_signal_fault',
    title: 'Morning Peak MRT Signal Fault',
    category: 'Career',
    isNegative: true,
    triggerOnce: true,
    description:
      'Your train grinds to a halt between stations during the 8:30 AM rush—"Due to a train fault, please add 40 minutes of travel time." Platform queues spill onto the street and Grab surge hits 3×.',
    weight: 10,
    choices: [
      {
        id: 'pay_surge_grab',
        label: 'Bite the bullet and book a $38 surge Grab to arrive on time',
        hint: '-$38 cash, +6 Stress, -4 Happiness',
        requireCash: 38,
        resolve: () => ({
          narrative:
            'You make it to your desk with two minutes to spare, but watching $38 vanish for a 15-minute ride stings all day.',
          cashDelta: -38,
          stressDelta: 6,
          happinessDelta: -4,
        }),
      },
      {
        id: 'wait_shuttle_bus',
        label: 'Squeeze onto the bridging bus and show up late',
        hint: '-10 Energy, +12 Stress, -6 Reputation, -6 Happiness',
        resolve: () => ({
          narrative:
            'Sweaty and 50 minutes late, you walk in to frosty glances from management.',
          energyDelta: -10,
          stressDelta: 12,
          reputationDelta: -6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_dental_toothache',
    title: 'Sudden Wisdom Tooth Emergency',
    category: 'Health',
    isNegative: true,
    triggerOnce: true,
    description:
      'A throbbing wisdom tooth wakes you up at dawn—chewing even soft porridge feels impossible, and private dental clinics in Singapore are notoriously pricey.',
    weight: 9,
    choices: [
      {
        id: 'visit_dental_clinic',
        label: 'See a neighbourhood dentist immediately ($140)',
        hint: '-$140 cash, +6 Health, -4 Stress',
        requireCash: 140,
        resolve: () => ({
          narrative:
            'The dentist treats the infection cleanly and prescribes antibiotics—pain gone, though your bank balance took a serious hit.',
          cashDelta: -140,
          healthDelta: 6,
          stressDelta: -4,
        }),
      },
      {
        id: 'pop_painkillers',
        label: 'Buy $12 pharmacy painkillers and try to tough it out',
        hint: '-$12 cash, -12 Health, +12 Stress, -8 Happiness',
        resolve: () => ({
          narrative:
            'The dull ache lingers through every meal and drains your focus all day.',
          cashDelta: -12,
          healthDelta: -12,
          stressDelta: 12,
          happinessDelta: -8,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_aircon_servicing',
    title: 'Mandatory Air-Con Chemical Wash Bill',
    category: 'Housing',
    isNegative: true,
    triggerOnce: true,
    description:
      'Your landlord slides a glossy invoice under the door: "Tenancy agreement says quarterly air-con chemical wash—your share is $75, PayNow tonight!"',
    weight: 9,
    choices: [
      {
        id: 'pay_aircon_wash',
        label: 'PayNow the $75 servicing fee to keep the peace',
        hint: '-$75 cash, +5 Stress, -4 Happiness',
        requireCash: 75,
        resolve: () => ({
          narrative:
            'At least the cold air blows cleaner now, even if $75 hurts.',
          cashDelta: -75,
          stressDelta: 5,
          happinessDelta: -4,
        }),
      },
      {
        id: 'haggle_aircon_bill',
        label: 'Dispute the chemical wash and only pay $40 for basic cleaning',
        hint: '-$40 cash, +10 Stress, -6 Uncle Tan Relationship',
        resolve: () => ({
          narrative:
            'You save $35 after a tense hallway debate, though Uncle Tan grumbles about "stingy young tenants" for days.',
          cashDelta: -40,
          stressDelta: 10,
          npcId: 'uncle_tan',
          npcRelDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_phishing_scam_scare',
    title: 'Fake Bank SMS Phishing Scare',
    category: 'Financial',
    isNegative: true,
    triggerOnce: true,
    description:
      'A slick SMS claiming "Unusual overseas card charge—click to cancel immediately" catches you half-asleep on the MRT. Your finger hovers over the link.',
    weight: 9,
    choices: [
      {
        id: 'freeze_and_replace_card',
        label: 'Call the official bank hotline, freeze your card, and queue for a replacement',
        hint: '-$25 cash, -1 AP, +8 Stress',
        requireCash: 25,
        resolve: () => ({
          narrative:
            'Smart catch—your savings stay safe, though replacing your card and updating GIRO wastes half an afternoon.',
          cashDelta: -25,
          timeDelta: -1,
          stressDelta: 8,
        }),
      },
      {
        id: 'panic_click_scam',
        label: 'Panic-click the link before realizing it is a scam',
        hint: '-$160 cash, +16 Stress, -10 Happiness',
        resolve: () => ({
          narrative:
            'Before you can kill the session, $160 is siphoned off in an unauthorized charge. A brutal lesson in anti-scam vigilance.',
          cashDelta: -160,
          stressDelta: 16,
          happinessDelta: -10,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_tropical_downpour_fever',
    title: 'Soaked in a Sumatra Squall Downpour',
    category: 'Health',
    isNegative: true,
    triggerOnce: true,
    description:
      'A sudden wall of wind-driven tropical rain ambushes you between the bus stop and your block—your umbrella snaps inside out and there is no sheltered linkway in sight.',
    weight: 10,
    choices: [
      {
        id: 'shiver_in_aircon',
        label: 'Make a mad dash through the downpour',
        hint: '',
        resolve: (state) => {
          if (state.stats.health >= 95 && state.stats.energy >= 85) {
            return {
              narrative:
                'Peak conditioning pays off! You vault over puddles, reach shelter in record time, and shrug off the chill without even a sneeze.',
              narrativeZh:
                '好身体立大功！你一路跨过水洼百米冲刺躲进走廊，擦干后居然连个喷嚏都没打！',
              energyDelta: -2,
              happinessDelta: 4,
            };
          }
          return {
            narrative:
              'You arrive soaked to the bone and shivering through freezing air-con—by midnight you are sneezing nonstop with a pounding headache.',
            narrativeZh:
              '你从头到脚淋成落汤鸡又吹了半天冷气，半夜喷嚏打个不停、头昏脑胀发起了低烧。',
            healthDelta: -12,
            energyDelta: -12,
            stressDelta: 12,
            happinessDelta: -8,
          };
        },
      },
    ],
  },
  {
    id: 'ev_sg_night_market_food_poisoning',
    title: 'Pasar Malam Food Poisoning',
    category: 'Health',
    isNegative: true,
    triggerOnce: true,
    description:
      'Those bargain late-night skewers at the neighbourhood pasar malam seemed like a steal—until violent stomach cramps hit you at 3 AM.',
    weight: 9,
    choices: [
      {
        id: 'visit_24h_gp',
        label: 'Drag yourself to a 24-hour GP clinic for meds ($65)',
        hint: '-$65 cash, -6 Health, -10 Energy, +6 Stress',
        requireCash: 65,
        resolve: () => ({
          narrative:
            'Charcoal pills and electrolytes settle your stomach by morning, though the 24-hour clinic surcharge hurts.',
          cashDelta: -65,
          healthDelta: -6,
          energyDelta: -10,
          stressDelta: 6,
        }),
      },
      {
        id: 'endure_stomach_flu',
        label: 'Stay home sipping plain water and endure it',
        hint: '-16 Health, -18 Energy, +12 Stress, -8 Happiness',
        resolve: () => ({
          narrative:
            'A miserable sleepless night leaves you pale, dehydrated, and barely able to stand.',
          healthDelta: -16,
          energyDelta: -18,
          stressDelta: 12,
          happinessDelta: -8,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_tray_return_fine',
    title: 'Hawker Tray-Return Enforcement Stop',
    category: 'Financial',
    isNegative: true,
    triggerOnce: true,
    description:
      'Distracted by an urgent work text at the hawker centre, you stand up and walk away without returning your tray. An enforcement officer taps your shoulder: "Excuse me, mandatory tray return—we have to issue a composition fine."',
    weight: 9,
    choices: [
      {
        id: 'pay_tray_fine',
        label: 'Apologize sincerely and settle the $150 composition fine',
        hint: '-$150 cash, +10 Stress, -6 Happiness',
        requireCash: 150,
        resolve: () => ({
          narrative:
            'Your wallet weeps $150 for one forgotten chicken rice plate—you will never forget a tray return rack again.',
          cashDelta: -150,
          stressDelta: 10,
          happinessDelta: -6,
        }),
      },
      {
        id: 'appeal_first_offence',
        label: 'Immediately return the tray and plead for a written warning',
        hint: '-$40 admin penalty, -8 Reputation, +14 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'You rush back to clear the table while half the hawker centre watches. You get off lighter on cash, but the public embarrassment stings.',
          cashDelta: -40,
          reputationDelta: -8,
          stressDelta: 14,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_sp_utility_spike',
    title: 'Heatwave Utility Bill Shock',
    category: 'Housing',
    isNegative: true,
    triggerOnce: true,
    description:
      'After a blistering 35°C month, the flat’s SP Group electricity and water bill jumps sharply. Your landlord knocks on your door demanding an extra $85 utility split.',
    weight: 9,
    choices: [
      {
        id: 'pay_utility_split',
        label: 'PayNow the $85 utility surcharge without arguing',
        hint: '-$85 cash, +6 Stress, -5 Happiness',
        requireCash: 85,
        resolve: () => ({
          narrative:
            'You transfer $85 and vow to set the fan timer every night from now on.',
          cashDelta: -85,
          stressDelta: 6,
          happinessDelta: -5,
        }),
      },
      {
        id: 'dispute_utility_meter',
        label: 'Ask to see the meter breakdown and pay $45 instead',
        hint: '-$45 cash, +11 Stress, -7 Uncle Tan Relationship',
        resolve: () => ({
          narrative:
            'You trim the bill down to $45 after a tense hallway debate, though Uncle Tan glares at your air-con switch all week.',
          cashDelta: -45,
          stressDelta: 11,
          npcId: 'uncle_tan',
          npcRelDelta: -7,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_hdb_renovation_drill',
    title: 'Upstairs HDB Renovation Drilling',
    category: 'Housing',
    requireHousing: ['small_hdb', 'furnished_hdb'],
    isNegative: true,
    triggerOnce: true,
    description:
      'At 9:00 AM sharp, rhythmic jackhammering erupts directly above your ceiling—your upstairs neighbour just started a full HDB hacking renovation.',
    weight: 9,
    choices: [
      {
        id: 'endure_drilling_noise',
        label: 'Pull the pillow over your head and endure the drilling',
        hint: '',
        resolve: (state) => {
          if (state.stats.stress <= 15 && state.stats.energy >= 90) {
            return {
              narrative:
                'Unshakeable inner zen! Your mind is so calm that the rhythmic drilling fades into white noise and you sleep right through it.',
              narrativeZh:
                '心态稳如泰山！有节奏的电钻声在你耳里自动变成白噪音，你居然一觉睡到自然醒！',
              happinessDelta: 4,
              stressDelta: -3,
            };
          }
          return {
            narrative:
              'Seven hours of bone-rattling concrete drilling leaves your ears ringing, nerves frayed, and head throbbing.',
            narrativeZh:
              '整整七小时穿透耳膜的混凝土电钻声震得你耳鸣头疼、精疲力竭、烦躁透顶。',
            energyDelta: -14,
            stressDelta: 16,
            happinessDelta: -10,
            healthDelta: -4,
          };
        },
      },
    ],
  },
  {
    id: 'ev_sg_monsoon_mould_room',
    title: 'Monsoon Humidity Mould Outbreak',
    category: 'Health',
    isNegative: true,
    triggerOnce: true,
    description:
      'Two straight weeks of northeast monsoon rain turn your bedroom damp—you open your wardrobe to find fuzzy mould spreading across your clothes and wall.',
    weight: 9,
    choices: [
      {
        id: 'buy_dehumidifier_packs',
        label: 'Buy anti-mould spray, charcoal absorbers, and wash everything ($55)',
        hint: '-$55 cash, -1 AP, -8 Energy, +5 Stress',
        requireCash: 55,
        resolve: () => ({
          narrative:
            'Scrubbing walls and running three laundry cycles eats your afternoon and $55, but the air finally smells fresh again.',
          cashDelta: -55,
          timeDelta: -1,
          energyDelta: -8,
          stressDelta: 5,
        }),
      },
      {
        id: 'wipe_lightly_ignore',
        label: 'Wipe the worst spots with a wet cloth and leave it for later',
        hint: '-12 Health, +10 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'Sleeping in a musty room leaves your throat scratchy and triggers a nagging cough.',
          healthDelta: -12,
          stressDelta: 10,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_enabling_village_volunteer',
    title: 'Enabling Village Open Day: Supporting an iChamp Guide',
    category: 'Social',
    triggerOnce: true,
    description:
      'SG Enable is hosting the Enabling Village Open Day in Redhill! A community campaign invites you to buddy up and support an iChamp (Inclusion Champion)—helping co-host the guided campus tour, welcoming curious visitors, and assisting at the inclusive craft & art showcase.',
    weight: 8,
    choices: [
      {
        id: 'volunteer_full_morning',
        label: 'Buddy up with the iChamp and co-guide the Open Day tour',
        hint: '-10 Energy, +12 Happiness, -10 Stress, +4 Reputation',
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'Watching the iChamp confidently lead visitors through the village while you handle logistics and Q&A is genuinely inspiring—warm smiles and applause remind you that Singapore is more than just bills and KPIs.',
          energyDelta: -10,
          happinessDelta: 12,
          stressDelta: -10,
          reputationDelta: 4,
        }),
      },
      {
        id: 'support_craft_bazaar',
        label: 'Join the iChamp’s tour & buy $15 of handmade crafts at the Open Day bazaar',
        hint: '-$15 cash, +8 Happiness, -6 Stress, +3 Reputation',
        requireCash: 15,
        resolve: () => ({
          narrative:
            'You cheer on the iChamp’s lively campus walkthrough, pick up a charming hand-painted pouch, and chat with the artisans over iced kopi.',
          cashDelta: -15,
          happinessDelta: 8,
          stressDelta: -6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'share_flyer_rest',
        label: 'Share the Enabling Village Open Day & iChamp campaign online and rest at home',
        hint: '+6 Energy, +2 Happiness',
        resolve: () => ({
          narrative:
            'Two friends RSVP for the iChamp-guided Open Day tour from your post, and you enjoy a peaceful morning of rest.',
                            }),
      },
    ],
  },
  {
    id: 'ev_donki_deli_clearance',
    title: 'Don Don Donki Nightly 40% Off Deli Discovery',
    category: 'Financial',
    triggerOnce: true,
    description:
      'Ducking into Don Don Donki past 9:30 PM while the catchy "Don Don Don, Donki~" jingle loops overhead, you stumble upon a magical sight: staff slapping bright 40% OFF clearance stickers onto fresh salmon sashimi, katsu bentos, and roasted sweet potatoes!',
    weight: 9,
    choices: [
      {
        id: 'grab_sashimi_bento',
        label: 'Grab a 40%-off salmon sashimi & katsu bento feast ($9)',
        hint: '-$9 cash, +10 Energy, +4 Health, +9 Happiness, -8 Stress',
        requireCash: 9,
        resolve: () => ({
          narrative:
            'Fresh sashimi and warm tonkatsu for nine bucks in Singapore feels like unlocking a secret cheat code. Best supper all week!',
          cashDelta: -9,
          energyDelta: 10,
          healthDelta: 4,
          happinessDelta: 9,
          stressDelta: -8,
        }),
      },
      {
        id: 'stock_onigiri_sweet_potato',
        label: 'Pick up $5 discounted onigiri & a steaming roasted sweet potato',
        hint: '-$5 cash, +8 Energy, +5 Happiness, -5 Stress',
        requireCash: 5,
        resolve: () => ({
          narrative:
            'Sweet, caramelized Japanese sweet potato and two onigiri for $5—your wallet and stomach both thank you.',
          cashDelta: -5,
          energyDelta: 8,
          happinessDelta: 5,
          stressDelta: -5,
        }),
      },
      {
        id: 'hum_jingle_walk_away',
        label: 'Bookmark the 9:30 PM trick for later and walk out humming the jingle',
        hint: '+3 Happiness, -3 Stress',
        resolve: () => ({
          narrative:
            'You leave empty-handed with your budget intact—though "Don Don Don, Donki~" is now stuck in your head until midnight.',
          happinessDelta: 3,
          stressDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_job_it_prod_drop',
    title: 'Friday 5:55 PM: Was That Staging… or Prod?!',
    category: 'Career',
    isNegative: true,
    triggerOnce: true,
    requireJobCategories: ['software_developer', 'it_support'],
    description:
      'Five minutes before knocking off on Friday, you run a quick database cleanup script—and suddenly Slack explodes with 40 @here pings and red monitoring alerts!',
    weight: 9,
    choices: [
      {
        id: 'heroic_rollback',
        label: 'Stay calm, restore the snapshot in 12 minutes, and write a clean post-mortem',
        hint: '-12 Energy, +8 Stress, +2 Skills',
        resolve: () => ({
          narrative:
            'Your hands are shaking, but the rollback lands cleanly! Your tech lead nods in respect at your incident response.',
          energyDelta: -12,
          stressDelta: 8,
          skillsDelta: 2,
        }),
      },
      {
        id: 'bbt_apology_devops',
        label: 'Own up immediately and buy $36 bubble tea for the DevOps team helping you',
        hint: '-$36 cash, -6 Energy, -4 Stress, +3 Reputation',
        requireCash: 36,
        resolve: () => ({
          narrative:
            'Brown-sugar pearl milk tea works miracles. Everyone laughs it off and helps you lock down prod permissions.',
          cashDelta: -36,
          energyDelta: -6,
          stressDelta: -4,
        }),
      },
      {
        id: 'panic_sweat_it_out',
        label: 'Panic-patch in silence and pray nobody checks the audit logs',
        hint: '-8 Energy, +12 Stress, -4 Reputation',
        resolve: () => ({
          narrative:
            'Someone definitely checked the audit logs. Monday standup is going to be awkward.',
          energyDelta: -8,
          stressDelta: 12,
          reputationDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'ev_job_fnb_milo_spill',
    title: 'The Great Milo Dinosaur Spill',
    category: 'Career',
    isNegative: true,
    triggerOnce: true,
    requireJobCategories: ['restaurant_crew'],
    description:
      'During the chaotic lunch rush, your tray clips a chair and launches a towering iced Milo Dinosaur straight onto a grumpy CBD executive’s crisp white shirt!',
    weight: 9,
    choices: [
      {
        id: 'pay_dry_cleaning',
        label: 'Apologize sincerely and offer $35 cash for express dry-cleaning',
        hint: '-$35 cash, -4 Stress, +3 Reputation',
        requireCash: 35,
        resolve: () => ({
          narrative:
            'The executive softens immediately, impressed by your professionalism, and even leaves a glowing review for your manager.',
          cashDelta: -35,
          stressDelta: -4,
          reputationDelta: 3,
        }),
      },
      {
        id: 'comp_dessert_charm',
        label: 'Grab soda water, napkins, and a complimentary dessert with a warm apology',
        hint: '-6 Energy, +2 Reputation, +4 Stress',
        resolve: () => ({
          narrative:
            'Quick thinking saves the shirt from staining! The customer chuckles and calls it their most memorable lunch.',
          energyDelta: -6,
          reputationDelta: 2,
          stressDelta: 4,
        }),
      },
      {
        id: 'hide_in_kitchen',
        label: 'Freeze up and let the shift supervisor handle the shouting',
        hint: '+10 Stress, -5 Reputation, -4 Happiness',
        resolve: () => ({
          narrative:
            'You survive the shift, but the supervisor lectures you for twenty minutes after closing.',
          stressDelta: 10,
          reputationDelta: -5,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'ev_job_delivery_condo_maze',
    title: 'Luxury Condo Security Maze',
    category: 'Career',
    isNegative: true,
    triggerOnce: true,
    requireJobCategories: ['delivery_worker'],
    description:
      'A Bukit Timah luxury condo guard makes you fill three forms, detour through the basement service tunnel—and then you discover the service lift is under maintenance for a 15th-floor order!',
    weight: 9,
    choices: [
      {
        id: 'climb_stairs_hero',
        label: 'Sprint up the stairwell so the food arrives piping hot',
        hint: '-14 Energy, +3 Health, +$12 tip, +3 Reputation',
        resolve: () => ({
          narrative:
            'Your calves are on fire, but the amazed customer hands you a crisp $12 tip and a cold bottle of isotonic drink!',
          energyDelta: -14,
          healthDelta: 3,
          cashDelta: 12,
          reputationDelta: 3,
        }),
      },
      {
        id: 'call_customer_lobby',
        label: 'Politely explain the lift outage and wait for the customer at the lobby',
        hint: '-1 AP, -6 Energy, +6 Stress',
        resolve: () => ({
          narrative:
            'You wait 15 tense minutes at the lobby while the customer grumbles about condo management and finally shuffles down in slippers.',
          timeDelta: -1,
          energyDelta: -6,
          stressDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'ev_job_retail_pyramid_avalanche',
    title: 'The Orchard Display Pyramid Avalanche',
    category: 'Career',
    isNegative: true,
    triggerOnce: true,
    requireJobCategories: ['retail_assistant'],
    description:
      'An enthusiastic auntie pulls the bottom box from your freshly stacked Orchard Road promotional pyramid—triggering a slow-motion avalanche of 60 colourful snack tins across the aisle!',
    weight: 9,
    choices: [
      {
        id: 'laugh_and_upsell',
        label: 'Stay calm, restack the display fast, and smooth things over',
        hint: '-1 AP, -10 Energy, +5 Stress, +1 Skill',
        resolve: () => ({
          narrative:
            'You sweat through restacking fifty tins while keeping a customer-service smile—exhausting, though you keep the store running.',
          timeDelta: -1,
          energyDelta: -10,
          stressDelta: 5,
          skillsDelta: 1,
        }),
      },
      {
        id: 'restack_speedrun',
        label: 'Dive in and rebuild the entire pyramid in record time before the manager sees',
        hint: '-10 Energy, +5 Stress, +3 Reputation',
        resolve: () => ({
          narrative:
            'Sweating buckets, you rebuild an even neater display before the store manager turns the corner.',
          energyDelta: -10,
          stressDelta: 5,
          reputationDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_job_warehouse_durian_plushies',
    title: '500 Loose Squeaky Durian Plushies',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['warehouse_worker'],
    description:
      'A mislabelled carton slips off your pallet jack on the Jurong loading bay—and 500 squeaky plush durians bounce across the floor in a chorus of tiny squeaks right as the supervisor walks in!',
    weight: 9,
    choices: [
      {
        id: 'rally_crew_laugh',
        label: 'Turn it into a 5-minute team pickup race and crack a joke',
        hint: '-6 Energy, +6 Happiness, -5 Stress, +3 Reputation',
        requireEnergy: 6,
        resolve: () => ({
          narrative:
            'Even the stern warehouse supervisor cracks a grin while tossing squeaky durians back into the crate. Morale skyrockets!',
          energyDelta: -6,
          happinessDelta: 6,
          stressDelta: -5,
          reputationDelta: 3,
        }),
      },
      {
        id: 'solo_cleanup',
        label: 'Apologize briskly and repack every single plushie yourself',
        hint: '-10 Energy, +4 Stress, +2 Reputation',
        resolve: () => ({
          narrative:
            'Zero damaged stock and spotless accountability—though the squeaking sound echoes in your dreams tonight.',
          energyDelta: -10,
          stressDelta: 4,
          reputationDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_job_admin_reply_all',
    title: 'Accidental "Reply All" to 400 Colleagues',
    category: 'Career',
    isNegative: true,
    triggerOnce: true,
    requireJobCategories: ['admin_assistant', 'customer_service'],
    description:
      'You meant to DM your work bestie "Wah this townhall really could have been an email leh"—and accidentally hit Reply All to the entire 400-person Singapore office!',
    weight: 9,
    choices: [
      {
        id: 'graceful_follow_up',
        label: 'Send a witty, polite follow-up summarizing the key action items cleanly',
        hint: '-6 Energy, +4 Stress, +3 Reputation',
        resolve: () => ({
          narrative:
            'Half the office secretly applauds you, and even the director replies "Fair point—thanks for the crisp summary!"',
          energyDelta: -6,
          stressDelta: 4,
          reputationDelta: 3,
        }),
      },
      {
        id: 'treat_team_kopi',
        label: 'Buy $24 of iced kopi for your department to laugh off the embarrassment',
        hint: '-$24 cash, -6 Stress, +5 Happiness, +2 Reputation',
        requireCash: 24,
        resolve: () => ({
          narrative:
            'You become an instant office legend over teh peng, and HR lets it slide with a wink.',
          cashDelta: -24,
          stressDelta: -6,
          happinessDelta: 5,
          reputationDelta: 2,
        }),
      },
      {
        id: 'hide_at_desk',
        label: 'Stare at your spreadsheet and pretend your keyboard was hacked',
        hint: '+10 Stress, -4 Reputation, -3 Happiness',
        resolve: () => ({
          narrative:
            'Nobody buys the "keyboard glitch" story, and the pantry whispers last all afternoon.',
          stressDelta: 10,
          reputationDelta: -4,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_job_marketing_draft_live',
    title: 'Published "INSERT CLIENT BUZZWORDS HERE" Live',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['marketing_exec', 'freelance_designer'],
    description:
      'A scheduled campaign post goes live with your cheeky placeholder caption for three full minutes—and screenshots are already racking up hundreds of amused comments!',
    weight: 9,
    choices: [
      {
        id: 'lean_into_viral',
        label: 'Lean into the joke with a clever follow-up post—turn it into viral PR',
        hint: '-6 Energy, +3 Reputation, +6 Happiness',
        requireEnergy: 6,
        resolve: () => ({
          narrative:
            'Netizens call it "the most refreshingly honest brand in Singapore"! Engagement triples overnight and the client is thrilled.',
          energyDelta: -6,
          reputationDelta: 3,
          happinessDelta: 6,
        }),
      },
      {
        id: 'silent_delete_apology',
        label: 'Delete it at lightspeed and send the client a formal apology email',
        hint: '+8 Stress, -3 Reputation',
        resolve: () => ({
          narrative:
            'Crisis contained, though your heart rate took an hour to drop back below 110.',
          stressDelta: 8,
          reputationDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_job_online_typo_flash_sale',
    title: 'The $0.99 Flash Sale Typo',
    category: 'Financial',
    isNegative: true,
    triggerOnce: true,
    requireJobCategories: ['online_business'],
    description:
      'You missed a zero when listing your hot-selling GaN chargers—and 18 bargain hunters checkout at $0.99 each in 45 seconds before you spot the typo!',
    weight: 9,
    choices: [
      {
        id: 'honour_orders_goodwill',
        label: 'Honour the $45 loss as a "surprise flash promo" and ask for 5-star reviews',
        hint: '-$45 cash, +3 Reputation, +4 Happiness',
        requireCash: 45,
        resolve: () => ({
          narrative:
            'Every single buyer leaves a glowing 5-star review and shares your shop link—turning a typo into loyal repeat customers!',
          cashDelta: -45,
          reputationDelta: 3,
          happinessDelta: 4,
        }),
      },
      {
        id: 'cancel_with_voucher',
        label: 'Politely cancel the pricing-error orders and send a 20% discount voucher',
        hint: '+6 Stress, -3 Reputation',
        resolve: () => ({
          narrative:
            'Most buyers understand after you explain the honest typo, though two grumpy reviews sting a little.',
          stressDelta: 6,
          reputationDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_job_it_coffee_machine_down',
    title: 'Pantry Espresso Machine Outage: Severity 0',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['software_developer', 'it_support'],
    description:
      'Monday 9:00 AM: the office espresso machine flashes a cryptic red error code. Half the engineering floor declares a SEV-0 incident until caffeine is restored!',
    weight: 9,
    choices: [
      {
        id: 'debug_espresso_valve',
        label: 'Read the manual, clear the jammed steam valve, and restore office caffeine',
        hint: '-5 Energy, +3 Skills, +5 Happiness',
        requireEnergy: 5,
        resolve: () => ({
          narrative:
            'You clear the clog in four minutes flat. Coworkers cheer like you just saved Black Friday traffic.',
          energyDelta: -5,
          skillsDelta: 3,
          happinessDelta: 5,
        }),
      },
      {
        id: 'lead_kopi_peng_run',
        label: 'Lead a $18 kopi-peng rescue run to the downstairs kopitiam',
        hint: '-$18 cash, -3 Stress, +4 Reputation, +4 Happiness',
        resolve: () => ({
          narrative:
            'Returning with a carrier of iced kopi-O kosong and teh-C siew dai makes you the undisputed MVP of the morning standup.',
          cashDelta: -18,
          stressDelta: -3,
          happinessDelta: 4,
        }),
      },
    ],
  },
  {
    id: 'ev_job_fnb_vip_food_blogger',
    title: 'Surprise Visit from a Viral Food Vlogger',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['restaurant_crew'],
    description:
      'A well-known Singapore food vlogger strolls in with a gimbal camera filming a live review right at your counter—and orders your trickiest signature dish!',
    weight: 9,
    choices: [
      {
        id: 'nail_camera_service',
        label: 'Plate it to perfection with a warm smile and share the chef’s secret tip',
        hint: '-8 Energy, +$25 bonus tip, +3 Reputation, +5 Happiness',
        requireEnergy: 8,
        maxStress: 75,
        resolve: () => ({
          narrative:
            'The clip hits 80,000 views by evening! Your boss beams and slips you a $25 bonus for putting the shop on the map.',
          energyDelta: -8,
          cashDelta: 25,
          reputationDelta: 3,
          happinessDelta: 5,
        }),
      },
      {
        id: 'steady_sop_service',
        label: 'Stay camera-shy and serve them smoothly by standard SOP',
        hint: '-3 Energy, -2 Stress, +2 Reputation',
        resolve: () => ({
          narrative:
            'Clean, fast, and zero awkwardness—the food speaks for itself and earns a solid thumbs-up.',
          energyDelta: -3,
          stressDelta: -2,
          reputationDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_job_delivery_monsoon_surge',
    title: '2.5× Monsoon Surge Hour Across Heartland Blocks',
    category: 'Financial',
    triggerOnce: true,
    requireJobCategories: ['delivery_worker'],
    description:
      'A sudden tropical thunderstorm rolls in at dinner peak, lighting up the delivery app with juicy 2.5× surge multipliers across every neighbourhood!',
    weight: 9,
    choices: [
      {
        id: 'grind_monsoon_surge',
        label: 'Zip up your raincoat and power through three back-to-back surge orders',
        hint: '+$58 cash, -12 Energy, -4 Health, +5 Stress',
        requireEnergy: 12,
        requireHealth: 45,
        resolve: () => ({
          narrative:
            'You’re soaked to the sneakers, but $58 in ninety minutes makes every puddle worth it.',
          cashDelta: 58,
          energyDelta: -12,
          healthDelta: -4,
          stressDelta: 5,
        }),
      },
      {
        id: 'shelter_teh_halia',
        label: 'Wait out the worst squall at a void deck with a $3 hot teh halia',
        hint: '-$3 cash, +6 Energy, +3 Health, -5 Stress',
        resolve: () => ({
          narrative:
            'Warm ginger milk tea while watching the rain sheet down—your health and bike brakes both stay safe.',
          cashDelta: -3,
          energyDelta: 6,
          healthDelta: 3,
          stressDelta: -5,
        }),
      },
    ],
  },
  {
    id: 'ev_job_retail_tourist_bulk_buy',
    title: 'Tour Bus Drops 20 Tax-Free Shoppers at Closing',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['retail_assistant'],
    description:
      'Ten minutes before shuttering the shop, a lively tour group floods in asking for gift wrapping, size checks, and tourist GST refund forms!',
    weight: 9,
    choices: [
      {
        id: 'stay_close_megasale',
        label: 'Stay 30 minutes extra, juggle the queue, and close the entire group sale',
        hint: '+$42 commission, -10 Energy, +3 Skills',
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'Your feet ache, but you smash the store’s daily target single-handedly and pocket $42 in commission!',
          cashDelta: 42,
          energyDelta: -10,
          skillsDelta: 3,
        }),
      },
      {
        id: 'close_on_time',
        label: 'Politely announce closing time and invite them back tomorrow morning',
        hint: '+4 Energy, -3 Stress, -2 Reputation',
        resolve: () => ({
          narrative:
            'You catch the early MRT home with your sanity intact, though the shift lead sighs at the missed sales.',
          energyDelta: 4,
          stressDelta: -3,
          reputationDelta: -2,
        }),
      },
    ],
  },
  {
    id: 'ev_job_warehouse_forklift_pro',
    title: 'Express Chilled-Cargo Unload Bonus',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['warehouse_worker'],
    description:
      'An urgent chilled air-freight container arrives early at the logistics bay—the operations lead offers a $35 spot bonus to whoever clears and scans it before noon!',
    weight: 9,
    choices: [
      {
        id: 'lead_express_unload',
        label: 'Organize the pallet flow and knock out the express unload ahead of schedule',
        hint: '+$35 bonus, -10 Energy, +3 Reputation',
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'Zero bottlenecks, spotless barcode scans, and a crisp $35 spot bonus before lunch!',
          cashDelta: 35,
          energyDelta: -10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'steady_safe_pace',
        label: 'Keep a steady, injury-free pace and let the express crew take the rush',
        hint: '+3 Health, -3 Stress, +1 Reputation',
        resolve: () => ({
          narrative:
            'Your back thanks you, and your regular bay stays spotless all afternoon.',
          healthDelta: 3,
                    reputationDelta: 1,
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_job_admin_boss_flight_rescue',
    title: 'Rescuing the Director’s Last-Minute Changi Flight',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['admin_assistant', 'customer_service'],
    description:
      'Four hours before a key regional pitch, the director realizes their Changi flight was booked for next week by mistake—and calls you in a panic!',
    weight: 9,
    choices: [
      {
        id: 'airline_hotline_magic',
        label: 'Work the airline hotline, rebook a seat, and email the boarding pass in 20 minutes',
        hint: '-8 Energy, +$40 spot bonus, +3 Reputation',
        requireEnergy: 8,
        maxStress: 75,
        resolve: () => ({
          narrative:
            'You pull off an impossible same-day seat transfer! The director sends a $40 thank-you voucher and CC’s HR on their praise.',
          energyDelta: -8,
          cashDelta: 40,
          reputationDelta: 3,
        }),
      },
      {
        id: 'escalate_travel_agency',
        label: 'Hand it calmly to the corporate travel desk and prep a backup Zoom link',
        hint: '-3 Energy, -2 Stress, +2 Reputation',
        resolve: () => ({
          narrative:
            'Smart backup planning! Even if the flight slips, the pitch still goes ahead without a hitch.',
          energyDelta: -3,
          stressDelta: -2,
          reputationDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_job_marketing_merlion_trend',
    title: 'Overnight Viral Otters-at-CBD Meme Wave',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['marketing_exec', 'freelance_designer'],
    description:
      'A family of wild otters just waddled across Raffles Place during morning rush, and Singapore social media is exploding—your client wants a witty post within 30 minutes!',
    weight: 9,
    choices: [
      {
        id: 'rapid_otter_graphic',
        label: 'Whip up a clever rapid-response graphic and ride the trending wave',
        hint: '-8 Energy, +$45 bonus, +3 Skills, +4 Happiness',
        requireEnergy: 8,
        resolve: () => ({
          narrative:
            'Your otter meme gets shared by three local news pages! The client awards a $45 spot bonus on the spot.',
          energyDelta: -8,
          cashDelta: 45,
          skillsDelta: 3,
          happinessDelta: 4,
        }),
      },
      {
        id: 'focus_longterm_deck',
        label: 'Skip the meme rush and polish your quarterly strategy deck instead',
        hint: '+3 Skills, -4 Stress',
        resolve: () => ({
          narrative:
            'No frantic last-minute edits—your clean, thoughtful deck wins quiet respect at the review.',
          skillsDelta: 3,
                  }),
      },
    ],
  },
  {
    id: 'ev_job_online_viral_tiktok_spike',
    title: 'A Local Micro-Influencer Randomly Reviews Your Shop!',
    category: 'Financial',
    triggerOnce: true,
    requireJobCategories: ['online_business'],
    description:
      'You wake up to 42 fresh order notifications after a Singapore TikToker unboxed your parcel and raved about your neat packaging and handwritten thank-you card!',
    weight: 9,
    choices: [
      {
        id: 'all_afternoon_packing_sprint',
        label: 'Put on a playlist and power through packing all 42 orders today',
        hint: '+$85 profit, -12 Energy, +3 Reputation, +5 Happiness',
        requireEnergy: 12,
        resolve: () => ({
          narrative:
            'Bubble wrap everywhere and sore fingers—but $85 net profit and a wave of 5-star reviews feel incredible!',
          cashDelta: 85,
          energyDelta: -12,
          reputationDelta: 3,
          happinessDelta: 5,
        }),
      },
      {
        id: 'cap_orders_paced',
        label: 'Ship the first batch today and set a realistic 2-day pre-order window',
        hint: '+$35 profit, -4 Energy, -3 Stress, +3 Happiness',
        resolve: () => ({
          narrative:
            'Smart pacing! Customers appreciate the transparent shipping timeline and you still have energy left for dinner.',
          cashDelta: 35,
          energyDelta: -4,
          stressDelta: -3,
          happinessDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_dengue_cluster_fever',
    title: 'Red Dengue Cluster Alert & Sudden High Fever',
    category: 'Health',
    isNegative: true,
    triggerOnce: true,
    description:
      'Bright red dengue-cluster banners just went up downstairs—and you wake up with aching joints, a pounding headache, and a 38.8°C fever!',
    weight: 8,
    choices: [
      {
        id: 'clinic_dengue_test',
        label: 'Head straight to the GP clinic for a dengue blood test & meds ($65)',
        hint: '-$65 cash, -4 Health, -6 Energy, +5 Stress',
        requireCash: 65,
        resolve: () => ({
          narrative:
            'Thankfully it’s a nasty viral fever rather than severe dengue—proper medication keeps you from crashing further.',
          cashDelta: -65,
          healthDelta: -4,
          energyDelta: -6,
          stressDelta: 5,
        }),
      },
      {
        id: 'tough_out_fever',
        label: 'Skip the clinic bill and sweat it out under the blanket',
        hint: '-16 Health, -12 Energy, +12 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'You save the clinic fee, but the fever wrecks your body and leaves you dangerously weak.',
          healthDelta: -16,
          energyDelta: -12,
          stressDelta: 12,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_parcel_stolen_doorstep',
    title: 'Missing Online Parcel Outside the Gate',
    category: 'Financial',
    isNegative: true,
    triggerOnce: true,
    description:
      'The courier app proudly shows "Delivered at doorstep"—yet when you get home, your $70 box of household essentials and toiletries has vanished from the corridor!',
    weight: 8,
    choices: [
      {
        id: 'reorder_essentials',
        label: 'Bite the bullet and re-order the missing essentials ($70)',
        hint: '-$70 cash, +5 Stress, -4 Happiness',
        requireCash: 70,
        resolve: () => ({
          narrative:
            'Paying twice for the exact same necessities stings, and you switch all future deliveries to self-collection lockers.',
          cashDelta: -70,
          stressDelta: 5,
          happinessDelta: -4,
        }),
      },
      {
        id: 'file_dispute_wait',
        label: 'Spend your evening filing courier disputes and make do without',
        hint: '-6 Energy, +10 Stress, -8 Happiness',
        resolve: () => ({
          narrative:
            'Three automated chatbot loops later, your ticket is "under review for 14 working days."',
          energyDelta: -6,
          stressDelta: 10,
          happinessDelta: -8,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_bank_card_fraud_freeze',
    title: 'Bank Card Frozen Over Suspicious Overseas Charge',
    category: 'Financial',
    isNegative: true,
    triggerOnce: true,
    description:
      'Your bank alerts you to a suspicious overseas charge and immediately freezes your debit card—leaving you scrambling right before bills are due!',
    weight: 8,
    choices: [
      {
        id: 'express_card_replacement',
        label: 'Rush to the bank branch for express card replacement & transport ($40)',
        hint: '-$40 cash, -8 Energy, +7 Stress',
        requireCash: 40,
        resolve: () => ({
          narrative:
            'You get a fresh card issued the same afternoon, though the detour eats your evening and $40 in fees and Grab fares.',
          cashDelta: -40,
          energyDelta: -8,
          stressDelta: 7,
        }),
      },
      {
        id: 'wait_hotline_queue',
        label: 'Sit on the 90-minute bank hotline queue to verify and wait for mail',
        hint: '-10 Energy, +12 Stress, -5 Happiness',
        resolve: () => ({
          narrative:
            'Hold music loops in your ear for ninety minutes straight—your account is safe, but your nerves are fried.',
          energyDelta: -10,
          stressDelta: 12,
          happinessDelta: -5,
        }),
      },
    ],
  },
  {
    id: 'ev_job_it_indie_sg_game',
    title: 'After-Hours Passion Project: "Singapore Survival Diaries"',
    category: 'Funny',
    triggerOnce: true,
    requireJobCategories: ['software_developer', 'it_support'],
    description:
      'You poured weeks of late nights after work into building a heartfelt web game called "Singapore Survival Diaries"—complete with hawker centres, MRT delays, and Changi arrivals. You finally launch it and check the analytics: 9 total visits (and 4 of them were your own test tabs).',
    weight: 9,
    choices: [
      {
        id: 'post_on_reddit_sg',
        label: 'Share it humbly on r/singapore and local dev chats anyway',
        hint: '-6 Energy, +$5 kopi tip, +2 Skills, +5 Happiness',
        requireEnergy: 6,
        resolve: () => ({
          narrative:
            'A handful of strangers try it and comment "wah this is weirdly accurate lah"—and one kind soul even clicks Buy Me a Coffee for $5!',
          energyDelta: -6,
          cashDelta: 5,
          skillsDelta: 2,
          happinessDelta: 5,
        }),
      },
      {
        id: 'keep_polishing_for_joy',
        label: 'Laugh it off, tweak one more animation, and enjoy the pure craft',
        hint: '-4 Energy, +2 Skills, -5 Stress, +6 Happiness',
        resolve: () => ({
          narrative:
            'Less than 10 visits today, sure—but your TypeScript is sharper than ever, and building something purely yours feels surprisingly healing.',
          energyDelta: -4,
          skillsDelta: 2,
          stressDelta: -5,
          happinessDelta: 6,
        }),
      },
      {
        id: 'refresh_analytics_bbt',
        label: 'Refresh the visitor counter 14 times and buy $6 bubble tea to cope',
        hint: '-$6 cash, -4 Stress, +4 Happiness',
        requireCash: 6,
        resolve: () => ({
          narrative:
            'Still 9 visits. At least brown-sugar boba never leaves your side project on read.',
          cashDelta: -6,
          stressDelta: -4,
          happinessDelta: 4,
        }),
      },
    ],
  },
  {
    id: 'ev_tampines_oth_rain_queue',
    title: 'Our Tampines Hub Downpour & Bus Queue',
    category: 'Health',
    locations: ['tampines'],
    triggerOnce: true,
    description:
      'A sudden East-side thunderstorm unleashes buckets of rain right as you step out of Our Tampines Hub—the bus interchange queue snakes past the escalator and Grab fares surge instantly.',
    weight: 6,
    choices: [
      {
        id: 'tampines_surge_grab',
        label: 'Bite the bullet and book a $16 surged Grab straight home',
        hint: '-$16 cash, -2 Energy, +2 Stress',
        requireCash: 16,
        resolve: () => ({
          narrative:
            'Sixteen dollars for a short ride stings, but at least you stay dry and skip the 40-minute queue.',
          cashDelta: -16,
          energyDelta: -2,
          stressDelta: 2,
        }),
      },
      {
        id: 'tampines_endure_bus_queue',
        label: 'Save your cash and stand 40 minutes in the humid bus queue',
        hint: '-8 Energy, +7 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'Your wallet stays untouched, though your legs ache by the time you finally squeeze aboard.',
          energyDelta: -8,
          stressDelta: 7,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_jurong_east_imm_outlet_trap',
    title: 'IMM Factory Outlet "70% Off" Sale Trap',
    category: 'Financial',
    locations: ['jurong_east'],
    triggerOnce: true,
    description:
      'Cutting through IMM in Jurong East, you walk straight into a buzzing factory-outlet clearance—crisp work shirts, sneakers, and carry-ons stacked under glowing "UP TO 70% OFF" banners.',
    weight: 6,
    choices: [
      {
        id: 'imm_wardrobe_upgrade',
        label: 'Snag a $28 sharp work-wardrobe upgrade at outlet prices',
        hint: '-$28 cash, -4 Energy, +2 Reputation, +4 Happiness',
        requireCash: 28,
        resolve: () => ({
          narrative:
            'Hard to beat IMM outlet prices—you walk out looking sharp and feeling noticeably more confident.',
          cashDelta: -28,
          energyDelta: -4,
          reputationDelta: 2,
          happinessDelta: 4,
        }),
      },
      {
        id: 'imm_resist_mrt_crowd',
        label: 'Resist the clearance racks and fight the packed Jurong East MRT crowd',
        hint: '-7 Energy, +6 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'You keep every dollar in your wallet, though squeezing onto the Jurong East interchange platform drains your mood.',
          energyDelta: -7,
          stressDelta: 6,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'ev_hungry_ghost_seventh_month',
    title: 'Seventh Lunar Month: Joss Paper & Getai Night',
    category: 'Social',
    triggerOnce: true,
    description:
      'It’s the Seventh Lunar Month (Hungry Ghost Festival) in Singapore—orange flames flicker inside red metal burner bins along the HDB walkways, incense smoke drifts on the warm evening breeze, and a dazzling Getai stage lights up the open field nearby.',
    weight: 8,
    choices: [
      {
        id: 'watch_getai_performance',
        label: 'Stop by the colourful Getai stage (avoiding the empty front row!)',
        hint: '-4 Energy, -6 Stress, +7 Happiness, +1 Reputation',
        resolve: () => ({
          narrative:
            'Sequined singers belt out classic Hokkien ballads while neighbours clap along under the tent—an unforgettable slice of Singapore heartland culture.',
          energyDelta: -4,
          stressDelta: -6,
          happinessDelta: 7,
          reputationDelta: 1,
        }),
      },
      {
        id: 'respectful_joss_sticks',
        label: 'Pick up $4 incense sticks and offer a quiet, respectful nod',
        hint: '-$4 cash, -3 Stress, +4 Happiness, +2 Reputation',
        requireCash: 4,
        resolve: () => ({
          narrative:
            'A neighbourhood auntie smiles warmly at your respectful gesture and insists you take a sweet orange for good luck.',
          cashDelta: -4,
          stressDelta: -3,
          happinessDelta: 4,
          reputationDelta: 2,
        }),
      },
      {
        id: 'shut_windows_smoke',
        label: 'Hurry home and shut your windows tight against the drifting ash',
        hint: '-4 Energy, -2 Health, +4 Stress',
        resolve: () => ({
          narrative:
            'Drifting ash and incense smoke make the corridor hazy and your room stuffy, leaving your throat slightly scratchy.',
          energyDelta: -4,
          healthDelta: -2,
          stressDelta: 4,
        }),
      },
    ],
  },
  {
    id: 'ev_neighbour_karaoke_disco',
    title: 'Neighbour’s 10:30 PM Karaoke Disco Party',
    category: 'Housing',
    isNegative: true,
    requireHousing: ['shared_room', 'small_hdb', 'furnished_hdb'],
    triggerOnce: true,
    description:
      'At 10:30 PM on a weeknight, the neighbour’s kids crank up a home karaoke disco party—booming bass and off-key high notes vibrate through the walls until the whole block feels like it’s trembling!',
    weight: 8,
    choices: [
      {
        id: 'knock_politely_quiet',
        label: 'Walk over and politely ask their parents to turn down the subwoofer',
        hint: '-4 Energy, +4 Stress, +1 Reputation',
        resolve: () => ({
          narrative:
            'The parents look mortified, apologize profusely, and pull the plug on the disco speaker—quiet finally returns.',
          energyDelta: -4,
          stressDelta: 4,
          reputationDelta: 1,
        }),
      },
      {
        id: 'escape_24h_supper',
        label: 'Escape to a 24-hour coffeeshop with $12 supper until the party ends',
        hint: '-$12 cash, -2 AP, -8 Energy, +6 Stress',
        requireCash: 12,
        resolve: () => ({
          narrative:
            'You spend $12 and two bleary hours at a 24-hour coffeeshop just to hear yourself think before stumbling back to sleep.',
          cashDelta: -12,
          timeDelta: -2,
          energyDelta: -8,
          stressDelta: 6,
        }),
      },
      {
        id: 'pillow_over_head',
        label: 'Clamp a pillow over your ears and endure the trembling ceiling',
        hint: '-10 Energy, +9 Stress, -5 Happiness',
        resolve: () => ({
          narrative:
            'Every screeching chorus rattles your wardrobe door until past midnight, leaving you exhausted for tomorrow.',
          energyDelta: -10,
          stressDelta: 9,
          happinessDelta: -5,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_dr_wei_legend',
    title: 'A Quiet Legend at Tech Pitch Night',
    category: 'Career',
    description:
      'During a break at Marina Bay Tech Pitch Night, you notice an understated engineer in a plain dark tee sitting quietly alone in the corner—Dr. Wei, the mild-mannered legend whose systems architecture powered two Southeast Asian unicorns. Nobody else in the room seems to have recognized him.',
    weight: 0,
    choices: [
      {
        id: 'approach_dr_wei',
        label: 'Walk over, say hi, and share a sharp technical insight',
        hint: 'Requires peak technical mastery AND a sharp, composed state of mind (Energy, low Stress, Happiness)',
        resolve: (state) => {
          const isComposed =
            state.stats.energy >= 70 &&
            state.stats.stress <= 35 &&
            state.stats.happiness >= 70;
          if (state.stats.skills > 95 && isComposed) {
            return {
              narrative:
                'Dr. Wei’s eyes light up with quiet respect. One remark turns into a deep 40-minute architecture chat—his sharp feedback expands your technical ceiling (+20 Skill Cap & +6 Skills) and he connects you to a quick $220 advisory review.',
              narrativeZh:
                '韦博士眼中闪过由衷的赏识！一句交流化作四十分钟深度架构对谈——他一针见血的指点打破了你的技术天花板（+20 技能上限，+6 技能），还顺手引荐了一笔 $220 的架构顾问费。',
              cashDelta: 220,
              skillsCapDelta: 20,
              skillsDelta: 6,
              happinessDelta: 10,
              stressDelta: -8,
            };
          }
          if (state.stats.skills > 95) {
            return {
              narrative:
                'Your technical instincts are sharp, but burnout shows—you lose your train of thought mid-explanation. Dr. Wei gives a gentle nod: "Good ideas, but take care of yourself first. Rest up before we talk architecture."',
              narrativeZh:
                '你的技术直觉很敏锐，但疲惫与紧绷写在脸上，讲到一半竟断了思路。韦博士温和点头：“想法不错，但先把状态调好，养足精神下次再聊架构。”',
              energyDelta: -6,
              stressDelta: 8,
              happinessDelta: -4,
              reputationDelta: -2,
            };
          }
          return {
            narrative:
              'You try to strike up a deep systems conversation, but stumble on a subtle scalability question. Dr. Wei listens politely with a mild smile—"Keep sharpening the fundamentals"—and excuses himself.',
            narrativeZh:
              '你试图聊起底层系统架构，却在一个微妙的扩展性问题上卡了壳。韦博士温和一笑：“基础还可以再打牢些”，随即礼貌告辞。',
            energyDelta: -6,
            stressDelta: 8,
            happinessDelta: -4,
            reputationDelta: -2,
          };
        },
      },
      {
        id: 'admire_from_afar',
        label: 'Respect his quiet space and admire the legend from afar',
        hint: '-2 Stress, +2 Happiness',
        resolve: () => ({
          narrative:
            'You give him his peace and return to the pitch hall feeling quietly inspired by how grounded true masters are.',
          stressDelta: -2,
          happinessDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_stu_group_project_english',
    title: 'Group Project Presentation: Lost in Translation',
    category: 'Career',
    isNegative: true,
    triggerOnce: true,
    allowedCharacters: ['intl_student'],
    description:
      'One day before your graded university group presentation, your classmate uploads their slides—packed with literal machine-translated phrases—and during rehearsal nobody in the tutorial group can understand a single sentence they’re saying!',
    weight: 9,
    choices: [
      {
        id: 'stay_up_rewrite_slides',
        label: 'Pull a late night rewriting their slides & rehearsing their script together',
        hint: '-12 Energy, +8 Stress, +2 Skills',
        resolve: () => ({
          narrative:
            'Running on iced kopi until 2 AM, you untangle every slide into clear English—the presentation lands cleanly, though you’re completely wiped out.',
          energyDelta: -12,
          stressDelta: 8,
          skillsDelta: 2,
        }),
      },
      {
        id: 'step_in_translate_live',
        label: 'Step in tactfully during Q&A to rephrase their points for the professor',
        hint: '-6 Energy, +6 Stress, +2 Reputation',
        resolve: () => ({
          narrative:
            'Your calm live paraphrasing rescues the group’s grade, though the awkwardness hangs over the group chat all week.',
          energyDelta: -6,
          stressDelta: 6,
          reputationDelta: 2,
        }),
      },
      {
        id: 'let_chaos_unfold',
        label: 'Save your energy and let them present their unedited slides as-is',
        hint: '+10 Stress, -5 Reputation, -5 Happiness',
        resolve: () => ({
          narrative:
            'Five minutes of stunned silence from the professor and puzzled stares across the lecture hall—your group project grade takes a painful hit.',
          stressDelta: 10,
          reputationDelta: -5,
          happinessDelta: -5,
        }),
      },
    ],
  },
  {
    id: 'ev_christmas_colleague_invite',
    title: 'Christmas Eve Mass & Supper Invite',
    category: 'Social',
    triggerOnce: true,
    description:
      'Orchard Road is glowing with fairy lights as your Singaporean Christian colleague smiles warmly: "We’re heading to the candlelight Christmas Eve Mass at the cathedral downtown, then grabbing supper after—would you like to come along?"',
    weight: 8,
    choices: [
      {
        id: 'attend_mass_and_gift',
        label: 'Attend Christmas Eve Mass & bring a $12 festive log cake to share',
        hint: '-$12 cash, -4 Energy, -7 Stress, +9 Happiness, +3 Reputation',
        requireCash: 12,
        requireEnergy: 4,
        resolve: () => ({
          narrative:
            'Choir harmonies echo under the vaulted ceiling, and sharing log cake at supper afterward makes Singapore feel wonderfully warm.',
          cashDelta: -12,
          energyDelta: -4,
          stressDelta: -7,
          happinessDelta: 9,
          reputationDelta: 3,
        }),
      },
      {
        id: 'attend_candlelight_mass',
        label: 'Join the peaceful candlelight service and carols together',
        hint: '-4 Energy, -6 Stress, +7 Happiness, +1 Reputation',
        requireEnergy: 4,
        resolve: () => ({
          narrative:
            'Holding a flickering candle while "Silent Night" fills the cathedral brings a rare, deep stillness to your busy 40 days.',
          energyDelta: -4,
          stressDelta: -6,
          happinessDelta: 7,
          reputationDelta: 1,
        }),
      },
      {
        id: 'send_warm_greetings',
        label: 'Wish them a Merry Christmas warmly and rest at home tonight',
        hint: '+4 Energy, +2 Happiness',
        resolve: () => ({
          narrative:
            'They send you a festive photo of the glowing cathedral spire while you enjoy a cozy, unhurried evening.',
                            }),
      },
    ],
  },
  {
    id: 'ev_round_island_cycling_invite',
    title: 'Round-Island Cycling Challenge Invite',
    category: 'Health',
    triggerOnce: true,
    description:
      'Your fitness-obsessed cyclist colleague grins and taps your shoulder: "We’re doing the full Round-Island Route around Singapore this weekend—East Coast, Changi, Seletar, Woodlands, and back to Marina Bay! Come join us lah!"',
    weight: 8,
    choices: [
      {
        id: 'join_round_island_ride',
        label: 'Accept the challenge and ride the Round-Island Route together',
        hint: 'Outcome depends on your Health (≥90 completes for big rewards; <90 cramps up halfway)',
        requireEnergy: 14,
        resolve: (state) => {
          if (state.stats.health >= 90) {
            return {
              narrative:
                'You conquer the full loop around Singapore from sunrise to dusk! Your calves are on fire, yet the triumphant finish photo and cheers from the crew feel unforgettable.',
              narrativeZh:
                '你从日出骑到黄昏，硬生生拿下了新加坡全岛环骑！双腿酸胀发烫，但终点合照和队友的欢呼让你毕生难忘。',
              energyDelta: -14,
              healthDelta: 4,
              stressDelta: -10,
              happinessDelta: 12,
              reputationDelta: 3,
            };
          }
          return {
            narrative:
              'Halfway near Seletar, the humid heat and fatigue catch up—your legs cramp badly and you have to quit early and book a Grab back.',
            narrativeZh:
              '骑到实里达半程时，闷热高温与疲惫瞬间袭来——双腿严重抽筋，你只好提前退赛叫 Grab 回家。',
            cashDelta: -18,
            energyDelta: -12,
            healthDelta: -4,
            stressDelta: 8,
            happinessDelta: -4,
          };
        },
      },
      {
        id: 'refuse_cycling_invite',
        label: 'Decline the invite and stay in bed instead',
        hint: '+12 Stress, -8 Happiness, -6 Reputation',
        resolve: () => ({
          narrative:
            'Come Monday, the whole office bonds over their epic sunrise cycling photos—leaving you feeling left out and kicking yourself for backing out.',
          stressDelta: 12,
          happinessDelta: -8,
          reputationDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_singapore_marathon_invite',
    title: 'Singapore Marathon 4:30 AM Flag-Off Invite',
    category: 'Health',
    triggerOnce: true,
    description:
      'Your marathon-obsessed colleague waves a spare corporate race bib at your desk: "Our company team has one last slot for Sunday’s Singapore Marathon—4:30 AM flag-off at the F1 Pit Building! Come run with us!"',
    weight: 8,
    choices: [
      {
        id: 'join_sg_marathon',
        label: 'Take the bib, wake up at 3:30 AM, and run the Singapore Marathon',
        hint: 'Outcome depends on your Health (≥90 finishes strong for big rewards; <90 hits the wall halfway)',
        requireEnergy: 16,
        resolve: (state) => {
          if (state.stats.health >= 90) {
            return {
              narrative:
                'Crossing the finish line under the cheering stadium arch with a heavy finisher medal around your neck—your whole office erupts in applause!',
              narrativeZh:
                '伴随全场欢呼冲过体育场终点拱门、挂上沉甸甸的完赛奖牌——整个公司群瞬间为你刷屏点赞！',
              energyDelta: -16,
              healthDelta: 4,
              stressDelta: -10,
              happinessDelta: 13,
              reputationDelta: 3,
            };
          }
          return {
            narrative:
              'By 7:30 AM along East Coast Parkway, the brutal Singapore humidity hits like a wall—you cramp up and limp to the medical tent.',
            narrativeZh:
              '清晨七点半跑到东海岸公园大道时，新加坡的湿热高墙迎面砸来——你腿部抽筋，只能一瘸一拐走进医疗帐篷退赛。',
            energyDelta: -14,
            healthDelta: -5,
            stressDelta: 9,
            happinessDelta: -5,
          };
        },
      },
      {
        id: 'refuse_sg_marathon',
        label: 'Pass on the 3:30 AM alarm and sleep through Sunday',
        hint: '+10 Stress, -7 Happiness, -5 Reputation',
        resolve: () => ({
          narrative:
            'All week the team wears their finisher tees and swaps marathon stories at lunch—leaving you quietly regretting skipping out.',
          stressDelta: 10,
          happinessDelta: -7,
          reputationDelta: -5,
        }),
      },
    ],
  },
  {
    id: 'ev_meet_minister_tan',
    title: 'Grassroots Dialogue with Minister Tan',
    category: 'Social',
    description:
      'At a lively heartland community dialogue, you spot Minister Tan—a respected Singapore Member of Parliament in a crisp white shirt—chatting warmly with residents after the main townhall wraps up.',
    weight: 0,
    choices: [
      {
        id: 'approach_minister_tan',
        label: 'Step forward, introduce yourself, and share a thoughtful community idea',
        hint: 'Requires peak standing AND a poised, upbeat state of mind (Energy, low Stress, Happiness)',
        resolve: (state) => {
          const rep = state.effectiveReputation ?? state.stats.reputation;
          const isComposed =
            state.stats.energy >= 70 &&
            state.stats.stress <= 35 &&
            state.stats.happiness >= 70;
          if (rep > 95 && isComposed) {
            return {
              narrative:
                'Minister Tan smiles warmly—she’s already heard glowing words about your reliability across the neighbourhood! Her public endorsement elevates your standing (+20 Reputation Cap & +6 Reputation) and includes a $150 community speaker honorarium.',
              narrativeZh:
                '陈部长亲切一笑——她早就听邻里街坊夸赞过你的靠谱与热心！她的公开肯定大幅提升了你的社会声望上限（+20 声望上限，+6 声望），还附带 $150 社区分享酬金。',
              cashDelta: 150,
              reputationCapDelta: 20,
              reputationDelta: 6,
              happinessDelta: 10,
              stressDelta: -8,
            };
          }
          if (rep > 95) {
            return {
              narrative:
                'Minister Tan recognizes your name, but you’re visibly exhausted and on edge—your pitch comes out rushed. She pats your shoulder kindly: "You’ve been working hard—get some proper rest first, we’ll catch up another time."',
              narrativeZh:
                '陈部长听过你的名字，但你神色疲惫、略显紧绷，表达显得有些仓促。她关切地拍了拍你的肩：“最近太拼了吧，先好好休息调整状态，改天再深聊。”',
              energyDelta: -6,
              stressDelta: 8,
              happinessDelta: -4,
              reputationDelta: -2,
            };
          }
          return {
            narrative:
              'You try to pitch an ambitious idea, but her aides glance at their watches as you lose your thread. Minister Tan nods politely and moves on to the next resident.',
            narrativeZh:
              '你想提出一个宏大构想，却说着说着乱了思路，一旁的助理频频看表。陈部长礼貌点头致意后便转向下一位居民。',
            energyDelta: -6,
            stressDelta: 8,
            happinessDelta: -4,
            reputationDelta: -2,
          };
        },
      },
      {
        id: 'observe_townhall_quietly',
        label: 'Listen quietly from the crowd and let other residents have their turn',
        hint: '-2 Stress, +2 Happiness',
        resolve: () => ({
          narrative:
            'Watching everyday Singaporeans voice their concerns directly to a minister gives you a deeper appreciation for the city.',
          stressDelta: -2,
          happinessDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_rp_skillsfuture_rebate',
    title: 'Unclaimed SkillsFuture & Career Rebate',
    category: 'Career',
    triggerOnce: true,
    description:
      'While reviewing your profile at the Raffles Place Career & Pass Advisory counter, a sharp-eyed officer taps her screen: "Eh, you actually qualify for a little-known upskilling and career-conversion stipend—if you don’t mind sitting through a 1-hour paperwork workshop right now!"',
    weight: 0,
    choices: [
      {
        id: 'complete_rebate_workshop',
        label: 'Stay and complete the 1-hour paperwork workshop right now',
        hint: '-2 AP, -8 Energy, +$85 cash, +3 Skills',
        requireTime: 2,
        requireEnergy: 8,
        resolve: () => ({
          narrative:
            'Forms stamped, Singpass verified, and an instant $85 training rebate lands in your pocket alongside sharp upskilling tips!',
          timeDelta: -2,
          energyDelta: -8,
          cashDelta: 85,
          skillsDelta: 3,
        }),
      },
      {
        id: 'take_brochure_leave',
        label: 'Thank her, take the brochure, and stick to your schedule',
        hint: '+1 Reputation, -2 Stress',
        resolve: () => ({
          narrative:
            'She hands you a neat folder of career grants with a friendly smile—good to know Singapore has hidden perks when you ask.',
          reputationDelta: 1,
                  }),
      },
    ],
  },
  {
    id: 'ev_sg_sree_narayana_mission',
    title: 'Weekend Volunteering at Sree Narayana Mission',
    category: 'Social',
    triggerOnce: true,
    description:
      'A colleague invites you to spend a sunny Saturday morning volunteering at Sree Narayana Mission in Yishun—helping serve warm meals, pushing wheelchairs in the courtyard garden, and chatting with pioneer-generation seniors.',
    weight: 7,
    choices: [
      {
        id: 'volunteer_full_morning',
        label: 'Spend the morning serving meals & chatting with the seniors',
        hint: '-2 AP, -8 Energy, -10 Stress, +12 Happiness, +3 Reputation',
        requireTime: 2,
        requireEnergy: 8,
        resolve: () => ({
          narrative:
            'Hearing the uncles and aunties swap old Singapore stories over warm tea melts away all your weekday hustle—you leave Yishun with a full heart.',
          timeDelta: -2,
          energyDelta: -8,
          stressDelta: -10,
          happinessDelta: 12,
          reputationDelta: 3,
        }),
      },
      {
        id: 'donate_care_packs',
        label: 'Sponsor $25 worth of Milo & biscuit care packs for the residents',
        hint: '-$25 cash, -6 Stress, +8 Happiness, +3 Reputation',
        requireCash: 25,
        resolve: () => ({
          narrative:
            'The care staff thank you warmly as your care packs are wheeled into the activity hall—a small gesture that brightens the whole afternoon.',
          cashDelta: -25,
          stressDelta: -6,
          happinessDelta: 8,
          reputationDelta: 3,
        }),
      },
      {
        id: 'pass_send_regards',
        label: 'Send your warm regards and catch up on rest at home',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'Your colleague shares a cheerful group photo from the courtyard later that day while you stay home.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_sg_nice_indian_roomie',
    title: 'Aircon & Wi-Fi Lifesaver: Your Handy Housemate Kamal',
    category: 'Housing',
    triggerOnce: true,
    requireHousing: ['jb_commute_flat', 'shared_room', 'small_hdb', 'furnished_hdb', 'shared_condo'],
    description:
      'You drag yourself home dreading a sweltering room and dead Wi-Fi, only to walk into cool air and full signal bars! Your handy Indian housemate Kamal grins from the living room with a screwdriver in hand and slides a chilled bottle of 100PLUS across the table: "Washed the aircon filters and reset the router—all sorted lah, go rest!"',
    weight: 8,
    choices: [
      {
        id: 'feast_and_chat',
        label: 'Sit down with the cold 100PLUS and chat while learning Kamal’s quick-fix tips',
        hint: '-1 AP, +10 Energy, -10 Stress, +10 Happiness, +2 Skills',
        requireTime: 1,
        resolve: () => ({
          narrative:
            'Kamal shows you how to clean an HDB aircon filter and troubleshoot fiber routers in five minutes—you laugh over cold drinks feeling genuinely lucky to share a roof with him.',
          timeDelta: -1,
          energyDelta: 10,
          stressDelta: -10,
          happinessDelta: 10,
          skillsDelta: 2,
        }),
      },
      {
        id: 'buy_desserts_share',
        label: 'Run downstairs to buy $10 of iced kopi & snacks to thank Kamal properly',
        hint: '-$10 cash, +10 Energy, -8 Stress, +10 Happiness, +3 Reputation',
        requireCash: 10,
        resolve: () => ({
          narrative:
            'Kamal beams as you return with cold drinks and curry puffs—in Singapore’s pricey rental market, a thoughtful flatmate is worth pure gold.',
          cashDelta: -10,
          energyDelta: 10,
          stressDelta: -8,
          happinessDelta: 10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'too_tired_skip',
        label: 'Mumble a quick thanks to Kamal and collapse straight into bed',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'You’re too drained to even chat for five minutes—the cool air feels great, though you feel a pang of guilt for barely thanking Kamal.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_stu_nus_iss_capstone',
    title: 'NUS-ISS Capstone Showcase at Heng Mui Keng',
    category: 'Career',
    triggerOnce: true,
    allowedCharacters: ['intl_student'],
    description:
      'It’s demo day at NUS-ISS on Heng Mui Keng Terrace! Visiting Singapore tech leads and hiring managers are filing into the auditorium for your capstone showcase—when your live demo container suddenly starts throwing memory errors.',
    weight: 9,
    choices: [
      {
        id: 'patch_live_demo',
        label: 'Lock in at the ISS lab, patch the bug, and nail the live demo',
        hint: '-2 AP, -12 Energy, +6 Stress, +4 Skills',
        requireTime: 2,
        requireEnergy: 12,
        resolve: () => ({
          narrative:
            'With ten minutes to spare, your hotfix holds! The live demo runs flawlessly and an NUS-ISS lecturer nods in quiet approval.',
          timeDelta: -2,
          energyDelta: -12,
          stressDelta: 6,
          skillsDelta: 4,
        }),
      },
      {
        id: 'pitch_architecture_mentors',
        label: 'Pivot smoothly to an architecture walkthrough and chat with visiting industry mentors',
        hint: '-1 AP, -6 Energy, +3 Reputation, +4 Happiness',
        requireTime: 1,
        requireEnergy: 6,
        resolve: () => ({
          narrative:
            'Your calm crisis handling impresses the visiting engineering managers—two of them hand you their LinkedIn QR codes after the session!',
          timeDelta: -1,
          energyDelta: -6,
          reputationDelta: 3,
          happinessDelta: 4,
        }),
      },
      {
        id: 'stay_quiet_backrow',
        label: 'Stay quiet in the back row and let your teammates handle the Q&A',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'You watch the showcase wrap up from the back row, kicking yourself on the Kent Ridge shuttle bus for missing a golden networking chance.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'mm_nostalgic_guitar_night',
    title: 'Twilight Guitar Ballad for Home',
    category: 'Social',
    triggerOnce: true,
    allowedCharacters: ['myanmar_exile'],
    description:
      'After a long week of keeping a low profile in Singapore, you bring your worn acoustic guitar out to a quiet park bench near Peninsula Plaza at twilight. As you softly strum an old Burmese ballad from Yangon, a small circle of homesick countrymen quietly gathers around, humming along with glistening eyes.',
    weight: 10,
    choices: [
      {
        id: 'sing_full_set',
        label: 'Sing three more nostalgic ballads together under the twilight sky',
        hint: '-1 AP, -6 Energy, -12 Stress, +14 Happiness, +4 Reputation',
        requireTime: 1,
        requireEnergy: 6,
        requireHappiness: 35,
        resolve: () => ({
          narrative:
            'Voices rise softly in harmony beneath the tropical rain trees—for one evening, the distance from Yangon feels a little less heavy.',
          timeDelta: -1,
          energyDelta: -6,
          stressDelta: -12,
          happinessDelta: 14,
          reputationDelta: 4,
        }),
      },
      {
        id: 'record_acoustic_clip',
        label: 'Record a heartfelt acoustic clip for fans abroad & accept $35 in warm coffee tips',
        hint: '-1 AP, -8 Energy, +$35 cash, -8 Stress, +10 Happiness',
        requireTime: 1,
        requireEnergy: 8,
        resolve: () => ({
          narrative:
            'Your raw acoustic video gathers hundreds of tearful comments overnight, and listeners press $35 into your guitar case with quiet gratitude.',
          timeDelta: -1,
          energyDelta: -8,
          cashDelta: 35,
          stressDelta: -8,
          happinessDelta: 10,
        }),
      },
      {
        id: 'pack_guitar_quietly',
        label: 'Pack your guitar away before the memories hit too hard',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'You slip the guitar back into its gig bag and walk home in silence as the city lights blur through the humid night.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'mm_midnight_songwriting_spark',
    title: 'Midnight Monsoon Songwriting Spark',
    category: 'Health',
    triggerOnce: true,
    allowedCharacters: ['myanmar_exile'],
    description:
      'Rain drums steadily against your HDB window at midnight when a haunting new melody about starting over in a foreign city suddenly strikes you—your fingers itch to grab your guitar and record a raw voice-memo demo before it fades.',
    weight: 9,
    choices: [
      {
        id: 'record_midnight_demo',
        label: 'Stay up, strum quietly, and finish recording the voice-memo demo',
        hint: '-1 AP, -10 Energy, -8 Stress, +12 Happiness, +3 Skills',
        requireTime: 1,
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'Listening back to your whispered vocal and acoustic chords over the rain gives you goosebumps—the artist inside you is still fiercely alive.',
          timeDelta: -1,
          energyDelta: -10,
          stressDelta: -8,
          happinessDelta: 12,
          skillsDelta: 3,
        }),
      },
      {
        id: 'put_guitar_down_sleep',
        label: 'Put the guitar down and force yourself to sleep for tomorrow’s grind',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'By morning the melody has vanished like mist, leaving a quiet ache as you head back to your day job.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_job_it_arctic_aircon',
    title: 'The 16°C Arctic Office Aircon',
    category: 'Health',
    isNegative: true,
    triggerOnce: true,
    requireJobCategories: ['it_support', 'software_developer'],
    description:
      'Facilities refuses to raise the CBD office thermostat above 16°C—half the engineering team is typing in Uniqlo down jackets with numb fingers while outside it’s 34°C.',
    weight: 8,
    choices: [
      {
        id: 'buy_office_hoodie',
        label: 'Duck out at lunch to buy a $35 fleece hoodie & keep shipping',
        hint: '-$35 cash, -4 Stress, +2 Skills',
        requireCash: 35,
        resolve: () => ({
          narrative:
            'Toasty warm in your new office fleece, you breeze through your pull requests while teammates eye your hoodie with envy.',
          cashDelta: -35,
          stressDelta: -4,
          skillsDelta: 2,
        }),
      },
      {
        id: 'tough_out_cold_office',
        label: 'Tough it out in a thin shirt with hot kopi until 6 PM',
        hint: '-6 Health, -4 Energy, +6 Stress',
        resolve: () => ({
          narrative:
            'By evening your fingers are stiff and your throat is scratchy—Singapore’s fiercest winter really is inside a CBD office.',
          healthDelta: -6,
          energyDelta: -4,
          stressDelta: 6,
        }),
      },
    ],
  },
  {
    id: 'ev_job_it_legacy_do_not_touch',
    title: 'Legacy Code: "// DO NOT TOUCH"',
    category: 'Career',
    isNegative: true,
    triggerOnce: true,
    requireJobCategories: ['it_support', 'software_developer'],
    description:
      'You’re assigned a P1 bug inside a 4,000-line undocumented file written by an engineer who resigned in 2019—the top comment literally reads: "// DO NOT TOUCH — NOBODY KNOWS WHY THIS WORKS."',
    weight: 8,
    choices: [
      {
        id: 'refactor_legacy_cleanly',
        label: 'Roll up your sleeves, trace every edge case, and refactor it cleanly',
        hint: '-2 AP, -12 Energy, +6 Stress, +4 Skills',
        requireTime: 2,
        requireEnergy: 12,
        resolve: () => ({
          narrative:
            'Six hours of archaeological debugging later, tests are green and the ancient monster is finally tamed—your engineering instincts level up!',
          timeDelta: -2,
          energyDelta: -12,
          stressDelta: 6,
          skillsDelta: 4,
        }),
      },
      {
        id: 'duct_tape_patch',
        label: 'Add a tiny duct-tape workaround and pray it survives the week',
        hint: '+8 Stress, -3 Reputation',
        resolve: () => ({
          narrative:
            'The hotfix holds for now, though your tech lead sighs loudly during code review when they spot your hacky workaround.',
          stressDelta: 8,
          reputationDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'ev_job_it_endless_quick_sync',
    title: 'The "Quick 15-Minute Sync" That Lasts 3 Hours',
    category: 'Career',
    isNegative: true,
    triggerOnce: true,
    requireJobCategories: ['it_support', 'software_developer'],
    description:
      'Your PM books a "quick 15-minute alignment" at 4:30 PM that spirals into an endless three-hour debate over button shades and story points while your actual sprint tickets pile up.',
    weight: 8,
    choices: [
      {
        id: 'stay_late_clear_tickets',
        label: 'Stay late after the meeting to clear your sprint tickets anyway',
        hint: '-2 AP, -10 Energy, +6 Stress, +3 Reputation',
        requireTime: 2,
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'You walk out of the darkened office exhausted at 9:30 PM, though your manager notices your rock-solid delivery.',
          timeDelta: -2,
          energyDelta: -10,
          stressDelta: 6,
          reputationDelta: 3,
        }),
      },
      {
        id: 'push_back_meeting',
        label: 'Politely cut the meeting short and move the debate to an async doc',
        hint: '-1 AP, +5 Stress, +2 Skills',
        resolve: () => ({
          narrative:
            'A few awkward glances in the meeting room, yet you rescue the rest of your evening and sharpen your stakeholder-management chops.',
          timeDelta: -1,
          stressDelta: 5,
          skillsDelta: 2,
        }),
      },
    ],
  },
  {
    id: 'ev_job_it_stealth_ai_recruiter',
    title: '"Stealth AI Unicorn" Recruiter InMail',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['it_support', 'software_developer'],
    description:
      'A hyped CBD recruiter messages you about an "urgent Founding Engineer role at a stealth AI startup in One-North"—and asks if you can complete a weekend system-design take-home challenge.',
    weight: 8,
    choices: [
      {
        id: 'do_system_design_test',
        label: 'Spend your evening doing the system-design challenge for sharp interview practice',
        hint: '-2 AP, -10 Energy, +3 Skills, +4 Happiness',
        requireTime: 2,
        requireEnergy: 10,
        resolve: () => ({
          narrative:
            'Even after you turn down their 6-day-week equity-heavy offer, the architecture deep dive sharpens your design skills nicely!',
          timeDelta: -2,
          energyDelta: -10,
          skillsDelta: 3,
          happinessDelta: 4,
        }),
      },
      {
        id: 'ignore_recruiter_inmail',
        label: 'Archive the buzzword-heavy InMail and skip the unpaid take-home test',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'You close LinkedIn to protect your weekend, though a tiny part of you wonders what the market salary range would have been.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ev_job_it_works_on_my_machine',
    title: 'Client Demo: "It Works on My Machine!"',
    category: 'Career',
    triggerOnce: true,
    requireJobCategories: ['it_support', 'software_developer'],
    description:
      'Five minutes before a high-stakes Marina Bay client demo, the staging app crashes repeatedly on your PM’s laptop—while running completely smoothly on yours!',
    weight: 8,
    choices: [
      {
        id: 'hotswap_your_laptop',
        label: 'Hot-swap your own laptop onto the projector and run the live demo yourself',
        hint: '-8 Energy, +6 Stress, +4 Reputation, +6 Happiness',
        requireEnergy: 8,
        resolve: () => ({
          narrative:
            'Your palms sweat for twenty straight minutes, yet every single feature lands without a glitch—the client applauds and your PM owes you big time!',
          energyDelta: -8,
          stressDelta: 6,
          reputationDelta: 4,
          happinessDelta: 6,
        }),
      },
      {
        id: 'fallback_static_slides',
        label: 'Play it safe and let the PM walk through static backup slides instead',
        hint: '+8 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'The client nods politely through the static screenshots, leaving the whole team feeling deflated after weeks of late-night coding.',
          stressDelta: 8,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'eu_first_durian_dare',
    title: 'The First Mao Shan Wang Durian Dare',
    category: 'Funny',
    triggerOnce: true,
    allowedCharacters: ['european_expat'],
    description:
      'After work, your local colleagues drag you to a plastic-stool durian stall and hand you a creamy golden Mao Shan Wang seed: "Try lah! Once you cross this line, you’re officially half-Singaporean!"',
    weight: 9,
    choices: [
      {
        id: 'brave_durian_bite',
        label: 'Hold your breath and take a brave big bite',
        hint: '-4 Energy, -6 Stress, +10 Happiness, +3 Reputation',
        requireEnergy: 4,
        resolve: () => ({
          narrative:
            'First second: pure shock. Third second: rich, custardy magic! Your colleagues erupt in cheers and crown you an honorary local.',
          energyDelta: -4,
          stressDelta: -6,
          happinessDelta: 10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'retreat_from_durian',
        label: 'Politely back away holding your nose',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'You retreat three tables away while your teammates tease you all week about flunking Singapore’s ultimate taste test.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'eu_tiong_bahru_sourdough',
    title: 'Tiong Bahru $18 Sourdough & Oat-Milk Flat White Craving',
    category: 'Financial',
    triggerOnce: true,
    allowedCharacters: ['european_expat'],
    description:
      'Homesick for slow European café mornings, you wander into a sunlit Tiong Bahru bakery where a single butter croissant and oat-milk flat white cost $18—more than four hawker meals!',
    weight: 9,
    choices: [
      {
        id: 'splurge_european_brunch',
        label: 'Splurge $18 on the flaky croissant and oat flat white',
        hint: '-$18 cash, +6 Energy, -10 Stress, +12 Happiness',
        requireCash: 18,
        resolve: () => ({
          narrative:
            'One bite of warm, flaky pastry under the Art Deco shophouses feels like a mini teleport home—expensive, yet worth every cent today.',
          cashDelta: -18,
          energyDelta: 6,
          stressDelta: -10,
          happinessDelta: 12,
        }),
      },
      {
        id: 'settle_kaya_toast',
        label: 'Walk out and grab $3 kaya toast at the kopitiam instead',
        hint: '-$3 cash, +4 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'Smart budgeting, though the smell of fresh butter croissants lingers in your memory all morning.',
          cashDelta: -3,
          stressDelta: 4,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'eu_visiting_friends_chope',
    title: 'Explaining Tissue-Packet "Chope" Culture to Visiting Friends',
    category: 'Social',
    triggerOnce: true,
    allowedCharacters: ['european_expat'],
    description:
      'Your friends visiting from Europe sit straight down at a Maxwell hawker table with two tissue packets on it—just as a local auntie marches over holding two steaming bowls of fishball noodles!',
    weight: 9,
    choices: [
      {
        id: 'treat_auntie_lime_juice',
        label: 'Apologize warmly, move aside, and treat the auntie to $6 iced lime juices',
        hint: '-$6 cash, -4 Stress, +8 Happiness, +3 Reputation',
        requireCash: 6,
        requireHappiness: 35,
        resolve: () => ({
          narrative:
            'The auntie laughs and turns into an instant food tour guide, recommending the best chicken rice stall to your amazed European friends!',
          cashDelta: -6,
          stressDelta: -4,
          happinessDelta: 8,
          reputationDelta: 3,
        }),
      },
      {
        id: 'scramble_another_table',
        label: 'Awkwardly apologize and scramble for another table in the lunch rush',
        hint: '-6 Energy, +6 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'You spend twenty sweaty minutes circling the packed hawker centre while giving your friends a crash course on Singapore’s sacred tissue-packet law.',
          energyDelta: -6,
          stressDelta: 6,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'my_jb_loklok_payday',
    title: 'Payday Exchange-Rate High & JB Lok-Lok Invite',
    category: 'Social',
    triggerOnce: true,
    allowedCharacters: ['malaysian'],
    description:
      'Payday hits and the SGD-to-MYR exchange rate looks extra juicy on your banking app! Your Johor Bahru buddies text asking if you’re crossing the Causeway tonight for late-night Austin Heights lok-lok and a foot massage.',
    weight: 9,
    choices: [
      {
        id: 'cross_jb_loklok',
        label: 'Cross the Causeway for $22 worth of JB lok-lok & foot massage',
        hint: '-$22 cash, -1 AP, -10 Stress, +12 Happiness',
        requireCash: 22,
        requireTime: 1,
        resolve: () => ({
          narrative:
            'Crispy skewered lok-lok, iced teh peng, and a 60-minute reflexology session for a fraction of Singapore prices—pure bliss!',
          cashDelta: -22,
          timeDelta: -1,
          stressDelta: -10,
          happinessDelta: 12,
        }),
      },
      {
        id: 'stay_sg_save_cash',
        label: 'Skip the Causeway queue and stay in your Singapore room tonight',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'Your buddies spam the group chat with sizzling lok-lok photos while you stare at your instant noodles in quiet FOMO.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ph_lucky_plaza_balikbayan',
    title: 'Lucky Plaza Sunday Balikbayan Box Packing',
    category: 'Social',
    triggerOnce: true,
    allowedCharacters: ['filipino_service'],
    description:
      'Sunday afternoon at Lucky Plaza buzzes with laughter as your kababayan friends help you pack and tape up a giant balikbayan box filled with Milo tins, chocolates, and sneakers to ship home to the Philippines.',
    weight: 9,
    choices: [
      {
        id: 'ship_balikbayan_box',
        label: 'Pay $45 shipping to send the packed balikbayan box home today',
        hint: '-$45 cash, -1 AP, -10 Stress, +14 Happiness, +3 Reputation',
        requireCash: 45,
        requireTime: 1,
        resolve: () => ({
          narrative:
            'Watching the cargo counter seal your box—knowing your family’s faces when they open it next month—makes every tiring shift in Singapore worth it.',
          cashDelta: -45,
          timeDelta: -1,
          stressDelta: -10,
          happinessDelta: 14,
          reputationDelta: 3,
        }),
      },
      {
        id: 'delay_box_save_cash',
        label: 'Hold off on shipping this month to protect your cash buffer',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'You leave Lucky Plaza with your wallet intact, though a quiet wave of homesickness follows you back to the MRT.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'stu_utown_supper_run',
    title: '2:00 AM UTown Supper Run Before Finals',
    category: 'Social',
    triggerOnce: true,
    allowedCharacters: ['intl_student'],
    description:
      'You’re half-asleep cramming in a UTown study pod with exhausted coursemates when someone suddenly yells: "Brain fried already—who’s up for a 2 AM prata & teh tarik supper run?!"',
    weight: 9,
    choices: [
      {
        id: 'join_2am_supper',
        label: 'Join the 2 AM prata & teh tarik supper run ($12)',
        hint: '-$12 cash, -1 AP, +8 Energy, -10 Stress, +12 Happiness',
        requireCash: 12,
        requireTime: 1,
        resolve: () => ({
          narrative:
            'Crispy cheese prata and laughing over impossible exam questions under the 2 AM fluorescent lights—these are the university memories you’ll never forget.',
          cashDelta: -12,
          timeDelta: -1,
          energyDelta: 8,
          stressDelta: -10,
          happinessDelta: 12,
        }),
      },
      {
        id: 'stay_pod_grind',
        label: 'Stay behind in the quiet study pod and keep grinding past papers',
        hint: '-10 Energy, +6 Stress, +3 Skills',
        resolve: () => ({
          narrative:
            'You finish two full past-year papers alone in the icy aircon—exhausted, yet sharper than ever for finals.',
          energyDelta: -10,
          stressDelta: 6,
          skillsDelta: 3,
        }),
      },
    ],
  },
  {
    id: 'lg_ippt_gold_window',
    title: 'IPPT Window Closing: Chasing the Gold Award',
    category: 'Health',
    triggerOnce: true,
    allowedCharacters: ['local_grad'],
    description:
      'Your annual IPPT window closes this week! Standing on the floodlit stadium running track in your admin tee, it’s time to test your 2.4km run, push-ups, and sit-ups for the cash incentive.',
    weight: 9,
    choices: [
      {
        id: 'push_for_ippt_gold',
        label: 'Go all-out for IPPT Gold (Health ≥ 80 wins $300 Gold; otherwise $100 Pass)',
        hint: '-1 AP, -12 Energy; Health ≥ 80 earns +$300, +12 Happiness, -8 Stress, +3 Rep',
        requireTime: 1,
        requireEnergy: 12,
        requireHealth: 50,
        resolve: (state) => {
          if (state.stats.health >= 80) {
            return {
              narrative:
                'Sub-9:30 on the 2.4km and max reps on every station! You nail IPPT Gold and pocket a sweet $300 incentive!',
              narrativeZh:
                '2.4 公里跑进 9 分半、俯卧撑仰卧起坐全部拉满！你稳稳拿下体能金奖，喜提 $300 现金奖励！',
              timeDelta: -1,
              energyDelta: -12,
              cashDelta: 300,
              stressDelta: -8,
              happinessDelta: 12,
              reputationDelta: 3,
            };
          }
          return {
            narrative:
              'Your lungs burn on the final lap—just short of Gold, yet you still clear a solid Pass and collect $100!',
            narrativeZh:
              '最后一圈跑得肺快炸了——离金奖差了一口气，不过还是稳稳达标拿到了 $100 津贴！',
            timeDelta: -1,
            energyDelta: -12,
            cashDelta: 100,
            stressDelta: 4,
          };
        },
      },
      {
        id: 'cruise_minimum_pass',
        label: 'Pace yourself for a safe bare-minimum pass and head home early',
        hint: '-6 Energy, +4 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'Requirement cleared for the year, though you watch the Gold qualifiers celebrate with a tiny pang of envy.',
          energyDelta: -6,
          stressDelta: 4,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'my_bkt_lunch_debate',
    title: 'The Great Bak Kut Teh Debate at Office Lunch',
    category: 'Funny',
    triggerOnce: true,
    allowedCharacters: ['malaysian'],
    description:
      'During team lunch, your Singaporean colleagues swear peppery white Bak Kut Teh is the one true version—and every head at the table turns to you the moment you casually mention herbal Klang Bak Kut Teh!',
    weight: 9,
    choices: [
      {
        id: 'defend_klang_bkt',
        label: 'Passionately defend Klang herbal Bak Kut Teh with good humour',
        hint: '-4 Energy, -6 Stress, +10 Happiness, +3 Reputation',
        requireEnergy: 4,
        resolve: () => ({
          narrative:
            'Your playful foodie defence turns into a hilarious cross-Causeway food debate—by dessert, half the team is begging you to organize a JB food trip!',
          energyDelta: -4,
          stressDelta: -6,
          happinessDelta: 10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'smile_diplomatically',
        label: 'Smile diplomatically and quietly finish your soup',
        hint: '+4 Stress, -3 Happiness',
        resolve: () => ({
          narrative:
            'You keep the peace at the lunch table, though your Malaysian foodie pride silently sheds a single tear.',
          stressDelta: 4,
          happinessDelta: -3,
        }),
      },
    ],
  },
  {
    id: 'my_coach_ticket_surge',
    title: 'Long-Weekend Express Coach Ticket Price Surge',
    category: 'Financial',
    isNegative: true,
    triggerOnce: true,
    allowedCharacters: ['malaysian'],
    description:
      'Long-weekend express bus tickets back to KL, Ipoh, and Penang just tripled overnight—and your family group chat is lighting up asking if you’re coming home!',
    weight: 9,
    choices: [
      {
        id: 'book_surge_coach',
        label: 'Bite the bullet and book the $65 express coach ticket anyway',
        hint: '-$65 cash, -10 Stress, +14 Happiness',
        requireCash: 65,
        resolve: () => ({
          narrative:
            'Your wallet winces at the surge fare, yet the thought of home-cooked dinner and seeing your family makes it worth every dollar.',
          cashDelta: -65,
          stressDelta: -10,
          happinessDelta: 14,
        }),
      },
      {
        id: 'stay_sg_video_call',
        label: 'Stay in Singapore over the long weekend and video-call home instead',
        hint: '+8 Stress, -8 Happiness',
        resolve: () => ({
          narrative:
            'You save $65, though spending a quiet long weekend alone in your room while everyone else heads home hits harder than expected.',
          stressDelta: 8,
          happinessDelta: -8,
        }),
      },
    ],
  },
  {
    id: 'lg_sunday_family_interrogation',
    title: 'Sunday Family Dinner: Relatives’ "When BTO?" Interrogation',
    category: 'Funny',
    triggerOnce: true,
    allowedCharacters: ['local_grad'],
    description:
      'You head back to your parents’ HDB for Sunday dinner and your relatives immediately fire the classic Singaporean triple-combo: "Starting pay how much? Got partner already? When applying for BTO?"',
    weight: 9,
    choices: [
      {
        id: 'deflect_with_charm',
        label: 'Deflect smoothly with jokes and keep refilling everyone’s tea',
        hint: '-6 Energy, -6 Stress, +10 Happiness, +3 Reputation',
        requireEnergy: 6,
        resolve: () => ({
          narrative:
            'You turn the interrogation into laughter and compliment your auntie’s braised pork—leaving with two full containers of leftovers and total family approval!',
          energyDelta: -6,
          stressDelta: -6,
          happinessDelta: 10,
          reputationDelta: 3,
        }),
      },
      {
        id: 'hide_wash_dishes',
        label: 'Volunteer to wash all the dishes in the kitchen to escape the questions',
        hint: '-4 Energy, +6 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'You scrub twenty plates in silence while your auntie’s voice still echoes through the kitchen doorway asking about your cousin’s promotion.',
          energyDelta: -4,
          stressDelta: 6,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'lg_bto_ballot_sms_day',
    title: 'HDB BTO Ballot Result SMS Day',
    category: 'Housing',
    triggerOnce: true,
    allowedCharacters: ['local_grad'],
    description:
      'Your phone suddenly buzzes with the official HDB BTO ballot result SMS—your heart pounds as you stare at the notification before tapping to reveal your queue number!',
    weight: 9,
    choices: [
      {
        id: 'open_bto_sms',
        label: 'Take a deep breath and open the BTO ballot result SMS',
        hint: '50% Good queue number (+14 Happiness, -10 Stress) or 50% Beyond flat supply (+8 Stress, -6 Happiness)',
        resolve: () => {
          if (Math.random() < 0.5) {
            return {
              narrative:
                'QUEUE NUMBER WITHIN FLAT SUPPLY! You jump out of your chair—after months of crossing your fingers, you actually scored a solid BTO ballot!',
              narrativeZh:
                '排号在房源配额内！你激动得直接从椅子上跳了起来——盼了这么久，终于抽中了一手好签！',
              happinessDelta: 14,
              stressDelta: -10,
            };
          }
          return {
            narrative:
              '"Your queue number exceeds the flat supply." Classic Singapore BTO heartbreak—time to sigh and try again at the next launch.',
            narrativeZh:
              '“您的排号超出本轮房源供应。”经典的新加坡预购组屋心碎瞬间——叹口气，只能等下一轮再战了。',
            stressDelta: 8,
            happinessDelta: -6,
          };
        },
      },
    ],
  },
  {
    id: 'ph_ecp_sunday_picnic',
    title: 'East Coast Park Sunday Picnic & Guitar Sing-Along',
    category: 'Social',
    triggerOnce: true,
    allowedCharacters: ['filipino_service'],
    description:
      'Your kababayan circle invites you to a breezy Sunday afternoon picnic on the shady grass at East Coast Park—homemade adobo, crispy lumpia, iced calamansi, and acoustic OPM sing-alongs by the sea!',
    weight: 9,
    choices: [
      {
        id: 'join_ecp_picnic',
        label: 'Bring $12 of cold drinks and spend the afternoon singing & laughing',
        hint: '-$12 cash, -2 AP, -12 Stress, +14 Happiness, +3 Reputation',
        requireCash: 12,
        requireTime: 2,
        requireHappiness: 35,
        resolve: () => ({
          narrative:
            'Sea breeze, warm adobo, and acoustic harmonies under the casuarina trees—for a whole afternoon, Singapore feels just like Sunday back home.',
          cashDelta: -12,
          timeDelta: -2,
          stressDelta: -12,
          happinessDelta: 14,
          reputationDelta: 3,
        }),
      },
      {
        id: 'skip_ecp_picnic',
        label: 'Skip the picnic and stay in your room to save time & cash',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'Watching your friends’ sunny seaside sing-along videos on social media makes your quiet room feel extra small tonight.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'ph_manila_family_video_call',
    title: 'Surprise Family Video Call from Manila',
    category: 'Social',
    triggerOnce: true,
    allowedCharacters: ['filipino_service'],
    description:
      'Right after a long, exhausting shift, your phone rings—your whole family back in the Philippines is crowded around a tiny cake on screen, waving and cheering over spotty Wi-Fi!',
    weight: 9,
    choices: [
      {
        id: 'stay_on_family_call',
        label: 'Stay on the video call for an hour laughing & catching up with everyone',
        hint: '-1 AP, +6 Energy, -12 Stress, +16 Happiness',
        requireTime: 1,
        resolve: () => ({
          narrative:
            'Seeing your mom’s proud smile and hearing your nieces giggle through the speaker recharges your soul more than any nap ever could.',
          timeDelta: -1,
          energyDelta: 6,
          stressDelta: -12,
          happinessDelta: 16,
        }),
      },
      {
        id: 'wave_briefly_call_later',
        label: 'Wave briefly and promise to call back properly on Sunday',
        hint: '+6 Stress, -6 Happiness',
        resolve: () => ({
          narrative:
            'You hang up after two minutes to finish your chores, feeling a heavy pang of homesickness in the quiet room.',
          stressDelta: 6,
          happinessDelta: -6,
        }),
      },
    ],
  },
  {
    id: 'in_supervisor_filter_coffee',
    title: '4 PM Filter Coffee Career Talk with Senior Lead',
    category: 'Career',
    triggerOnce: true,
    requireEmployed: true,
    requireJobCategories: ['software_developer', 'it_support'],
    description:
      'After a tough sprint demo at Changi Business Park, your respected Indian lady senior engineering manager, Priya, invites you downstairs for hot South Indian filter coffee in brass tumblers—and shares candid advice on EP renewals, tech visibility, and getting promoted in Singapore.',
    weight: 9,
    choices: [
      {
        id: 'join_filter_coffee_talk',
        label: 'Treat Priya to $15 filter coffee & snacks for a deep 2-hour career talk',
        hint: '-$15 cash, -2 AP, -12 Energy, -10 Stress, +10 Happiness, +3 Reputation, +2 Skills',
        requireCash: 15,
        requireTime: 2,
        requireEnergy: 12,
        resolve: () => ({
          narrative:
            'Over frothy filter coffee and crisp vadas, Priya maps out exactly how senior architects earn executive visibility in Singapore—you walk back upstairs feeling mentored and crystal clear.',
          cashDelta: -15,
          timeDelta: -2,
          energyDelta: -12,
          stressDelta: -10,
          happinessDelta: 10,
          reputationDelta: 3,
          skillsDelta: 2,
        }),
      },
      {
        id: 'decline_back_to_tickets',
        label: 'Politely decline to save your time & clear urgent backlog tickets',
        hint: '+$35 spot bonus, +1 Skill, +6 Stress, -4 Happiness',
        resolve: () => ({
          narrative:
            'You stay at your desk, knock out two urgent tickets for a quick $35 spot bonus, and save your afternoon—though you wonder what insider career advice you missed downstairs.',
          cashDelta: 35,
          skillsDelta: 1,
          stressDelta: 6,
          happinessDelta: -4,
        }),
      },
    ],
  },
  {
    id: 'ev_job_it_priya_war_room_biryani',
    title: 'Midnight Release War Room & Supervisor’s Tekka Biryani',
    category: 'Career',
    triggerOnce: true,
    requireEmployed: true,
    requireJobCategories: ['software_developer', 'it_support'],
    description:
      'A Friday regional production release drags past 9 PM. Instead of panicking, your unflappable Indian lady senior tech lead, Priya, calmly shields the squad from angry stakeholders—and orders steaming Dum Biryani from Little India for the entire war room!',
    weight: 8,
    choices: [
      {
        id: 'eat_biryani_ship_release',
        label: 'Dig into the biryani & push the final hotfix with Priya’s squad',
        hint: '-1 AP, -8 Energy, +$120 OT bonus, +3 Skills, +4 Reputation, +8 Happiness',
        requireTime: 1,
        requireEnergy: 8,
        maxStress: 75,
        resolve: () => ({
          narrative:
            'Fuelled by aromatic Dum Biryani and Priya’s calm leadership, the deployment turns green at 11:30 PM—and she personally signs off your $120 overtime bonus!',
          timeDelta: -1,
          energyDelta: -8,
          cashDelta: 120,
          skillsDelta: 3,
          reputationDelta: 4,
          happinessDelta: 8,
        }),
      },
      {
        id: 'handoff_go_home_early',
        label: 'Hand off your deployment checklist and head home before last MRT',
        hint: '-4 Stress, -2 Reputation',
        resolve: () => ({
          narrative:
            'Priya nods understandingly as you pack up, though you hear the next morning that the late-night crew became legends with the VP.',
          stressDelta: -4,
          reputationDelta: -2,
        }),
      },
    ],
  },
  {
    id: 'stu_library_seat_wars',
    title: 'Reading Week Library Seat "Hunger Games"',
    category: 'Funny',
    triggerOnce: true,
    allowedCharacters: ['intl_student'],
    description:
      'It’s Reading Week at Central Library—every study desk is mysteriously "choped" with empty pencil cases, water bottles, and hoodies. The only unclaimed power outlet sits directly beneath a freezing 16°C aircon vent!',
    weight: 9,
    choices: [
      {
        id: 'brave_arctic_library_vent',
        label: 'Zip up your jacket and brave the 16°C vent for a deep study sprint',
        hint: '-1 AP, -12 Energy, +4 Skills, -4 Stress (Need Health ≥ 50)',
        requireHealth: 50,
        requireEnergy: 12,
        requireTime: 1,
        resolve: () => ({
          narrative:
            'Your fingers are numb, but with zero distractions and a dedicated power socket you crush three full chapters of revision!',
          timeDelta: -1,
          energyDelta: -12,
          skillsDelta: 4,
          stressDelta: -4,
        }),
      },
      {
        id: 'retreat_clementi_kopitiam',
        label: 'Give up the seat war and study at a noisy Clementi coffeeshop instead',
        hint: '-$4 cash, +1 Skill, +4 Stress',
        resolve: () => ({
          narrative:
            'Between clattering kopi cups and loud uncles, you barely squeeze in one chapter—at least you’re warm.',
          cashDelta: -4,
          skillsDelta: 1,
          stressDelta: 4,
        }),
      },
    ],
  },
  {
    id: 'stu_midterm_exam',
    title: 'Mid-Term Exam Hall: The Bell Curve Reckoning',
    category: 'Career',
    triggerOnce: true,
    allowedCharacters: ['intl_student'],
    minDay: 20,
    maxDay: 20,
    description:
      'It’s Mid-Term Exam morning inside the cavernous university multi-purpose sports hall—hundreds of silent desks, an invigilator pacing the aisles, and a merciless Singapore university bell curve waiting on your paper.',
    weight: 0,
    choices: [
      {
        id: 'ace_midterm_exam',
        label: 'Stay sharp and crush the 2-hour mid-term paper with full preparation',
        hint: '-2 AP, -14 Energy, +4 Skills, +4 Reputation, +10 Happiness, -8 Stress (Need Skills ≥ 70)',
        requireSkills: 70,
        requireEnergy: 14,
        requireTime: 2,
        resolve: () => ({
          narrative:
            'Every lecture note clicks into place—you finish with ten minutes to spare and walk out of the exam hall beaming above the bell curve!',
          timeDelta: -2,
          energyDelta: -14,
          skillsDelta: 4,
          reputationDelta: 4,
          happinessDelta: 10,
          stressDelta: -8,
        }),
      },
      {
        id: 'cram_and_survive_midterm',
        label: 'Do a frantic last-minute past-year paper cram and scrape through',
        hint: '-10 Energy, +12 Stress, -6 Happiness, +1 Skill',
        resolve: () => ({
          narrative:
            'You survive the 2-hour blur of half-remembered formulas and walk out exhausted—thank goodness the pass mark is curved.',
          energyDelta: -10,
          stressDelta: 12,
          happinessDelta: -6,
          skillsDelta: 1,
        }),
      },
    ],
  },
  {
    id: 'stu_midterm_attendance_audit',
    title: 'Mid-Term ICA Attendance Audit: Clearance Counter',
    category: 'Career',
    triggerOnce: true,
    allowedCharacters: ['intl_student'],
    minDay: 20,
    maxDay: 20,
    description:
      'At the Student Services counter, the registrar officer pulls up your mid-term ICA attendance log to verify whether you met the mandatory class attendance threshold.',
    weight: 0,
    choices: [
      {
        id: 'verify_attendance_audit',
        label: 'Submit attendance record for ICA verification',
        hint: 'Pass if attendance meets requirement; otherwise Student Pass is revoked',
        resolve: ({ studentClassesAttended }) => {
          if ((studentClassesAttended ?? 0) >= 10) {
            return {
              narrative:
                'Stamp inked! Your attendance meets ICA compliance—the registrar hands back your green Student Pass with a reassuring smile.',
              narrativeZh:
                '红章落下！你的出勤率完全符合移民局规定，教务老师微笑着把学生准证递还给你。',
              happinessDelta: 5,
              stressDelta: -5,
              reputationDelta: 2,
            };
          }
          return {
            narrative:
              'Your attendance fell short of the mandatory ICA requirement. The university submits the compliance report and your Student Pass is revoked.',
            narrativeZh:
              '你的出勤记录未达移民局最低要求，校方按规定上报，你的学生准证被正式吊销。',
            triggerStudentPassRevoked: true,
          };
        },
      },
    ],
  },
  {
    id: 'ev_trap_hawker_mynah',
    title: 'Hawker Centre Mynah Bird Ambush',
    category: 'Funny',
    isNegative: true,
    triggerOnce: true,
    description:
      'You turn away for two seconds to grab chili sauce at the hawker centre—and a fearless Singapore mynah swoops straight onto your table, eyeing your freshly bought chicken rice!',
    weight: 8,
    choices: [
      {
        id: 'defend_hawker_tray',
        label: 'Lunge back to defend your chicken rice tray',
        hint: '',
        resolve: (state) => {
          if (state.stats.energy >= 90 && state.stats.stress <= 20) {
            return {
              narrative:
                'Cat-like reflexes! You snap your tray out of harm’s way just in time—the startled mynah flutters off empty-beaked while the uncle at the next table gives you an approving nod.',
              narrativeZh:
                '反应神速！你一把端起托盘护住鸡饭，八哥扑了个空灰溜溜飞走，隔壁桌阿叔冲你竖起大拇指！',
              happinessDelta: 6,
              stressDelta: -4,
            };
          }
          const loss = Math.min(state.cash, 8);
          return {
            narrative:
              'Too slow! The mynah grabs a prime slice of chicken, knocks over your kopi-O, and struts away victorious. You have to buy a replacement lunch while everyone watches.',
            narrativeZh:
              '慢了一步！八哥叼走一大块鸡肉还顺脚打翻了你的冰咖啡，大摇大摆飞走。你只好顶着周围目光重新买一份午饭。',
            cashDelta: -loss,
            energyDelta: -8,
            stressDelta: 12,
            happinessDelta: -10,
          };
        },
      },
    ],
  },
  {
    id: 'ev_trap_mrt_door_snag',
    title: 'MRT Closing-Door Sprint & Bag Snag',
    category: 'Funny',
    isNegative: true,
    triggerOnce: true,
    description:
      'The MRT chime blares "Doors are closing!" You make a heroic last-second dash onto the train—only for your bag strap to get wedged tightly in the rubber door seal as the entire peak-hour cabin stares in dead silence.',
    weight: 8,
    choices: [
      {
        id: 'yank_bag_free',
        label: 'Yank the strap free and pretend nothing happened',
        hint: '',
        resolve: (state) => {
          if (state.stats.energy >= 90 && state.stats.stress <= 20) {
            return {
              narrative:
                'With one calm, effortless tug you slip the strap free before the train even moves—not a single eyebrow raised.',
              narrativeZh:
                '你面不改色顺势一抽，列车还没启动就把背包带稳稳抽了出来，丝毫不见慌乱！',
              happinessDelta: 6,
              stressDelta: -4,
            };
          }
          return {
            narrative:
              'The strap refuses to budge! You wrestle it awkwardly for three agonizing stops while half the carriage films you on their phones.',
            narrativeZh:
              '背包带死死卡住！你满头大汗硬生生拽了整整三站，全车厢低头族齐刷刷抬头行注目礼，社死到脚趾抠地。',
            energyDelta: -8,
            stressDelta: 14,
            happinessDelta: -10,
            reputationDelta: -4,
          };
        },
      },
    ],
  },
  {
    id: 'ev_trap_mall_massage_chair',
    title: 'Mall Atrium "Free 5-Min Massage Chair" Hard-Sell',
    category: 'Social',
    isNegative: true,
    triggerOnce: true,
    description:
      'Your legs are aching at a heartland mall atrium, so you sit in a "Free 5-Minute Demo" massage chair. The moment the rollers start, two hyper-enthusiastic salespeople flank you with a $3,888 installment brochure.',
    weight: 8,
    choices: [
      {
        id: 'escape_massage_chair',
        label: 'Try to wriggle out of the demo politely',
        hint: '',
        resolve: (state) => {
          const rep = state.effectiveReputation ?? state.stats.reputation;
          if (rep > 100) {
            return {
              narrative:
                'The supervisor recognizes your name from local community circles, waves the salespeople back immediately, and hands you a complimentary neck-pillow voucher instead.',
              narrativeZh:
                '主管一眼认出你是社区里的知名人物，立刻示意销售退下，还客气地送了你一张免费颈枕礼券。',
              happinessDelta: 6,
              stressDelta: -5,
            };
          }
          return {
            narrative:
              'You’re pinned in the reclining chair for 35 minutes enduring relentless "today-only manager discount" pitches before finally escaping, mentally drained.',
            narrativeZh:
              '你被死死按在后仰按摩椅里听了整整 35 分钟“今天最后一天经理特批价”连环轰炸，好不容易脱身时整个人都被掏空了。',
            energyDelta: -10,
            stressDelta: 15,
            happinessDelta: -10,
          };
        },
      },
    ],
  },
  {
    id: 'ev_trap_bus_tapout_fail',
    title: 'Double-Decker Bus Tap-Out Fail & Forgotten Umbrella',
    category: 'Funny',
    isNegative: true,
    triggerOnce: true,
    description:
      'You hurry down the stairs of a double-decker bus and tap your card on the way out—only to hear a weird error beep as the bus pulls away, right when you realize your umbrella is still on the upper deck!',
    weight: 8,
    choices: [
      {
        id: 'accept_bus_loss',
        label: 'Chase the bus or accept the max-fare hit',
        hint: '',
        resolve: (state) => {
          if (state.stats.energy >= 90 && state.stats.happiness >= 85) {
            return {
              narrative:
                'The traffic light turns red 30 metres ahead! You sprint up, the friendly bus captain opens the door, you grab your umbrella, and properly tap out with a grin.',
              narrativeZh:
                '前方三十米刚好红灯！你百米冲刺追上巴士，好心的车长重新开门让你拿回雨伞并补刷下车卡，虚惊一场！',
              happinessDelta: 6,
              stressDelta: -4,
            };
          }
          const loss = Math.min(state.cash, 12);
          return {
            narrative:
              'The bus vanishes into the green light. SimplyGo bills you the maximum route fare and you have to buy a replacement umbrella on the spot.',
            narrativeZh:
              '巴士一溜烟驶过绿灯。车资被按全程最高价扣款，你还得原地花钱买把新雨伞，血亏！',
            cashDelta: -loss,
            energyDelta: -8,
            stressDelta: 12,
            happinessDelta: -10,
          };
        },
      },
    ],
  },
];
