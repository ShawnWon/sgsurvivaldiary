import type { CharacterId, DifficultyId, EndingId, HousingTierId, LocationId, MealTier, MobilePlanTier, TransportTier } from '../types/game';

export const DIFFICULTIES_ZH: Record<DifficultyId, { label: string; tagline: string }> = {
  easy: {
    label: '简单（软着陆）',
    tagline: '初始存款更宽裕，利息温和，日常账单压力更小。',
  },
  normal: {
    label: '普通（真实新加坡）',
    tagline: '按角色默认存款与债务起步，收支平衡，体验真实新加坡生活成本。',
  },
  hard: {
    label: '困难（草根硬扛）',
    tagline: '现金紧张、债务更重、物价上涨、突发状况更具挑战。',
  },
};

export const CHARACTERS_ZH: Record<
  CharacterId,
  {
    title: string;
    subtitle: string;
    defaultName: string;
    passType: string;
    strengths: string[];
    challenges: string[];
    backstory: string;
    passRulesNote: string;
  }
> = {
  malaysian: {
    title: '马来西亚赴新打拼者',
    subtitle: '背着双肩包跨过柔佛长堤，怀抱落地生根的希望',
    defaultName: '伟杰',
    passType: '工作准证 / S 准证',
    strengths: [
      '熟悉本地咖啡店文化与南洋生活习惯（声望开局较高）',
      '经兀兰关口返乡探亲成本低，能大幅缓解压力并恢复心情',
      '零售、餐饮、行政与服务业岗位选择面广',
    ],
    challenges: [
      '中层 S 准证岗位与配额竞争激烈',
      '初始储蓄一般，且背负跨国安家债务',
    ],
    backstory:
      '清晨六点挤上越堤巴士时，你带着两箱行李和对更好生活的承诺来到新加坡。一切看似熟悉，物价却足足翻了三倍。',
    passRulesNote: '持有工作准证 / S 准证，可合法受雇于服务、物流、零售与办公室岗位。',
  },
  indian_it: {
    title: '印度 IT 工程师',
    subtitle: '技术功底扎实，背负不轻的赴新安家贷款',
    defaultName: '阿俊',
    passType: '就业准证 (EP)',
    strengths: [
      '初始技术技能高达 62，开局即可冲击高薪 IT 与软件开发岗位',
      '开局即入住独立小单间，不必挤在多人上下铺',
      '在小印度社区拥有便利的平价餐饮与生活支持',
    ],
    challenges: [
      '房租起点较高，且赴新安家债务达 3,400 新元',
      '初期本地人脉圈较小，需要时间建立职场推荐关系',
    ],
    backstory:
      '在老家修完无数企业级系统后，你拿到了新加坡就业准证面试机会。当务之急是在下一个交租日前站稳脚跟。',
    passRulesNote: '就业准证持有人可申请科技、企业与专业白领岗位；兼职私活受准证限制，仅可从事合规工作与个人物品转卖。',
  },
  filipino_service: {
    title: '菲律宾服务业专员',
    subtitle: '经验丰富的待客好手，肩负全家人的寄望',
    defaultName: '克拉丽莎',
    passType: 'S 准证（酒店与服务）',
    strengths: [
      '专业待客经验带来出色职业口碑（初始声望 50，社交亲和力强）',
      '与同事和邻里建立信任的速度更快',
      '在餐饮、零售与客服领域适应力极强',
    ],
    challenges: [
      '每天需预留 25 新元家庭汇款目标，现金流较为吃紧',
      '初始现金仅 1,700 新元，抗风险缓冲较薄',
    ],
    backstory:
      '飞往樟宜机场前，全家人为你举办了温暖的送别晚餐。每个周末寄回家的汇款都至关重要——同时你也要确保自己吃得上一碗鸡饭、搭得起地铁。',
    passRulesNote: 'S 准证服务业路径：可合法从事餐饮、零售、客服、行政与物流岗位。',
  },
  intl_student: {
    title: '国际留学生',
    subtitle: '在学费压力、课程作业与兼职时长限制间寻找平衡',
    defaultName: '林轩',
    passType: '学生准证（每周限16小时）',
    strengths: [
      '在金文泰校园周边学习提升技能更快、成本更低',
      '精力充沛（92），适合数字创意与灵活微项目',
      '擅长低买高卖二手学生用品及开展合规线上小项目',
    ],
    challenges: [
      '受限于学生准证法规，每5天周期内正规兼职不得超过16小时',
      '学费分期与住宿开销持续带来现金流压力',
    ],
    backstory:
      '收到大学录取通知书曾像一张金色门票——直到你把宿舍费和教材账单换算成新元。现在只能一边认真读书，一边聪明搞钱。',
    passRulesNote: '遵守学生准证规定：正规兼职每5天周期上限为3个班次（约16小时），创意自由职业与个人交易不受此限。',
  },
  european_expat: {
    title: '年轻欧洲外派青年',
    subtitle: '手握较高启动资金，也要面对高生活门槛与文化磨合',
    defaultName: '埃琳娜',
    passType: '就业准证 / 创业准证',
    strengths: [
      '拥有全场最高的 3,200 新元启动资金，利于批发倒卖与创业',
      '开局入住带冷气的精装组屋房间',
      '可直接角逐金融区营销、科技与线上创业项目',
    ],
    challenges: [
      '每日 48 新元的高起点房租，一旦待业会迅速失血',
      '初来乍到对邻里小贩文化不熟，前期容易花冤枉钱',
    ],
    backstory:
      '你带着创业梦想、一笔搬迁贷款以及“15新元牛油果吐司只是暂时的”乐观心态飞抵狮城。很快，新加坡的房租账单会给你上一课。',
    passRulesNote: '就业 / 创业准证路径：可从事企业白领、科技、营销及注册线上电商创业工作。',
  },
  local_grad: {
    title: '本地应届毕业生',
    subtitle: '拎包搬出父母组屋，揣着文凭、学贷与自尊心独立闯荡',
    defaultName: '瑞恩',
    passType: '新加坡公民',
    strengths: [
      '零工作准证限制——全岛所有正式职位与副业均可应聘',
      '熟门熟路的本地人脉与沟通口碑（开局 52 点声望）',
      '大专或大学实习打下的扎实技能基础（开局 52 点技能）',
    ],
    challenges: [
      '第一次离开父母羽翼，独自承担全额市场房租与水电账单',
      '开局现金仅 1,600 新元，还背着 2,400 新元助学贷款',
    ],
    backstory:
      '在淡滨尼父母组屋住了二十多年后，你收拾好行李箱搬了出来，立誓自己交房租、还清学贷，在狮城真正独立站稳脚跟。',
    passRulesNote: '新加坡公民身份：无准证行业或工时限制，可自由角逐全岛各类职业与创业项目。',
  },
  myanmar_exile: {
    title: '流亡流行歌手与社运人士',
    subtitle: '昔日仰光舞台的聚光灯主角，如今在狮城合租床位从零重启',
    defaultName: '觉敏',
    passType: '工作准证 / S 准证',
    strengths: [
      '自带舞台魅力与社运声望，开局即拥有 44 点声誉与出色沟通力',
      '极强的逆境韧性与适应力，习惯在高压下稳住阵脚',
      '柏龄广场与牛车水一带有着忠实歌迷与同乡互助圈',
    ],
    challenges: [
      '全场最低开局现金（1,350 新元），且每日需向国内寄回 15 新元',
      '开局压力值较高（34），背负 2,900 新元紧急避险借款，昔日光环抵不了狮城房租',
    ],
    backstory:
      '你曾是仰光家喻户晓的流行歌手，因公开声援民主抗争而被迫连夜流亡，只背着一把旧吉他和一只随身包飞抵新加坡。如今拿着普通准证在狮城从头打拼，白天做着基层轮班，暗中继续寄钱回乡支持家人与同伴。',
    passRulesNote: '工作准证 / S 准证路径：可应聘餐饮、零售、物流、行政、客服及技术支持等职位。',
  },
};

export const LOCATIONS_ZH: Record<
  LocationId,
  {
    name: string;
    tagline: string;
    description: string;
    actions: Record<string, { label: string; description: string }>;
  }
> = {
  jurong_east: {
    name: '裕廊东',
    tagline: '工业仓储重镇、大型商场与实惠邻里美食',
    description: '西部最繁忙的换乘枢纽，仓库临时工、工厂清货尾货与廉价杂菜饭并存。',
    actions: {
      je_hawker: {
        label: '吃 3.5 新元经济杂菜饭',
        description: '裕廊东中心后巷分量十足的邻里杂菜饭摊。',
      },
      je_warehouse_temp: {
        label: '打卡新加坡科学园体验测试',
        description: '走进科学园标志性的设计师木构玻璃穹顶建筑，参加一场现结现金的用户体验测试。',
      },
    },
  },
  woodlands: {
    name: '兀兰',
    tagline: '柔佛长堤门户、跨境好货与安静组屋区',
    description: '紧邻马新关卡。各类进口零食低价涌入，通勤族天天在这里交流省钱秘籍。',
    actions: {
      wd_causeway_trip: {
        label: '快速越堤去新山逛一圈',
        description: '过长堤吃顿平价宵夜、探望亲友并大幅减压。',
      },
      wd_kopitiam: {
        label: '在长堤坊喝杯冰咖啡',
        description: '歇脚顺便和跨境通勤的老手聊聊天。',
      },
    },
  },
  clementi: {
    name: '金文泰',
    tagline: '大学城商圈、学生合租房与二手宝藏',
    description: '邻近多所高校，毕业离校季总有学生低价甩卖折叠自行车、电脑和电器。',
    actions: {
      cl_study_hub: {
        label: '去校园图书馆自习充电',
        description: '免费冷气与安静环境，高效提升职业技能。',
      },
      cl_supper: {
        label: '448 小贩中心吃鸡饭',
        description: '金文泰经典平价美食，最抚凡人心。',
      },
    },
  },
  little_india: {
    name: '小印度',
    tagline: '24小时慕斯达法平价百货、热心社区与汇款街',
    description: '从凌晨两点的充电器到平价高压锅，这里是新移民最可靠的平价补给站。',
    actions: {
      li_remit_clinic: {
        label: '平价社区诊所看病拿药',
        description: '收费合理的全科诊所，快速恢复身体健康。',
      },
      li_teh_tarik: {
        label: '竹脚市场拉茶配印度煎饼',
        description: '不到5新元就能享受酥脆煎饼与香浓拉茶。',
      },
    },
  },
  bugis: {
    name: '武吉士',
    tagline: '街头潮牌、文艺咖啡巷与活跃零售市场',
    description: '武吉士街小摊、独立工作室与国家图书馆交汇处，潮流配饰和潮玩流转极快。',
    actions: {
      bg_library: {
        label: '国家图书馆参加技能工作坊',
        description: '维多利亚街晚间数字技能公开课，充实履历。',
      },
      bg_street_stroll: {
        label: '哈芝巷散心逛街',
        description: '在涂鸦墙与街头音乐间喘口气——饮料偏贵但很解压。',
      },
    },
  },
  orchard: {
    name: '乌节路',
    tagline: '旗舰奢侈品商圈、精致职场气场与高价咖啡',
    description: '冷气十足的购物天堂。时尚品与电子设备在这里卖出高价，但午餐也贵得吓人。',
    actions: {
      or_cafe: {
        label: '喝杯手作冰抹茶歇脚',
        description: '一杯 9.5 新元，发朋友圈很有面子，还莫名提升自信。',
      },
      or_brand_showcase: {
        label: '橱窗考察消费风向',
        description: '免费观察高端商圈当下最热卖的商品趋势。',
      },
    },
  },
  chinatown: {
    name: '牛车水',
    tagline: '传统老字号、滋补药材与传奇熟食中心',
    description: '汇集老牌商号、汇款中心与米其林级平价小贩摊位，四块钱依然能吃得体面。',
    actions: {
      ct_temple: {
        label: '佛牙寺静心祈福片刻',
        description: '暂时远离城市喧嚣，免费平复焦虑心情。',
      },
      ct_hawker: {
        label: '牛车水大厦大饱口福',
        description: '经典油鸡面配甘蔗汁，能量瞬间回满。',
      },
    },
  },
  raffles_place: {
    name: '莱佛士坊',
    tagline: '金融中心摩天楼、工牌白领圈与职场跃迁',
    description: '新加坡金融心脏。高薪岗位云集、考核严苛、14新元的轻食沙拉以及无数社交局。',
    actions: {
      rp_networking: {
        label: '参加驳船码头下班社交酒会',
        description: '结识金融区猎头与创业者，拓展职场声望。',
      },
      rp_mom_centre: {
        label: '访问职业与准证咨询中心',
        description: '了解正规劳动合约权益与准证政策。',
      },
    },
  },
  marina_bay: {
    name: '滨海湾',
    tagline: '天际线夜景、高端峰会与昂贵的梦想',
    description: '璀璨高楼与海滨步道。消费翻倍，但数字服务与限量收藏品在这里极受青睐。',
    actions: {
      mb_promenade: {
        label: '滨海堤坝夜跑吹海风',
        description: '免费的天际线海风，提醒自己当初为何出发。',
      },
      mb_summit: {
        label: '科技与创投路演之夜',
        description: '接触创始人和投资人，提升技能与人脉声望。',
      },
    },
  },
  paya_lebar: {
    name: '巴耶利峇',
    tagline: '东部商业十字路口、中小企业办公楼与社区聚会',
    description: '快速崛起的新兴商圈，写字楼白领、汇款门店与周末同乡聚会热闹非凡。',
    actions: {
      pl_remit_cafe: {
        label: '商圈咖啡聚会叙旧',
        description: '和同在异乡打拼的朋友一起吃咖椰吐司聊近况。',
      },
      pl_cowork: {
        label: '共享办公日票冲刺',
        description: '高速网络配免费黑咖啡，集中打磨作品集或网店。',
      },
    },
  },
  geylang: {
    name: '芽笼',
    tagline: '平价单间、五金小店与传奇深夜宵夜',
    description: '市井烟火气最浓的平价生存地。二手家具、五金工具与凌晨田鸡粥支撑着无数打工人。',
    actions: {
      gy_supper: {
        label: '深夜点心与砂锅田鸡粥',
        description: '芽笼招牌宵夜，瞬间恢复精力和好心情。',
      },
      gy_fleamarket: {
        label: '逛巷弄二手跳蚤摊',
        description: '练就一双挑货火眼金睛，顺便提升实战技能。',
      },
    },
  },
  tampines: {
    name: '淡滨尼',
    tagline: '东部成熟大市镇、邻里商铺与宜居生活',
    description: '功能齐全的东部区域中心，零售消费稳定、公园整洁，适合过踏实的邻里日子。',
    actions: {
      tm_hub: {
        label: '淡滨尼天地跑步游泳',
        description: '公共体育中心低价健身，强身又解压。',
      },
      tm_clinic: {
        label: '综合诊疗所挂号体检',
        description: '排队久一点但药费很便宜，稳步恢复健康。',
      },
    },
  },
};

export const ITEMS_ZH: Record<string, { name: string; description: string }> = {
  phone_accessories: { name: '手机壳与氮化镓快充头', description: '体积小、周转快的充电线、钢化膜与快充配件。' },
  imported_snacks: { name: '进口网红手工零食', description: '咸蛋黄鱼皮、特色曲奇与跨境爆款零食礼盒。' },
  fashion_accessories: { name: '街头潮牌与时尚配饰', description: '从武吉士淘来的帆布包、墨镜和潮帽，市区很好卖。' },
  health_supplements: { name: '传统草本滋补品与维他命', description: '深受加班白领欢迎的养生冲剂与保健套装。' },
  collectibles: { name: '限量盲盒与潮流周边', description: '价格随商圈热度剧烈波动的高弹性收藏品。' },
  household_appliances: { name: '迷你家用小电器', description: '适合狭小租屋的空气炸锅、电水壶与除湿机。' },
  bicycles: { name: '二手折叠自行车', description: '占用较多储物空间，但外卖骑手和骑行族很抢手。' },
  used_furniture: { name: '翻新平板拆装家具', description: '书桌与置物架——比较占房间空间，利润率稳定。' },
  secondhand_electronics: { name: '二手翻新笔记本与平板', description: '单价高、跨区差价可观的数码设备。' },
  digital_services: { name: '数字模板与自由职业服务包', description: '软件授权套件与模板服务包，商业区与滨海湾需求极高。' },
};

export const HOUSING_ZH: Record<HousingTierId, { name: string; description: string; perks: string[] }> = {
  jb_commute_flat: {
    name: '新山跨境租房',
    description: '住到柔佛新山享受全场最低房租，但每天清晨五点就要摸黑过关挤长堤，身心消耗极大。',
    perks: ['全场最低租金（12新元/天）', '仅限马来西亚籍与新加坡公民', '极端通勤消耗（每晚 -20 精力，+20 压力，-14 心情）'],
  },
  shared_room: {
    name: '多人合租上下铺',
    description: '拉着薄布帘的合租床位，共用卫生间，伴随此起彼伏的呼噜声。',
    perks: ['新加坡平价床位（24新元/天）', '10 格储物空间', '睡眠质量较差（每晚 -6 精力，+12 压力，-7 心情）'],
  },
  small_hdb: {
    name: '小型组屋普通房',
    description: '属于自己的9平米小单间，有吊扇、衣柜，和一位爱唠叨的房东。',
    perks: ['独立房门（36新元/天）', '15 格储物空间', '无冷气闷热（每晚 -2 精力，+5 压力，-3 心情）'],
  },
  furnished_hdb: {
    name: '精装冷气组屋房间',
    description: '救命的冷气机和像样的书桌，但合租隔音与房东规矩仍会带来轻微疲惫。',
    perks: ['冷气安眠（50新元/天）', '20 格储物空间', '轻微合租摩擦（每晚 +2 压力，-1 心情）'],
  },
  shared_condo: {
    name: '合租私人公寓套房',
    description: '带保安亭、泳池与健身房，烧烤台旁还能偶遇外派邻里顺便社交。',
    perks: ['泳池健身房（72新元/天）', '26 格储物空间', '有效声望 +5，每晚 +7 心情'],
  },
  private_studio: {
    name: '独立一室户公寓',
    description: '在新加坡真正拥有私密空间：独立厨房、午夜安静与搞事业的底气。',
    perks: ['完全独立（105新元/天）', '34 格储物空间', '有效声望 +8，每晚 +11 心情'],
  },
};

export const GEAR_ZH: Record<string, { name: string; description: string }> = {
  storage_rack: { name: '重型钢制储物架', description: '为任意租房增加 +6 格货品储物容量。' },
  standing_fan: { name: '大风力落地扇', description: '热带生存刚需：每晚 +5 精力，-2 压力。' },
  rice_cooker: { name: '多功能电饭煲', description: '自己煮简单饭菜，每日省下 4 新元伙食费并提升心情。' },
  ergonomic_chair: { name: '人体工学网椅', description: '拯救连上10小时班和熬夜搞副业的老腰。' },
  portable_aircon: { name: '移动变频冷气机', description: '把33°C闷热夜晚变成深度睡眠（每晚 +10 精力，-6 压力，电费 +$4/天）。' },
  refurb_monitor: { name: '27寸生产力显示器', description: '让接私活与盯盘像专业工作室一样顺手（+2 储物格）。' },
};

export const LIFESTYLE_ZH: {
  meal: Record<MealTier, { label: string; description: string }>;
  transport: Record<TransportTier, { label: string; description: string }>;
  mobile: Record<MobilePlanTier, { label: string; description: string }>;
} = {
  meal: {
    hawker: { label: '小贩中心 / 杂菜饭', description: '一日三餐吃平价小贩与黑咖啡，省钱又接地气。' },
    food_court: { label: '冷气食阁', description: '吹着冷气吃饭、偶尔来杯奶茶，营养更均衡。' },
    restaurant: { label: '精品咖啡馆与餐厅', description: '早午餐配手冲咖啡，体面省心但钱包流血。' },
  },
  transport: {
    mrt_bus: { label: '地铁与巴士', description: '准时便宜，早高峰挤成沙丁鱼。每趟 1 行动力 / 2 新元。' },
    grab_taxi: { label: '网约车 / 德士', description: '点对点冷气直达，高峰溢价肉痛（每趟 14 新元）。' },
  },
  mobile: {
    sim_only: { label: '平价纯流量卡', description: '折合 2 新元/天，够用的本地 4G 网络。' },
    standard_5g: { label: '5G + 国际通话套餐', description: '5 新元/天，高速网速且方便随时给家里打电话。' },
  },
};

export const JOBS_ZH: Record<string, { title: string; companyName: string; description: string }> = {
  job_restaurant_crew: {
    title: '咖啡店 / 餐厅服务员',
    companyName: '南洋咖啡小厨',
    description: '午市高峰点单收碗、擦桌迎客，在热火朝天的餐饮节奏中站稳脚跟。',
  },
  job_restaurant_supervisor: {
    title: '餐饮值班主管',
    companyName: '南洋咖啡小厨',
    description: '统筹排班、安抚挑剔食客，稳住后厨出餐流水线。',
  },
  job_retail_assistant: {
    title: '零售门店销售顾问',
    companyName: '乌节武吉士风尚公司',
    description: '叠衣服补货，保持礼貌微笑冲刺周末门店业绩。',
  },
  job_retail_lead: {
    title: '高级精品店主管',
    companyName: '乌节武吉士风尚公司',
    description: '负责橱窗陈列、贵宾客户接待及门店盘点。',
  },
  job_warehouse_worker: {
    title: '物流仓库分拣员',
    companyName: '裕廊西物流中心',
    description: '扫描托盘、分拣电商包裹，靠体力吃饭，没有办公室政治。',
  },
  job_delivery_worker: {
    title: '全岛即时配送骑手',
    companyName: '狮城速递物流',
    description: '顶着热带阵雨穿梭组屋电梯厅，准时送达热餐与包裹。',
  },
  job_admin_assistant: {
    title: '行政与运营协调员',
    companyName: '巴耶利峇中小企业服务',
    description: '做表格、开发票、预约快递，礼貌催客户确认付款。',
  },
  job_customer_service: {
    title: '客户体验专员',
    companyName: '鱼尾狮金融服务中心',
    description: '用温和耐心的专业英语高效解决账单咨询与投诉。',
  },
  job_it_support: {
    title: 'IT 运维与系统支持工程师',
    companyName: '莱佛士云端服务',
    description: '修 VPN 故障、重置账号密码，在全员大会前拯救焦头烂额的主管。',
  },
  job_software_dev: {
    title: '全栈软件工程师',
    companyName: '滨海金融科技实验室',
    description: '开发核心微服务、挺过迭代复盘会，享受金融区体面薪资。',
  },
  job_marketing_exec: {
    title: '区域市场营销专员',
    companyName: '圣淘沙品牌策划行',
    description: '撰写活动方案、对接博主合作，并参加滨海湾客户午餐会。',
  },
  job_freelance_designer: {
    title: '独立 UI/UX 与品牌设计师',
    companyName: '个人自由工作室',
    description: '按自己的时间接设计单——做菜单、商业企划书和落地页。',
  },
  job_online_business: {
    title: '跨境电商网店店主',
    companyName: 'Carousell 与 Shopee 精品小店',
    description: '选品拍照、回复“能不能再便宜”的私信，自己打包发全岛快递。',
  },
};

export const SIDE_GIGS_ZH: Record<string, { title: string; description: string; legalNote: string }> = {
  gig_moving_helper: {
    title: '周末帮人搬房间打包',
    description: '帮熟人把纸箱搬下组屋电梯，还包一盒香喷喷的鸡饭！',
    legalNote: '邻里互助型零工 / 合规临时帮忙。',
  },
  gig_tutor_notes: {
    title: '整理学习笔记与同伴辅导',
    description: '在金文泰或武吉士整理高分复习资料并辅导学弟妹。',
    legalNote: '符合学生学术互助规范。',
  },
  gig_event_usher: {
    title: '展会与峰会现场礼仪引导',
    description: '在滨海湾或莱佛士坊会场扫码签到、引导参会嘉宾。',
    legalNote: '合规短期活动协助。',
  },
  gig_carousell_flip: {
    title: '二手平台代拍修图上架',
    description: '帮忙碌的邻居擦洗物品、拍精致照片并代挂二手交易平台。',
    legalNote: '个人闲置代售与微佣金。',
  },
};

export const NPCS_ZH: Record<
  string,
  {
    name: string;
    role: string;
    personality: string;
    background: string;
    quotes: { low: string[]; mid: string[]; high: string[] };
    favorTitle: string;
    favorDescription: string;
  }
> = {
  uncle_tan: {
    name: '陈伯 (Uncle Tan)',
    role: '新加坡本地房东',
    personality: '精打细算、嘴硬心软，只要准时交租就对你格外照顾。',
    background: '名下有两套老组屋，判断租客品行全看你出门有没有顺手关热水器和冷气。',
    quotes: {
      low: [
        '“哎哟，冷气开关还亮着？你当新能源集团是我阿公开的啊？”',
        '“房租一定要准时交，不要跟我讲故事，知道吗？”',
      ],
      mid: [
        '“不错啦，你房间收拾得蛮干净。保持下去我不会乱涨租。”',
        '“要衣架或拖把去储藏室拿，不用出去买浪费钱。”',
      ],
      high: [
        '“诶，我顺路多买了两个叉烧包，拿去当早饭再去上班！”',
        '“你很靠得住啦，下次想换大一点的房间我给你算老租客友情价。”',
      ],
    },
    favorTitle: '房租返现 ($30)',
    favorDescription: '陈伯看在你是模范租客的份上，直接给你减免/补贴 30 新元现金。',
  },
  mei_ling: {
    name: '美玲',
    role: '马来西亚同乡同事',
    personality: '精明能干、全靠咖啡续命，掌握全岛最全 3.5 新元午餐地图。',
    background: '来新打工四年，每两周回一趟新山，手机里存着全岛便宜杂菜饭 Excel 表。',
    quotes: {
      low: [
        '“第一条守则：除非这周发奖金，否则杂菜饭千万别夹鱼肉。”',
        '“刚来头一个月都会懵的，记住喊黑咖啡无糖加冰，别只说咖啡！”',
      ],
      mid: [
        '“哇，你比我当年适应得快多了！改天带你吃金文泰神级鸡饭。”',
        '“想进便宜零食转卖？兀兰批发阿姨每天早上都有新鲜货。”',
      ],
      high: [
        '“走啦，今晚请你吃宵夜！我朋友公司正好招靠谱的人，我帮你美言几句。”',
        '“大家离乡背井要互相照应，这张多出来的地铁充值券你拿去用。”',
      ],
    },
    favorTitle: '内推情报与免费工作餐',
    favorDescription: '美玲请你吃平价大餐并传授职场技巧（+12 精力，-8 压力，+4 声望）。',
  },
  muthu: {
    name: '穆图 (Muthu)',
    role: '印度黄姜饭摊主',
    personality: '热心厚道、自带人生哲学，记得住每位熟客的吃辣程度。',
    background: '在竹脚市场旁经营黄姜饭与拉茶摊，早六晚九，见证了一波又一波新移民的成长。',
    quotes: {
      low: [
        '“坐下来慢慢吃！拉茶要拉得透才香，在新加坡生活急不得。”',
        '“今天要辣还是微辣？看你脸色今天需要多淋一勺咖喱汁。”',
      ],
      mid: [
        '“朋友，你眼光不错。不过要顾好身体——这里进医院账单可不是开玩笑的！”',
        '“哪天下班太晚没吃上热饭，我摊位亮着灯就随时过来。”',
      ],
      high: [
        '“老朋友，今天这盘黄姜饭我请客！快跟我讲讲最近计划顺不顺？”',
        '“刚才供货商在我这放了电器清仓传单——今天快去慕斯达法看看价！”',
      ],
    },
    favorTitle: '免费热腾腾黄姜饭',
    favorDescription: '穆图为你端上一份豪华热餐补身子（+22 精力，+8 健康，+6 心情）。',
  },
  mateo: {
    name: '马特奥 (Mateo)',
    role: '菲律宾室友',
    personality: '乐观开朗、人脉灵通，每逢周日傍晚总在客厅弹木吉他。',
    background: '在酒店前台轮班，每月准时汇款回家，熟悉全岛最划算的汇款点和周末聚会。',
    quotes: {
      low: [
        '“嗨！要用晾衣架吗？记得给我工作服留个位置就好。”',
        '“第一周觉得孤单很正常，周日来巴耶利峇跟我们一起喝下午茶吧！”',
      ],
      mid: [
        '“寄钱前先对比幸运商业中心和小印度的汇率，能省下好几个百分点！”',
        '“今天连上两班累坏了，晚上咱俩拼一份 10 新元披萨？”',
      ],
      high: [
        '“在这座城市你早就跟家人一样了。撑住，我们都会熬出头的！”',
        '“我表哥朋友找人周末搬货给现金，我把联系方式转给你！”',
      ],
    },
    favorTitle: '吉他解压与私活介绍',
    favorDescription: '马特奥帮你舒缓情绪并牵线一笔快钱零工（+45 现金，-12 压力，+10 心情）。',
  },
  bernard: {
    name: '伯纳德 (Bernard)',
    role: '严苛的办公室主管',
    personality: 'KPI 至上、满口英文商业缩写，只认结果不听借口。',
    background: '在莱佛士坊摸爬滚打十五年，开会犀利无比，但对靠谱能干的下属绝不吝啬提拔。',
    quotes: {
      low: [
        '“等你这份方案真的有可落地的数据指标，我们再复盘，好吗？”',
        '“在金融区，没人会为苦劳买单，大家只为交付速度付钱。”',
      ],
      mid: [
        '“你上次交的那份成果其实很扎实。保持这个水准，老板都看在眼里。”',
        '“忠告一句：别默默扛到崩溃，学会在周五前管理预期。”',
      ],
      high: [
        '“听着，有个资深招聘经理问我谁靠得住，我第一个提了你的名字。”',
        '“这杯咖啡算我的。你有在新加坡真正拼出来的劲头，我佩服。”',
      ],
    },
    favorTitle: '高管职场背书',
    favorDescription: '伯纳德在金融区圈子为你实名推荐（+8 声望，+4 技能）。',
  },
  raju: {
    name: '拉朱 (Raju)',
    role: '资深外籍老员工',
    personality: '沉稳敏锐，熟知所有劳动法规与防坑指南。',
    background: '在新加坡物流与工程领域工作八年，帮过几十位新人避开无良中介与租房陷阱。',
    quotes: {
      low: [
        '“工资单一定要留底，收据拍照保存。凡事信任但要留一手。”',
        '“永远不要向无牌放贷人借钱——哪怕明天就交房租也绝对不行。”',
      ],
      mid: [
        '“裕廊仓库工作日早上常有小家电尾货甩卖，顺手转卖很香。”',
        '“护好腰和膝盖。钱能再赚回来，身体垮了就全没了。”',
      ],
      high: [
        '“你做事稳重。真遇到周转困难缺进货钱，我可以先搭把手。”',
        '“来，我带你认识裕廊批发主管——那边的班次既稳又厚道。”',
      ],
    },
    favorTitle: '老前辈救急清货通道',
    favorDescription: '拉朱帮你搞到一笔稳赚尾货并送来补品（+60 现金，+5 健康）。',
  },
  kelvin: {
    name: '凯文 (Kelvin)',
    role: '资深猎头顾问',
    personality: '语速飞快、同时盯两部手机，对各行业薪资带宽如数家珍。',
    background: '常年对接乌节路零售、金融区科技和巴耶利峇中小企业职位，最看重候选人专业度。',
    quotes: {
      low: [
        '“老弟/姐妹，你这份简历不够抓眼球！HR 平均只看4秒钟。”',
        '“这季度准证名额收紧，先把技能练高一点再来找我。”',
      ],
      mid: [
        '“不错，现在你的履历很有竞争力了！面试记得稳住底薪谈判。”',
        '“只要声望过 50，乌节路旗舰品牌给的提成和待遇都很可观。”',
      ],
      high: [
        '“VIP 内推提醒！我跟客户打过招呼免了初筛——快去投！”',
        '“你是我这个月最看好的候选人之一，咱们冲一把更好的职位。”',
      ],
    },
    favorTitle: '一对一面试与简历精修',
    favorDescription: '凯文帮你打磨履历并模拟谈薪（+6 声望，+3 技能）。',
  },
  auntie_lim: {
    name: '林阿姨 (Auntie Lim)',
    role: '热心本地邻居',
    personality: '爱聊天、超级暖心，熟知哪家超市晚上七点半打黄标折。',
    background: '住在同一层走廊的退休书记，最喜欢给独自打拼的异乡年轻人送莲藕排骨汤。',
    quotes: {
      low: [
        '“哎呀，怎么瘦成这样？是不是又天天吃快熟面了？”',
        '“平价超市晚上七点后生鲜打折，记得去抢啊！”',
      ],
      mid: [
        '“我炖了一锅莲藕老火汤，晚点拿碗来装一碗回去喝！”',
        '“我外甥有张结实书桌便宜转卖，你是要自己用还是拿去转卖？”',
      ],
      high: [
        '“新加坡有时候让人觉得冷冰冰啦，但你在这里已经有个照顾你的阿姨了。”',
        '“这个 38 新元小红包拿着讨个吉利——不许跟阿姨客气！”',
      ],
    },
    favorTitle: '爱心老火汤与吉利红包',
    favorDescription: '林阿姨给你端来滋补老火汤并塞了个红包（+38 现金，+10 健康，+10 心情）。',
  },
  chloe: {
    name: '克洛伊 (Chloe)',
    role: '野心勃勃的创业者',
    personality: '精力爆棚、嗅觉敏锐，满脑子快闪店和电商新点子。',
    background: '在武吉士和滨海湾市集经营独立生活品牌，最喜欢和有行动力的同行交换市场情报。',
    quotes: {
      low: [
        '“别瞎进货——多盯紧乌节路和滨海湾白领真正愿意买单的东西！”',
        '“利润就藏在邻里批发价和商业区便利溢价的夹缝里。”',
      ],
      mid: [
        '“这周盲盒和数字模板服务包简直印钞，看准时机出手。”',
        '“要不要周末合租一个武吉士快闪摊位？我看好你的执行力。”',
      ],
      high: [
        '“合伙人！我有个企业客户急需数字服务包——这单 90 新元佣金归你！”',
        '“说真的，你有创业者的直觉，别一直困在单纯打工模式里。”',
      ],
    },
    favorTitle: '周末快闪摊位合作分红',
    favorDescription: '克洛伊拉你入伙一单快闪联名项目（+90 现金，+4 技能，-4 压力）。',
  },
  jiahao: {
    name: '俊伟',
    role: '腼腆华裔程序员',
    personality: '性格内向、微胖可爱的华裔软件工程师，站会很少说话却总在关键时刻帮你修好棘手线上故障。',
    background: '常驻滨海金融科技实验室角落工位，标配机械键盘、两杯冰美禄和妈妈做的黄梨酥。',
    quotes: {
      low: [
        '“啊……你好！不好意思吓到你了吗……你昨天写的类型定义真干净。”',
        '“测试服要是再报五零二错误随时叫我哈……我一般都在。”',
      ],
      mid: [
        '“我妈做了好多黄梨酥，我还多买了一杯冰美禄，边改代码边吃吧？”',
        '“说真的，隔壁工位有个靠谱战友，连加班周都不那么可怕了。”',
      ],
      high: [
        '“以后不管需要内推还是半夜救火，随时找我，百分之百挺你！”',
        '“上线完去吃夜宵印度煎饼吧——这次我请客！”',
      ],
    },
    favorTitle: '结对调试与零食投喂',
    favorDescription: '俊伟默默陪你结对排查完顽固故障并投喂冰美禄（+10 精力，-10 压力，+4 技能，+4 声望）。',
  },
  uncle_ah_hock: {
    name: '阿福叔',
    role: '低调店屋亿万富豪',
    personality: '常年穿四块钱白背心和橡胶人字拖，名下却握着半条街的老店屋，最记得谁在街头真心帮过他。',
    background: '曾拎着塑料袋在各地铁出口假装迷路，悄悄考验这座快节奏城市里还有谁愿意无偿帮助一位陌生老人。',
    quotes: {
      low: [
        '“钱随时都能再赚回来啦，好心肠才是千金难买。”',
        '“别叫什么林董事长啦——叫我阿福叔最亲切！”',
      ],
      mid: [
        '“来坐来坐，叔请你喝无糖乌咖啡，聊聊最近工作顺不顺。”',
        '“七十年代我刚打拼的时候，也是挤小房间一分一毫省着花。”',
      ],
      high: [
        '“你以为我身无分文的时候一次又一次帮了我，阿福叔一辈子记在心里！”',
        '“这个店屋分红红包拿着去提升自己，踏踏实实往前走！”',
      ],
    },
    favorTitle: '老店屋分红大红包（+180 现金）',
    favorDescription: '阿福叔塞给你一封 180 新元店屋分红利是并陪你喝茶（+180 现金，-8 压力，+8 心情，+4 声望）。',
  },
  yuxin: {
    name: '雨欣',
    role: 'NUS 可爱温柔的学妹',
    personality: '轻声细语、温柔可爱又细心，包里总带着马卡龙色荧光笔、温热豆奶和工整手写笔记。',
    background: '国大大二学生，常在金文泰校园图书馆自习，总会在安静的角落里温柔地为认真打拼的人加油。',
    quotes: {
      low: [
        '“嗯……你好呀！靠窗那边还有个安静的座位，今天你也来自习吗？”',
        '“别把自己逼得太紧啦，记得休息一下喝口热水哦！”',
      ],
      mid: [
        '“食堂顺手多买了一杯热豆奶——呐，给你暖暖手！”',
        '“每次看你这么认真学习，我也觉得自己更有动力了呢。”',
      ],
      high: [
        '“在新加坡觉得累的时候，随时都可以来图书馆找我一起坐一会儿呀。”',
        '“这是我专门帮你整理的笔记——我一直相信你一定会越来越棒的！”',
      ],
    },
    favorTitle: '图书馆学霸笔记与热奶茶',
    favorDescription: '雨欣分享了工整的笔记并请你喝温热奶茶（+12 精力，-12 压力，+8 心情，+4 技能）。',
  },
};

export const EVENTS_ZH: Record<
  string,
  {
    title: string;
    description: string;
    choices: Record<string, { label: string; hint: string; narrative: string }>;
  }
> = {
  ev_kopi_order: {
    title: '咖啡店点单词汇伏击',
    description:
      '早上迷糊着走到咖啡摊，你脱口说出“我要冰咖啡”而不是本地行话“Kopi-O Kosong Peng”。大叔淡定倒入炼乳、淡奶和白糖——顺便按特调价收了你一笔。',
    choices: {
      pay_smile: {
        label: '默默付 5.5 新元并暗自记下黑话',
        hint: '-5 现金，+2 声望，+2 心情（高糖提神！）',
        narrative: '你一边喝着甜到发晕的冰咖啡，一边在心里默念少糖无奶的暗号。大叔满意地点了点头。',
      },
      ask_teach: {
        label: '虚心请教大叔地道点单口诀',
        hint: '-4 现金，+3 声望，+4 心情',
        narrative: '大叔哈哈大笑，花90秒给你上了一堂南洋咖啡术语速成课，你彻底打通了本地生存任督二脉。',
      },
    },
  },
  ev_cai_fan_paradise: {
    title: '3.5 新元神仙杂菜饭',
    description:
      '美玲把你拉进组屋走廊尽头一家不起眼的小摊：两菜一肉加一大勺卤肉汁只要 3.5 新元。你的世界观瞬间刷新。',
    choices: {
      buy_two: {
        label: '当场吃一盒再打包一盒当晚饭 ($7)',
        hint: '-7 现金，+18 精力，+8 心情，-5 压力',
        narrative: '在新加坡花 7 新元解决两顿硬菜，简直像找到了生活系统的漏洞。你走出去时神清气爽。',
      },
      thank_colleague: {
        label: '吃一盘并顺便请美玲喝杯咖啡 ($5)',
        hint: '-5 现金，+12 精力，美玲好感度 +8',
        narrative: '“下次我再带你吃 2.5 新元的云吞面！”美玲笑逐颜开。本周最值的 5 块钱投资。',
      },
    },
  },
  ev_wrong_mrt_line: {
    title: '坐反地铁的崩溃45分钟',
    description: '你没看指示牌一头冲进车厢。45分钟后在陌生终点站醒来，怀疑人生怎么从东西线坐到了南北线。',
    choices: {
      ride_back: {
        label: '叹气坐地铁老老实实返程',
        hint: '-1 行动力，-2 车费，+5 压力',
        narrative: '你紧贴着别人的大雨伞一路站了回去。至少把换乘站背熟了。',
      },
      explore_station: {
        label: '顺路买个蛋挞当成迷你观光',
        hint: '-6 现金，-1 行动力，-4 压力，+5 心情',
        narrative: '你在地铁口买了只热蛋挞看组屋夕阳，觉得偶尔迷路也没那么糟。',
      },
    },
  },
  ev_landlord_cleaning_fee: {
    title: '神秘的“走廊灰尘费”',
    description: '房东发来一张鞋架旁有三粒灰尘的模糊照片，宣布本月增收“强制走廊卫生维护费”45新元。',
    choices: {
      negotiate_clean: {
        label: '主动提出自己拿拖把彻底打扫一遍',
        hint: '-12 精力，+3 声望，陈伯好感 +5',
        narrative: '二十分钟消毒水猛拖之后，陈伯嘟囔一句“算了啦，你这个租客还算懂事”，取消了收费。',
      },
      pay_fee: {
        label: '直接转账 45 新元图个耳根清净',
        hint: '-45 现金，+6 压力，-4 心情',
        narrative: '你强颜欢笑扫码付钱，银行余额提醒仿佛在轻声叹息。',
      },
      cite_tenancy: {
        label: '礼貌截出书面租约条款据理力争',
        hint: '需声望 >= 40；省下 45 新元，+2 声望，陈伯好感 -3',
        narrative: '你冷静发去合约条款截图。房东回道：“好啦好啦，下次自己扫干净点。”费用免除！',
      },
    },
  },
  ev_moving_chicken_rice: {
    title: '报酬是一盘鸡饭的搬家局',
    description: '熟人问你周六下午能不能帮忙搬四个衣柜和18个纸箱，“搬完请你吃烧鸡饭！”',
    choices: {
      help_move: {
        label: '撸起袖子帮忙扛箱子（鸡饭+人情）',
        hint: '-22 精力，-1 行动力，+25 红包车费，+4 声望，马特奥好感 +7',
        narrative: '胳膊酸得像面条，但那盘加辣烧鸡饭真香——对方还硬塞给你 25 新元搭车费。',
      },
      decline_politely: {
        label: '礼貌婉拒——你的腰椎需要休息',
        hint: '+4 精力，-2 声望',
        narrative: '你发了个礼貌的“不好意思今天有事”表情包，安稳度过下午。',
      },
    },
  },
  ev_carousell_lowballer: {
    title: '“兄弟今晚 15 块快交易行不行？”',
    description: '你在二手平台挂了个成色极佳的 85 新元数码配件，4分钟内收到私信：“哥们 15 块今晚11点文礼地铁站面交，学生求让。”',
    choices: {
      counter_offer: {
        label: '展现二手交易宗师级砍价定力',
        hint: '技能 >= 40 可 +75 现金，+2 技能',
        narrative: '你冷静坚持实价并补拍高清图，一小时后另一位爽快买家直接拍下！（若技能不足则被鸽，但也长了经验。）',
      },
      block_ignore: {
        label: '回复“不议价谢谢”然后静音通知',
        hint: '-3 压力，守护内心平静',
        narrative: '保住了好心情。晚上九点后绝不跟砍价党较劲。',
      },
    },
  },
  ev_salary_delayed: {
    title: '发薪日遇到“系统升级”',
    description: '人事部发来一封热情洋溢的邮件，埋在第四段的小字写着：本月工资发放将顺延两天。',
    choices: {
      absorb_calmly: {
        label: '咬牙勒紧裤腰带硬撑两天',
        hint: '工资延迟2天，+8 压力，+3 声望',
        narrative: '你切换成泡面加杂菜饭省钱模式。管理层对你的大局观表示赞赏。',
      },
      request_advance: {
        label: '坦诚房租压力，申请 120 新元备用金垫付',
        hint: '先领 +120 现金，延迟1天，-2 声望',
        narrative: '虽然有点尴尬，但人事批了 120 新元备用金，保住了房租底线。',
      },
    },
  },
  ev_rent_hike_notice: {
    title: '房东突然提起“市场行情”',
    description: '房东随手发来附近招租截图：“什么都在涨啦，未来5天水电费每天加收 10 新元。”',
    choices: {
      accept_surcharge: {
        label: '无奈接受这5天的水电涨价',
        hint: '未来5天日租 +10 新元，陈伯好感 +3',
        narrative: '心里肉痛，但至少没和房东撕破脸，稳住了落脚处。',
      },
      offer_upkeep: {
        label: '主动帮修松动门铰链与除垢以换取不涨价',
        hint: '-20 精力，-1 行动力，0 涨价！',
        narrative: '你把电水壶除垢又修好了柜门，房东咕哝一句“算了维持原价吧”。',
      },
    },
  },
  ev_below_market_find: {
    title: '街角店铺结业清仓捡漏！',
    description: '楼下小店准备撤柜，未拆封的快充套装按半价现金清仓。',
    choices: {
      buy_bundle: {
        label: '当场花 55 新元扫下 4 盒货',
        hint: '-55 现金，获得 4 件手机配件（估值 112+ 新元）',
        narrative: '稳赚！你把四盒全新快充塞进包里，准备带去乌节路或莱佛士坊高卖。',
      },
      tip_off_chloe: {
        label: '把消息直接转给克洛伊',
        hint: '+20 介绍费，克洛伊好感 +8',
        narrative: '克洛伊一口气全吃下，转头立刻给你发了 20 新元茶水费。',
      },
    },
  },
  ev_phone_breaks: {
    title: '闸机口手机碎屏惨案',
    description: '刷交通卡过闸机时手机滑落，屏幕瞬间变成蜘蛛网，半边触控失灵。',
    choices: {
      sim_lim_repair: {
        label: '去小印度/森林广场花 120 新元速修',
        hint: '-120 现金，-1 行动力，迅速修好',
        narrative: '老师傅 35 分钟帮你换好新屏，危机解除，但钱包大出血！',
      },
      cracked_limp: {
        label: '贴张透明胶带先凑合用',
        hint: '0 花费，+10 压力，-6 心情，-3 声望',
        narrative: '每次扫码付款要点四遍还刮手指，好在保住了现金。',
      },
    },
  },
  ev_medical_bill: {
    title: '冷热交替引发的重感冒',
    description: '室外 34°C 走进 17°C 的冷气房，你突然发烧咳嗽。硬撑可能会彻底拖垮健康。',
    choices: {
      proper_gp: {
        label: '去社区全科诊所看病开药 ($45)',
        hint: '-45 现金，+16 健康，-6 压力',
        narrative: '三包西药加上病假单，睡一觉发完汗整个人活过来了。',
      },
      herbal_rest: {
        label: '喝枇杷膏凉茶早早休息 ($10)',
        hint: '-10 现金，-1 行动力，+5 健康，-10 精力',
        narrative: '传统凉茶勉强压住症状，但恢复得比较慢。',
      },
      power_through: {
        label: '不管不顾咬牙硬扛',
        hint: '-14 健康，-12 精力，+10 压力',
        narrative: '糟糕的决定。你发着抖撑完一下午，状态直线下滑。',
      },
    },
  },
  ev_business_opportunity: {
    title: '公司茶水间临时零食大单',
    description: '一家写字楼行政明天大会急需 6 盒精品进口零食，开价每盒 35 新元。',
    choices: {
      source_and_flip: {
        label: '垫付 110 批发价今晚亲自送货',
        hint: '-110 本金 -> 当场净赚 +100 利润，-2 行动力',
        narrative: '你火速从经销商处调货并赶在下班前交付，净落 100 新元！',
      },
      pass_for_now: {
        label: '眼下手头太紧——先放弃这单',
        hint: '不花钱，保留精力',
        narrative: '稳妥为主，留得青山在。',
      },
    },
  },
  ev_supper_invite: {
    title: '深夜拉茶煎饼宵夜局',
    description: '忙完一天，同事吆喝去芽笼或惹兰加由吃宵夜。钱包在说别去，灵魂在说想去。',
    choices: {
      join_supper: {
        label: '一起去吃煎饼平摊账单 ($14)',
        hint: '-14 现金，+12 心情，-12 压力，+3 声望，美玲好感 +6',
        narrative: '晚上11点啃着酥脆煎饼吐槽奇葩房东，你忽然觉得这座城市也有了温度。',
      },
      just_drink: {
        label: '只点一杯 2 新元青柠冰红茶陪聊',
        hint: '-2 现金，+6 心情，-6 压力，+3 声望',
        narrative: '聪明的折中！只花两块钱就收获一小时欢声笑语。',
      },
      skip_sleep: {
        label: '直接回家睡觉省钱',
        hint: '+10 精力，-3 心情',
        narrative: '省下了每一分钱，躺上床静静看着吊扇转了一会儿。',
      },
    },
  },
  ev_family_remit_call: {
    title: '深夜家乡的视频来电',
    description: '家里打来视频电话。大家嘴上都说很好，但你无意间听到妈妈提起老家屋顶或医药费的一笔意外开销。',
    choices: {
      send_extra_120: {
        label: '立刻多汇 120 新元回家应急',
        hint: '-120 现金，+14 心情，+3 声望，-6 压力',
        narrative: '看着屏幕那头家人瞬间松了一口气的表情，觉得加班再累都值了。',
      },
      send_50: {
        label: '先汇 50 新元并承诺发薪再补',
        hint: '-50 现金，+6 心情，+3 压力',
        narrative: '你在不危及房租的前提下尽力支持，他们反复叮嘱你自己要吃饱。',
      },
      explain_tight: {
        label: '如实说明这周手头确实很紧',
        hint: '0 花费，+8 压力，-8 心情',
        narrative: '家人温柔地安慰你，但挂断后愧疚感依然久久未散。',
      },
    },
  },
  ev_homesickness: {
    title: '周日雨夜的淡淡思乡潮',
    description: '窗外下起热带暴雨，隔壁邻居家飘来团圆饭香味。那一刻，新加坡显得既喧嚣又遥远。',
    choices: {
      cook_comfort_meal: {
        label: '买家乡食材煮一顿慰藉晚餐 ($16)',
        hint: '-16 现金，+14 心情，-14 压力，+4 健康，林阿姨好感 +6',
        narrative: '你把热腾腾的菜分给马特奥和林阿姨，一间租来的小屋也有了家的味道。',
      },
      walk_free: {
        label: '去公园散步并给老朋友发语音 ($0)',
        hint: '0 花费，-8 压力，+7 心情',
        narrative: '雨树下的晚风和老友的一句玩笑，让心跳重新平稳下来。',
      },
    },
  },
  ev_helpful_contact: {
    title: '地铁排队时的小小善意',
    description: '列车微延误时，你正好看到克洛伊手忙脚乱地掉了满地快闪店设计画板，立刻上前帮她一一捡起。',
    choices: {
      exchange_linkedin: {
        label: '热情寒暄并顺手帮她出谋划策外包项目',
        hint: '+30 现金推荐费，+3 声望，克洛伊好感 +6',
        narrative: '到站前你们相谈甚欢，还顺手拿到了一笔 30 新元的小介绍费。',
      },
      quick_nod: {
        label: '礼貌递过去点点头',
        hint: '+3 声望，+3 心情',
        narrative: '早高峰狮城里微小却真实的善意瞬间。',
      },
    },
  },
  ev_manager_overtime: {
    title: '主管临时急喊加班',
    description: '主管问你今晚能不能留下救场一份加急发货单/报告，加班费给得爽快，但很耗精力。',
    choices: {
      accept_ot: {
        label: '接下加班任务（+95 新元）',
        hint: '+95 现金，-24 精力，+12 压力，+3 声望，伯纳德好感 +4',
        narrative: '熬到晚上九点半眼睛发酸，但 95 新元立刻落袋，主管也记住了你的担当。',
      },
      decline_ot: {
        label: '说明今晚已有安排准点下班',
        hint: '-2 压力，保住健康与精力',
        narrative: '守住了工作与生活的边界，明天的精力同样宝贵。',
      },
    },
  },
  ev_salary_raise_review: {
    title: '试用期 / 阶段工作复盘谈话',
    description: '经理把你叫进玻璃会议室，开展一次突击工作表现评估。',
    choices: {
      pitch_raise: {
        label: '展示成绩单并尝试申请加薪 10%',
        hint: '声望 >= 45 或技能 >= 55 时大概率成功',
        narrative: '表现达标的话经理会当场拍板涨薪 10%；若火候未到也赞许了你的主动性。',
      },
      ask_training: {
        label: '顺势申请资深前辈培训机会',
        hint: '+3 技能，-3 压力',
        narrative: '经理安排了资深骨干带你实战演练，你的专业技能明显上涨！',
      },
    },
  },
  ev_freelance_commission: {
    title: '熟人咖啡馆的加急私活',
    description: '附近小店老板今晚急需重排电子菜单和表格，开价 110 新元。',
    choices: {
      do_commission: {
        label: '今晚熬夜接下这单加急活',
        hint: '+110 现金，-1 行动力，-18 精力，+3 技能',
        narrative: '两小时专注搞定，老板爽快扫码转来 110 新元还发了一串点赞。',
      },
      refer_friend: {
        label: '转介给凯文/同行朋友赚人情',
        hint: '+25 返佣，凯文好感 +7',
        narrative: '顺利撮合对接，白拿 25 新元介绍费还留出了今晚休息时间。',
      },
    },
  },
  ev_burnout_warning: {
    title: '精力透支的危险信号',
    description: '你迷迷糊糊拿房间钥匙去刷地铁闸机——压力条已经飙到红线了。',
    choices: {
      take_spa_rest: {
        label: '花 35 新元做个足底与肩颈放松按摩',
        hint: '-35 现金，-22 压力，+20 精力，+10 心情，+5 健康',
        narrative: '一小时专业按压让紧绷的神经彻底重启，整个人焕然一新。',
      },
      park_breather: {
        label: '去滨海或东海岸草坪免费吹风放空 ($0)',
        hint: '-1 行动力，-12 压力，+8 精力，+5 心情',
        narrative: '看着海面上的货轮发呆一小时，暂时屏蔽所有工作消息。',
      },
    },
  },
  ev_loc_mustafa: {
    title: '凌晨两点的慕斯达法购物黑洞',
    description: '你本只想花 3 块钱买支牙刷，走出来时却抱着打折巧克力、转换插头和特价小货架。',
    choices: {
      flip_snack_box: {
        label: '顺手拿下 3 盒超低价进口零食去转卖 ($30)',
        hint: '-30 现金，获得 3 盒进口零食',
        narrative: '眼尖发现批发表促销，果断进货准备明天高价卖出！',
      },
      visit_muthu: {
        label: '克制剁手，去穆图摊上喝杯 3 元拉茶',
        hint: '-3 现金，+10 精力，穆图好感 +6',
        narrative: '穆图笑着夸你学会精打细算，特意给你拉出超厚奶泡。',
      },
    },
  },
  ev_loc_orchard_sticker: {
    title: '乌节路街头问卷突袭',
    description: '商场外热情洋溢的推销员拦住你送“免费护肤小样”，话锋一转就是二十分钟贵宾套餐推销。',
    choices: {
      use_singapore_no: {
        label: '使出本地绝学“赶时间先走啦！”，快步突围',
        hint: '-4 精力，+4 压力',
        narrative: '你低头快步绕过推销包围圈——钱包保住了，但一路躲避还是让人有些紧绷。',
      },
      observe_sales: {
        label: '硬着头皮旁听五分钟，偷师对方销售话术',
        hint: '-1 行动力，-5 精力，+5 压力，+2 技能',
        narrative: '在强光下忍着推销听完五分钟着实心累，不过确实记下了几招实用沟通技巧。',
      },
    },
  },
  ev_loc_woodlands_jam: {
    title: '长堤关卡外的低价转让',
    description: '刚过关的旅客行李超重，正在兀兰站外急着低价脱手未拆封的滋补礼盒。',
    choices: {
      buy_excess: {
        label: '花 40 新元收下 2 盒草本滋补品',
        hint: '-40 现金，获得 2 盒滋补品（估值 110+ 新元）',
        narrative: '妥妥的跨境差价！拿去牛车水或金融区转手就是翻倍利润。',
      },
      just_chat: {
        label: '打听关卡避堵攻略后离开',
        hint: '美玲好感 +4，+2 心情',
        narrative: '掌握了避开周五晚高峰堵车的实用技巧。',
      },
    },
  },
  ev_loc_cbd_pitch: {
    title: '莱佛士坊电梯偶遇',
    description: '在写字楼大堂等咖啡时，伯纳德正好把你引荐给一位来访的初创公司总监，示意你聊聊最近在新加坡的打拼。',
    choices: {
      sharp_pitch: {
        label: '自信完成 20 秒精准自我介绍',
        hint: '+3 声望，伯纳德好感 +5',
        narrative: '对方递来一张名片，邀你下次有空缺时直接联系他。',
      },
      humble_chat: {
        label: '幽默吐槽金融区 16 元一份的沙拉',
        hint: '+6 现金（被请咖啡），+4 心情，-4 压力，+3 声望',
        narrative: '对方被你的段子逗乐，主动帮你买了单。',
      },
    },
  },
  ev_loc_clementi_grad: {
    title: '毕业学长甩卖二手神车',
    description: '明天就要飞回国的毕业生在公告栏喊价：八成新折叠自行车今晚超低价甩卖。',
    choices: {
      snag_bike: {
        label: '75 新元拿下折叠自行车',
        hint: '-75 现金，获得 1 辆折叠自行车（占3格，可卖165+）',
        narrative: '刹车灵敏、折叠顺滑！拿去市中心或东部能赚上一大笔。',
      },
      help_pack_free: {
        label: '顺手帮忙打包行李换个充电头',
        hint: '-10 精力，获得 1 个手机快充配件，+3 声望',
        narrative: '对方连声道谢，送了你一个全新备用的快充头。',
      },
    },
  },
  my_causeway_jam: {
    title: '长堤清晨两小时龟速大堵车',
    description: '清晨柔佛长堤车流一路堵过兀兰关卡，主管已经在群里连环追问你还有多久到岗。',
    choices: {
      walk_causeway: {
        label: '直接下车暴走过堤转乘地铁',
        hint: '-15 精力，+5 压力，+3 声望',
        narrative: '顶着湿热晨风徒步通关再冲上红线地铁，你居然准时赶上了早会，主管默默点了点头。',
      },
      grab_carpool: {
        label: '通关后和同路打工人拼私家车进城',
        hint: '-28 现金，-3 压力，+2 精力',
        narrative: '四个人平摊车费，既保住了双腿又舒舒服服吹着冷气到公司。',
      },
      honest_leave: {
        label: '拍下实时拥堵截图申请半天年假',
        hint: '-35 现金，-6 压力，+5 心情',
        narrative: '主管看到照片表示理解，你顺道在马西岭点份慢悠悠的咖椰吐司放自己半天松。',
      },
    },
  },
  my_weekend_snack_haul: {
    title: '新山周末返程补货顺风车',
    description: '周末回家一趟，你发现新山批发价的本地咖啡和节日零嘴正是新加坡同事天天求代的抢手货。',
    choices: {
      bring_snacks: {
        label: '按海关合规额度背两批零嘴回来转手',
        hint: '-42 现金，获得 2 份进口热门零食',
        narrative: '背包稳稳通过海关，群里同事已经排队等着跟你收货了。',
      },
      home_cooked_break: {
        label: '不折腾带货，安心吃顿家里热饭',
        hint: '+10 精力，-12 压力，+10 心情',
        narrative: '一顿家常饭加上轻装回城的好心情，让你整个人彻底充饱电。',
      },
    },
  },
  in_oncall_outage: {
    title: '凌晨两点生产环境告警狂响',
    description: '亚太区服务在客户评审前突发内存飙高，工作群里立刻问谁能马上上线救火。',
    choices: {
      solo_hotfix: {
        label: '独自熬夜定位修复，拿一笔紧急加班奖金',
        hint: '-18 精力，+12 压力，+3 技能，+120 现金',
        narrative: '凌晨三点四十终于揪出连接池泄漏并上线补丁，管理层爽快发了一笔即时奖金。',
      },
      pair_with_raju: {
        label: '叫上拉朱一起连麦排查，早上顺便喝茶',
        hint: '-10 精力，+2 技能，+4 心情，拉朱好感 +6',
        narrative: '两个人二十分钟就找到错误配置，拉朱还顺手请你吃了顿热乎早餐。',
      },
      clean_handoff: {
        label: '先稳住告警并整理清晰的交接手册',
        hint: '-8 精力，+3 声望',
        narrative: '不逞个人英雄，严谨的回滚清单守住了可用率，也保住了后半夜睡眠。',
      },
    },
  },
  in_deepavali_tiffin: {
    title: '竹脚熟人送来家常多层铁饭盒',
    description: '经过小印度的亲友顺路给你拎来一提温热的不锈钢饭盒，里面装满现煮香饭、扁豆糊和甜点。',
    choices: {
      share_tiffin: {
        label: '买点冰饮邀室友邻居一起开饭',
        hint: '-15 现金，-10 压力，+10 心情，+3 声望，+8 精力',
        narrative: '楼下带几罐冰茶回来，整条走廊的邻居围坐一起大快朵颐，气氛格外融洽。',
      },
      savor_alone: {
        label: '分装留作接下来三天的元气午餐',
        hint: '+12 精力，-8 压力，+7 心情，+2 健康',
        narrative: '地道的家乡香料远胜匆忙的食阁快餐，连着几天都精气神十足。',
      },
    },
  },
  ph_remittance_rate: {
    title: '幸运商业中心难得好汇率窗口',
    description: '家里正值开学交费季，幸运商业中心几家汇款柜台突然挂出少见的高汇率牌价。',
    choices: {
      send_home: {
        label: '趁高汇率立即寄回 120 新元家用',
        hint: '-120 现金，-12 压力，+14 心情，+3 声望',
        narrative: '家人收到款项后很快发来道谢消息，心头一块大石终于落地。',
      },
      pool_balikbayan: {
        label: '拉上马特奥和同事团购拼箱零食礼包',
        hint: '-55 现金，获得 1 份进口热门零食，+8 心情，马特奥好感 +5',
        narrative: '拼单摊薄了成本，包里多出一份热门零食，也跟同乡伙伴更铁了。',
      },
      hold_buffer: {
        label: '这周先留住新加坡这边的房租缓冲金',
        hint: '+4 压力，+2 技能',
        narrative: '跟家里耐心沟通好时间安排，先守住手头的现金安全垫。',
      },
    },
  },
  ph_sunday_choir: {
    title: '周日同乡草坪野餐吉他局',
    description: '连站六天服务业班表后，同乡朋友们约你在乌节路旁草坪带着吉他和家常菜聚会合唱。',
    choices: {
      join_jam: {
        label: '拎上冰饮去合唱到日落',
        hint: '-22 现金，-16 压力，+14 心情，+6 精力，马特奥好感 +5',
        narrative: '熟悉的家乡菜、欢笑与吉他老歌，一扫整周面对顾客的疲惫。',
      },
      rest_dorm: {
        label: '留在宿舍洗衣补觉彻底恢复',
        hint: '+16 精力，-8 压力，+3 健康',
        narrative: '安安静静睡足一整天，双脚在周一轮班前彻底缓了过来。',
      },
    },
  },
  stu_parttime_cap: {
    title: '学期每周十六小时兼职合规核查',
    description: '学校学生事务处发来核查提醒，重申学生准证在学期期间每周兼职不得超过十六小时。',
    choices: {
      campus_tutoring: {
        label: '严格守住工时上限，改为校内辅导学弟妹',
        hint: '+45 现金，-4 压力，+3 技能',
        narrative: '工时记录干干净净通过审核，学弟妹还爽快付了你一笔考前辅导费。',
      },
      package_notes: {
        label: '把实验笔记整理成可售卖的数字资料包',
        hint: '-10 精力，+3 技能，获得 1 份数字技术服务',
        narrative: '你把图表和代码模板梳理成精致成品，随时能在各区卖给需要的人。',
      },
      grind_labs: {
        label: '暂停校外兼职，全力闭关冲刺实验课',
        hint: '-12 精力，+3 技能，+5 压力',
        narrative: '泡在实验室狂啃专业课让技术功底猛涨，只是肩膀略微发紧。',
      },
    },
  },
  stu_hall_supper: {
    title: '金文泰午夜项目组宵夜局',
    description: '项目小组终于在十一点四十五分改完最后一个程序漏洞，大家起哄要去吃二十四小时印度煎饼配拉茶。',
    choices: {
      join_supper: {
        label: '一起去拼芝士煎饼和姜味拉茶',
        hint: '-12 现金，-12 压力，+10 心情，+4 精力，+3 声望',
        narrative: '午夜热气腾腾的煎饼把快崩溃的队友变成了过命交情。',
      },
      sleep_early: {
        label: '直接回宿舍踏踏实实睡够八小时',
        hint: '+15 精力，+4 健康，-6 压力',
        narrative: '忍住高热量夜宵的诱惑，第二天早八醒来头脑格外清醒。',
      },
    },
  },
  eu_aircon_shock: {
    title: '季度电费单带来的冷气震撼',
    description: '武吉士的采光小公寓住着惬意，直到连续几周下午开足冷气后的季度新能源账单寄到信箱。',
    choices: {
      pay_and_audit: {
        label: '乖乖缴清账单并改用风扇加定时省电模式',
        hint: '-110 现金，+3 技能，-4 压力',
        narrative: '钱包肉痛了一下，但学会智能定时省电后，再也不用提心吊胆了。',
      },
      cowork_library: {
        label: '先交部分款项，白天改去公共图书馆蹭冷气办公',
        hint: '-45 现金，+3 技能，+4 心情',
        narrative: '既省下电费，又顺便发现市中心几间安静好坐的历史馆阅览室。',
      },
      defer_bill: {
        label: '先拖到下笔自由职业尾款到账再交',
        hint: '+10 压力，-6 心情，-3 声望',
        narrative: '催缴提示单静静躺在厨房台面上，每天早上看着都有点心烦。',
      },
    },
  },
  eu_design_pitch: {
    title: '甘榜格南精品咖啡提案急单',
    description: '克洛伊介绍认识的一位创意主理人约你在哈芝巷喝杯小白咖啡，临时要一份快闪品牌视觉情绪板。',
    choices: {
      deliver_deck: {
        label: '一下午赶出精致提案赚取即时顾问费',
        hint: '-14 精力，+180 现金，+3 声望，克洛伊好感 +5',
        narrative: '利落的版式设计当场拿下单子，克洛伊也把你列进她最信任的自由合作名单。',
      },
      barter_studio_gear: {
        label: '用轻咨询换取工作室富余的潮流配饰样品',
        hint: '-8 精力，获得 1 件潮牌饰品，克洛伊好感 +4',
        narrative: '对方爽快塞给你一套高品质限量配饰，拿去乌节路或滨海湾转手利润可观。',
      },
    },
  },
  my_kopitiam_fluency: {
    title: '咖啡店点单暗号神救援',
    description: '午市高峰排队挤满人，两位刚来的外籍新人对着语速飞快的茶水阿叔彻底愣住，后面队伍开始焦躁。',
    choices: {
      translate_orders: {
        label: '顺手帮忙翻译成地道少糖加冰黑咖啡口诀',
        hint: '-6 精力，+3 声望，+8 心情，陈阿叔好感 +5',
        narrative: '茶水阿叔笑着夸你点单利落，还多往你的小碟里塞了一块咖椰吐司。',
      },
      treat_teh_chat: {
        label: '花 3 新元点杯拉茶和阿叔用方言闲聊几句',
        hint: '-3 现金，-8 压力，+6 心情，陈阿叔好感 +6',
        narrative: '几句熟悉亲切的方言寒暄，瞬间让你找回长堤对岸的家乡松弛感。',
      },
    },
  },
  my_spass_quota_squeeze: {
    title: '季度准证名额收紧风声',
    description: '人事部悄悄透露本季度工作准证名额吃紧，续签时会优先保留多岗技能员工。',
    choices: {
      cross_train: {
        label: '主动学习收银与仓储系统做跨岗替补',
        hint: '-14 精力，+6 压力，+3 技能',
        narrative: '能同时顶住两块业务后，你在名额评估表上的位置瞬间稳如泰山。',
      },
      evening_course: {
        label: '买本表格与运营实战手册下班恶补',
        hint: '-38 现金，+3 技能',
        narrative: '你做出的自动排班表在周一例会上立刻让管理层眼前一亮。',
      },
      stay_steady: {
        label: '稳住本职节奏，不透支身体硬卷',
        hint: '+4 精力，-4 压力',
        narrative: '踏踏实实把手头工作做到位，既省心又护住了精力条。',
      },
    },
  },
  my_bak_kwa_errand: {
    title: '顺路帮同事带肉干的跑腿费',
    description: '本地同事听说你要回家一趟，拜托你顺道带一盒真空包装节日肉干回来，还坚持要给你跑腿补贴。',
    choices: {
      deliver_favor: {
        label: '顺手带回礼盒并收下答谢补贴',
        hint: '-10 精力，+25 现金，获得 1 份进口热门零食，+3 声望',
        narrative: '同事报销了车马辛苦费，还非让你把多买的一袋密封零食留着自己解馋。',
      },
      polite_raincheck: {
        label: '婉拒带货请求，这周轻装过关',
        hint: '+4 精力，-3 压力',
        narrative: '两手空空过关口通道，连排队安检都快了二十分钟。',
      },
    },
  },
  in_mustafa_midnight: {
    title: '慕斯达法午夜清仓扫货',
    description: '晚上十一点半路过赛阿威路，二十四小时百货底层正把一批转换插头、充电宝和草本按摩膏贴上特价标。',
    choices: {
      grab_electronics: {
        label: '收下一套特价全新封膜数码充电配件包',
        hint: '-85 现金，-6 精力，获得 1 件二手数码产品',
        narrative: '在白炽灯下仔仔细细验完封口，这批实用货转头去市中心就能稳赚一笔。',
      },
      herbal_balm: {
        label: '买罐印度红茶和清凉肩颈膏回房放松',
        hint: '-18 现金，+6 健康，-8 压力',
        narrative: '回家泡杯热姜茶再抹上药膏，久坐写代码的僵硬脖子很快松快下来。',
      },
      window_shop: {
        label: '在热闹灯火里逛一圈空手散步回家',
        hint: '-5 压力，+4 心情',
        narrative: '一分钱不花，只在小印度午夜烟火气里逛了一圈就把烦恼抛到脑后。',
      },
    },
  },
  in_cert_voucher: {
    title: '云计算认证考试补贴名额',
    description: '技术主管发来通知，部门月底有一批限时补贴的云架构师认证考位即将过期。',
    choices: {
      cram_and_sit: {
        label: '自付部分报名费突击刷题直接拿下认证',
        hint: '-60 现金，-16 精力，+6 压力，+4 技能，+4 声望',
        narrative: '顺利过线拿到徽章！主管当场把成绩单转发给了大区管理层。',
      },
      study_group_raju: {
        label: '叫上拉朱周末一起白板刷架构模拟题',
        hint: '-10 精力，+3 技能，拉朱好感 +5',
        narrative: '两人在咖啡店餐巾纸上推演分布式架构，实战手感一下练了出来。',
      },
      skip_cycle: {
        label: '先把现金留稳，等下个季度再考',
        hint: '+6 压力，-6 心情',
        narrative: '保住周末睡眠和钱包厚度，步伐照样稳健。',
      },
    },
  },
  in_cricket_turf: {
    title: '周日清晨加冷草坪板球局',
    description: '实龙岗路一带的球友约好天亮后去加冷草坪打场网球版板球，赶在正午烈日晒人前收工。',
    choices: {
      play_match: {
        label: '亲自上阵投六个快球外加全场扑救',
        hint: '-12 精力，+6 健康，-14 压力，+12 心情，穆图好感 +5',
        narrative: '两次飞身接杀引来全场喝彩，穆图散场后大手一挥请全队吃薄饼。',
      },
      spectate_chai: {
        label: '拎上冰青柠汁在树荫下帮忙记分呐喊',
        hint: '-10 现金，-8 压力，+8 心情，穆图好感 +4',
        narrative: '坐在树荫里记分吹风，既交了朋友又完全不伤膝盖。',
      },
    },
  },
  ph_double_shift_vip: {
    title: '旅行团扎堆提前入住突发状况',
    description: '人手本来就紧的下午突然提前到两车旅游团，大堂瞬间被拖着行李的旅客挤满。',
    choices: {
      lead_floor: {
        label: '顶上前台主导快速分流办理并拿加班激励',
        hint: '-16 精力，+8 压力，+85 现金，+4 声望',
        narrative: '好几位客人专门记下你的名字点赞，值班经理顺手批了一笔服务奖金。',
      },
      team_huddle: {
        label: '和马特奥搭档分工贴行李牌、顺畅疏导排队',
        hint: '-10 精力，+3 声望，+6 心情，马特奥好感 +4',
        narrative: '默契配合把差点炸锅的大堂在二十分钟内理得井井有条。',
      },
    },
  },
  ph_balut_karaoke_night: {
    title: '发薪夜卡拉欢唱配烤串局',
    description: '发薪日刚到账，巴耶利峇这帮同乡伙伴就订了间小包厢，端出炒粉和烤串邀你一展歌喉。',
    choices: {
      host_round: {
        label: '一起凑份子吃喝尽兴，连唱拿手金曲',
        hint: '-28 现金，-18 压力，+15 心情，马特奥好感 +5',
        narrative: '两个小时笑声伴着合唱不断，大家走出门口时整个人都轻快了。',
      },
      drop_by_briefly: {
        label: '露面唱一首、小拼一盘烤串就节制收场',
        hint: '-8 现金，-8 压力，+8 心情',
        narrative: '既捧了场又没超支，开心和预算两边都顾到了。',
      },
      video_call_home: {
        label: '留在住处边吃晚饭边和家里视频连线',
        hint: '+8 精力，-6 压力，+10 心情',
        narrative: '听着屏幕那头家人叽叽喳喳讲笑话，一分钱不花照样满血复活。',
      },
    },
  },
  ph_standing_shift_care: {
    title: '十小时连班足弓救护计划',
    description: '连续在大理石地面站班让你脚跟隐隐作痛，偏偏明天又要接新一轮周末长班。',
    choices: {
      orthopedic_insoles: {
        label: '买双减震鞋垫和冰感舒缓凝胶',
        hint: '-32 现金，+10 健康，+8 精力，-6 压力',
        narrative: '第二天穿进工鞋瞬间像换了双脚，接下来整周站班都轻松不少。',
      },
      hot_salt_soak: {
        label: '睡前用温盐水认真泡脚加拉伸小腿',
        hint: '+6 健康，+10 精力，-5 压力',
        narrative: '安静泡足二十分钟再做几组拉伸，酸胀感很快散了一大半。',
      },
    },
  },
  stu_cca_fair: {
    title: '校园社团招新与商业案例大赛',
    description: '教学楼连廊摆满社团摊位，校际创业路演正招募熟悉多语种的现场统筹助手。',
    choices: {
      join_organizing: {
        label: '接下控场执行位，顺便与凯文对接评委嘉宾',
        hint: '-12 精力，+4 声望，凯文好感 +5',
        narrative: '干练的现场控时让你和两位行业评委以及凯文都混成了熟脸。',
      },
      grab_freebies: {
        label: '沿路领取赞助商帆布袋和全新快充数据线',
        hint: '-4 精力，获得 1 个手机快充配件，+4 心情',
        narrative: '别人逛完一圈只拿传单，你精准薅回一条原装全新编织快充线。',
      },
      skip_crowds: {
        label: '钻进安静的自习隔间躲开人潮喘口气',
        hint: '+5 精力，-6 压力',
        narrative: '远离喇叭和传单声安静待一小时，脑子清爽了不少。',
      },
    },
  },
  stu_textbook_flip: {
    title: '毕业学长离校甩卖书桌好物',
    description: '即将离校的毕业生在宿舍群里打包出科学计算器、台灯和实验配件，一共只要三十新元。',
    choices: {
      buy_and_resell: {
        label: '火速拿下整套设备，自留或转手新生都划算',
        hint: '-30 现金，+3 技能，获得 1 件二手数码产品',
        narrative: '单是那台几乎全新的编程计算器，市价就顶你掏出的四倍了。',
      },
      borrow_library: {
        label: '继续啃图书馆电子馆藏，稳稳省下三十块',
        hint: '+3 技能，-2 压力',
        narrative: '花十分钟在学校数据库里下全电子教材，钱包一毛未少。',
      },
    },
  },
  stu_dengue_fogging: {
    title: '宿舍区骨痛热防蚊喷雾大检查',
    description: '金文泰周边连续通报两起病例，环境局工作人员傍晚进驻宿舍楼逐层排查并喷洒浓烟。',
    choices: {
      repellent_net: {
        label: '自费买香茅贴并彻底清理阳台积水托盘',
        hint: '-14 现金，+6 健康，+3 声望',
        narrative: '巡检员看着你门口干干净净直点头，夜里再没听见蚊子嗡嗡响。',
      },
      library_shelter: {
        label: '带着电脑躲进中央图书馆吹冷气刷题到晚间',
        hint: '-6 精力，+3 技能，+2 健康',
        narrative: '完美避开刺鼻烟雾，还顺手把整套高数作业写得干干净净。',
      },
    },
  },
  eu_networking_rooftop: {
    title: '驳船码头创意机构社交酒会',
    description: '克洛伊转发来一场河畔露台创意沙龙邀请函，不少独立工作室主理人都会到场找合作外援。',
    choices: {
      attend_open_bar: {
        label: '点杯精酿苏打水，主动向三位主理人自荐',
        hint: '-40 现金，-8 精力，+4 声望，克洛伊好感 +6',
        narrative: '散场前就有两位创始人找你要联系方式，克洛伊还把你引荐给了整桌圈内人。',
      },
      coffee_followup: {
        label: '避开昂贵酒水单，改约明早简短咖啡碰面',
        hint: '-4 精力，+3 声望，克洛伊好感 +4',
        narrative: '清晨九点清醒深聊反而更让人印象深刻，花销还不到酒会零头。',
      },
      evening_walk: {
        label: '独自沿着新加坡河散步看夜景放空',
        hint: '-10 压力，+8 心情',
        narrative: '看着驳船缓缓划过灯火辉煌的老店屋，突然又想起自己飞来南洋的初衷。',
      },
    },
  },
  eu_tropical_rain_ruin: {
    title: '凌晨暴风雨掀湿百叶窗台',
    description: '一阵猛烈的黎明热带飑线把雨水斜斜灌进武吉士老店屋百叶窗缝隙，墙角渗出一片水渍。',
    choices: {
      buy_dehumidifier: {
        label: '买齐吸湿盒和防渗封条彻底封好窗缝',
        hint: '-48 现金，+5 健康，-6 压力，+3 声望',
        narrative: '屋里迅速恢复干爽不生霉斑，房东路过检查时也赞不绝口。',
      },
      wipe_and_ventilate: {
        label: '立刻拿毛巾擦干并开窗对流吹干一上午',
        hint: '-12 精力，+2 健康，-3 压力',
        narrative: '赶在午后湿气再度返潮前保住了地毯，靠双手省下一笔维修钱。',
      },
    },
  },
  eu_kopi_challenge: {
    title: '挑战咖啡店阿叔的终极点单口诀',
    description: '受够了动辄八新元的精品拿铁，你决定亲自站上组屋咖啡摊前，用现学南洋黑话点一杯冰咖啡。',
    choices: {
      order_kopi_c_kosong: {
        label: '一口气稳稳喊出“加淡奶无糖少冰打包”',
        hint: '-2 现金，-6 压力，+8 心情，+3 声望',
        narrative: '茶水阿叔挑起眉毛露出赞许神色，两新元就递来一杯冰爽顺滑的本地灵魂饮品。',
      },
      ask_bernard_tip: {
        label: '笑着请排在前面的伯纳德现场教两句暗号',
        hint: '-4 压力，+6 心情，伯纳德好感 +4',
        narrative: '伯纳德六十秒给你拆解清楚少糖加厚全套术语，笑得差点捧腹。',
      },
    },
  },
  ev_company_restructuring: {
    title: '公司突然架构重组裁员',
    description: '管理层临时召开全员大会，宣布部门立即缩编降本。',
    choices: {
      take_paycut: {
        label: '接受降薪百分之十五先保住饭碗',
        hint: '薪资 -15%，+12 压力，-10 精力',
        narrative: '岗位算是保住了，但每次发薪看着少了百分之十五还是心里堵得慌。',
      },
      accept_severance: {
        label: '拿 180 新元遣散费离开并重新求职',
        hint: '+180 现金，失去当前工作，+10 压力',
        narrative: '收好工作电脑和 180 新元补偿干脆离开，你得赶紧找下一份出路。',
      },
      leverage_reputation: {
        label: '凭高口碑据理力争保住全额薪资（需声望 60+）',
        hint: '需 60+ 声望 · -12 精力，+8 压力，全薪留任',
        narrative: '平时攒下的好口碑在关键时刻护住了你的完整合同。',
      },
    },
  },
  ev_flu_outbreak: {
    title: '地铁与办公室流感爆发',
    description: '车厢和工位周围咳声一片，到了下午你也开始发冷发热。',
    choices: {
      gp_and_rest: {
        label: '去社区诊所正规看病拿药休息',
        hint: '-55 现金，-10 精力，+4 健康',
        narrative: '诊费肉痛，但及时吃药把高烧压了下去。',
      },
      otc_meds: {
        label: '药房买点润喉糖和退烧贴硬撑',
        hint: '-18 现金，-4 健康，+5 压力',
        narrative: '勉强扛过今天的工作，但嗓子依然又干又哑。',
      },
      ignore_flu: {
        label: '不花一分钱硬扛过去',
        hint: '-18 健康，-10 精力，+8 压力',
        narrative: '顶着高烧挤湿热地铁，健康值瞬间掉了一大截。',
      },
    },
  },
  ev_lease_renewal_shock: {
    title: '租约中期水电房租调价',
    description: '房东发来电费账单与冷气维护通知，要求租客分摊大幅上涨的费用。',
    choices: {
      absorb_weekly_hike: {
        label: '接下来七天每天多交 14 新元附加费',
        hint: '未来 7 天日租 +14 新元，+6 压力',
        narrative: '未来一整周的每日刚性房租支出瞬间加重。',
      },
      pay_lump_settlement: {
        label: '一次性结清 95 新元水电补贴以锁定原租',
        hint: '-95 现金，+3 压力',
        narrative: '今天钱包大出血，但至少日租没有继续往上跳。',
      },
    },
  },
  ev_market_crackdown: {
    title: '街头面交摆摊突击合规检查',
    description: '市镇巡查员路过你的路边二手交货点，指出缺少临时摊位申报手续。',
    choices: {
      pay_compliance_fine: {
        label: '交 65 新元行政罚款低调息事宁人',
        hint: '-65 现金，+4 压力',
        narrative: '肉痛交了罚款，对方当场结案没有留下额外记录。',
      },
      eat_rep_hit: {
        label: '赶紧收摊吃下口头警告',
        hint: '-8 声望，+10 压力',
        narrative: '消息传进邻里群里，你的本地口碑受到不小影响。',
      },
    },
  },
  lg_mom_tupperware: {
    title: '妈妈突袭地铁口送来保温盒',
    description: '下班走出地铁站，妈妈提着两层装满咖喱鸡和切好木瓜的饭盒在出口等你，念叨着“外面吃没营养”。',
    choices: {
      accept_tupperware: {
        label: '抱抱老妈收下咖喱鸡，保证按时吃饭',
        hint: '+12 精力，-10 压力，+10 心情，+2 健康',
        narrative: '连吃三顿家里炖的咖喱鸡，让你想起搬出来虽然辛苦，但身后永远有家撑腰。',
      },
      treat_parents_zichar: {
        label: '坚持掏出 28 新元请爸妈吃顿煮炒证明自己过得很好',
        hint: '-28 现金，-8 压力，+12 心情，+3 声望',
        narrative: '看着爸妈在你抢着买单时露出的骄傲笑容，加班再累也值了。',
      },
    },
  },
  lg_bto_peer_pressure: {
    title: '同学宵夜局的买房与起薪攀比',
    description: '东海岸宵夜聚会上，老同学聊着各自起薪、预购组屋排队号和投资收益，空气里飘起微妙的压力。',
    choices: {
      laugh_and_focus: {
        label: '笑笑带过，稳住自己的四十天节奏',
        hint: '-6 压力，+5 心情，+3 技能',
        narrative: '每个人都有自己的赛道，你心平气和回家继续打磨自己的副业本领。',
      },
      split_supper_tab: {
        label: '凑 24 新元分摊烤魔鬼鱼和夜宵，顺便维系圈子',
        hint: '-24 现金，+3 声望，+5 心情',
        narrative: '闲聊间有位朋友顺手给你透了个靠谱外包和市场风向。',
      },
    },
  },
  lg_first_utility_bill: {
    title: '独自租房后的采购清醒剂',
    description: '同一周里洗衣液、洗洁精和纸巾齐刷刷用光，你才切身体会到家里补给站不是自动刷新的。',
    choices: {
      meal_prep_sunday: {
        label: '花一下午学备餐和自己烫衬衫，精打细算过日子',
        hint: '-10 精力，+3 技能，-4 压力',
        narrative: '认真当一回成熟大人后，下周的开销和时间都安排得明明白白。',
      },
      stock_up_tampines: {
        label: '去淡滨尼邻里平价店囤一批居家日用好物',
        hint: '-32 现金，获得 1 件小家电与居家用品',
        narrative: '顺手抢到一台清仓迷你电水壶套装，自留或拿去市区转卖都划算。',
      },
    },
  },
  lg_alumni_referral: {
    title: '校友群突发内推与项目急招',
    description: '当年毕业设计的学长在校友群里艾特应届生，急找靠谱新人去面试或接短期项目。',
    choices: {
      polish_portfolio: {
        label: '熬夜把作品集和履历改漂亮后立刻发过去',
        hint: '-12 精力，+3 技能',
        narrative: '你整理得清清楚楚的项目复盘直接被转发给了两位用人主管。',
      },
      coffee_with_kelvin: {
        label: '花 12 新元约凯文喝咖啡请教面试与谈薪技巧',
        hint: '-12 现金，-6 压力，+3 技能，凯文好感 +6',
        narrative: '凯文一眼指出简历里的两个盲区，聊完底气足了不少。',
      },
    },
  },
  lg_roommate_chore_friction: {
    title: '合租厨房水池的卫生小摩擦',
    description: '在家里习惯了整洁规矩，如今跟三位喜欢把马克杯泡在水池过夜的陌生室友合租，耐心正在经受考验。',
    choices: {
      chill_chore_chart: {
        label: '买 10 新元清洁湿巾，和气商量一张值日表',
        hint: '-10 现金，-6 压力，+3 声望',
        narrative: '用温和沟通代替生闷气，室友反而成了相互照应的好邻里。',
      },
      headphones_zen: {
        label: '戴上降噪耳机先忍一晚，不把精力耗在小事上',
        hint: '+4 压力，+3 精力',
        narrative: '省下力气应付明天的班次，只是看着水池还是有点心塞。',
      },
    },
  },
  mm_peninsula_mohinga: {
    title: '柏龄广场周日鱼汤粉聚会',
    description: '周日下午，同乡们聚在柏龄广场旁喝着热腾腾的缅甸鱼汤粉，彼此分享招工信息与默默打气。',
    choices: {
      share_mohinga: {
        label: '花 10 新元拼碗鱼汤粉并交换本地求职门路',
        hint: '-10 现金，-12 压力，+12 心情，+3 声望',
        narrative: '熟悉的香茅鱼汤下肚，压在心口的大石终于松动了不少。',
      },
      help_translate_form: {
        label: '顺手帮刚抵新的一家子填写诊所登记表格',
        hint: '-8 精力，+3 声望，+8 心情',
        narrative: '对方红着眼眶连声道谢，拉别人一把也让你找回前行的力量。',
      },
    },
  },
  mm_pass_renewal_anxiety: {
    title: '凌晨一点核对护照与准证',
    description: '过往经历让你半夜一点惊醒，反复检查护照有效期、工作准证原件和云端备份。',
    choices: {
      organize_docs: {
        label: '把所有证件重新扫描加密备份，踏实去睡',
        hint: '-8 精力，-8 压力，+3 技能',
        narrative: '看着整整齐齐的加密文件夹，你终于长舒一口气躺回床上。',
      },
      doomscroll_news: {
        label: '刷着家乡消息一直盯到凌晨三点',
        hint: '-12 精力，+12 压力，-4 心情',
        narrative: '隔着屏幕看着远方消息揪心一整晚，天亮时眼眶发酸。',
      },
    },
  },
  mm_hundi_transfer_delay: {
    title: '家乡汇款确认迟迟未到',
    description: '国内停电导致本周寄给父母的生活费迟迟没有收到确认回执，手机安静得让人心慌。',
    choices: {
      use_licensed_counter: {
        label: '多花 15 新元走稳妥的持牌汇款柜台加急确认',
        hint: '-15 现金，-8 压力，+6 心情',
        narrative: '两小时后妹妹发来收款截图，家里老小都平安无恙。',
      },
      wait_anxiously: {
        label: '守住手头现金，焦急等待信号恢复',
        hint: '+10 压力，-4 心情',
        narrative: '你每隔十分钟看一次手机，直到深夜终于等来报平安消息。',
      },
    },
  },
  mm_burmese_tea_gift: {
    title: '朋友捎来的茶叶沙拉与奶茶包',
    description: '从曼谷飞来的朋友给你带了几包密封缅甸腌茶叶和速溶奶茶，满屋都是家乡味道。',
    choices: {
      host_corridor_tea: {
        label: '拌一盘正宗茶叶沙拉请室友们尝鲜',
        hint: '-6 精力，-8 压力，+10 心情，+3 声望',
        narrative: '室友们对香脆烤豆和茶叶沙拉赞不绝口，走廊气氛格外温暖。',
      },
      sell_spare_packs: {
        label: '自己留一半，多余的进口茶包留着转手变现',
        hint: '获得 1 份进口热门零食，+4 心情',
        narrative: '紧俏的家乡特产拿去牛车水或武吉士很快就能换回实用现金。',
      },
    },
  },
  mm_freelance_translation: {
    title: '社区援助站双语文件加急翻译',
    description: '本地法律援助诊所连夜急需一份缅英双语材料翻译，帮一位刚流落到此的同胞补齐申请。',
    choices: {
      take_translation: {
        label: '熬一晚认真译完并收下 95 新元稿酬',
        hint: '-14 精力，+95 现金，+3 技能',
        narrative: '精准的译文顺利帮对方办妥手续，诊所感激地付给你 95 新元酬劳。',
      },
      decline_for_rest: {
        label: '转介给靠谱朋友接手，自己抓紧休息回血',
        hint: '+8 精力，-6 压力',
        narrative: '既没耽误事情，也让连轴转的大脑难得喘了口气。',
      },
    },
  },
  ev_pandemic_circuit_breaker: {
    title: '突发公共卫生分级管控',
    description: '多区出现突发聚集性疫情，当局宣布收紧安全距离措施：暂停街头面交摆摊与非必要跨区出行。',
    choices: {
      comply_stock_up: {
        label: '花 45 新元补齐日用物资，就地配合管控',
        hint: '-45 现金，未来 3 天禁止市集交易，2 天禁止跨区出行，+6 压力',
        narrative: '傍晚前超市渐渐恢复平静，未来几天只能留在当前街区熬过管控期。',
      },
      stay_put_bunk: {
        label: '不额外花钱囤货，待在住处硬扛管控期',
        hint: '未来 3 天禁止市集交易与跨区出行，+10 压力，-4 心情',
        narrative: '一连三天无法跨区跑单也无法倒卖商品，只能靠日常工资或储蓄周转。',
      },
    },
  },
  ev_mrt_signal_disruption: {
    title: '全岛地铁信号故障与特大暴雨',
    description: '一场突如其来的季候风暴雨引发多条地铁线信号故障，跨区接驳大排长龙、车费暴涨四倍。',
    choices: {
      shelter_in_district: {
        label: '今天先留在当前街区活动，等明天抢修完成',
        hint: '今天禁止跨区出行（1天），+4 压力',
        narrative: '你果断避开人挤人的接驳巴士长龙，等地铁连夜恢复运营。',
      },
      pay_surge_cab: {
        label: '咬牙掏 50 新元溢价叫私家车保证全天通行',
        hint: '-50 现金，+6 压力，保持正常出行',
        narrative: '钱包肉痛地少了一截，但至少今天跨区办事完全没耽误。',
      },
    },
  },
  ev_market_bubble_surge: {
    title: '潮玩盲盒一夜暴涨百分之八十五',
    description: '一条爆款开箱视频引爆全岛收藏圈，限量潮玩今日全区市价狂飙百分之八十五，但热潮明天就会回落。',
    choices: {
      ride_bubble_today: {
        label: '关注全岛市场暴涨行情，趁今晚回落前果断套现',
        hint: '限量潮玩今日市价 +85%（次日回落），+4 压力',
        narrative: '滨海湾和乌节路买家疯狂抢货！手里有货的话赶紧趁今天高价出手。',
      },
      stay_calm_observer: {
        label: '不盲目追高接盘，冷静观察市场规律',
        hint: '-3 压力，+3 技能',
        narrative: '稳住心态不跟风接最后一棒，反而摸清了几分价格周期。',
      },
    },
  },
  ev_market_overnight_crash: {
    title: '数码产品隔夜行情腰斩雪崩',
    description: '一批清仓大货连夜涌入新加坡二手市场，二手数码产品全岛报价一夜暴跌百分之五十。',
    choices: {
      absorb_market_crash: {
        label: '咬牙承受全岛数码行情腰斩冲击',
        hint: '二手数码今日市价 -50%，+10 压力，-4 心情',
        narrative: '同行恐慌抛售把报价砸穿地板，手里囤着数码货的人今天心里都在滴血。',
      },
      buy_distressed_dip: {
        label: '趁恐慌期花 65 新元抄底收一件低价二手数码',
        hint: '-65 现金，获得 1 件二手数码产品，数码今日市价 -50%，+6 压力',
        narrative: '你在别人割肉时逆向捡漏一件，就等明天行情回暖翻身。',
      },
    },
  },
  ev_cdc_vouchers: {
    title: '新加坡公民邻里消费券发放',
    description: '新一轮官方邻里消费券正式发放给本地公民家庭，全岛小贩中心与社区超市均可扫码核销。',
    choices: {
      offset_daily_bills: {
        label: '领取并用于日常超市采购，直接省下现金开销',
        hint: '+110 现金结余，-6 压力',
        narrative: '在邻里超市刷消费券结账，实打实省下 110 新元现金拿去交房租和还学贷。',
      },
    },
  },
  ev_toto_snowball: {
    title: '六点五十五分八百万多多积宝长龙',
    description: '八百万新元多多累积大奖引爆全岛，截止下注前五分钟邻里投注站外排起四十人长龙。',
    choices: {
      buy_quick_pick: {
        label: '凑热闹排队花 10 新元机选一注碰碰运气',
        hint: '-10 现金，+6 心情，-4 压力',
        narrative: '虽然没中头奖豪宅，但中了两位数小奖净赚 15 新元，还体验了一把最地道的邻里仪式感！',
      },
      skip_toto_line: {
        label: '笑着看大家排队，把 10 新元留着加餐',
        hint: '+2 技能，-2 压力',
        narrative: '把发财梦留给别人，自己转身花四块买盘香喷喷的鸡饭。',
      },
    },
  },
  ev_scamshield_trap: {
    title: '可疑银行与包裹补缴钓鱼短信',
    description: '赶地铁换乘时手机突然跳出催缴短信，声称银行卡即将冻结，要求立刻点链接核验两块九包裹费。',
    choices: {
      report_scamshield: {
        label: '冷静停步核对官方应用并顺手举报诈骗号',
        hint: '-4 精力，+6 声望，+4 心情',
        narrative: '一分钱没丢！顺手向反诈平台举报假号，还帮更多街坊避开了陷阱。',
      },
      tap_link_rushed: {
        label: '迷迷糊糊点进链接，反应过来时已被盗刷',
        hint: '-140 现金，+12 压力，-6 心情',
        narrative: '冻结账户前还是被转走了一笔钱。血泪教训：陌生短信链接千万别点！',
      },
    },
  },
  ev_ah_long_flyer: {
    title: '免审核十分钟极速放款小广告',
    description: '手机收到一条包装精美的借贷消息，宣称十分钟到账 250 新元免抵押，小字里却藏着吓人的高额日息。',
    choices: {
      block_and_ignore: {
        label: '直接拉黑举报，坚持只走正规银行',
        hint: '+4 声望，-2 压力',
        narrative: '你果断拉黑了非法放贷号码。稳扎稳打远胜过掉进高利贷泥潭。',
      },
      take_predatory_cash: {
        label: '先拿 250 新元救急（总债务立刻增加 360 新元）',
        hint: '+250 现金，+360 债务，+14 压力，-6 声望',
        narrative: '现金是秒到账了，但账面上的总债务也瞬间暴涨了 360 新元。',
      },
    },
  },
  ev_pass_renewal_review: {
    title: '中期工作准证与绩效续签评估',
    description: '人事部安排了中期工作准证与岗位配额复核，评估团队成员是否值得加薪留任。',
    choices: {
      present_track_record: {
        label: '拿出高口碑与全勤表现争取留任加薪（需声望 55+）',
        hint: '需 55+ 声望 · 薪资 +10%，+6 声望，-6 压力',
        narrative: '主管对你的本地口碑与稳定产出赞不绝口，顺手批了百分之十留任加薪！',
      },
      commit_extra_hustle: {
        label: '表态周末多顶班，先稳稳保住续签名额',
        hint: '-12 精力，+8 压力，+3 声望',
        narrative: '准证续签材料顺利过关，只是接下来的班表压力明显大了些。',
      },
    },
  },
  ev_ict_reservist_notice: {
    title: '年度回营受训与工作交接周',
    description: '一年一度的回营受训通知刚好撞上你独立打拼的关键期，得把军营责任、工作交接和老战友叙旧一并安排妥当。',
    choices: {
      serve_and_network: {
        label: '爽快报到并与昔日同排战友叙旧联络感情',
        hint: '-10 精力，+3 声望，+4 心情',
        narrative: '和老战友在营区食堂喝咖啡聊近况，心情一下子舒畅了不少。',
      },
      prep_clean_handoff: {
        label: '报到前熬夜把工作交接清单整理得滴水不漏',
        hint: '-14 精力，+3 声望',
        narrative: '主管看着条理清晰的工作交接表直竖大拇指。',
      },
    },
  },
  ev_istana_open_house: {
    title: '总统府开放日草坪音乐野餐',
    description: '适逢公共假日，乌节路旁的总统府大门向公众敞开！铜管乐队在百年雨树下奏起欢快旋律，大家纷纷在碧绿大草坪上铺垫野餐。',
    choices: {
      picnic_and_band: {
        label: '花 10 新元买些冷饮小吃，在草坪席地听现场演奏',
        hint: '-10 现金，-16 压力，+16 心情，+5 声望，+4 健康',
        narrative: '吹着微风、听着现场铜管乐喝冰饮，连日来在狮城打拼的疲惫瞬间消散大半。',
      },
      tour_heritage_trees: {
        label: '沿着林荫步道逛天鹅池与历史建筑，拍几张夕阳大片',
        hint: '-4 精力，-12 压力，+12 心情，+3 声望',
        narrative: '在繁华市中心漫步幽静园林，免费收获一场身心放松的假日小旅行。',
      },
      volunteer_usher: {
        label: '在遮阳服务亭顺手帮忙指路当半天社区志愿者',
        hint: '-10 精力，-6 压力，+10 心情，+8 声望',
        narrative: '热心帮前来游园的一家老小指路拍照，收获满满善意和超棒的本地口碑。',
      },
    },
  },
  ev_caifan_fish_price: {
    title: '杂菜饭刺客：那块鱼到底算几块',
    description: '你随手点了份淋满咖喱汁的小块蒸鱼，摊主阿姨面不改色在计算器上按出十六块，身后还排着十二个人。',
    choices: {
      pay_silently: {
        label: '咽下委屈硬着头皮面对计算器',
        hint: '',
        narrative: '你硬着头皮看向阿姨手里的计算器。',
      },
    },
  },
  ev_caifan_auntie_doublescoop: {
    title: '收摊前阿姨一句“帅哥美女”多给两勺肉',
    description: '晚上八点一刻快收档时，杂菜饭阿姨笑眯眯喊了你一声“帅哥美女”，顺手往你盒子里多堆了一大勺红烧肉。',
    choices: {
      feast_happily: {
        label: '开心收下这份收摊限定双倍快乐餐',
        hint: '+12 精力，-8 压力，+10 心情，+2 健康',
        narrative: '一份素菜价格吃出双拼硬菜排面，这就是新加坡收档杂菜饭的浪漫。',
      },
      share_with_flatmate: {
        label: '拎回住处和室友一人一半分享豪华夜宵',
        hint: '+6 精力，-6 压力，+10 心情，+3 声望',
        narrative: '分量十足的饭盒让疲惫的一晚瞬间变成室友欢乐聚餐。',
      },
    },
  },
  ev_caifan_chope_standoff: {
    title: '食阁纸巾占座罗生门',
    description: '端着热腾腾的杂菜饭满场找位，好不容易看见一张四人空桌——正中间静静躺着一包两毛钱纸巾。',
    choices: {
      share_table_ask: {
        label: '礼貌等对方回来问一声能不能拼桌同坐',
        hint: '-4 压力，+6 心情，+3 声望',
        narrative: '“可以呀坐吧！”邻桌上班族几句家常寒暄让拥挤的食阁暖意融融。',
      },
      respect_sacred_chope: {
        label: '严格尊重本地纸巾占座铁律，端着盘子靠柱子立食',
        hint: '-4 精力，+3 声望，+3 心情',
        narrative: '绝不触碰别人的占座纸巾——你的本地生活融入度又高了一截。',
      },
    },
  },
  ev_caifan_curry_overflow: {
    title: '打包杂菜饭咖喱汁在包里决堤',
    description: '打包时特意跟阿姨说了句“多加咖喱汁”，结果挤地铁时塑料袋结松开，浓香咖喱在帆布包里缓缓漫开。',
    choices: {
      wet_wipes_rescue: {
        label: '冲进便利店花 4 新元买湿巾抢救电脑和文件',
        hint: '-4 现金，+4 压力，+2 技能',
        narrative: '极限抢险保住了随身设备，只是背包一整周都飘着淡淡咖喱香。',
      },
      rinse_and_eat: {
        label: '笑着拿茶水间纸巾擦干净，把剩饭照样吃光',
        hint: '-6 精力，+5 压力，+4 心情',
        narrative: '粒粒皆辛苦——擦干净袋子外沿后，这盒杂菜饭依然香喷喷。',
      },
    },
  },
  ev_bunk_snoring_symphony: {
    title: '凌晨两点上铺呼噜交响曲',
    description: '凌晨两点一刻，上铺室友的呼噜声飙出电锯分贝，头顶吊扇每转三圈还准时咯吱响一声。',
    choices: {
      buy_earplugs: {
        label: '下楼去二十四小时便利店花 6 新元买隔音耳塞',
        hint: '-6 现金，+4 精力，-2 压力',
        narrative: '这辈子花得最值的六新元——耳根清净后总算踏实睡了四个小时。',
      },
      pillow_over_ears: {
        label: '拿枕头死死捂住耳朵翻来覆去熬到天亮',
        hint: '-10 精力，+8 压力，-3 心情',
        narrative: '醒来脖子又酸又僵，更坚定了早日搬进单间的决心。',
      },
    },
  },
  ev_bunk_laundry_war: {
    title: '晾衣架袜子失踪与抢位战',
    description: '闷热雨夜三位室友同时洗衣服，晾衣杆寸土不让——你那只黑色工作袜还莫名其妙被染成了荧光粉。',
    choices: {
      buy_hanger_wheel: {
        label: '花 14 新元买个多夹圆盘挂钩挂在自己床栏',
        hint: '-14 现金，-3 压力，+4 心情',
        narrative: '果断开辟床头垂直领空后，终于不用再跟人抢晾衣架了。',
      },
      wear_mismatched_socks: {
        label: '穿着一黑一粉袜子套上长裤硬着头皮出门',
        hint: '+4 压力，+2 心情',
        narrative: '好在公司没人低头看脚踝，但合租上下铺的心酸又多了一笔。',
      },
    },
  },
  ev_bunk_midnight_call: {
    title: '半夜床帘外开免提视频通话',
    description: '刚要睡着，一帘之隔的室友突然开着最大音量免提视频通话，聊得热火朝天。',
    choices: {
      polite_nudge: {
        label: '礼貌探头请对方移步客厅小声聊',
        hint: '-4 精力，+3 声望，-2 压力',
        narrative: '对方连声道歉起身去了客厅——温和讲出底线其实很管用。',
      },
      silent_suffering: {
        label: '怕伤和气硬忍着听完一整场亲戚八卦',
        hint: '-8 精力，+8 压力，-4 心情',
        narrative: '你被迫听完了对方表妹婚礼全部流程，凌晨三点才勉强睡着。',
      },
    },
  },
  ev_bunk_midnight_supper: {
    title: '合租上下铺的三新元深夜炒泡面',
    description: '熬完长班回到窄小的合租房，两位室友敲敲床帘递来半盘热气腾腾的炒泡面——屋子虽挤，人情却暖。',
    choices: {
      join_bunk_supper: {
        label: '凑 3 新元一起蹲在塑料凳上边吃边聊近况',
        hint: '-3 现金，+6 精力，-10 压力，+10 心情，+3 声望',
        narrative: '三块钱的深夜泡面，让拥挤的合租上下铺瞬间有了家的温度。',
      },
      thank_and_sleep: {
        label: '谢过室友的好意，道声晚安早点歇息',
        hint: '+6 精力，-4 压力，+4 心情',
        narrative: '知道同屋人彼此照应，躺在窄床铺上也踏实了许多。',
      },
    },
  },
  ev_bunk_toilet_siege: {
    title: '半夜室友霸占厕所两小时',
    description: '凌晨十二点半，合租室友把全屋唯一的厕所反锁了整整两小时——里面短视频外放震天响，你站在门外急得团团转。',
    choices: {
      knock_and_negotiate: {
        label: '礼貌敲门问对方还要刷几条短视频',
        hint: '-3 精力，+3 压力，+2 声望',
        narrative: '十分钟后对方尴尬地开门出来——虽然社死，总算赶在一点前轮到你了。',
      },
      walk_to_kopitiam_toilet: {
        label: '认栽下楼花 2 新元买杯冰奶茶，借用二十四小时咖啡店洗手间',
        hint: '-2 现金，-6 精力，+6 压力，-2 心情',
        narrative: '没有什么比凌晨一点专程下楼去咖啡店上厕所更能体会合租心酸的了。',
      },
    },
  },
  ev_foodcourt_chope_tissue: {
    title: '午高峰食阁纸巾占座大战',
    description: '商场冷气食阁每张空桌都躺着一包两毛钱的纸巾“占座”，而你正端着滚烫的板面四处寻位。',
    choices: {
      hover_for_seat: {
        label: '老实站在角落等上一桌人起身让位',
        hint: '-4 精力，+3 压力，+2 心情',
        narrative: '等了十分钟终于坐进冷气十足的卡座——为了躲开正午热浪值了。',
      },
      share_long_table: {
        label: '礼貌询问独自吃饭的上班族能否拼桌对坐',
        hint: '-2 精力，+4 心情，+3 声望',
        narrative: '对方微笑着把包挪开——午休高峰期打工人之间难得的默契。',
      },
    },
  },
  ev_restaurant_service_charge: {
    title: '“加十加九消费税”账单清醒时刻',
    description: '菜单上 24 新元的意面看着还算合理，加上 10% 服务费、9% 消费税和 2 元冰水后，账单直接变成 31.20 新元。',
    choices: {
      split_and_laugh: {
        label: '体面刷卡结账，好好享受安静舒适的冷气环境',
        hint: '-8 现金，+6 心情，-4 压力',
        narrative: '虽然肉疼，但干净桌布和不用流汗的午餐确实让心情回血不少。',
      },
      skip_dessert_and_water: {
        label: '默默记下教训，下次一定看清菜单有没有标“++”',
        hint: '+4 压力，+2 声望',
        narrative: '你礼貌地对服务员微笑，内心发誓这个月再也不点 2 新元白开水了。',
      },
    },
  },
  ev_small_hdb_landlord_rules: {
    title: '组屋房东的冰箱贴规矩清单',
    description: '房东在冰箱上贴了张塑封告示：“冷气仅限晚十点至早六点，禁止煎炒烹炸，每周洗一次衣服。”',
    choices: {
      follow_rules_quietly: {
        label: '老实煮水饺配电风扇熬过闷热下午',
        hint: '-4 精力，+5 压力，+3 声望',
        narrative: '只要不得罪房东就能保住便宜房租，哪怕下午三点房间热得像桑拿。',
      },
      negotiate_aircon_addon: {
        label: '每月多加 35 新元商量周末白天也能开冷气',
        hint: '-35 现金，+6 精力，-6 压力，+5 心情',
        narrative: '房东点头同意了——周末吹着冷气睡午觉简直太值了。',
      },
    },
  },
  ev_furnished_hdb_towncouncil: {
    title: '清晨割草机与楼上敲砖交响',
    description: '早上八点一刻准时，市镇会割草机在窗外轰鸣，楼上邻居同时开始装修敲浴室瓷砖。',
    choices: {
      escape_to_library: {
        label: '收拾电脑逃去最近的国家图书馆蹭免费冷气',
        hint: '-3 精力，-4 压力，+4 心情',
        narrative: '免费 Wi-Fi、冰爽冷气加绝对安静——新加坡公共图书馆再次拯救打工人。',
      },
      noise_cancelling_push: {
        label: '戴上降噪耳机留在屋里硬扛',
        hint: '-6 精力，+6 压力',
        narrative: '一直熬到中午电钻才停下来午休，摘下耳机时耳朵还在嗡嗡作响。',
      },
    },
  },
  ev_shared_condo_pool_bbq: {
    title: '公寓泳池与周末烧烤局',
    description: '合租公寓室友订了周六晚上的会所烧烤亭，邀你带点肉串一起下楼吹风认识邻居。',
    choices: {
      join_condo_bbq: {
        label: '花 18 新元买沙爹和饮料下楼凑热闹',
        hint: '-18 现金，-6 压力，+10 心情，+3 声望',
        narrative: '泳池边的串灯与轻松闲聊，让你瞬间觉得昂贵的公寓房租也算值回票价。',
      },
      quick_lap_only: {
        label: '婉拒聚会，趁人少独自游二十个来回再睡',
        hint: '+6 精力，-5 压力，+4 心情',
        narrative: '楼下就有五十米标准泳池，是住公寓唯一从不后悔的奢侈享受。',
      },
    },
  },
  ev_private_studio_bliss: {
    title: '无人打扰的独立单间周日',
    description: '没有室友闹钟、不用抢厕所、冰箱食物也不会离奇失踪——阳光洒进只属于你的整洁单间。',
    choices: {
      meal_prep_sunday: {
        label: '花 12 新元买菜放音乐安心备好四天便当',
        hint: '-12 现金，+6 精力，-8 压力，+8 心情',
        narrative: '在自己的小厨房里慢悠悠做饭，在新加坡简直是顶级奢华体验。',
      },
      sleep_in_late: {
        label: '享受完全私密的周末，毫无愧疚多睡两小时',
        hint: '+12 精力，-10 压力，+8 心情',
        narrative: '虽然银行卡对单间房租很肉疼，但你的精神状态从来没这么松弛过。',
      },
    },
  },
  ev_singlish_walao_sotong: {
    title: '“哇佬欸，做么这样苏东？”',
    description:
      '主管语速飞快连珠炮飙出三句本地俚语：“哇佬欸，不要迷糊得像苏东，先去占好会议室，下午三点铁定搞定！”全组点头如捣蒜，只有你当场石化。',
    choices: {
      ask_colleague_translate: {
        label: '小声请教友善同事本地话里“苏东”和“占座”是什么意思',
        hint: '-2 精力，+5 心情，+3 声望',
        narrative: '原来“苏东”是迷糊得像乌贼。两人相视大笑，下午三点前顺利搞定准备。',
      },
      nod_and_guess: {
        label: '自信点头回一句“稳的啦！”然后靠蒙硬上',
        hint: '-4 精力，+6 压力，+2 心情',
        narrative: '结果你把茶水间当成二号会议室订了下来——全组齐声喊出一句“阿拉妈！”。',
      },
    },
  },
  ev_singlish_kopi_code: {
    title: '咖啡摊点单暗语大崩溃',
    description:
      '在小贩中心咖啡摊前，大叔正不耐烦盯着想点无糖冰黑咖啡的你。身后排队的本地人半秒甩出一句本地口诀：“冰乌咖啡无糖外带！”',
    choices: {
      practice_kopi_lingo: {
        label: '鼓起勇气用标准本地口音喊出全套冰黑咖啡暗语',
        hint: '-2 现金，+6 心情，+3 声望',
        narrative: '大叔咧嘴一笑夸你够稳！你拎着塑料袋装冰咖啡走开，感觉像刚拿了毕业证书。',
      },
      point_and_smile: {
        label: '指着招牌微笑比划“冰黑咖啡，不加糖，谢谢”',
        hint: '-2 现金，+3 压力，+2 心情',
        narrative: '咖啡还是顺利到手了，不过大叔边递袋子边顺嘴给你上了一堂免费点单口诀课。',
      },
      skip_kopi_for_water: {
        label: '瞬间社恐发作，连声抱歉后溜去喝白开水',
        hint: '+3 压力',
        narrative: '你暗暗发誓明早一定要把咖啡店加奶加糖减糖全套口诀背熟。',
      },
    },
  },
  ev_singlish_can_or_not: {
    title: '“行是行，只是有点啰嗦麻烦”',
    description:
      '你问供应商今天能不能送货，对方回道：“行啦行——就是有点麻烦而已，晚点我再看怎样啦。”你完全听不出这到底是行、不行、还是下周二。',
    choices: {
      reply_with_lah: {
        label: '入乡随俗回一句“好啊谢谢哈，晚点再通知我啦！”',
        hint: '-3 压力，+5 心情，+3 声望',
        narrative: '顺着对方加上本地语气词果然管用——下午四点半包裹准时送到。',
      },
      follow_up_formally: {
        label: '礼貌发一封三段式带时间节点的正式确认邮件',
        hint: '-4 精力，+4 压力',
        narrative: '对方只回了一个竖大拇指表情外加一句“搞定啦”，效率意外极高。',
      },
    },
  },
  ev_missed_last_mrt_ot: {
    title: '加班错过末班地铁与巴士',
    description:
      '加班到晚上十一点五十二分终于下班，你一路狂奔冲到地铁闸机口——却只能眼睁睁看着末班车卷帘门缓缓拉下，最后一班接驳巴士尾灯也消失在夜色里。',
    choices: {
      midnight_surge_grab: {
        label: '咬牙叫一辆午夜溢价网约车直接回家',
        hint: '-28 现金，-4 精力，+4 压力',
        narrative: '二十八新元的午夜附加费比加班还扎心，但好歹在十二点半前倒在了床上。',
      },
      night_walk_home: {
        label: '省下车费，沿着安静的组屋底层步行五十分钟回家',
        hint: '-12 精力，+8 压力，-3 心情',
        narrative: '凌晨一点路过几只流浪猫和二十四小时印度煎饼摊，你拖着酸痛的双腿一点一刻才到家。',
      },
    },
  },
  ev_company_restructure_layoff: {
    title: '公司突发架构重组裁员',
    description:
      '早上九点半突然弹出一个“组织架构调整”会议邀请，人事专员也在通话里。你所在的部门被整体裁撤——你的岗位今日起正式取消。',
    choices: {
      accept_severance_package: {
        label: '体面签署离职协议，领取 160 新元裁员补偿金',
        hint: '+160 现金，+12 压力，-10 心情，失去当前工作',
        narrative: '你平静地交回门禁卡。好歹这笔一百六十新元的补偿金能撑几天找下家。',
      },
      negotiate_reference_letter: {
        label: '向人事争取书面推荐信与 100 新元代通知金',
        hint: '+100 现金，+10 压力，-6 心情，+3 声望，失去当前工作',
        narrative: '人事答应出具书面推荐信并补发一百新元代通知金——虽是安慰，下一轮面试总能用上。',
      },
    },
  },
  ev_bulk_trading_raid: {
    title: '执法稽查：无证大宗倒卖罚款',
    description:
      '执法人员盯上了你高频大额的交易流水和鼓鼓囊囊的现金钱包，当场拦截检查。街区货品仅供个人自用——无证大宗倒卖属违法行为！',
    choices: {
      forfeit_all_cash: {
        label: '配合执法调查，手头全部现金被依法罚款没收',
        hint: '没收全部手头现金，+15 压力，-12 心情，-20 声望',
        narrative: '手头现金被当场全额没收。惨痛教训：交易量别太夸张，多余现金记得及时存进银行。',
      },
    },
  },
  ev_marina_bay_casino_loss: {
    title: '滨海湾赌场之夜',
    description:
      '夜晚路过滨海湾金碧辉煌的赌场大厅，筹码碰撞的声音诱惑着你进去碰碰运气。要上桌搏一把，还是克制离开？',
    choices: {
      roll_casino_dice: {
        label: '🎲 走上赌桌试一把手气',
        hint: '用手头现金搏一把，盈亏自负',
        narrative: '一局定胜负——筹码结算完毕，你心有余悸地离开了滨海湾赌场大厅。',
      },
      walk_away_casino: {
        label: '强忍诱惑转身离开赌桌，空手回家',
        hint: '-6 精力，+6 压力，-4 心情',
        narrative: '你硬生生把自己拖离灯红酒绿的赌桌——钱包保住了，但深夜疲惫与不甘心仍萦绕心头。',
      },
    },
  },
  ev_geylang_street_lamp: {
    title: '芽笼路灯下的暧昧霓虹',
    description:
      '夜宵后走在昏黄的芽笼巷口，一位踩着高跟鞋的艳丽女子迎着路灯朝你抛来媚眼：“帅哥今晚一个人呀？上楼坐坐放松一下嘛。”',
    choices: {
      follow_the_wink: {
        label: '一时把持不住，跟着对方走进店屋楼梯间',
        hint: '-120 现金，-10 精力，-12 压力，+10 心情，-6 声望',
        narrative: '一小时后你轻飘飘走回巷口，压力倒是彻底释放了，钱包却直接少了整整一百二。',
      },
      sprint_to_mrt: {
        label: '低头快步溜向阿裕尼地铁站，一分钱不花',
        hint: '-10 精力，+8 压力，-5 心情',
        narrative: '你靠双腿快步逃离巷口守住了钱包，回到房间时却又累又紧绷。',
      },
    },
  },
  ev_geylang_street_lamp_female: {
    title: '芽笼路灯下的暧昧霓虹',
    description:
      '夜宵后走在昏黄的芽笼巷口，一位穿着笔挺衬衫、笑容迷人的年轻公关倚在暖黄路灯下朝你轻眨眼：“小姐姐这周很累吧？楼上 VIP 厢房有好酒好歌，上去放松一下嘛。”',
    choices: {
      follow_the_wink: {
        label: '一时心动，跟着他走上霓虹闪烁的楼上厢房',
        hint: '-120 现金，-10 精力，-12 压力，+10 心情，-6 声望',
        narrative: '一小时的甜言蜜语、微醺特调与欢唱过后，你走出巷口时压力彻底释放，钱包却直接少了整整一百二。',
      },
      sprint_to_mrt: {
        label: '低头快步溜向阿裕尼地铁站，一分钱不花',
        hint: '-10 精力，+8 压力，-5 心情',
        narrative: '你靠双腿快步逃离巷口守住了钱包，回到房间时却又累又紧绷。',
      },
    },
  },
  ev_chinatown_peoples_park_massage: {
    title: '珍珠坊脚底按摩拉客',
    description:
      '走过牛车水珍珠坊外廊，一位热情的足浴店大姐一眼看出你步履沉重，举着塑封价目表迎上来：“哎呀你看起来好累喔！进来按三十分钟脚底嘛，双脚都快走不动啦！”',
    choices: {
      get_foot_massage: {
        label: '花 28 新元进店体验地道珍珠坊脚底穴位按摩',
        hint: '-28 现金，+6 精力，-5 压力，+2 心情',
        narrative: '师傅精准按到脚底痛点酸爽得你差点叫出声——钱包轻了些，但整个人确实松快了一点。',
      },
      smile_and_keep_walking: {
        label: '微笑拍拍钱包，拖着酸痛的双脚快步走向地铁站',
        hint: '-6 精力，+6 压力，-3 心情',
        narrative: '你忍着脚痛又躲过三张按摩传单，气喘吁吁才挤上地铁站扶梯。',
      },
    },
  },
  ev_orchard_skincare_ambush: {
    title: '乌节路“免费试用装”护肤拦路推销',
    description:
      '刚走出乌节路闪亮亮的大商场，一位嘴甜的护肤品推销员突然往你手里塞了一小包试用品：“等一下！你皮肤底子超好——进来两分钟免费做个贵宾肤质检测！”',
    choices: {
      polite_escape_wave: {
        label: '摆出冷漠赶时间表情说句“赶着开会”，快步穿出人群',
        hint: '-6 精力，+6 压力，-3 心情',
        narrative: '你硬着头皮躲开眼神快步突围——钱包保住了，但被一路缠着推销还是心累。',
      },
      trapped_buy_mini_serum: {
        label: '不好意思接过试用品，结果被拉进店里花 18 新元买了小瓶精华',
        hint: '-18 现金，-4 精力，+6 压力，+2 心情',
        narrative: '在强光灯下听了二十分钟连环推销后，你拎着迷你小瓶狼狈脱身，钱包又薄了一截。',
      },
    },
  },
  ev_bugis_street_earbuds_haggle: {
    title: '白沙浮街“原厂尾货”无线耳机砍价',
    description:
      '挤过人潮汹涌的白沙浮小巷，摊位大叔神秘兮兮凑过来压低声音：“老板，原厂蓝牙耳机——外面卖一百八，今天最后一盒只收十八块！”',
    choices: {
      buy_bugis_earbuds: {
        label: '花 18 新元赌一把“原厂尾货”无线耳机',
        hint: '-18 现金，五成神价捡漏或五成翻车白花钱',
        narrative: '你付了十八新元拆盒连上蓝牙——白沙浮街小摊的电子盲盒，买定离手！',
      },
      squeeze_past_crowd: {
        label: '捂紧口袋，一分不花硬挤过闷热拥挤的白沙浮人潮',
        hint: '-6 精力，+6 压力，-3 心情',
        narrative: '你靠硬挤人潮守住了钱包，钻出巷口时早已满头大汗、身心俱疲。',
      },
    },
  },
  ev_jiahao_unexpected_friendship: {
    title: '转角遇见的程序员友谊',
    description:
      '傍晚大伙陆续下班后，角落工位那位华裔小伙俊伟端着两杯冰美禄走过来：“那个……你提交的代码写得真整洁。要喝一杯吗？”',
    choices: {
      share_milo_and_debug: {
        label: '热情接过冰美禄，顺便聊起机械键盘和排错心得',
        hint: '+6 精力，-8 压力，+8 心情，+2 技能，解锁联系人：俊伟',
        narrative: '俊伟眼睛一下子亮了起来。你们聊了一个小时技术踩坑史，意外收获了一位靠谱又暖心的狮城挚友。',
      },
      swap_wechat_and_tarts: {
        label: '互加联系方式，边笑边分吃他妈妈烤的黄梨酥',
        hint: '+4 精力，-6 压力，+10 心情，+3 声望，解锁联系人：俊伟',
        narrative: '原来安静的角落工位里藏着全办公室最温柔的队友。俊伟已加入你的通讯录，在金文泰随时可以约他见面！',
      },
    },
  },
  ev_spass_to_ep_upgrade: {
    title: '雇主担保升级高级就业准证！',
    description:
      '凭借过硬的技能与稳健的职场口碑，人事主管把你叫进玻璃会议室：“公司管理层决定正式担保你从工作准证升级为高级就业准证！”',
    choices: {
      accept_ep_upgrade: {
        label: '欣然签署就业准证担保文件，迈入高薪职级',
        hint: '当前工作加薪 25%，+15 心情，+8 声望，-10 压力',
        narrative: '就业准证正式获批！从此摆脱配额焦虑，当前岗位直接涨薪两成五，你在狮城终于站稳了脚跟。',
      },
      negotiate_ep_plus_bonus: {
        label: '顺势谈妥就业准证担保外加 220 新元晋升奖金',
        hint: '+220 现金，当前工作加薪 15%，+12 心情，+5 声望，-6 压力',
        narrative: '人事欣赏你的自信与底气，爽快批了就业准证担保和两百二十新元晋升奖金！',
      },
    },
  },
  ev_mom_ep_salary_hike: {
    title: '人力部上调就业准证最低薪资门槛',
    description:
      '人力部突然宣布将高级就业准证最低薪资门槛上调至日薪 220 新元标准，人事立刻核查你当前的在职薪资记录。',
    choices: {
      check_mom_ep_criteria: {
        label: '提交当前薪资记录进行准证资格核验',
        hint: '日薪达 220 新元以上可保住准证；未达标则回落为 S 准证',
        narrative: '人力部核查完你的薪资门槛与准证资格——达标则稳住高级就业准证，未达标则自动回落为普通 S 准证。',
      },
    },
  },
  ev_indonesia_haze_smog: {
    title: '印尼林火烟霾笼罩全岛',
    description:
      '邻国林火浓烟飘过海峡笼罩全岛，天际线一片灰蒙，空气污染指数飙破三百，人人喉咙干痒、健康值齐齐下滑。',
    choices: {
      buy_n95_and_stay_in: {
        label: '花 8 新元买高规格防护口罩并紧闭门窗居家躲避',
        hint: '-8 现金，-4 健康，-2 精力，+4 压力',
        narrative: '戴好口罩、封紧窗缝总算把伤害降到最低，只是屋里依然隐约飘着焦烟味。',
      },
      brave_the_haze: {
        label: '不花钱买口罩，顶着浓烟硬扛通勤一整天',
        hint: '-12 健康，-8 精力，+8 压力，-4 心情',
        narrative: '到了傍晚眼睛又酸又辣还止不住干咳——新加坡烟霾季从不讲道理。',
      },
    },
  },
  ev_mystery_uncle_millionaire: {
    title: '背心拖鞋老安哥的亿万身家',
    description:
      '你又一次无偿帮这位迷路老安哥拎完塑料袋，一辆锃亮的黑色专车突然缓缓停在路边。西装秘书恭敬弯腰：“林董事长，牛车水店屋董事会等您开会了！”穿着人字拖的老安哥笑着拍拍你：“一次又一次地帮一个糊涂老头却不图回报，让阿福叔好好送你一份大礼！”',
    choices: {
      accept_millionaire_angbao: {
        label: '感激收下阿福叔签发的 3,888 新元答谢支票',
        hint: '+3,888 现金，+15 心情，+10 声望，-12 压力，解锁联系人：阿福叔',
        narrative: '阿福叔把一张 3,888 新元支票和牛车水私人茶室名片塞进你手里：“在这座忙碌的城市里，继续保持这份善良！”',
      },
      accept_debt_clearance_mentorship: {
        label: '请他帮忙免除 3,000 新元债务、资助 1,800 现金并指点经商之道',
        hint: '-3,000 债务，+1,800 现金，+8 技能，+12 声望，+15 心情，解锁联系人：阿福叔',
        narrative: '一通电话过去，家族办公室直接替你勾销三千债务并送上 1,800 新元启动资金，阿福叔还随时欢迎你去牛车水喝茶！',
      },
    },
  },
  ev_mrt_morning_poem: {
    title: '早高峰地铁上的诗句',
    description:
      '挤在早高峰的地铁车厢里，你抬头看见车厢公益诗板上的字句：“暮色温柔轻掩处，古韵新姿相映生；智慧悄然绽芳华，前路人生犹可期。”喧嚣的通勤瞬间安静了下来。',
    choices: {
      savor_poem_reflect: {
        label: '轻声再读一遍，深呼吸把这份平静带进今天',
        hint: '-8 压力，+8 心情，+2 技能',
        narrative: '你收起手机望着窗外掠过的城市天际线，心里难得地平静而笃定。',
      },
      snap_photo_share: {
        label: '拍下诗句分享给身边的朋友',
        hint: '-4 压力，+6 心情，+3 声望',
        narrative: '好几个朋友回复说，今天早上正好也需要这样一句温柔的话。',
      },
    },
  },
  ev_east_coast_park_bbq: {
    title: '东海岸公园周末烧烤',
    description:
      '朋友们抢到了东海岸公园海风习习的烧烤炉！沙爹、参峇魔鬼鱼和烤鸡翅在炭火上滋滋作响，远处海面上的货轮灯光点点闪烁。',
    choices: {
      chip_in_bbq_feast: {
        label: '凑 18 新元买沙爹、魔鬼鱼和冷饮，吹着海风烤到尽兴',
        hint: '-18 现金，+12 心情，-12 压力，+6 精力，+3 声望',
        narrative: '满身炭火味却吃得心满意足，海风配笑声就是最地道的新加坡周末疗愈。',
      },
      volunteer_fire_starter: {
        label: '不花钱凑份子，主动当起生火烤肉主力',
        hint: '-6 精力，+8 心情，-6 压力，+3 声望',
        narrative: '你十分钟搞定顽固炭火并稳稳掌勺，全场一致封你为烧烤炉主。',
      },
      skip_bbq_save_cash: {
        label: '礼貌婉拒，留在家休息顺便省钱',
        hint: '+5 精力，-2 压力',
        narrative: '你在群里祝大家玩得开心，自己在家舒舒服服度过零消费的安静夜晚。',
      },
    },
  },
  ev_rail_corridor_hike: {
    title: '铁道走廊清晨徒步',
    description:
      '清晨微风正好，你踏上绿意盎然的新加坡铁道走廊——途经古朴的武吉知马老火车站、锈迹斑斑的铁桁架桥，林冠间还能听见犀鸟清脆的鸣叫。',
    choices: {
      hike_full_corridor: {
        label: '一口气徒步十公里，打卡老铁桥与武吉知马火车站',
        hint: '-10 精力，+10 健康，-12 压力，+9 心情',
        narrative: '走完时后背早已湿透，但整个人神清气爽，连日来的焦虑一扫而空。',
      },
      stroll_and_kopi: {
        label: '悠闲散步到老火车站，顺路买杯 4 新元冰咖啡歇脚',
        hint: '-4 现金，-3 精力，+4 健康，-7 压力，+6 心情',
        narrative: '树影斑驳配上一杯冰咖啡，不赶时间的清晨格外治愈。',
      },
    },
  },
  ev_meet_muthu_tekka: {
    title: '竹脚中心结识穆图老板',
    description:
      '你刚端着酥脆煎饼和拉茶在竹脚中心坐下，热情的摊主老板便大笑着又替你添了一勺鱼头咖喱：“慢慢吃啊朋友！我是穆图！以后来小印度饿了累了尽管来找我！”',
    choices: {
      exchange_contact_muthu: {
        label: '热情道谢并把穆图老板存进通讯录',
        hint: '+6 心情，-4 压力，解锁联系人：穆图',
        narrative: '穆图在热腾腾的煎饼炉后开怀招手——你在小印度多了一位热心肠的朋友！',
      },
      praise_teh_tarik: {
        label: '猛夸他的拉茶手艺，顺便聊聊小印度日常',
        hint: '+4 心情，+3 声望，-3 压力，解锁联系人：穆图',
        narrative: '穆图得意地大笑，一边和你交换联系方式一边分享了不少小印度的省钱秘诀！',
      },
    },
  },
  ev_meet_mei_ling_woodlands: {
    title: '兀兰咖啡店巧遇美玲',
    description:
      '路过兀兰地铁站旁热闹的咖啡店，一位热情的马来西亚通勤族笑着朝你招手拼桌：“哎，我好像在兀兰见过你！我是美玲——来坐下一起喝杯咖啡聊聊吧！”',
    choices: {
      share_kopi_mei_ling: {
        label: '花 3 新元和美玲拼桌喝咖啡，交流新加坡生存心得',
        hint: '-3 现金，+6 心情，-4 压力，解锁联系人：美玲',
        narrative: '一杯少糖加奶咖啡下肚，美玲热心分享了好多邻里省钱门道，还和你存了联系方式！',
      },
      chat_save_contact_mei_ling: {
        label: '简单寒暄几句并互换联系方式',
        hint: '+4 心情，-2 压力，解锁联系人：美玲',
        narrative: '美玲爽朗一笑：“下次再来兀兰记得叫我啦！”',
      },
    },
  },
  ev_meet_mateo_paya_lebar: {
    title: '巴耶利峇广场偶遇马特奥',
    description:
      '在巴耶利峇广场外，你听见一阵温暖的木吉他声，长椅上一位开朗的菲律宾小伙笑着向你招手：“嘿，我之前在巴耶利峇见过你！我是马特奥——在这座忙碌的城市里交个朋友吧！”',
    choices: {
      listen_and_jam_mateo: {
        label: '坐下来听完一首歌并把马特奥存进通讯录',
        hint: '+7 心情，-5 压力，解锁联系人：马特奥',
        narrative: '马特奥弹起轻快的副歌，你们聊起在新加坡打拼的日常，一见如故！',
      },
      wave_and_exchange_mateo: {
        label: '友好挥手寒暄并互换联系方式',
        hint: '+4 心情，-3 压力，解锁联系人：马特奥',
        narrative: '马特奥热情一笑：“随时欢迎来巴耶利峇找我聊聊天！”',
      },
    },
  },
  ev_meet_bernard_mixer: {
    title: '驳船码头酒会结识伯纳德',
    description:
      '在莱佛士坊下班社交酒会上，一位穿着笔挺衬衫的金融区经理举杯向你示意：“我注意到你很认真在拓展人脉——我欣赏持之以恒的人。我是伯纳德，认真想在新加坡往上走的话，收好我的名片。”',
    choices: {
      exchange_card_bernard: {
        label: '双手接过伯纳德的名片，简短聊聊职业规划',
        hint: '+3 声望，+4 心情，解锁联系人：伯纳德',
        narrative: '伯纳德赞许地点点头存下你的号码——你在莱佛士坊金融区有了人脉！',
      },
      toast_and_connect_bernard: {
        label: '礼貌碰杯致意并将他加入通讯录',
        hint: '+3 声望，+4 心情，-3 压力，解锁联系人：伯纳德',
        narrative: '伯纳德难得露出温和笑容：“以后来莱佛士坊，随时找我聊聊职场门道。”',
      },
    },
  },
  ev_meet_raju_jurong: {
    title: '裕廊东结识拉朱',
    description:
      '在裕廊东转换站外，一位拎着保温壶、穿着反光背心的资深工友微笑着向你点头：“又在西部打拼呢！我叫拉朱——来新加坡七年了，以后在这边生活工作有啥不懂的随时找我！”',
    choices: {
      share_teh_raju: {
        label: '花 2 新元和拉朱喝杯红茶，听听他的生存经验',
        hint: '-2 现金，+6 心情，-4 压力，+2 技能，解锁联系人：拉朱',
        narrative: '拉朱分享了许多加班算薪、平价觅食和保重身体的实用经验——你结识了一位靠谱老友！',
      },
      shake_hands_raju: {
        label: '热情握手并存下拉朱的联系方式',
        hint: '+4 心情，-3 压力，解锁联系人：拉朱',
        narrative: '拉朱爽朗一笑：“在外打拼照顾好自己，有事随时联系！”',
      },
    },
  },
  ev_meet_auntie_lim_tampines: {
    title: '淡滨尼初遇林阿姨',
    description:
      '在淡滨尼天地附近，一位拎着保温壶、满脸慈祥的邻里阿姨见你路过，热情地打招呼：“你好呀年轻人！我是林阿姨，这片邻里都认识我！来，存下我的号码，以后想喝热汤或者打听邻里便宜好物尽管找我。”',
    choices: {
      chat_auntie_lim_soup: {
        label: '接过一碗莲藕排骨汤，和林阿姨聊聊天',
        hint: '+6 健康，+6 心情，-4 压力，解锁联系人：林阿姨',
        narrative: '热腾腾的莲藕汤喝得你浑身舒畅，林阿姨热情地把你加进了她的邻里好友列表！',
      },
      save_auntie_lim_number: {
        label: '礼貌道谢并存下林阿姨的联系方式',
        hint: '+4 心情，-3 压力，解锁联系人：林阿姨',
        narrative: '林阿姨笑着拍拍你的肩膀：“记得按时吃饭哦，有空随时发消息！”',
      },
    },
  },
  ev_meet_chloe_bugis: {
    title: '武吉士结识克洛伊',
    description:
      '在热闹的武吉士快闪摊位外，一位拎着帆布袋和补光灯的时尚创业女生认出了你：“嗨，经常在武吉士见到你呢！我叫克洛伊，平时在这边做独立快闪和潮品转售，加个联系方式吧！”',
    choices: {
      chat_chloe_popup: {
        label: '花 4 新元和克洛伊喝杯奶茶，聊聊副业门道',
        hint: '-4 现金，+6 心情，-3 压力，+2 技能，解锁联系人：克洛伊',
        narrative: '克洛伊分享了不少爆款选品和周末快闪摊位的生意经——你结识了一位眼光毒辣的创业达人！',
      },
      follow_chloe_contact: {
        label: '互加社交账号并存下克洛伊的号码',
        hint: '+4 心情，-2 压力，解锁联系人：克洛伊',
        narrative: '克洛伊一边收摊一边比了个耶：“以后看到好货随时私信我！”',
      },
    },
  },
  ev_meet_kelvin_orchard: {
    title: '乌节路结识凯文',
    description:
      '在乌节路一家精品咖啡馆外，一位衣着干练的科技行业猎头合上笔记本向你点头：“真巧在乌节路碰见你！我叫凯文，专门帮人优化简历和内推好岗位，留个联系方式吧。”',
    choices: {
      coffee_with_kelvin: {
        label: '花 5 新元请凯文喝杯咖啡，顺便请教简历技巧',
        hint: '-5 现金，+5 心情，-3 压力，+3 技能，解锁联系人：凯文',
        narrative: '凯文在餐巾纸上帮你理清了求职亮点和面试思路——你结识了一位人脉广博的职场导师！',
      },
      take_kelvin_card: {
        label: '接过凯文的名片并存下他的号码',
        hint: '+4 心情，-2 压力，解锁联系人：凯文',
        narrative: '凯文自信一笑递出名片：“以后想跳槽或者聊职业规划，随时找我！”',
      },
    },
  },
  ev_meet_yuxin_nus: {
    title: '国大图书馆的温柔邂逅',
    description:
      '在金文泰校园图书馆自习时，邻座一位可爱温柔的国大学妹害羞地推来一张便利贴和一小包饼干：“看你一直在这里好认真地学习呀！我叫雨欣，以后想找人一起自习或者喝杯热茶，随时发消息给我哦。”',
    choices: {
      study_together_yuxin: {
        label: '温柔道谢并花 3 新元和雨欣喝杯热豆奶交流笔记',
        hint: '-3 现金，+8 心情，-6 压力，+3 技能，解锁联系人：雨欣',
        narrative: '雨欣笑着和你一边喝热豆奶一边交流笔记——你结识了一位温柔贴心的国大学妹！',
      },
      save_yuxin_contact: {
        label: '微笑收下小饼干并存下雨欣的联系方式',
        hint: '+6 心情，-4 压力，解锁联系人：雨欣',
        narrative: '雨欣收起笔记本轻轻挥手：“下次图书馆见哦，加油呀！”',
      },
    },
  },
  ev_deepavali_colleague_invite: {
    title: '印度同事的屠妖节聚会邀请',
    description:
      '邻里张灯结彩迎接屠妖节，你的印度同事满脸笑容地发出邀请：“今晚来我家参加屠妖节开放日吧！刚出锅的香料羊肉饭、脆饼、甜点还有走廊烟花，热热闹闹一起来！”',
    choices: {
      bring_sweets_and_feast: {
        label: '买一盒 12 新元节日甜点礼盒登门共庆佳节',
        hint: '-12 现金，+14 精力，+12 心情，-10 压力，+3 声望',
        narrative: '同事一家像老友般热情款待你！在摇曳的油灯、飘香的香料饭和欢笑声中，这座城市突然有了家的温度。',
      },
      drop_by_warm_wishes: {
        label: '带着满满祝福上门小坐，品尝地道节日点心',
        hint: '+8 精力，+8 心情，-6 压力，+3 声望',
        narrative: '甜丝丝的传统甜点与欢快的节庆音乐瞬间冲散了一周的疲惫，分文未花却满载温暖。',
      },
      send_greetings_rest: {
        label: '发条诚挚的屠妖节祝福消息，回家早点休息',
        hint: '+10 精力，-4 压力，+2 心情',
        narrative: '同事回了个大大的爱心，还说改天一定带一盒自制脆饼到公司给你尝尝。',
      },
    },
  },
  ev_hari_raya_colleague_invite: {
    title: '马来同事的开斋节聚会邀请',
    description:
      '组屋走廊挂起绿金交织的马来粽装饰，你的马来同事热情地朝你招手：“开斋节快乐！今晚来我家开放日热闹一下吧，刚炖好的仁当牛肉、沙爹烤串、马来糕点和现烤黄梨挞管够！”',
    choices: {
      bring_kuih_and_feast: {
        label: '带上一罐 12 新元节庆饼干礼盒登门共庆开斋节',
        hint: '-12 现金，+14 精力，+12 心情，-10 压力，+3 声望',
        narrative: '身着传统礼服的同事一家把你迎进客厅，醇香仁当牛肉配酥松黄梨挞，让你真切感受到狮城温暖的甘榜人情味。',
      },
      visit_warm_wishes: {
        label: '带着满满祝福上门小坐，品尝地道开斋节美食',
        hint: '+8 精力，+8 心情，-6 压力，+3 声望',
        narrative: '热情的款待、浓郁的椰浆饭菜和欢声笑语让你卸下满身疲惫，分文未花却暖心无比。',
      },
      send_raya_greetings: {
        label: '发条诚挚的开斋节祝福消息，回家早点休息',
        hint: '+10 精力，-4 压力，+2 心情',
        narrative: '同事开心地回复道谢，还说下周一定带一罐自家烤的黄梨挞到公司和你分享。',
      },
    },
  },
  ev_cny_colleague_invite: {
    title: '华人同事的农历新年捞鱼生邀请',
    description:
      '组屋楼下挂满喜庆的红灯笼，你的华人同事提着一对金灿灿的芦柑笑着朝你招手：“恭喜发财！今晚来我家过年吧——一起热热闹闹捞鱼生、吃火锅，还有刚烤好的肉干和蛋卷！”',
    choices: {
      bring_oranges_and_lohei: {
        label: '带上一份 12 新元柑橘肉干礼盒登门一起捞鱼生',
        hint: '-12 现金，+14 精力，+12 心情，-10 压力，+3 声望',
        narrative: '大家围着火锅高喊“发啊！”把鱼生捞得老高，长辈们笑逐颜开地不停给你夹菜，狮城的年味瞬间拉满。',
      },
      drop_by_cny_wishes: {
        label: '带着新春祝福上门拜年，一起捞鱼生吃年饼',
        hint: '+8 精力，+8 心情，-6 压力，+3 声望',
        narrative: '酥脆蛋卷、热腾腾的火锅汤底和满屋欢声笑语让你瞬间恢复元气，分文未花却暖意融融。',
      },
      send_cny_greetings: {
        label: '发条喜庆的新年祝福消息，回家早点休息',
        hint: '+10 精力，-4 压力，+2 心情',
        narrative: '同事发来一串烟花表情包，还说开工一定带自家烤的蛋卷到公司给你尝尝。',
      },
    },
  },
  ev_sg_mrt_signal_fault: {
    title: '早高峰地铁信号故障',
    description:
      '早上八点半的通勤地铁突然停在隧道里，广播响起：“因列车信号故障，预计延误四十分钟。”月台挤得水泄不通，网约车瞬间涨价三倍。',
    choices: {
      pay_surge_grab: {
        label: '咬牙花 38 新元打高峰溢价专车赶去上班',
        hint: '-38 现金，+6 压力，-4 心情',
        narrative: '踩点冲进公司保住了考勤，但短短十五分钟车程花掉 38 新元让你肉痛了一整天。',
      },
      wait_shuttle_bus: {
        label: '挤接驳巴士硬扛，最终迟到进公司',
        hint: '-10 精力，+12 压力，-6 声望，-6 心情',
        narrative: '满头大汗迟到了五十分钟，迎面撞上主管冷冰冰的眼神。',
      },
    },
  },
  ev_sg_dental_toothache: {
    title: '突发智齿剧痛',
    description:
      '清晨被一阵钻心的智齿剧痛疼醒——连喝白粥都难以下咽，而新加坡私人牙科诊所的收费出了名的贵。',
    choices: {
      visit_dental_clinic: {
        label: '立刻去邻里牙科诊所处理发炎（140 新元）',
        hint: '-140 现金，+6 健康，-4 压力',
        narrative: '牙医麻利地消炎开了药，疼痛总算止住了，只是账户余额狠狠掉了一大块。',
      },
      pop_painkillers: {
        label: '去药房花 12 新元买止痛药先硬撑',
        hint: '-12 现金，-12 健康，+12 压力，-8 心情',
        narrative: '隐隐作痛折磨了你一整天，吃饭工作都提不起精神。',
      },
    },
  },
  ev_sg_aircon_servicing: {
    title: '房东强制季度洗冷气费',
    description:
      '房东从门缝塞进一张洗冷气账单：“租约写了每季度化学清洗冷气，你分摊 75 新元，今晚转账！”',
    choices: {
      pay_aircon_wash: {
        label: '乖乖转账 75 新元求个清静',
        hint: '-75 现金，+5 压力，-4 心情',
        narrative: '好歹冷气吹出来清爽了点，只是 75 新元白白飞走让人心疼。',
      },
      haggle_aircon_bill: {
        label: '据理力争只肯付 40 新元基础清洗费',
        hint: '-40 现金，+10 压力，陈叔好感 -6',
        narrative: '在走廊争论半天省下 35 新元，但陈叔一连几天都在念叨现在的租客太计较。',
      },
    },
  },
  ev_sg_phishing_scam_scare: {
    title: '假冒银行短信诈骗惊魂',
    description:
      '通勤犯困时手机弹出一条逼真的银行短信：“检测到异常海外刷卡消费，请立即点击链接取消。”你的手指悬在了链接上方。',
    choices: {
      freeze_and_replace_card: {
        label: '立刻拨打官方热线锁卡并排队补办新卡',
        hint: '-25 现金，-1 行动力，+8 压力',
        narrative: '好在警觉保住了存款，不过补卡重绑扣款折腾掉你小半天功夫。',
      },
      panic_click_scam: {
        label: '一时慌神误点链接才反应过来是诈骗',
        hint: '-160 现金，+16 压力，-10 心情',
        narrative: '还没来得及冻结账户就被盗刷了 160 新元，买了一次惨痛的反诈教训。',
      },
    },
  },
  ev_sg_tropical_downpour_fever: {
    title: '突遇苏门答腊狂风暴雨',
    description:
      '从巴士站走回组屋的半路突然狂风骤雨倾盆而下，雨伞瞬间被吹翻，四周连个有盖走廊都找不到。',
    choices: {
      shiver_in_aircon: {
        label: '顶着暴雨一路狂奔回组屋',
        hint: '',
        narrative: '你咬紧牙关冲进了倾盆大雨中。',
      },
    },
  },
  ev_sg_night_market_food_poisoning: {
    title: '夜市小吃食物中毒',
    description:
      '邻里夜市那摊便宜大碗的烤串当时吃着真香——直到凌晨三点一阵剧烈腹痛把你彻底疼醒。',
    choices: {
      visit_24h_gp: {
        label: '硬撑着去二十四小时诊所看病拿药（65 新元）',
        hint: '-65 现金，-6 健康，-10 精力，+6 压力',
        narrative: '吃了药补了电解质天亮总算缓过来，但夜间诊所加收的诊费着实肉痛。',
      },
      endure_stomach_flu: {
        label: '窝在房里狂喝白开水硬熬过去',
        hint: '-16 健康，-18 精力，+12 压力，-8 心情',
        narrative: '折腾得一夜没合眼，第二天脸色苍白脱水虚弱得几乎站不稳。',
      },
    },
  },
  ev_sg_tray_return_fine: {
    title: '熟食中心忘收餐盘罚单',
    description:
      '在熟食中心边吃边回工作消息，起身离开时忘了归还餐盘。执法人员立刻上前拦住你：“不好意思，现在强制归还餐盘，必须开具罚单。”',
    choices: {
      pay_tray_fine: {
        label: '诚恳道歉并缴清 150 新元罚款',
        hint: '-150 现金，+10 压力，-6 心情',
        narrative: '一盘鸡饭换来 150 新元血泪教训——以后走到哪你都不会忘收餐盘了。',
      },
      appeal_first_offence: {
        label: '立刻跑回去收好餐盘，恳求从轻处理',
        hint: '-40 行政罚款，-8 声望，+14 压力，-6 心情',
        narrative: '在半个熟食中心食客的注视下赶紧收拾桌面，虽然少罚了些钱，但当众社死实在难堪。',
      },
    },
  },
  ev_sg_sp_utility_spike: {
    title: '高温季水电费账单暴涨',
    description:
      '连续三十五度高温过后，整套组屋的水电账单直线飙升。房东敲门要求你额外分摊 85 新元电费差价。',
    choices: {
      pay_utility_split: {
        label: '不想起争执，直接转账 85 新元电费差价',
        hint: '-85 现金，+6 压力，-5 心情',
        narrative: '乖乖转了 85 新元，暗暗发誓以后睡觉一定给风扇定时。',
      },
      dispute_utility_meter: {
        label: '要求核对电表分摊明细，只付 45 新元',
        hint: '-45 现金，+11 压力，陈叔好感 -7',
        narrative: '据理力争把费用砍到 45 新元，但陈叔一整周路过你房门都盯着冷气开关看。',
      },
    },
  },
  ev_sg_hdb_renovation_drill: {
    title: '楼上组屋全天电钻装修',
    description:
      '早上九点整，天花板正上方突然爆发出震耳欲聋的电钻敲墙声——楼上新邻居正式开工大装修了。',
    choices: {
      endure_drilling_noise: {
        label: '拿枕头捂住耳朵窝在房里硬扛',
        hint: '',
        narrative: '你用枕头死死捂住耳朵试图熬过去。',
      },
    },
  },
  ev_sg_monsoon_mould_room: {
    title: '雨季房间潮湿发霉',
    description:
      '连下两周季风大雨让卧室潮湿不堪——打开衣柜一看，墙角和衣服上竟然长出了一片片霉斑。',
    choices: {
      buy_dehumidifier_packs: {
        label: '买除霉喷雾、吸湿盒并彻底大扫除洗衣服（55 新元）',
        hint: '-55 现金，-1 行动力，-8 精力，+5 压力',
        narrative: '刷墙加洗了三轮衣服折腾掉一下午和 55 新元，屋里总算恢复干爽清新。',
      },
      wipe_lightly_ignore: {
        label: '用湿抹布随便擦擦表面，先凑合住着',
        hint: '-12 健康，+10 压力，-6 心情',
        narrative: '在散发霉味的潮湿房间睡了几天，喉咙发痒还惹上了顽固咳嗽。',
      },
    },
  },
  ev_sg_enabling_village_volunteer: {
    title: '新协立综合设施开放日：协助 iChamp 导览员',
    description:
      '红山的新协立综合设施（Enabling Village）举办开放日！社区公益活动邀请你担任搭档，协助一位 iChamp（共融大使）带领访客参观园区、热情迎宾，并在共融手作展位旁提供支持。',
    choices: {
      volunteer_full_morning: {
        label: '与 iChamp 结对搭档，全程协助开放日园区导览',
        hint: '-10 精力，+12 心情，-10 压力，+4 声望',
        narrative: '看着 iChamp 自信大方地向访客介绍园区，你在一旁默契配合答疑与协调——真诚的掌声与笑容让你感受到新加坡最动人的温度。',
      },
      support_craft_bazaar: {
        label: '参加 iChamp 导览团，并花 15 新元支持开放日义卖手作',
        hint: '-15 现金，+8 心情，-6 压力，+3 声望',
        narrative: '你为 iChamp 精彩的园区讲解鼓掌喝彩，顺手挑了一个精致的手绘收纳袋，还和创作者们喝着冰咖啡聊得十分投缘。',
      },
      share_flyer_rest: {
        label: '在朋友圈转发开放日与 iChamp 公益活动海报，留在家休整',
        hint: '+6 精力，+2 心情',
        narrative: '有两位朋友看到你的转发报名了 iChamp 导览团，你也在家舒舒服服休息了一个上午。',
      },
    },
  },
  ev_donki_deli_clearance: {
    title: '唐吉诃德深夜熟食四折大发现',
    description:
      '晚上九点半后溜进 Don Don Donki，耳边循环着洗脑神曲“Don Don Don, Donki~”，你突然发现了隐藏宝藏：店员正往新鲜三文鱼刺身、炸猪排便当和烤红薯上疯狂贴 40% OFF 清仓贴纸！',
    choices: {
      grab_sashimi_bento: {
        label: '果断拿下四折三文鱼刺身 + 猪排便当大餐（9 新元）',
        hint: '-9 现金，+10 精力，+4 健康，+9 心情，-8 压力',
        narrative: '在新加坡花 9 新元吃上新鲜刺身和热乎猪排便当，简直像解锁了隐藏作弊码，本周最满足的一顿夜宵！',
      },
      stock_onigiri_sweet_potato: {
        label: '精打细算买 5 新元打折饭团与热腾腾烤红薯',
        hint: '-5 现金，+8 精力，+5 心情，-5 压力',
        narrative: '香甜软糯的日式烤红薯配两个饭团只要 5 新元，钱包和胃袋同时发出满意的叹息。',
      },
      hum_jingle_walk_away: {
        label: '把“九点半打折攻略”记进备忘录，哼着神曲潇洒离开',
        hint: '+3 心情，-3 压力',
        narrative: '你守住了今日预算空手而出——只是“Don Don Don, Donki~”的旋律一直循环到半夜。',
      },
    },
  },
  ev_job_it_prod_drop: {
    title: '周五 17:55：我删的到底是测试库还是生产库？！',
    description:
      '周五下班前五分钟，你随手跑了一条清理脚本——下一秒 Slack 瞬间炸出 40 条 @here 警报与满屏红灯！',
    choices: {
      heroic_rollback: {
        label: '稳住心态，12 分钟完成快照回滚并写出清晰复盘报告',
        hint: '-12 精力，+8 压力，+2 技能',
        narrative: '双手还在发抖，但回滚干脆利落！技术主管对你的应急处理刮目相看。',
      },
      bbt_apology_devops: {
        label: '立刻坦白并花 36 新元请帮忙救火的运维团队喝奶茶',
        hint: '-36 现金，-6 精力，-4 压力，+3 声望',
        narrative: '黑糖珍珠奶茶永远有效，大伙笑着帮你把生产权限锁得严严实实。',
      },
      panic_sweat_it_out: {
        label: '满头大汗偷偷打补丁，祈祷没人看操作日志',
        hint: '-8 精力，+12 压力，-4 声望',
        narrative: '很遗憾，果然有人看了日志。周一早会注定社死。',
      },
    },
  },
  ev_job_fnb_milo_spill: {
    title: '美禄恐龙“精准空降”白衬衫',
    description:
      '午市高峰端盘转身时，托盘轻轻一碰椅背，整杯堆成小山的冰美禄恐龙直直泼在了一位 CBD 高管的雪白衬衫上！',
    choices: {
      pay_dry_cleaning: {
        label: '诚恳道歉并主动掏出 35 新元作为加急干洗费',
        hint: '-35 现金，-4 压力，+3 声望',
        narrative: '高管瞬间消气，赞叹你的职业担当，离开前还特意给经理留了好评。',
      },
      comp_dessert_charm: {
        label: '立刻拿苏打水、纸巾帮忙处理，并诚意赠送一份甜品赔礼',
        hint: '-6 精力，+2 声望，+4 压力',
        narrative: '反应神速保住了衬衫没留渍！客人反而笑称这是他最难忘的一顿午饭。',
      },
      hide_in_kitchen: {
        label: '吓得僵在原地，只能让值班领班出来挨骂',
        hint: '+10 压力，-5 声望，-4 心情',
        narrative: '这班勉强撑完了，但打烊后被领班足足念叨了二十分钟。',
      },
    },
  },
  ev_job_delivery_condo_maze: {
    title: '豪宅公寓保安迷宫与货梯维修',
    description:
      '武吉知马豪宅保安让你填了三张登记表、绕进地下货运通道——结果发现通往 15 楼的货梯正在维修！',
    choices: {
      climb_stairs_hero: {
        label: '一口气狂奔爬上 15 楼，保证餐点热气腾腾送达',
        hint: '-14 精力，+3 健康，+12 小费，+3 声望',
        narrative: '小腿酸到发抖，但感动的客人直接塞给你 12 新元小费和一瓶冰镇运动饮料！',
      },
      call_customer_lobby: {
        label: '礼貌致电说明货梯故障，请客人下楼大堂取餐',
        hint: '-4 精力，+2 压力，+1 声望',
        narrative: '客人一边吐槽物业一边穿着拖鞋下来取餐，好在没怪到你头上。',
      },
    },
  },
  ev_job_retail_pyramid_avalanche: {
    title: '乌节路促销礼盒“雪崩现场”',
    description:
      '一位热情的安娣非要抽你刚码好的促销金字塔最底下一盒——瞬间引发 60 罐零食礼盒慢动作雪崩，滚满整条过道！',
    choices: {
      laugh_and_upsell: {
        label: '笑着打圆场，顺势向安娣推荐三盒装超值优惠',
        hint: '-6 精力，+20 提成，+1 技能，+3 心情',
        narrative: '安娣被你的好脾气逗得合不拢嘴，一口气买了三套礼盒送亲戚——提成到手！',
      },
      restack_speedrun: {
        label: '趁店长还没转过来，手速全开极限重码金字塔',
        hint: '-10 精力，+5 压力，+3 声望',
        narrative: '满头大汗在店长现身前摆得比原来还整齐，完美化解危机。',
      },
    },
  },
  ev_job_warehouse_durian_plushies: {
    title: '五百只尖叫榴莲玩偶大逃亡',
    description:
      '裕廊仓库卸货时一箱未贴标的纸箱滑落——五百只一捏就响的榴莲毛绒玩偶在地上弹成一片，此起彼伏地尖叫，正好撞上主管巡场！',
    choices: {
      rally_crew_laugh: {
        label: '顺势发起“五分钟抓榴莲大赛”，把现场变成欢乐团建',
        hint: '-6 精力，+6 心情，-5 压力，+3 声望',
        narrative: '连平时最严肃的仓库主管都忍不住笑着一起往箱里扔榴莲，全队士气大涨！',
      },
      solo_cleanup: {
        label: '利落道歉，自己一只只捡完重新封箱清点',
        hint: '-10 精力，+4 压力，+2 声望',
        narrative: '零货损完美收尾——只是今晚梦里全都是榴莲玩偶的尖叫声。',
      },
    },
  },
  ev_job_admin_reply_all: {
    title: '手滑把吐槽“全部回复”给了全公司 400 人',
    description:
      '你本来想私聊同事吐槽“哇这场全员大会真的发封邮件就行了”——结果手一滑点成了全部回复，发给了新加坡办公室 400 位同事！',
    choices: {
      graceful_follow_up: {
        label: '大方补发一封幽默又专业的会议要点摘要巧妙救场',
        hint: '-6 精力，+4 压力，+3 声望',
        narrative: '半个办公室在私聊里给你点赞，连总监都回复：“说得有道理，感谢清晰的纪要！”',
      },
      treat_team_kopi: {
        label: '花 24 新元请部门同事喝冰咖啡化解社死',
        hint: '-24 现金，-6 压力，+5 心情，+2 声望',
        narrative: '一杯冰奶茶让你成了茶水间传奇，HR 也笑着眨眨眼翻了篇。',
      },
      hide_at_desk: {
        label: '死死盯住表格，假装刚才键盘中病毒了',
        hint: '+10 压力，-4 声望，-3 心情',
        narrative: '没人信“键盘中病毒”的借口，茶水间的窃窃私语持续了一整个下午。',
      },
    },
  },
  ev_job_marketing_draft_live: {
    title: '把“此处填甲方废话”草稿直接发上线了',
    description:
      '定时发布的品牌社媒帖顶着你的吐槽占位符文案在线挂了整整三分钟——网友截图已经刷出几百条爆笑评论！',
    choices: {
      lean_into_viral: {
        label: '顺水推舟发一条机智自嘲回应，把事故变成爆款公关',
        hint: '-6 精力，+3 声望，+6 心情',
        narrative: '网友狂赞“全新加坡最诚实的官方账号”！互动量一夜暴涨三倍，甲方笑开花。',
      },
      silent_delete_apology: {
        label: '光速删帖并给甲方发去正式致歉邮件',
        hint: '+8 压力，-3 声望',
        narrative: '危机总算按住了，但你的心率足足花了一个小时才降回正常。',
      },
    },
  },
  ev_job_online_typo_flash_sale: {
    title: '少打一个零引发的 0.99 新元秒杀乌龙',
    description:
      '上架热销快充头时你不小心少敲了一个零——短短 45 秒内就被 18 位薅羊毛达人按 0.99 新元拍空！',
    choices: {
      honour_orders_goodwill: {
        label: '咬牙自掏 45 新元按“惊喜闪购”照常发货，顺便求五星好评',
        hint: '-45 现金，+3 声望，+4 心情',
        narrative: '18 位买家清一色给出五星好评还帮忙转发店铺链接，乌龙瞬间变成忠实回头客！',
      },
      cancel_with_voucher: {
        label: '诚恳致歉取消错价订单，并补发一张八折优惠券',
        hint: '+6 压力，-3 声望',
        narrative: '大多数买家理解你的失误，但两条差评还是让你心里有点堵。',
      },
    },
  },
  ev_job_it_coffee_machine_down: {
    title: '茶水间咖啡机宕机：P0 级最高警报',
    description:
      '周一早上九点，办公室意式咖啡机突然闪起神秘红灯。半层楼的工程师立刻宣布进入 P0 级故障状态，咖啡不恢复绝不写代码！',
    choices: {
      debug_espresso_valve: {
        label: '翻出说明书清理堵塞的蒸汽阀，亲手恢复全员咖啡因供应',
        hint: '-5 精力，+3 技能，+5 心情',
        narrative: '四分钟排障成功！同事们欢呼得像你刚扛住了双十一流量洪峰。',
      },
      lead_kopi_peng_run: {
        label: '豪气花 18 新元带队下楼去咖啡店打包冰美禄与冰咖啡救急',
        hint: '-18 现金，-3 压力，+4 声望，+4 心情',
        narrative: '拎着满满一提冰咖啡少糖回到工位，你当之无愧成为今天早会的 MVP。',
      },
    },
  },
  ev_job_fnb_vip_food_blogger: {
    title: '爆款美食博主突击探店直播',
    description:
      '一位知名新加坡美食博主举着稳定器走进店里现场直播探店——偏偏点中了你负责的那道最讲究火候的招牌菜！',
    choices: {
      nail_camera_service: {
        label: '摆盘做到极致，面带微笑大方介绍招牌菜的独家吃法',
        hint: '-8 精力，+25 奖金小费，+3 声望，+5 心情',
        narrative: '视频当晚播放量破八万！老板笑得合不拢嘴，直接发了 25 新元奖金夸你给店里长脸。',
      },
      steady_sop_service: {
        label: '保持低调不抢镜，按标准流程利落出餐服务',
        hint: '-3 精力，-2 压力，+2 声望',
        narrative: '出餐快、零失误，味道自己会说话，博主满意地竖起了大拇指。',
      },
    },
  },
  ev_job_delivery_monsoon_surge: {
    title: '热带暴雨触发 2.5 倍高峰配送溢价',
    description:
      '晚高峰突降倾盆雷阵雨，全岛邻里瞬间亮起 2.5 倍高额暴雨补贴，接单界面红得发烫！',
    choices: {
      grind_monsoon_surge: {
        label: '拉紧雨衣冲进雨幕，连跑三单高额溢价单',
        hint: '+58 现金，-12 精力，-4 健康，+5 压力',
        narrative: '球鞋全湿透了，但一个半小时净赚 58 新元，每一脚水花都踩得值！',
      },
      shelter_teh_halia: {
        label: '先躲进组屋底层喝杯 3 新元热姜奶茶避过最猛雨势',
        hint: '-3 现金，+6 精力，+3 健康，-5 压力',
        narrative: '捧着暖呼呼的姜奶茶看窗外雨幕，身体和刹车片都平平安安。',
      },
    },
  },
  ev_job_retail_tourist_bulk_buy: {
    title: '打烊前十分钟涌进二十位退税游客团',
    description:
      '离拉闸打烊只剩十分钟，一辆旅游大巴放下二十位热情游客，纷纷要求试尺码、礼品包装和开具游客退税单！',
    choices: {
      stay_close_megasale: {
        label: '主动加班半小时，高效控场把整团大单全部拿下',
        hint: '+42 提成，-10 精力，+3 技能',
        narrative: '脚底板酸胀，但你一个人帮门店超额完成全天指标，直接入账 42 新元提成！',
      },
      close_on_time: {
        label: '礼貌告知已到营业截止时间，请他们明早再来逛',
        hint: '+4 精力，-3 压力，-2 声望',
        narrative: '准点赶上早班地铁回家休息，只是店长看着溜走的业绩微微叹了口气。',
      },
    },
  },
  ev_job_warehouse_forklift_pro: {
    title: '加急冷链空运货柜限时卸货奖金',
    description:
      '一柜加急冷链空运货提前抵达物流站——主管宣布谁能在中午前完成分拣扫码入库，当场发 35 新元速效奖金！',
    choices: {
      lead_express_unload: {
        label: '统筹托盘流转节奏，提前啃下加急卸货任务',
        hint: '+35 奖金，-10 精力，+3 声望',
        narrative: '零拥堵、扫码零差错，午饭前稳稳把 35 新元现金奖金揣进口袋！',
      },
      steady_safe_pace: {
        label: '按安全节奏稳扎稳打，不拿腰椎硬拼加急单',
        hint: '+3 健康，-3 压力，+1 声望',
        narrative: '腰背轻松无伤，你负责的常规货区一下午也井井有条。',
      },
    },
  },
  ev_job_admin_boss_flight_rescue: {
    title: '极限抢救总监订错日期的樟宜航班',
    description:
      '距离重要区域路演起飞只剩四小时，总监惊觉机票错订成了下周——急得直接打电话向你求救！',
    choices: {
      airline_hotline_magic: {
        label: '火速打通航司专线抢到改签位，二十分钟内发好登机牌',
        hint: '-8 精力，+40 奖励，+3 声望',
        narrative: '你硬生生完成了不可能的当天改签！总监发来 40 新元感谢红包并抄送 HR 表扬。',
      },
      escalate_travel_agency: {
        label: '冷静转交企业差旅专线处理，同时提前备好线上会议链接',
        hint: '-3 精力，-2 压力，+2 声望',
        narrative: '稳妥的双保险方案！就算航班延误，路演也能无缝衔接。',
      },
    },
  },
  ev_job_marketing_merlion_trend: {
    title: '野生水獭逛 CBD 引爆全岛热点借势',
    description:
      '一群野生水獭大摇大摆走过莱佛士坊斑马线，全新加坡社媒瞬间刷屏——客户要求三十分钟内出一条机智借势海报！',
    choices: {
      rapid_otter_graphic: {
        label: '二十分钟火速做出神梗海报，精准蹭上全岛热搜',
        hint: '-8 精力，+45 奖金，+3 技能，+4 心情',
        narrative: '你的水獭梗图被三家本地新闻号转发！客户当场批了 45 新元创意奖金。',
      },
      focus_longterm_deck: {
        label: '不凑热闹，安心打磨季度长期策略方案',
        hint: '+3 技能，-4 压力',
        narrative: '省下临时救火的焦虑，你扎实的季度方案在评审会上赢得了一致好评。',
      },
    },
  },
  ev_job_online_viral_tiktok_spike: {
    title: '本地小网红自发开箱夸爆你的网店！',
    description:
      '一觉醒来手机弹出 42 条新订单——原来一位新加坡 TikTok 博主开箱狂赞你的精致包装和手写感谢卡！',
    choices: {
      all_afternoon_packing_sprint: {
        label: '放起歌单火力全开，一口气把 42 个包裹今天全发完',
        hint: '+85 利润，-12 精力，+3 声望，+5 心情',
        narrative: '满屋气泡膜、手指酸痛，但 85 新元纯利加上满屏五星好评简直太爽了！',
      },
      cap_orders_paced: {
        label: '今天先发第一批，其余设为两天预售保住节奏',
        hint: '+35 利润，-4 精力，-3 压力，+3 心情',
        narrative: '节奏拿捏得刚刚好！买家很认可透明的发货时效，你晚上还能好好吃顿饭。',
      },
    },
  },
  ev_sg_dengue_cluster_fever: {
    title: '骨痛热症红区警报与突发高烧',
    description:
      '楼下刚挂起鲜红的骨痛热症高危区横幅，你一早醒来浑身关节酸痛、头痛欲裂，体温直飙 38.8°C！',
    choices: {
      clinic_dengue_test: {
        label: '立刻去邻里诊所做骨痛热症血检并拿药（65 新元）',
        hint: '-65 现金，-4 健康，-6 精力，+5 压力',
        narrative: '万幸只是病毒性高烧并非重症骨痛热症，及时吃药稳住了病情。',
      },
      tough_out_fever: {
        label: '省下诊费，裹紧被子硬扛退烧',
        hint: '-16 健康，-12 精力，+12 压力，-6 心情',
        narrative: '诊费是省下了，但高烧把身体折腾得元气大伤。',
      },
    },
  },
  ev_sg_parcel_stolen_doorstep: {
    title: '门外网购日用品包裹离奇失踪',
    description:
      '物流软件显示“已放门口”，可你下班回家一看——价值 70 新元的生活日用品包裹在走廊凭空消失了！',
    choices: {
      reorder_essentials: {
        label: '认栽重新下单买齐必需品（70 新元）',
        hint: '-70 现金，+5 压力，-4 心情',
        narrative: '同一批日用品花两份钱太憋屈了，从此你把所有快递都改成了自提柜。',
      },
      file_dispute_wait: {
        label: '花一晚上跟客服申诉维权，先凑合过日子',
        hint: '-6 精力，+10 压力，-8 心情',
        narrative: '跟智能客服绕了三圈，最后只收到一句“14 个工作日内审核”。',
      },
    },
  },
  ev_sg_bank_card_fraud_freeze: {
    title: '境外异常消费触发银行卡紧急冻结',
    description:
      '银行发来预警短信称检测到境外可疑盗刷，已自动冻结你的借记卡——偏偏账单马上就要扣款！',
    choices: {
      express_card_replacement: {
        label: '抽空赶去银行网点加急补卡并支付交通手续费（40 新元）',
        hint: '-40 现金，-8 精力，+7 压力',
        narrative: '当天下午顺利拿到新卡，但来回奔波加上费用花掉了 40 新元和整个傍晚。',
      },
      wait_hotline_queue: {
        label: '死守 90 分钟银行客服热线核实并等邮寄新卡',
        hint: '-10 精力，+12 压力，-5 心情',
        narrative: '等待音乐在耳边循环了整整一个半小时——账户保住了，人也快崩溃了。',
      },
    },
  },
  ev_job_it_indie_sg_game: {
    title: '下班爆肝独立游戏：《新加坡浮生记》（访问量：9）',
    description:
      '你连续几周下班后熬夜爆肝，做了一款倾注心血的网页游戏《新加坡浮生记》——小贩中心、地铁故障、樟宜落地一应俱全。兴冲冲上线打开统计后台一看：总访问量 9 人次（其中 4 次还是你自己开的测试标签页）。',
    choices: {
      post_on_reddit_sg: {
        label: '厚着脸皮发去本地论坛和开发者群里自荐一波',
        hint: '-6 精力，+5 咖啡打赏，+2 技能，+5 心情',
        narrative: '几位陌生玩家试玩后留言“哇这也太真实了吧”，还有一位热心网友顺手给你打赏了 5 新元咖啡钱！',
      },
      keep_polishing_for_joy: {
        label: '一笑置之，顺手再微调一个动画，纯粹享受创造的快乐',
        hint: '-4 精力，+2 技能，-5 压力，+6 心情',
        narrative: '虽然访问量不到十个，但你的代码功力肉眼可见地涨了一截，亲手造出一个小世界本身就足够治愈。',
      },
      refresh_analytics_bbt: {
        label: '连刷十四次流量后台，买杯 6 新元奶茶自我安慰',
        hint: '-6 现金，-4 压力，+4 心情',
        narrative: '刷新完还是 9 个访问。好在黑糖珍珠奶茶永远不会冷落你的副业。',
      },
    },
  },
  ev_tampines_oth_rain_queue: {
    title: '淡滨尼天地暴雨与巴士长龙',
    description:
      '刚走出淡滨尼天地，东部突然倾盆暴雨——巴士转换站的队伍一路排过扶梯口，网约车价格瞬间飙升。',
    choices: {
      tampines_surge_grab: {
        label: '咬牙花 16 新元叫一辆溢价网约车直接回家',
        hint: '-16 现金，-2 精力，+2 压力',
        narrative: '短短一段路花掉 16 新元有点肉痛，但至少干干爽爽免去了四十分钟排队。',
      },
      tampines_endure_bus_queue: {
        label: '一分不花，在闷热巴士队列里硬站四十分钟',
        hint: '-8 精力，+7 压力，-3 心情',
        narrative: '钱包一分没少，但挤上车时双腿早已酸胀不堪。',
      },
    },
  },
  ev_jurong_east_imm_outlet_trap: {
    title: '裕廊东 IMM 奥特莱斯“低至三折”清仓诱惑',
    description:
      '抄近路穿过裕廊东 IMM 商场，你一头撞进热闹非凡的工厂店清仓区——衬衫、球鞋和登机箱在“低至三折”横幅下堆成小山。',
    choices: {
      imm_wardrobe_upgrade: {
        label: '花 28 新元顺手淘一套体面的职场新行头',
        hint: '-28 现金，-4 精力，+2 声望，+4 心情',
        narrative: 'IMM 的折扣确实香——换上利落新行头，整个人走路都更自信了。',
      },
      imm_resist_mrt_crowd: {
        label: '忍痛绕开打折架，挤进人山人海的裕廊东地铁转换站',
        hint: '-7 精力，+6 压力，-4 心情',
        narrative: '你守住了钱包里的每一分钱，但挤完裕廊东转换站月台心情也跌了半截。',
      },
    },
  },
  ev_hungry_ghost_seventh_month: {
    title: '农历七月中元节：金纸香火与邻里歌台',
    description:
      '新加坡迎来农历七月中元节——组屋楼下红色铁桶里橘红火光摇曳，晚风里飘着焚烧冥纸与清香的气息，不远处空地上华丽热闹的邻里歌台正灯火通明。',
    choices: {
      watch_getai_performance: {
        label: '驻足欣赏热闹的邻里歌台（记得礼貌避开空着的第一排！）',
        hint: '-4 精力，-6 压力，+7 心情，+1 声望',
        narrative: '身着亮片礼服的歌手唱起经典福建金曲，街坊们在棚下跟着打拍子——这是最地道的新加坡邻里夜色。',
      },
      respectful_joss_sticks: {
        label: '花 4 新元买把清香，怀着敬意在路旁轻轻致意',
        hint: '-4 现金，-3 压力，+4 心情，+2 声望',
        narrative: '邻里安娣见到你如此有礼貌，笑着塞给你一颗大吉柑祝你一路顺遂。',
      },
      shut_windows_smoke: {
        label: '赶紧快步回家关紧门窗，躲避飘进屋的纸灰与浓烟',
        hint: '-4 精力，-2 健康，+4 压力',
        narrative: '走廊里飘着纸灰与烟味，紧闭门窗后房间有些闷热，嗓子也有点发干。',
      },
    },
  },
  ev_neighbour_karaoke_disco: {
    title: '邻居熊孩子的深夜卡拉 OK 蹦迪派对',
    description:
      '工作日晚上十点半，隔壁邻居家的小孩又在家里开起卡拉 OK 蹦迪派对——震天低音炮混着跑调高音穿透墙壁，整栋楼都在跟着微微发抖！',
    choices: {
      knock_politely_quiet: {
        label: '过去礼貌敲门，请对方家长把低音炮音量调小',
        hint: '-4 精力，+4 压力，+1 声望',
        narrative: '对方家长满脸不好意思连声道歉，立刻关掉了重低音音响——楼道总算恢复了安静。',
      },
      escape_24h_supper: {
        label: '躲去楼下 24 小时咖啡店花 8 新元吃宵夜避难',
        hint: '-8 现金，-4 精力，+3 压力',
        narrative: '你花了 8 新元喝冰咖啡躲清静，等楼上散场才回去补觉。',
      },
      pillow_over_head: {
        label: '用枕头死死捂住耳朵，硬扛整晚震动的天花板',
        hint: '-10 精力，+9 压力，-5 心情',
        narrative: '每一句破音副歌都震得衣柜门嗡嗡作响，熬到半夜才勉强睡着。',
      },
    },
  },
  ev_meet_dr_wei_legend: {
    title: '科技路演夜角落里的传奇身影',
    description:
      '滨海湾科技路演夜中场休息时，你注意到角落里安静坐着一位穿着素色 T 恤的低调工程师——正是曾主导两家东南亚独角兽核心架构的传奇人物韦博士。全场似乎只有你认出了他。',
    choices: {
      approach_dr_wei: {
        label: '走上前礼貌打招呼，顺便抛出一个硬核技术见解',
        hint: '需要顶尖技术功底，且保持精力充沛、低压力、好心情的从容状态',
        narrative: '你深吸一口气走向角落，向这位狮城科技圈传奇人物递上了问候。',
      },
      admire_from_afar: {
        label: '尊重他的安静空间，远远致敬不去打扰',
        hint: '-2 压力，+2 心情',
        narrative: '你没有上前打扰，转身回到会场，心里暗暗佩服真正顶尖高手的低调沉稳。',
      },
    },
  },
  ev_stu_group_project_english: {
    title: '小组课题展示：听天书般的“中式英语”现场',
    description:
      '大学计分小组展示前一天，你的中国队友交上了一堆机翻味十足的 PPT——彩排时一开口，全组同学面面相觑，根本没人听得懂他在讲什么！',
    choices: {
      stay_up_rewrite_slides: {
        label: '熬夜通宵帮他重写英文 PPT 并逐句陪练演讲稿',
        hint: '-12 精力，+8 压力，+2 技能',
        narrative: '灌着冰咖啡硬熬到凌晨两点，总算把每页稿子改顺了——展示勉强过关，你却彻底累瘫。',
      },
      step_in_translate_live: {
        label: '答辩环节机智救场，顺手帮教授把队友的意思重新转述一遍',
        hint: '-6 精力，+6 压力，+2 声望',
        narrative: '你的临场高情商转述保住了小组分数，但群里的微妙尴尬气氛持续了一整周。',
      },
      let_chaos_unfold: {
        label: '懒得操心，让他直接照着原稿硬上台念完',
        hint: '+10 压力，-5 声望，-5 心情',
        narrative: '五分钟里教授全程眉头紧锁、教室鸦雀无声——最后小组作业分数惨遭重创。',
      },
    },
  },
  ev_christmas_colleague_invite: {
    title: '本地基督徒同事的平安夜弥撒邀请',
    description:
      '乌节路亮起璀璨的圣诞灯饰，你的新加坡本地基督徒同事微笑着发出邀请：“今晚我们要去市区大教堂参加平安夜烛光弥撒，结束后顺便一起吃宵夜——要不要一起来感受一下氛围？”',
    choices: {
      attend_mass_and_gift: {
        label: '参加平安夜弥撒，并买一盒 12 新元圣诞树根蛋糕带去宵夜分享',
        hint: '-12 现金，-4 精力，-7 压力，+9 心情，+3 声望',
        narrative: '唱诗班的和声在教堂穹顶回荡，散场后大家一起分食树根蛋糕，让你觉得狮城格外温暖。',
      },
      attend_candlelight_mass: {
        label: '欣然同行，静静感受平安夜烛光礼拜与圣歌',
        hint: '-4 精力，-6 压力，+7 心情，+1 声望',
        narrative: '手捧微光蜡烛听着《平安夜》响彻大堂，忙碌的四十天里难得迎来片刻宁静。',
      },
      send_warm_greetings: {
        label: '微笑送上圣诞祝福，今晚留在家好好休息',
        hint: '+4 精力，+2 心情',
        narrative: '同事给你发来灯火通明的教堂尖顶照片，你也在家度过了一个惬意放松的夜晚。',
      },
    },
  },
  ev_round_island_cycling_invite: {
    title: '骑行达人同事的“环岛骑行”挑战邀请',
    description:
      '办公室里痴迷骑行的同事拍拍你的肩膀笑道：“这周末我们去刷新加坡大环岛路线——东海岸、樟宜、实里达、兀兰一路骑回滨海湾！一起来挑战啦！”',
    choices: {
      join_round_island_ride: {
        label: '应战！一起挑战新加坡环岛骑行路线',
        hint: '取决于健康状态（健康≥90 完赛赢丰厚奖励；＜90 半途抽筋退赛）',
        narrative: '你跨上单车迎着晨风出发，迎接这场环绕狮城的耐力大考！',
      },
      refuse_cycling_invite: {
        label: '婉拒邀请，周末留在家睡懒觉',
        hint: '+12 压力，-8 心情，-6 声望',
        narrative: '周一全办公室都在热聊环岛日出合照与趣事，你彻底插不上话，越想越懊恼。',
      },
    },
  },
  ev_singapore_marathon_invite: {
    title: '同事的新加坡马拉松凌晨开跑邀请',
    description:
      '热爱跑马的同事拿着一张多出来的公司参赛名额冲你招手：“周日新加坡马拉松企业方阵还差一个人——凌晨四点半在 F1 维修大楼鸣枪起跑，一起来冲完赛奖牌吧！”',
    choices: {
      join_sg_marathon: {
        label: '接下号码布！凌晨三点半起床出征新加坡马拉松',
        hint: '取决于健康状态（健康≥90 顺利完赛赢丰厚奖励；＜90 湿热撞墙中途退赛）',
        narrative: '你别好号码布站在夜色中的起跑线前，迎着狮城晨曦迈开脚步！',
      },
      refuse_sg_marathon: {
        label: '拒绝凌晨三点半的闹钟，周日安稳睡到自然醒',
        hint: '+10 压力，-7 心情，-5 声望',
        narrative: '接下来一整周同事们都穿着完赛服晒奖牌聊配速，你在一旁听得满心懊恼。',
      },
    },
  },
  ev_meet_minister_tan: {
    title: '邻里对话会偶遇陈部长',
    description:
      '在一场热闹的社区邻里对话会散场后，你注意到穿着笔挺白衬衫的国会议员兼政务部长陈部长正微笑着和居民们亲切交谈。',
    choices: {
      approach_minister_tan: {
        label: '走上前礼貌自我介绍，并分享一个务实的社区建议',
        hint: '需要顶尖社会声望，且保持精力充沛、低压力、好心情的从容状态',
        narrative: '你整理了一下衣领，大方走向陈部长递上问候。',
      },
      observe_townhall_quietly: {
        label: '在人群中安静旁听，把机会留给其他居民',
        hint: '-2 压力，+2 心情',
        narrative: '看着普通居民直接向部长畅所欲言，你对这座城市的治理有了更深的体会。',
      },
    },
  },
  ev_rp_skillsfuture_rebate: {
    title: '意外发现未领取的技能创前程津贴',
    description:
      '在莱佛士坊职业与准证咨询柜台核对资料时，眼尖的工作人员敲了敲屏幕：“哎，你其实符合一项冷门技能提升与职业转型津贴——只要现在花一小时参加现场填表宣讲会就能领！”',
    choices: {
      complete_rebate_workshop: {
        label: '留下来参加一小时填表宣讲会当场申领',
        hint: '-2 行动力，-8 精力，+$85 现金，+3 技能',
        narrative: '盖章、Singpass 核验一气呵成，$85 培训津贴顺利落袋，还顺手学到不少实用进阶技巧！',
      },
      take_brochure_leave: {
        label: '礼貌道谢，拿上宣传册按原计划离开',
        hint: '+1 声望，-2 压力',
        narrative: '工作人员微笑着递给你一份整理好的职业补贴手册——原来在新加坡多问一句真能发现隐藏福利。',
      },
    },
  },
  ev_sg_sree_narayana_mission: {
    title: '周末前往斯里那拉亚那慈善会做义工',
    description:
      '一位同事邀请你周六上午一起去义顺的斯里那拉亚那慈善会（Sree Narayana Mission）做义工——帮忙分发营养餐、陪建国一代阿公阿嫲在花园散步聊天。',
    choices: {
      volunteer_full_morning: {
        label: '花一上午时间分发餐点并陪长辈们聊天唱歌',
        hint: '-2 行动力，-8 精力，-10 压力，+12 心情，+3 声望',
        narrative: '听着阿公阿嫲喝着热茶娓娓道来老新加坡的故事，一周打拼的疲惫一扫而空，离开义顺时心里暖洋洋的。',
      },
      donate_care_packs: {
        label: '赞助 $25 美禄与饼干关怀礼包送给院内长辈',
        hint: '-$25 现金，-6 压力，+8 心情，+3 声望',
        narrative: '护理人员热情地道谢，把你的关怀礼包推进活动大厅——一份小小善意点亮了整个下午。',
      },
      pass_send_regards: {
        label: '托同事代为问候，留在家里补觉休息',
        hint: '+4 精力，+2 心情',
        narrative: '同事傍晚发来院内花园的温馨合照，你也在家里好好充了电。',
      },
    },
  },
  ev_sg_nice_indian_roomie: {
    title: '空调与网络救星：热心靠谱的印度室友 Kamal',
    description:
      '疲惫回家前你本以为要面对闷热房间和断网折磨，推门却迎来阵阵凉风与满格 Wi-Fi！你那位动手能力超强的印度室友 Kamal 拿着螺丝刀在客厅一笑，推过来一瓶冰镇 100PLUS：“刚顺手洗了空调滤网、重置了路由器——搞定啦，快去歇会儿！”',
    choices: {
      feast_and_chat: {
        label: '坐下来喝着冰饮聊聊天，顺便向 Kamal 学两招家电排障小技巧',
        hint: '-1 行动力，+10 精力，-10 压力，+10 心情，+2 技能',
        narrative: 'Kamal 五分钟就教会你清洗组屋空调滤网和排查光纤路由器——喝着冰饮相视而笑，觉得在新加坡遇上这样的好室友实在太幸运了。',
      },
      buy_desserts_share: {
        label: '马上下楼买 $10 冰咖啡和咖喱角回来好好答谢 Kamal',
        hint: '-$10 现金，+10 精力，-8 压力，+10 心情，+3 声望',
        narrative: '看到你拎着冰饮和热腾腾的咖喱角回来，Kamal 笑得合不拢嘴——在寸土寸金的新加坡租房圈，靠谱室友简直无价。',
      },
      too_tired_skip: {
        label: '含糊向 Kamal 道了声谢便直接倒头大睡',
        hint: '+6 压力，-6 心情',
        narrative: '你累得连聊五分钟的力气都没有——空调很凉快，但心里还是有点过意不去没好好谢谢 Kamal。',
      },
    },
  },
  ev_stu_nus_iss_capstone: {
    title: '国大系统科学院（NUS-ISS）毕业项目展示日',
    description:
      '肯特岗恒美径的 NUS-ISS 迎来毕业项目展示日！新加坡科技界导师与招聘主管正陆续走进礼堂，你的线上演示容器却突然开始报内存错误。',
    choices: {
      patch_live_demo: {
        label: '冲进 ISS 实验室紧急修 Bug，稳稳拿下现场演示',
        hint: '-2 行动力，-12 精力，+6 压力，+4 技能',
        narrative: '开场前十分钟热修复终于跑通！现场演示丝滑流畅，连 ISS 讲师都忍不住点头称赞。',
      },
      pitch_architecture_mentors: {
        label: '临场沉着切换为系统架构讲解，并与业界导师深入交流',
        hint: '-1 行动力，-6 精力，+3 声望，+4 心情',
        narrative: '你的高情商救场赢得业界技术主管一致好评——散场后有两位主动扫了你的领英二维码！',
      },
      stay_quiet_backrow: {
        label: '躲在后排保持沉默，把问答环节全交给队友',
        hint: '+6 压力，-6 心情',
        narrative: '你坐在后排看着展示草草收场，搭校园巴士回宿舍的路上暗暗懊恼错过了绝佳展示机会。',
      },
    },
  },
  mm_nostalgic_guitar_night: {
    title: '暮色吉他：唱给故乡的思念老歌',
    description:
      '在新加坡低调打拼了一整周后，傍晚你背着那把磨旧的木吉他来到半岛广场旁的安静长椅。轻轻拨响一首来自仰光的思乡老歌时，几位思家心切的同乡悄悄围拢过来，眼眶泛红地跟着轻声哼唱。',
    choices: {
      sing_full_set: {
        label: '在暮色微风下和大家连唱三首怀旧老歌',
        hint: '-1 行动力，-6 精力，-12 压力，+14 心情，+4 声望',
        narrative: '雨树下轻柔的和声在夜色中回荡——至少这一晚，远离故土的漂泊感轻了许多。',
      },
      record_acoustic_clip: {
        label: '录一段真挚弹唱发给海外歌迷，并收下 $35 温暖打赏',
        hint: '-1 行动力，-8 精力，+$35 现金，-8 压力，+10 心情',
        narrative: '质朴的吉他弹唱视频一夜收获数百条动容留言，现场听众也悄悄往琴盒里塞了 $35 咖啡心意。',
      },
      pack_guitar_quietly: {
        label: '趁回忆涌上心头前，默默收起吉他转身离开',
        hint: '+6 压力，-6 心情',
        narrative: '你把吉他放回琴包独自走入湿热夜色，街灯在微微模糊的视线里渐渐拉长。',
      },
    },
  },
  mm_midnight_songwriting_spark: {
    title: '午夜雨声里的写歌灵感',
    description:
      '午夜骤雨轻轻敲打着组屋窗棂，一段关于异乡重生的动人旋律突然闯进脑海——你忍不住想立刻抱起吉他，趁灵感溜走前用手机录下这段清唱小样。',
    choices: {
      record_midnight_demo: {
        label: '熬夜轻声弹唱，把整段语音小样完整录下来',
        hint: '-1 行动力，-10 精力，-8 压力，+12 心情，+3 技能',
        narrative: '伴着窗外雨声回放自己轻声吟唱的吉他小样，浑身起了一层鸡皮疙瘩——你心里的音乐灵魂从未熄灭。',
      },
      put_guitar_down_sleep: {
        label: '放下吉他强迫自己睡觉，准备明天的奔波',
        hint: '+6 压力，-6 心情',
        narrative: '天亮时那段旋律已如晨雾般消散，清晨出门上班时心里空落落的。',
      },
    },
  },
  ev_job_it_arctic_aircon: {
    title: '办公室 16°C 极地冷气危机',
    description:
      '物业死活不肯把中央商务区写字楼的空调调高过 16°C——外面 34 度烈日炎炎，研发团队一半人却穿着羽绒服敲代码，手指冻得发僵。',
    choices: {
      buy_office_hoodie: {
        label: '午休溜出去花 $35 买件抓绒卫衣，暖暖和和继续写代码',
        hint: '-$35 现金，-4 压力，+2 技能',
        narrative: '套上暖乎乎的抓绒卫衣，写代码手感瞬间回暖，邻座同事纷纷投来羡慕目光。',
      },
      tough_out_cold_office: {
        label: '硬扛着穿薄衬衫喝热咖啡撑到下班',
        hint: '-6 健康，-4 精力，+6 压力',
        narrative: '熬到傍晚手指僵硬、喉咙干痒——新加坡最凛冽的冬天果然都在写字楼里。',
      },
    },
  },
  ev_job_it_legacy_do_not_touch: {
    title: '祖传代码注释：“千万别动，没人知道为什么能跑”',
    description:
      '你接手了一个紧急线上故障，排查到一份 2019 年离职前辈留下的四千行无文档代码——文件头赫然写着一行注释：“千万别动，没人知道它为什么能跑。”',
    choices: {
      refactor_legacy_cleanly: {
        label: '挽起袖子逐行理清逻辑，彻底重构这份祖传代码',
        hint: '-2 行动力，-12 精力，+6 压力，+4 技能',
        narrative: '连续六小时代码考古后，单元测试全绿、远古巨坑终于填平——你的工程功底肉眼可见地涨了一截！',
      },
      duct_tape_patch: {
        label: '打个临时补丁勉强绕过去，祈祷这周别再炸',
        hint: '+8 压力，-3 声望',
        narrative: '热修复暂时稳住了局面，但代码评审时技术主管看到你的临时补丁忍不住长叹一口气。',
      },
    },
  },
  ev_job_it_endless_quick_sync: {
    title: '“快速对齐 15 分钟”变成三小时马拉松会议',
    description:
      '产品经理下午四点半拉了个“15 分钟快速对齐会”，结果一路扯成三小时按钮色号与工作量争论，你手头的开发任务全被拖到晚上。',
    choices: {
      stay_late_clear_tickets: {
        label: '散会后默默加班，把今天承诺的开发任务全清完',
        hint: '-2 行动力，-10 精力，+6 压力，+3 声望',
        narrative: '晚上九点半疲惫走出漆黑的写字楼，不过主管留意到了你稳如泰山的交付能力。',
      },
      push_back_meeting: {
        label: '礼貌叫停无休止争论，提议改用在线文档异步讨论',
        hint: '-1 行动力，+5 压力，+2 技能',
        narrative: '会议室气氛微妙了几秒，但你成功保住了晚上的时间，也练出了几分向上管理功力。',
      },
    },
  },
  ev_job_it_stealth_ai_recruiter: {
    title: '猎头私信：“神秘 AI 独角兽急招创始工程师！”',
    description:
      '一位热情过头的猎头私信向你力推纬壹科技城一家“神秘 AI 独角兽”创始工程师岗位——前提是周末先做一套系统设计笔试题。',
    choices: {
      do_system_design_test: {
        label: '花一晚上认真做完系统设计题，权当高强度架构练手',
        hint: '-2 行动力，-10 精力，+3 技能，+4 心情',
        narrative: '虽然最后婉拒了对方“一周六天加画饼期权”的邀约，但这套架构题让你收获颇丰！',
      },
      ignore_recruiter_inmail: {
        label: '直接归档充满行话的猎头私信，不白干周末测试题',
        hint: '+6 压力，-6 心情',
        narrative: '你关掉招聘软件保住了周末，心里却还是忍不住嘀咕外面行情到底涨了多少。',
      },
    },
  },
  ev_job_it_works_on_my_machine: {
    title: '客户演示前五分钟：“在我电脑上明明好好的！”',
    description:
      '滨海湾大客户演示前五分钟，测试环境在产品经理的笔记本上频频崩溃——而在你自己的电脑上却跑得丝滑流畅！',
    choices: {
      hotswap_your_laptop: {
        label: '果断拔线换上自己的电脑接投影仪，亲自上阵现场演示',
        hint: '-8 精力，+6 压力，+4 声望，+6 心情',
        narrative: '手心冒汗二十分钟，每个核心功能都零失误跑完——客户当场鼓掌，产品经理欠你一顿大餐！',
      },
      fallback_static_slides: {
        label: '稳妥起见，让产品经理改用静态截图演示文稿救场',
        hint: '+8 压力，-4 心情',
        narrative: '客户礼貌地点头看完了静态截图，团队熬了好几周的心血没能现场展示，大家都有些泄气。',
      },
    },
  },
  eu_first_durian_dare: {
    title: '人生第一次猫山王榴莲挑战',
    description:
      '下班后本地同事兴冲冲把你拉到塑料凳榴莲摊前，递过来一瓣金黄绵密的猫山王：“尝一口啦！跨过这道坎，你就算半个新加坡人了！”',
    choices: {
      brave_durian_bite: {
        label: '屏住呼吸勇敢咬下一大口',
        hint: '-4 精力，-6 压力，+10 心情，+3 声望',
        narrative: '第一秒瞳孔地震，第三秒香甜绵密直冲天灵盖！同事们欢呼着封你为荣誉本地人。',
      },
      retreat_from_durian: {
        label: '捏着鼻子礼貌连退三步认输',
        hint: '+6 压力，-6 心情',
        narrative: '你退到三张桌子外围观，结果一整周都被同事调侃没通过新加坡终极味蕾考验。',
      },
    },
  },
  eu_tiong_bahru_sourdough: {
    title: '中峇鲁 $18 欧式牛角包与燕麦拿铁乡愁',
    description:
      '想念欧洲悠闲的清晨咖啡馆，你走进中峇鲁一家阳光洒落的手工烘焙店——结果一只黄油牛角包加燕麦拿铁要价 $18，抵得上四顿小贩中心正餐！',
    choices: {
      splurge_european_brunch: {
        label: '豪气花 $18 买下酥脆牛角包与燕麦拿铁解解乡愁',
        hint: '-$18 现金，+6 精力，-10 压力，+12 心情',
        narrative: '坐在老式店屋窗边咬下温热酥脆的牛角包，仿佛瞬间穿越回故乡——虽贵，但今天值了。',
      },
      settle_kaya_toast: {
        label: '理性转身离开，去咖啡店花 $3 吃咖椰吐司',
        hint: '-$3 现金，+4 压力，-3 心情',
        narrative: '钱包保住了，可刚出炉的黄油牛角包香气在脑海里盘旋了一整个上午。',
      },
    },
  },
  eu_visiting_friends_chope: {
    title: '向欧洲来访好友科普“纸巾霸位”江湖规矩',
    description:
      '从欧洲来旅游的朋友一屁股坐进了麦士威熟食中心摆着两包纸巾的桌位——下一秒，一位本地安娣端着两碗热腾腾的鱼圆面大步走了过来！',
    choices: {
      treat_auntie_lime_juice: {
        label: '满脸笑意连声道歉让位，顺手花 $6 请安娣喝两杯冰酸柑水',
        hint: '-$6 现金，-4 压力，+8 心情，+3 声望',
        narrative: '安娣哈哈一笑瞬间化身美食向导，热情地给惊叹不已的欧洲朋友推荐了全场最正宗的鸡饭摊！',
      },
      scramble_another_table: {
        label: '尴尬道歉起身，在午高峰人海里重新满场找空位',
        hint: '-6 精力，+6 压力，-4 心情',
        narrative: '顶着大汗在拥挤熟食中心转了二十分钟，顺便给朋友上了一堂刻骨铭心的新加坡纸巾占座必修课。',
      },
    },
  },
  my_jb_loklok_payday: {
    title: '发薪日高汇率：新山宵夜碌碌与足底按摩邀约',
    description:
      '发薪日刚到账，手机银行上的新币兑马币汇率格外诱人！新山老友发消息约你今晚过长堤去吃宵夜碌碌再按个脚。',
    choices: {
      cross_jb_loklok: {
        label: '过长堤花 $22 畅吃新山碌碌加一小时足底按摩',
        hint: '-$22 现金，-1 行动力，-10 压力，+12 心情',
        narrative: '酥脆炸串、冰奶茶外加一小时舒爽按脚，花着不到新加坡三分之一的价钱——简直太治愈了！',
      },
      stay_sg_save_cash: {
        label: '避开长堤排队人潮，今晚乖乖留在新加坡房间',
        hint: '+6 压力，-6 心情',
        narrative: '群里老友疯狂刷屏滋滋作响的碌碌照片，你盯着手里的泡面默默咽了咽口水。',
      },
    },
  },
  ph_lucky_plaza_balikbayan: {
    title: '幸运商业中心周日打包寄家乡大纸箱',
    description:
      '周日下午的幸运商业中心欢声笑语不断，老乡朋友们正热心帮你把装满美禄、巧克力和运动鞋的超大海运纸箱封胶打包寄回马尼拉。',
    choices: {
      ship_balikbayan_box: {
        label: '支付 $45 海运费，今天就把满满心意寄回家',
        hint: '-$45 现金，-1 行动力，-10 压力，+14 心情，+3 声望',
        narrative: '看着柜台封好纸箱，想到下个月家人拆箱时的灿烂笑容——在新加坡再累的班次都值了。',
      },
      delay_box_save_cash: {
        label: '这个月先暂缓寄箱，留住手头应急现金',
        hint: '+6 压力，-6 心情',
        narrative: '你保住了钱包余额走出商场，回地铁站的路上却涌上一阵淡淡的思乡之情。',
      },
    },
  },
  stu_utown_supper_run: {
    title: '期末考前凌晨两点大学城宵夜团',
    description:
      '凌晨两点在大学城自习室刷题刷到两眼发直，隔壁同学突然大喊一声：“脑子快烧干了——有没有人一起去吃深夜印度煎饼配拉茶？！”',
    choices: {
      join_2am_supper: {
        label: '果断跟团花 $12 冲去吃凌晨两点煎饼宵夜',
        hint: '-$12 现金，-1 行动力，+8 精力，-10 压力，+12 心情',
        narrative: '凌晨两点日光灯下的芝士煎饼和边吐槽难题边大笑的同窗——这才是永生难忘的留学青春。',
      },
      stay_pod_grind: {
        label: '留守安静自习室，继续硬刷历年真题',
        hint: '-10 精力，+6 压力，+3 技能',
        narrative: '你在冷气十足的自习室独自刷完两套真题——虽然累瘫，但迎战期末更有底气了。',
      },
    },
  },
  lg_ippt_gold_window: {
    title: '年度体能测验倒计时：冲刺金奖奖金',
    description:
      '年度体能测验窗口本周就要截止！站在灯火通明的体育场跑道上，是时候全力拼一把 2.4 公里长跑、俯卧撑和仰卧起坐，冲击现金奖励了。',
    choices: {
      push_for_ippt_gold: {
        label: '全力冲刺金奖（健康 ≥ 80 赢 $300 金奖，否则拿 $100 达标奖）',
        hint: '-1 行动力，-12 精力；健康 ≥ 80 得 +$300、+12 心情、-8 压力、+3 声望',
        narrative: '你深吸一口气踏上起跑线，全力冲向终点。',
      },
      cruise_minimum_pass: {
        label: '稳妥控制配速，低空飞过及格线早点回家',
        hint: '-6 精力，+4 压力，-3 心情',
        narrative: '今年指标顺利过关，只是看着拿金奖的战友欢呼时心里还是有点羡慕。',
      },
    },
  },
  my_bkt_lunch_debate: {
    title: '午餐桌上的“白汤 vs 药材”肉骨茶世纪之辩',
    description:
      '团队午饭时，新加坡同事们异口同声坚称胡椒白汤肉骨茶才是正统——结果你随口提了一句巴生药材肉骨茶，全桌瞬间齐刷刷盯向了你！',
    choices: {
      defend_klang_bkt: {
        label: '风趣幽默地为巴生药材肉骨茶全力辩护',
        hint: '-4 精力，-6 压力，+10 心情，+3 声望',
        narrative: '一场新马美食大辩论笑翻全场——吃到甜品时，半桌同事已经求着你组团过长堤去新山觅食了！',
      },
      smile_diplomatically: {
        label: '礼貌微笑保持中立，默默低头喝完自己的汤',
        hint: '+4 压力，-3 心情',
        narrative: '你维护了饭桌和平，只是心里那份马来西亚吃货骄傲悄悄流下了一滴泪。',
      },
    },
  },
  my_coach_ticket_surge: {
    title: '长周末返马长途巴士票价暴涨三倍',
    description:
      '长周末回吉隆坡、怡保和槟城的长途巴士票价一夜之间翻了三倍——家里微信群正热闹地问你这次回不回家！',
    choices: {
      book_surge_coach: {
        label: '咬牙花 $65 抢下高价长途巴士票回家团聚',
        hint: '-$65 现金，-10 压力，+14 心情',
        narrative: '钱包肉痛了一秒，但想到能吃上家里热腾腾的晚饭、见见家人，每一分钱都值了。',
      },
      stay_sg_video_call: {
        label: '长周末留在新加坡省钱，和家人打视频电话',
        hint: '+8 压力，-8 心情',
        narrative: '省下了 $65，可看着别人纷纷拎包回家、自己独自守在房间里，思乡情绪比预想中沉重得多。',
      },
    },
  },
  lg_sunday_family_interrogation: {
    title: '周日家庭聚餐：亲戚的“薪水多少？几时买房？”三连问',
    description:
      '回父母组屋吃周日家宴，亲戚们刚落座就抛出经典新加坡三连问：“起薪多少呀？谈对象了吗？打算几时申购预购组屋？”',
    choices: {
      deflect_with_charm: {
        label: '笑眯眯用段子巧妙化解，顺手勤快给长辈添茶',
        hint: '-6 精力，-6 压力，+10 心情，+3 声望',
        narrative: '你把盘问聊成了欢声笑语，还猛夸姑姑的卤肉——临走不仅赢得全家点赞，还拎回两盒爱心打包菜！',
      },
      hide_wash_dishes: {
        label: '主动钻进厨房承包全部洗碗任务躲避追问',
        hint: '-4 精力，+6 压力，-4 心情',
        narrative: '你默默刷了二十个盘子，客厅里依然不断飘来亲戚夸表哥升职加薪的响亮嗓门。',
      },
    },
  },
  lg_bto_ballot_sms_day: {
    title: '建屋局预购组屋抽签结果短信日',
    description:
      '手机突然震动，弹出建屋局预购组屋抽签结果短信——你心跳加速，盯着屏幕准备点开查看排号！',
    choices: {
      open_bto_sms: {
        label: '深吸一口气点开抽签结果短信',
        hint: '50% 抽中好签（+14 心情，-10 压力）或 50% 排号超额落空（+8 压力，-6 心情）',
        narrative: '你屏住呼吸点开了短信通知。',
      },
    },
  },
  ph_ecp_sunday_picnic: {
    title: '东海岸公园周日草坪野餐与吉他合唱',
    description:
      '菲律宾同乡好友邀请你周日下午去东海岸公园树荫下野餐——家常炖肉、酥脆春卷、冰酸柑水，还有海风里的木吉他大合唱！',
    choices: {
      join_ecp_picnic: {
        label: '带上 $12 冰饮赴约，在海风中畅快欢唱一下午',
        hint: '-$12 现金，-2 行动力，-12 压力，+14 心情，+3 声望',
        narrative: '海风、热乎的家乡菜和木麻黄树下的动人和声——整整一个下午，新加坡仿佛变成了温暖故乡。',
      },
      skip_ecp_picnic: {
        label: '婉拒野餐，留在房间里省钱省力',
        hint: '+6 压力，-6 心情',
        narrative: '刷着朋友们在海边弹唱欢笑的视频，安静的小房间显得格外空荡。',
      },
    },
  },
  ph_manila_family_video_call: {
    title: '来自马尼拉家人的惊喜视频连线',
    description:
      '刚结束漫长疲惫的班次，手机突然响起——屏幕那头，马尼拉全家人围着一个小蛋糕挤在镜头前，隔着时断时续的网络朝你热情挥手欢呼！',
    choices: {
      stay_on_family_call: {
        label: '和家人痛痛快快视频聊满一小时，说说近况',
        hint: '-1 行动力，+6 精力，-12 压力，+16 心情',
        narrative: '看着妈妈骄傲的笑容、听着小侄女银铃般的笑声，比任何午睡都更能瞬间治愈疲惫。',
      },
      wave_briefly_call_later: {
        label: '匆匆挥手道别，约定周日再好好打回去',
        hint: '+6 压力，-6 心情',
        narrative: '两分钟后挂断电话继续忙琐事，安静的房间里涌上一阵沉甸甸的思乡情绪。',
      },
    },
  },
  in_supervisor_filter_coffee: {
    title: '下午四点的南印滤滴咖啡：资深女主管的职场私房课',
    description:
      '樟宜商业园一场硬核冲刺演示结束后，备受尊敬的印度裔资深工程女主管普丽娅邀你下楼喝一杯滚烫的铜杯南印滤滴咖啡，坦诚分享了新加坡就业准证续签、技术影响力与晋升心得。',
    choices: {
      join_filter_coffee_talk: {
        label: '花 $15 请普丽娅喝滤滴咖啡配点心，深聊两小时职场规划',
        hint: '-$15 现金，-2 行动力，-12 精力，-10 压力，+10 心情，+3 声望，+2 技能',
        narrative: '伴着浓郁绵密的滤滴咖啡与酥脆点心，普丽娅一针见血点出在新加坡科技圈脱颖而出的关键——你回到工位时豁然开朗。',
      },
      decline_back_to_tickets: {
        label: '礼貌婉拒省下时间，回工位清理紧急积压工单',
        hint: '+$35 绩效津贴，+1 技能，+6 压力，-4 心情',
        narrative: '你留在工位高效清完两张紧急工单，顺手拿到 $35 绩效津贴还省下了行动力，只是心里仍有点好奇楼下错过的职场秘籍。',
      },
    },
  },
  ev_job_it_priya_war_room_biryani: {
    title: '深夜上线作战室与女主管请客的小印度香饭',
    description:
      '周五晚上的区域系统上线一直拖到九点多。面对焦躁的业务方，沉着干练的印度裔资深技术女主管普丽娅亲自顶住压力稳住全场——还给整个作战室点了热腾腾的小印度焖香饭！',
    choices: {
      eat_biryani_ship_release: {
        label: '大口吃完香饭，跟着普丽娅团队一鼓作气搞定最终上线',
        hint: '-1 行动力，-8 精力，+$120 加班奖金，+3 技能，+4 声望，+8 心情',
        narrative: '靠着喷香的小印度焖香饭和普丽娅沉稳的指挥，十一点半系统全绿上线——她还亲自批了你的 $120 加班奖金！',
      },
      handoff_go_home_early: {
        label: '交接好上线清单，赶在末班地铁前先回家休息',
        hint: '-4 压力，-2 声望',
        narrative: '普丽娅体谅地点头让你先走，只是隔天听说留到最后的通宵小队直接成了副总裁眼里的英雄。',
      },
    },
  },
  stu_library_seat_wars: {
    title: '复习周中央图书馆“占座大作战”',
    description:
      '期末复习周的中央图书馆座无虚席，每张空桌都被笔袋、水壶和外套神秘“霸位”。全场唯一带插座的空位，正对着呼呼吹冷风的 16 度空调出风口！',
    choices: {
      brave_arctic_library_vent: {
        label: '拉紧外套硬扛 16 度冷气出风口，来一场高强度刷题冲刺',
        hint: '-1 行动力，-12 精力，+4 技能，-4 压力（需健康 ≥ 50）',
        narrative: '手指冻得发僵，但独享插座加零干扰，你一口气啃完三整章复习重点！',
      },
      retreat_clementi_kopitiam: {
        label: '放弃抢座，撤退到喧闹的金文泰咖啡店边喝咖啡边看书',
        hint: '-$4 现金，+1 技能，+4 压力',
        narrative: '在叮当碰撞的咖啡杯和安哥的谈笑声里勉强看完一章——至少身体暖和多了。',
      },
    },
  },
  stu_midterm_exam: {
    title: '期中大考：体育馆钟形曲线之战',
    description:
      '期中考试的清晨，巨大的大学综合体育馆里排满数百张静悄悄的考桌，监考老师在过道来回巡视——新加坡高校出了名的钟形曲线评分正等着检验你的实力。',
    choices: {
      ace_midterm_exam: {
        label: '全神贯注硬核迎战两小时期中试卷，稳稳冲进高分段',
        hint: '-2 行动力，-14 精力，+4 技能，+4 声望，+10 心情，-8 压力（需技能 ≥ 70）',
        narrative: '平时攒下的笔记与刷题全派上了用场，你提前十分钟交卷走出考场，稳稳站在钟形曲线顶端！',
      },
      cram_and_survive_midterm: {
        label: '临阵磨枪猛翻历年真题，硬着头皮惊险混过及格线',
        hint: '-10 精力，+12 压力，-6 心情，+1 技能',
        narrative: '靠着半熟不熟的公式在考场苦撑了两小时，走出体育馆时精疲力竭——还好有钟形曲线保底。',
      },
    },
  },
  stu_midterm_attendance_audit: {
    title: '期中出勤审查：教务处合规核验',
    description:
      '一早来到学生事务处柜台，教务老师调出你的移民局期中出勤记录，逐项核查你是否达到上课打卡的硬性合规门槛。',
    choices: {
      verify_attendance_audit: {
        label: '提交考勤记录进行移民局合规核验',
        hint: '出勤达标即盖章通过，未达标将吊销学生准证',
        narrative: '教务老师正在核验你的期中出勤记录。',
      },
    },
  },
  ev_trap_hawker_mynah: {
    title: '小贩中心八哥突袭抢鸡饭',
    description:
      '在小贩中心刚转身两秒钟去拿辣椒酱，一只胆大包天的新加坡本地八哥直接俯冲落在你桌上，死死盯住刚买好的海南鸡饭！',
    choices: {
      defend_hawker_tray: {
        label: '立刻扑回去护住你的鸡饭托盘',
        hint: '',
        narrative: '你猛地转身冲回餐桌。',
      },
    },
  },
  ev_trap_mrt_door_snag: {
    title: '地铁关门冲刺：背包带卡门社死',
    description:
      '“列车门即将关闭！”你在最后半秒极限冲进地铁，结果背包带死死夹在橡胶门缝里，整节早高峰车厢瞬间鸦雀无声齐刷刷盯着你。',
    choices: {
      yank_bag_free: {
        label: '硬着头皮把背包带扯出来装作无事发生',
        hint: '',
        narrative: '你试图在众目睽睽下把背包带抽出来。',
      },
    },
  },
  ev_trap_mall_massage_chair: {
    title: '商场中庭“免费试坐5分钟按摩椅”陷阱',
    description:
      '逛邻里商场逛得腿酸，你坐进中庭“免费体验5分钟”按摩椅。滚轮刚一启动，两名热情过头的销售立刻左右包抄递上 $3,888 分期宣传单。',
    choices: {
      escape_massage_chair: {
        label: '礼貌周旋试图从按摩椅脱身',
        hint: '',
        narrative: '你试图找借口结束这场免费体验。',
      },
    },
  },
  ev_trap_bus_tapout_fail: {
    title: '双层巴士下车刷卡失败＋雨伞忘在二楼',
    description:
      '你匆忙从双层巴士二楼冲下来刷卡下车，隐约听见一声异常报错嘀响——巴士刚开走，你猛然发现不仅没刷上卡，雨伞也落在了二楼！',
    choices: {
      accept_bus_loss: {
        label: '追车或者认栽承受全程最高扣费',
        hint: '',
        narrative: '你望向刚刚驶离站台的双层巴士。',
      },
    },
  },
};

export const NEWS_ZH: string[] = [
  '拥车证价格再度飙升，步行突然成为一种轻奢生活方式。',
  '新来打工人惊觉：开冷气原来是一项沉重的长期财务承诺。',
  '天气预报：下午一点34度暴晒，忘记带伞的那一秒准时倾盆暴雨。',
  '杂菜饭摊主坚持认为“茄子里有肉末，所以这勺算肉菜”。',
  '通勤族搭反地铁线路，抵达滨海南码头后开始思考人生意义。',
  '二手平台买家对 200 新元笔记本留言：“学生党诚心 10 块今晚自提行不行？”',
  '房东温馨提醒租客：“洗衣机一周只能开一次，水费比油价还贵。”',
  '博览中心特卖会排起三百米长龙，队列末尾没人知道里面到底在打什么折。',
  '专家确认：周五晚上去滨海湾看免费夜景依然是全岛性价比最高活动。',
  '早高峰环线车厢再次实现空间物理极限压缩。',
  '百万转售组屋新闻频出，应届生开始认真研究防空洞储藏室户型图。',
  '潮玩盲盒新品凌晨五点排起长龙，成年人坚称“这叫另类抗通胀资产”。',
  '国际天后演唱会连开数场，加冷周边酒店房价直冲火星，场外草坪坐满蹭听歌迷。',
  '乌节路新开二十四小时网红茶饮店，排队时长正式追平周日新柔长堤堵车纪录。',
  '新一轮邻里消费券刚一到账，全岛居民秒速换算出能吃多少盘海南鸡饭。',
  '一千两百万多多红包大奖开奖在即，街头巷尾阿叔阿婶纷纷化身组合数学家。',
  '野生水獭一家淡定走过滨海湾斑马线，路人纷纷停步致敬拍照。',
];

export const ENDINGS_ZH: Record<
  | EndingId
  | 'medical_exit'
  | 'eviction_exit'
  | 'pass_revoked_exit'
  | 'citizen_medical_exit'
  | 'citizen_eviction_exit'
  | 'citizen_financial_disaster',
  { title: string; subtitle: string; badge: string; summary: string; epilogue: string }
> = {
  medical_exit: {
    title: '健康亮红灯提前告别',
    subtitle: '身体在第40天前替你按下了强制暂停键',
    badge: '🏥 过劳倒下',
    summary: '长期无视疲惫与病痛最终引发高额急诊账单，你不得不提前飞回家乡休养。',
    epilogue: '在新加坡拼搏，身体垮了一切归零。你带着教训收拾行李——下次一定要先顾好健康。',
  },
  citizen_medical_exit: {
    title: '健康亮红灯：被迫停摆',
    subtitle: '还没撑到第40天，身体先替你按下了暂停键',
    badge: '🏥 过劳倒下',
    summary: '长期透支与忽视病情最终让你进了急诊室，独立生活的计划被迫中止，只能先搬回父母家休养。',
    epilogue: '在新加坡打拼，身体垮了一切归零。喝着家里炖的汤，你决定养好身体、学会劳逸结合再重新出发。',
  },
  eviction_exit: {
    title: '欠租违约被迫退租',
    subtitle: '连续三天未能凑齐基本房租水电导致租约终止',
    badge: '🚪 退租告别',
    summary: '连续三天现金与银行存款都无法支付每日基本住房开销，房东收回了房间。',
    epilogue: '坐在樟宜机场候机厅看着窗外暴雨，你明白留在狮城有时更需要提前压缩开销、稳扎稳打。',
  },
  citizen_eviction_exit: {
    title: '租约终止：搬回父母家',
    subtitle: '连续三天未能凑齐房租，独立租房挑战提前落幕',
    badge: '📦 打包回家',
    summary: '连续三天现金与银行存款都无法支付基本房租与开销，房东收回了房间，你只好叫了辆货车把行李拉回父母的组屋。',
    epilogue: '在熟悉的旧卧室里拆着纸箱，你深刻体会到新加坡独立生活的高昂成本——先攒够底气、早点控制开销，下次再战。',
  },
  pass_revoked_exit: {
    title: '准证吊销限期离境',
    subtitle: '连续三天无工作准证担保，被迫退租离开新加坡',
    badge: '🛂 准证失效',
    summary: '作为非本地居民连续三天处于无业状态，工作准证被依法取消且被通知搬离住所。',
    epilogue: '离开樟宜机场前，你把这次教训记在心里——在狮城站稳脚跟，千万不能轻易断了工作。',
  },
  financial_disaster: {
    title: '财务危机黯然退场',
    subtitle: '被高息债务与新加坡生活成本彻底压垮',
    badge: '💸 债务危机',
    summary: '40天艰难周转后，高额负债与持续账单拖垮了你的现金流。',
    epilogue: '你带着干瘪的钱包和写满教训的记事本踏上归途。下一次，你一定能算出更聪明的生存公式。',
  },
  citizen_financial_disaster: {
    title: '财务危机：独立计划受挫',
    subtitle: '被高息债务与新加坡独立生活成本彻底压垮',
    badge: '💸 债务危机',
    summary: '40天艰难周转后，高额负债与持续账单拖垮了你的现金流，只能暂时搬回父母家重整旗鼓。',
    epilogue: '拖着行李回到熟悉的组屋，钱包瘪了，但笔记本里记满了惨痛的教训。新加坡独立生活的算术题不好解——休整之后，下一局再扳回一城。',
  },
  barely_surviving: {
    title: '勉强撑过四十天',
    subtitle: '靠着交通卡里的零钱和咬牙坚持留了下来',
    badge: '🍜 惊险过关',
    summary: '你咬牙熬完了整整40天，虽仍显拮据疲惫，却成功在这座城市站住了脚。',
    epilogue: '每一分钱都在房租、杂菜饭和利息间精打细算。最难的一关过去了，明天会轻松一些。',
  },
  stable_worker: {
    title: '安稳扎根打工人',
    subtitle: '房租稳交、债务缩水，兜里还剩 20 块吃顿好鸡饭',
    badge: '💼 稳步前行',
    summary: '你以稳健的正向净资产走完40天挑战，并收获了可靠的本地朋友与职场口碑。',
    epilogue: '虽然还没买公寓，但房租不愁、家里收到了汇款，周五晚上一盘鸡饭吃出了胜利的滋味。',
  },
  successful_entrepreneur: {
    title: '精明创业实干家',
    subtitle: '靠跨区倒卖与自由副业杀出一条独立财路',
    badge: '🚀 搞钱先锋',
    summary: '凭借敏锐的市场差价嗅觉与创业收入，你证明了不用只靠死工资也能在新加坡活得漂亮。',
    epilogue: '从地铁站间扛箱子跑差价，到掌握整本客户与供应商通讯录，你已经练就真正的生意直觉。',
  },
  comfortable_expat: {
    title: '体面中产新生活',
    subtitle: '公寓微风、高薪履历与从容的滨海湾夜晚',
    badge: '🥂 都市赢家',
    summary: '第40天结算时你的净资产与职业高度双双领跑，迈入了新加坡舒适体面的中产阶层。',
    epilogue: '点早午餐再也不用按计算器，存款每日滚息，周末去滨海湾吹风慢跑惬意又从容。',
  },
  permanent_home: {
    title: '在新加坡真正安家',
    subtitle: '零负债、有知己、有口碑，把异乡活成故乡',
    badge: '🏡 狮城安家',
    summary: '债务彻底清零！丰厚的净资产、升级的住所、深厚的人脉与高声望，让你真正融入了小红点。',
    epilogue: '咖啡摊大叔熟记你的口味，陈伯逢人就夸你是好租客，朋友宵夜总给你留座位。你不只留了下来——你在这里建起了家。',
  },
};

export const ACHIEVEMENTS_ZH: Record<string, { title: string; description: string }> = {
  capital_30k_tycoon: {
    title: '狮城三万小金库',
    description: '完成四十天新加坡旅程，且最终净资产突破三万新元。',
  },
  capital_100k_towkay: {
    title: '十万新元狮城大头家',
    description: '完成四十天新加坡旅程，且最终净资产突破十万新元，堪称狮城传奇大头家。',
  },
  kopi_language_certified: {
    title: '咖啡店点单十级证书',
    description: '面不改色喊出“加冰乌咖啡无糖”，顺利赢得茶水阿叔的认可。',
  },
  survived_rental_increase: {
    title: '又扛过一轮房租暴涨',
    description: '房东半路通知临时加租，而你依然稳稳守住了住处没有欠租。',
  },
  salary_in_salary_gone: {
    title: '工资刚到账，转眼全花光',
    description: '第十天后辛苦打工累计入账超过 1,500 新元，交完房租账单与还债后手头现金却只剩不到 80 块。',
  },
  hawker_stall_pr: {
    title: '最爱熟食摊的永久居民',
    description: '四十天全程顿顿吃熟食小贩餐，不用开口点单阿姨已经往你盘里多加招牌辣椒。',
  },
  cai_fan_economist: {
    title: '杂菜饭精算大师',
    description: '吃过十二顿以上小贩餐，精准拿捏两菜一肉不踩“海鲜时价”的街头经济学。',
  },
  mrt_circle_tourist: {
    title: '全岛地铁换乘达人',
    description: '踏足至少十个新加坡街区，在多美歌换乘也没迷路。',
  },
  carousell_flip_king: {
    title: '全岛倒卖小能手',
    description: '低买高卖穿梭全岛，靠二手与特产倒腾累计营收突破 4,500 新元。',
  },
  kampong_spirit: {
    title: '真·甘榜精神',
    description: '在狮城与至少四位本地好友建立 80 点以上深厚交情。',
  },
  workaholic_ot: {
    title: '莱佛士坊加班之王',
    description: '咬牙完成二十五次全职班次，打工魂熊熊燃烧。',
  },
  zero_debt_freedom: {
    title: '无债一身轻',
    description: '把背井离乡的债务一分不剩全部清零。',
  },
  condo_pool_club: {
    title: '公寓泳池自由',
    description: '完成四十天旅程，且超过一半天数（21 天以上）住在独立精装公寓。',
  },
  lion_city_survivor: {
    title: '狮城四十天幸存者',
    description: '顶住高物价与生活起伏，圆满完成四十天生存挑战并迎来正向结局。',
  },
  toto_queue_survivor: {
    title: '六点五十五分冲进投注站',
    description: '在截止下注前五分钟顶着人潮排进八百万多多积宝长龙。',
  },
  full_duty_hero: {
    title: '全勤战神',
    description: '四十天新加坡旅程每天都完成正式上班打卡，一天不落！',
  },
  zero_duty_hero: {
    title: '零打卡自由人',
    description: '从未打过一次正式上班卡，却靠交易、零工与策略成功活过四十天并赢得胜利。',
  },
  best_student_ever: {
    title: '全勤学霸之王',
    description: '持学生准证在四十天里每天都坚持上课打卡，堪称院长嘉许榜传奇！',
  },
  worst_student_survivor: {
    title: '踩线过关学渣',
    description: '持学生准证刚好卡着最低十次上课打卡底线惊险过关并赢下四十天旅程。',
  },
  lone_wolf_survivor: {
    title: '狮城独行侠',
    description: '全程从未与任何联系人见面叙旧，纯靠一己之力完成四十天并迎来胜利结局。',
  },
  beyond_the_ceiling: {
    title: '突破极限传奇',
    description: '在四十天结束时，技能与声望双双突破 100 分人类天花板！',
  },
  dr_wei_endorsed: {
    title: '韦博士钦点技术传奇',
    description: '在滨海湾科技路演夜以硬核实力赢得狮城科技传奇韦博士的赏识，打破技能上限。',
  },
  minister_tan_endorsed: {
    title: '陈部长社区荣誉嘉奖',
    description: '在淡滨尼天地邻里对话会赢得陈部长的公开肯定与背书，打破声望上限。',
  },
  zen_master_lion_city: {
    title: '狮城禅修大师',
    description: '完成四十天新加坡旅程，且参与次数最多的活动是牛车水佛牙寺静心祈福。',
  },
  marina_barrage_marathoner: {
    title: '滨海堤坝夜跑之王',
    description: '完成四十天新加坡旅程，且参与次数最多的活动是滨海堤坝傍晚慢跑。',
  },
  east_side_best_side: {
    title: '东部最佳常客',
    description: '完成四十天新加坡旅程，且参与次数最多的活动是淡滨尼天地慢跑游泳。',
  },
  free_aircon_scholar: {
    title: '免费冷气学霸',
    description: '完成四十天新加坡旅程，且参与次数最多的活动是校园图书馆自习或国家图书馆进修。',
  },
  mom_favourite_visitor: {
    title: '人力部柜台老熟人',
    description: '完成四十天新加坡旅程，且参与次数最多的活动是职业与准证咨询中心。',
  },
  marina_bay_high_roller: {
    title: '滨海湾豪赌之王',
    description: '完成四十天新加坡旅程，且参与次数最多的活动是滨海湾赌场。来狮城打拼事业，结果长在了赌桌旁。',
  },
  geylang_night_owl: {
    title: '芽笼暗巷老司机',
    description: '完成四十天新加坡旅程，且参与次数最多的活动是芽笼深夜街灯奇遇。你对芽笼每条巷子的熟悉程度远超办公室。',
  },
  peoples_park_reflexology_vip: {
    title: '珍珠坊足疗至尊卡',
    description: '完成四十天新加坡旅程，且参与次数最多的活动是牛车水珍珠坊足底按摩。安娣看你进门直接指着老位子。',
  },
  homebody_survivor: {
    title: '邻里宅神',
    description: '四十天通关仅造访不超过五个街区。楼下既有杂菜饭又有咖啡店，何必出远门？',
  },
  broke_but_alive: {
    title: '压线过关极限幸存者',
    description: '四十天通关时现金加银行存款不足一百新元，全靠兜里零钱和一口仙气撑到终点。',
  },
  no_market_purist: {
    title: '零倒卖纯打工派',
    description: '四十天通关全程零集市交易，二手倒卖是什么？老老实实打工才是正道。',
  },
  causeway_ironman: {
    title: '新柔长堤铁人',
    description: '完成四十天旅程，且超过一半天数（21 天以上）住在跨境通勤公寓，硬生生扛过凌晨五点的兀兰关卡长龙。',
  },
  unbothered_legend: {
    title: '狮城松弛感天花板',
    description: '四十天通关时压力不超过十点且心情不低于九十点。新加坡压力大？与我无关。',
  },
  burnout_finisher: {
    title: '全靠浓黑咖啡续命',
    description: '顶着八十五点以上高压冲过第四十天终点线，全靠咖啡因和一股倔劲撑下来。',
  },
  room_gear_hoarder: {
    title: '八平米家电样板间',
    description: '买齐全部房间装备，你的小小租屋如今比家电卖场还齐全。',
  },
  filial_remitter: {
    title: '狮城孝心榜样',
    description: '四十天通关累计汇款回家超过一千五百新元，妈妈早已在家族群里把你夸上天。',
  },
  orchard_window_shopper: {
    title: '乌节路橱窗常客',
    description: '四十天通关且参与最多的活动是乌节路逛橱窗或抹茶小憩。路过奢侈品橱窗十回，钱包依旧稳如泰山。',
  },
  little_india_tekka_regular: {
    title: '小印度竹脚熟客',
    description: '四十天通关且参与最多的活动是竹脚拉茶煎饼或慕斯达法夜淘，凌晨两点闭着眼都能逛通。',
  },
  bugis_bargain_hunter: {
    title: '武吉士砍价达人',
    description: '四十天通关且参与最多的活动是哈芝巷漫步或武吉士砍价，整条街的摊主都摸清了你的起手式。',
  },
  west_side_best_side: {
    title: '西部永远的神',
    description: '四十天通关且参与最多的活动是裕廊东或金文泰宵夜与邻里打卡，东西线西段最忠实的守护者。',
  },
  woodlands_causeway_gatekeeper: {
    title: '新柔长堤守门人',
    description: '四十天通关且参与最多的活动是新山快闪或长堤坊喝咖啡，每天睁眼先看关卡路况再看天气预报。',
  },
};
