import { LeaderboardItem, NewsItem, TrendTopic } from './types';

export const CATEGORIES = ["All", "AI & Chips", "Finance", "AgriTech", "Policy", "Global"];

export const TRENDS_DATA: TrendTopic[] = [
  {
    id: 't1',
    topic: 'AI Hardware Economics',
    growth: '+45%',
    sentiment: 'Volatile',
    summary: 'Debate intensifies over GPU depreciation cycles (6 years vs 3 years) and its impact on big tech margins.',
    volume: 95,
    relatedNewsId: '21197'
  },
  {
    id: 't2',
    topic: 'Sovereign AI & Trade',
    growth: '+30%',
    sentiment: 'Positive',
    summary: 'US easing export controls to Middle East (Saudi Arabia) signals new market openings for Nvidia/AMD.',
    volume: 82,
    relatedNewsId: '21196'
  },
  {
    id: 't3',
    topic: 'Agentic Commerce',
    growth: '+60%',
    sentiment: 'Positive',
    summary: 'AI Agents predicted to disrupt e-commerce, threatening traditional search ads and benefiting logistical giants.',
    volume: 78,
    relatedNewsId: '21195'
  },
  {
    id: 't4',
    topic: 'Smart Agriculture',
    growth: '+25%',
    sentiment: 'Positive',
    summary: 'Integration of AI in breeding (Huawei) and resource management (Embrapa) is accelerating efficiency.',
    volume: 65,
    relatedNewsId: '21184'
  }
];

// Real World Current Models (As of Late 2024/Early 2025 scenario)
export const LEADERBOARD_DATA: LeaderboardItem[] = [
  { 
    rank: 1, 
    name: 'Claude 3.5 Sonnet', 
    provider: 'Anthropic',
    type: 'Proprietary',
    metrics: { mmlu: 88.7, gsm8k: 92.0, contextWindow: '200K', priceInput: 3.00, priceOutput: 15.00 } 
  },
  { 
    rank: 2, 
    name: 'GPT-4o', 
    provider: 'OpenAI',
    type: 'Proprietary',
    metrics: { mmlu: 88.7, gsm8k: 90.2, contextWindow: '128K', priceInput: 2.50, priceOutput: 10.00 } 
  },
  { 
    rank: 3, 
    name: 'Gemini 1.5 Pro', 
    provider: 'Google',
    type: 'Proprietary',
    metrics: { mmlu: 85.9, gsm8k: 91.7, contextWindow: '2M', priceInput: 3.50, priceOutput: 10.50 } 
  },
  { 
    rank: 4, 
    name: 'Llama 3.1 405B', 
    provider: 'Meta',
    type: 'Open Source',
    metrics: { mmlu: 88.6, gsm8k: 89.0, contextWindow: '128K', priceInput: 0, priceOutput: 0 } // Self-hosted cost varies
  },
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: '21197',
    title: '投行伯恩斯坦与“大空头”Burry激辩GPU折旧周期对科技巨头利润影响',
    content: '投行伯恩斯坦在2024年11月17日发布的报告中指出，将GPU的折旧周期设定为6年具备经济合理性。报告认为，尽管AI技术快速迭代，但A100等旧款GPU仍具有高运营效益，其运行成本远低于市场租赁价格，在旺盛的市场需求支撑下，科技巨头如谷歌、Meta和微软采用6年折旧并非财务粉饰，反而能反映真实盈利能力，部分旧芯片利润率可达70%。\n\n然而，“大空头”迈克尔·伯里（Michael Burry）对此提出强烈质疑。他警告称，AI硬件的实际使用寿命仅为2至3年，当前科技公司普遍延长折旧周期至6年，实为虚增利润的会计“戏法”。他预测，这一做法将在2026至2028年间导致科技巨头整体利润被虚增约1760亿美元，其中甲骨文和Meta可能分别被夸大26.9%和20.8%。\n\n行业内部亦出现分歧：亚马逊已在2025年第一季度将其部分设备的折旧年限从六年缩短至五年，反映出企业对AI硬件更新速度的不同判断。',
    source: 'WallstreetCN',
    publishDate: '2025-11-19',
    imageUrl: 'https://picsum.photos/400/300?random=201',
    category: 'Finance',
    tags: ['GPU', 'CapEx', 'Michael Burry', 'Bernstein'],
    impactFactors: ['会计政策', '行业利润', '市场预期'],
    importance: 'High',
    url: 'https://wallstreetcn.com/articles/3759684'
  },
  {
    id: '21196',
    title: '美国拟批准向沙特Humain公司出口数万片AI芯片',
    content: '据报道，美国计划批准向沙特人工智能公司Humain出口先进AI芯片，相关协议最快可能于本周内敲定。\n\n此次获批的芯片数量预计达数万片，供应商包括英伟达、AMD等全球主要半导体企业。\n\n此举标志着美国对沙特的先进AI芯片出口管制出现松动。自2023年起，沙特进口此类芯片需获得美方特别许可。\n\n本次出口许可被视为美沙更广泛人工智能合作协议的一部分，也将为全球顶级半导体企业打开中东市场的重要供应通道。',
    source: 'WallstreetCN',
    publishDate: '2025-11-19',
    imageUrl: 'https://picsum.photos/400/300?random=202',
    category: 'AI & Chips',
    tags: ['Export Control', 'NVIDIA', 'Sovereign AI', 'Middle East'],
    impactFactors: ['贸易政策', '行业主体', '政策'],
    importance: 'High',
    url: 'https://wallstreetcn.com/articles/3759683'
  },
  {
    id: '21195',
    title: '摩根士丹利预测AI购物代理将推动美国电商变革',
    content: '摩根士丹利发布研报指出，到2030年，由AI驱动的个性化购物代理（Agent）可能为美国电商市场带来500亿至1150亿美元的增量消费，约占届时电商总支出的6%。\n\n这类AI助手能够跨平台比价、自动下单，有望显著提升生鲜杂货、日用消费品等领域的电商渗透率。\n\n拥有强大基础设施和独特库存的零售商如亚马逊、沃尔玛将成为主要受益者。\n\n而依赖高抽成模式或产品同质化的平台，如Etsy、Chewy，则可能面临挑战。\n\n数字广告格局也将被重塑：META、YouTube等用户触达能力强的平台价值上升；谷歌搜索广告因高佣金模式，可能受到低佣金AI代理的冲击；零售媒体和开放式网络广告则面临流量被绕过的风险。\n\n报告提出评估零售商的“五大I”框架：库存、基础设施、创新、增量性与损益表影响。',
    source: 'WallstreetCN',
    publishDate: '2025-11-19',
    imageUrl: 'https://picsum.photos/400/300?random=203',
    category: 'AI & Chips',
    tags: ['E-commerce', 'AI Agents', 'Morgan Stanley', 'AdTech'],
    impactFactors: ['市场供需', '行业主体', '技术'],
    importance: 'Medium',
    url: 'https://wallstreetcn.com/articles/3759682'
  },
  {
    id: '21184',
    title: '崖州湾国家实验室联合华为发布农业育种AI智能基座',
    content: '2025年11月11日，在三亚举行的植物表型组学国际研讨会上，崖州湾国家实验室与华为共同发布了面向农业育种领域的AI智能基座——“繁-未来农业智能枢纽”。\n\n该基座通过构建多地多中心的统一数据平台，实现多模态种业数据的标准化归集，并利用人工智能技术提升育种效率，有望将育种周期缩短50%。\n\n此举旨在加速我国农业育种领域的科技创新和成果转化，推动种业数字化与智能化发展。',
    source: 'Agri.cn',
    publishDate: '2025-11-13',
    imageUrl: 'https://picsum.photos/400/300?random=204',
    category: 'AgriTech',
    tags: ['Huawei', 'AI Breeding', 'BioTech', 'Innovation'],
    impactFactors: ['技术', '行业主体', '科技创新'],
    importance: 'Medium',
    url: 'http://www.agri.cn/zx/xxlb/hn_24280/'
  },
  {
    id: '21149',
    title: '李强在上合组织会议呼吁减少经贸壁垒 推动自由贸易与绿色科技合作',
    content: '2025年11月18日，中国国务院总理李强在莫斯科出席上海合作组织成员国政府首脑理事会第二十四次会议并发表讲话。\n\n他指出，当前国际形势下，高额关税等经贸壁垒增多，严重冲击国际经贸秩序，给各国发展带来挑战。\n\n李强强调，上合组织应弘扬“上海精神”，推动全球治理改革，倡导自由贸易，减少保护主义。他提出三点倡议：一是发挥上合组织在理念、实践和机制方面的独特优势；二是聚焦发展与安全，共建开放包容的世界经济，强化安全合作机制；三是加强数字经济、人工智能和绿色低碳转型合作，推进千万千瓦级光伏和风电项目建设。\n\n他还表示，中方支持建立上合组织开发银行，倡议成立中国－上合组织代谢性疾病合作中心，推动“上合组织+”模式发展，并将于2026年起实施《上合组织未来10年（2026－2035年）发展战略》。',
    source: 'WallstreetCN',
    publishDate: '2025-11-18',
    imageUrl: 'https://picsum.photos/400/300?random=205',
    category: 'Policy',
    tags: ['SCO', 'Trade Policy', 'Green Tech', 'Geopolitics'],
    impactFactors: ['政策', '贸易政策', '市场预期'],
    importance: 'High',
    url: 'https://wallstreetcn.com/articles/3759662'
  },
  {
    id: '21144',
    title: 'A股水产养殖板块开盘领涨 中水渔业斩获4连板',
    content: '11月19日，A股水产养殖板块早盘表现强势，中水渔业实现连续4个交易日涨停，开创国际、东方海洋、獐子岛、大湖股份等个股纷纷高开，板块整体领涨市场。\n\n同日，碳酸锂主力合约日内上涨5%，报价99340.00元/吨。中信建投分析指出，11月碳酸锂供给约11.5万吨，需求达12.8万吨，短缺约1.3万吨，市场持续去库存。\n\n淡季消费需求旺盛，订单支撑有望延续至明年。中长期来看，储能需求增长推动锂电全产业链价格上涨，碳酸锂供需格局正由供给压制转向需求驱动。预计2026年全球锂资源供给208.9万吨，消费量200.4万吨，在不考虑补库的情况下仅过剩8.5万吨，较2025年明显收窄；若考虑产业链备库因素，或将出现结构性短缺。',
    source: 'WallstreetCN',
    publishDate: '2025-11-19',
    imageUrl: 'https://picsum.photos/400/300?random=206',
    category: 'Finance',
    tags: ['Stock Market', 'Lithium', 'Aquaculture', 'EV Supply Chain'],
    impactFactors: ['市场供需', '价格', '市场需求'],
    importance: 'Medium',
    url: 'https://wallstreetcn.com/articles/3759678'
  },
  {
    id: '21139',
    title: '日本央行行长释放加息信号，日元汇率跌至历史低点',
    content: '日本央行行长植田和男在与首相高市早苗会晤后表示，央行正逐步调整货币宽松政策，因物价与工资共同上涨的机制正在恢复。这一表态被视为明确的鹰派信号，确认了货币政策正常化的路径。\n\n受此影响，日本金融市场出现剧烈波动，10年期国债收益率升至17年新高。日元汇率大幅走弱，兑美元跌破155关口，兑欧元更是一度触及180的历史低点。\n\n植田和男强调，央行将根据经济数据做出适当的政策决策，并与政府密切合作，关注汇率波动对经济的影响。日本央行下一次议息会议将于12月19日举行，市场对加息预期持续升温。',
    source: 'WallstreetCN',
    publishDate: '2025-11-19',
    imageUrl: 'https://picsum.photos/400/300?random=207',
    category: 'Finance',
    tags: ['Forex', 'BoJ', 'Macroeconomics', 'Yen'],
    impactFactors: ['政策', '汇率变化', '市场预期'],
    importance: 'High',
    url: 'https://wallstreetcn.com/articles/3759623'
  },
  {
    id: '21137',
    title: '巴西塞阿拉州灌溉再利用系统提升蔬菜种植节水效率61%',
    content: '巴西塞阿拉州山地地区的一项研究显示，通过采用排水营养液收集、过滤与再利用系统，蔬菜种植的水资源利用效率提升了61%。\n\n该系统由Embrapa热带农业工业研究所研发，结合低成本砂滤器和紫外线（UV）灭菌技术，有效减少水和养分流失，降低环境污染风险。\n\n在番茄种植试验中，再利用系统的单位耗水量产量达每立方米18.6公斤，较传统模式的11.5公斤提高61%。肥料消耗减少29%，一个180天生长期可节省900公斤肥料，成本下降24%。\n\n系统还整合温室屋顶雨水收集功能，储存雨水与循环营养液结合使用，可满足2500平方米温室两个种植周期的用水需求。\n\n目前，该技术已在塞阿拉州Forteagro公司应用于叶类蔬菜的商业化水培生产。',
    source: 'ClickPetroleoEGas',
    publishDate: '2025-11-18',
    imageUrl: 'https://picsum.photos/400/300?random=208',
    category: 'AgriTech',
    tags: ['Water Efficiency', 'Embrapa', 'Sustainability', 'Brazil'],
    impactFactors: ['技术', '天气', '饲养成本'],
    importance: 'Low',
    url: 'https://clickpetroleoegas.com.br/producao-vegetal-sistema-de-reuso-em-irrigacao-de-hortalicas-aumenta-em-60-a-eficiencia-hidrica/'
  },
  {
    id: '21176',
    title: '青海畜牧业绿色发展加速推进，牛羊出栏同比增长8.2%',
    content: '自2021年启动绿色有机农畜产品输出地建设以来，青海通过生态畜牧业合作社改造和生产方式转型，在科技创新、草畜平衡、经营机制和绿色循环等方面形成了一批可复制的典型模式，如共和县“7+5”牧养模式、泽库县“拉格日”股份合作制、海南州“光伏羊”生态牧场、贵南县饲草循环链等，为高寒牧区生态保护与畜牧产业协同发展提供了“青海样板”。\n\n依托国家草原畜牧业转型升级试点，青海在共和、泽库、海晏、达日4县实施优质饲草基地、现代化规模养殖、防灾减灾饲草贮运体系等“五大工程”，推动草原生态畜牧业转型升级。\n\n全省严格落实3973万公顷承包草原的草畜平衡和禁牧休牧措施。“十四五”以来累计发放草原生态奖补资金144.73亿元，惠及76.51万牧户、326.2万人。通过推行“以草定畜”、发展饲草种植、推广豆禾混播技术、开发盐碱地种草等举措，全省饲草种植面积稳定在15.33万公顷，有效缓解天然草场压力。\n\n同时，推广“牧繁舍育”“户繁场育”模式，应用牦牛“一年一胎”、藏羊“两年三产”等技术，发展“羔羊经济”，加快出栏节奏。截至2025年10月底，全省牛羊存栏2200.62万头只，出栏865.3万头只，同比增长8.2%。',
    source: 'Agri.cn',
    publishDate: '2025-11-18',
    imageUrl: 'https://picsum.photos/400/300?random=209',
    category: 'AgriTech',
    tags: ['Green Agriculture', 'Livestock', 'China', 'Eco-Farming'],
    impactFactors: ['政策', '行业主体', '市场供需'],
    importance: 'Medium',
    url: 'https://www.agri.cn/zx/xxlb/202511/t20251117_8786814.htm'
  }
];
