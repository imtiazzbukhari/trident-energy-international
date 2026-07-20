import type { Locale } from "./config";

type DeepStringify<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends Record<string, unknown>
      ? DeepStringify<T[K]>
      : T[K];
};

const en = {
  common: {
    learnMore: "Learn more",
    contactUs: "Contact us",
    exploreProducts: "Explore products",
    callTrident: "Call Trident",
    getServiceSupport: "Get service support",
    findSalesChannel: "Find a sales channel",
    readMore: "Read more",
    discover: "Discover",
    language: "Language",
    english: "English",
    chinese: "中文",
  },
  header: {
    explore: "Explore Trident",
    search: "Search",
    contact: "Contact us",
  },
  footer: {
    tagline: "Engineered for uptime",
    copyright: "Trident Energy International",
    columns: {
      Products: "Products",
      Solutions: "Solutions",
      Services: "Services",
      Industries: "Industries",
      Company: "Company",
    },
    links: {
      "UPS Systems": "UPS Systems",
      "Battery Energy Storage": "Battery Energy Storage",
      "Telecom Power": "Telecom Power",
      "Solar Energy": "Solar Energy",
      "Critical Power": "Critical Power",
      "Data Centres": "Data Centres",
      "Industrial Power": "Industrial Power",
      "Telecom Networks": "Telecom Networks",
      "Renewable Integration": "Renewable Integration",
      "Mission-Critical Sites": "Mission-Critical Sites",
      "Engineering & Design": "Engineering & Design",
      Installation: "Installation",
      "Maintenance & Support": "Maintenance & Support",
      "Energy Consulting": "Energy Consulting",
      "Lifecycle Services": "Lifecycle Services",
      Telecommunications: "Telecommunications",
      Manufacturing: "Manufacturing",
      Healthcare: "Healthcare",
      Utilities: "Utilities",
      "About Trident": "About Trident",
      Careers: "Careers",
      "News & Insights": "News & Insights",
      Sustainability: "Sustainability",
      "Contact us": "Contact us",
      "Privacy policy": "Privacy policy",
      "Cookie policy": "Cookie policy",
      "Terms of use": "Terms of use",
      "Supply chain": "Supply chain",
    },
  },
  hero: {
    kicker: "Engineered for uptime",
    title: "Powering industries that cannot pause",
    subtitle:
      "with critical power, storage, and renewable systems for data centres, telecom, and industry worldwide",
    cta: "Learn more",
  },
  stats: {
    kicker: "Results",
    title: "Strong order growth across critical power markets",
    body: "Demand for resilient power infrastructure continued to rise as enterprises invested in uptime, storage, and clean energy capacity.",
    cta: "See all results",
    quarter: "Q2 2026",
    financialResults: "Financial results",
    disclaimer:
      "Comparable figures. Operational EBITA excludes items affecting comparability. Past performance is not indicative of future results.",
    metrics: {
      Orders: "Orders",
      Revenues: "Revenues",
      "Income from Operations": "Income from Operations",
      "Operational EBITA": "Operational EBITA",
      "Basic EPS": "Basic EPS",
      "Cash Flow from Operating Activities": "Cash Flow from Operating Activities",
      "Return on Capital Employed": "Return on Capital Employed",
      million: "million",
    },
  },
  industries: {
    kicker: "Industries",
    title: "Enabling industries to be more resilient and energy efficient",
    body: "We help industries become more productive and resilient - so they can operate without interruption.",
    cta: "Explore all industries",
    badge: "Industry",
    items: {
      "Data Centres": {
        title: "Data Centres",
        description:
          "Resilient power architectures for hyperscale and enterprise facilities.",
      },
      "UPS & Critical Power": {
        title: "UPS & Critical Power",
        description:
          "Uninterruptible power systems engineered for continuous uptime.",
      },
      "Battery Energy Storage": {
        title: "Battery Energy Storage",
        description:
          "Grid-scale and behind-the-meter storage for reliable energy supply.",
      },
      "Telecom Power": {
        title: "Telecom Power",
        description:
          "Dependable power for networks that cannot afford downtime.",
      },
      "Solar & Renewables": {
        title: "Solar & Renewables",
        description:
          "Clean energy systems integrated with industrial infrastructure.",
      },
    },
  },
  techLeader: {
    kicker: "Capabilities",
    title:
      "A trusted technology partner for critical power and energy storage",
    body: "By connecting our engineering and digitalization expertise, we help industries run at high performance - so they stay efficient, productive, and always on.",
    badge: "Capability",
    learnMore: "Learn more",
  },
  people: {
    kicker: "Careers",
    title: "People and culture",
    body: "Our people design, commission, and support the systems that keep critical industries running - with integrity, craft, and ownership.",
    cta: "Explore careers",
  },
  news: {
    kicker: "Insights",
    title: "Latest news",
    body: "Updates on critical power, storage, and the industries we help keep running without interruption.",
    cta: "Load more news",
    readMore: "Read more",
  },
  technology: {
    kicker: "Technology",
    title: "Leading with technology",
    body: "From modelling to commissioning, our engineering platforms and lifecycle programs help customers protect uptime, improve efficiency, and modernize critical power infrastructure.",
    cta: "Discover Trident",
    links: {
      "Digital engineering": "Digital engineering",
      "Lifecycle assurance": "Lifecycle assurance",
      Sustainability: "Sustainability",
    },
    stats: {
      countries: "Countries served",
      years: "Years of engineering",
      projects: "Projects delivered",
    },
  },
  trustedBy: {
    kicker: "Partners",
    title: "Trusted by industry leaders",
  },
  contact: {
    kicker: "Contact",
    title: "Get in touch",
    body: "Reach the right team for projects, partnerships, or regional support.",
    cards: {
      person: {
        title: "Contact the right person",
        link: "Find a contact",
      },
      phone: {
        title: "Call Trident Energy",
        link: "View phone numbers",
      },
      partner: {
        title: "Partner with us",
        link: "Start a conversation",
      },
    },
  },
  interior: {
    exploreProducts: "Explore products",
    learnMore: "Learn more",
    discoverMore: "Discover more",
  },
  explore: {
    whatWeDo: "What we do",
    industriesWePower: "Industries we power",
    productsServices: "Products & Services",
    aboutTrident: "About Trident",
    contactTrident: "Contact Trident",
    close: "Close menu",
  },
  search: {
    title: "Search Trident",
    placeholder: "Search products, solutions, industries…",
    empty: "No results found. Try a different keyword.",
    close: "Close search",
  },
  form: {
    kicker: "Inquiry",
    title: "Send us a message",
    body: "Share project details and our team will route your inquiry to the right specialist.",
    fields: {
      name: "Full name",
      email: "Work email",
      company: "Company",
      phone: "Phone",
      subject: "Subject",
      message: "Message",
      file: "Attachment (optional)",
    },
    fileHint: "PDF, Word, Excel, or image - max 5 MB",
    privacy:
      "By submitting, you agree to our privacy policy. We use your details only to respond to this inquiry.",
    submit: "Send message",
    sending: "Sending…",
    success: "Thank you. Your message has been received.",
    error: "Something went wrong. Please try again or call us directly.",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      message: "Please enter a message of at least 10 characters.",
    },
  },
};

export type Messages = DeepStringify<typeof en>;

const zh: Messages = {
  common: {
    learnMore: "了解更多",
    contactUs: "联系我们",
    exploreProducts: "探索产品",
    callTrident: "致电 Trident",
    getServiceSupport: "获取服务支持",
    findSalesChannel: "查找销售渠道",
    readMore: "阅读更多",
    discover: "探索",
    language: "语言",
    english: "English",
    chinese: "中文",
  },
  header: {
    explore: "探索 Trident",
    search: "搜索",
    contact: "联系我们",
  },
  footer: {
    tagline: "为持续运行而设计",
    copyright: "Trident Energy International",
    columns: {
      Products: "产品",
      Solutions: "解决方案",
      Services: "服务",
      Industries: "行业",
      Company: "公司",
    },
    links: {
      "UPS Systems": "UPS 系统",
      "Battery Energy Storage": "电池储能",
      "Telecom Power": "通信电源",
      "Solar Energy": "太阳能",
      "Critical Power": "关键电源",
      "Data Centres": "数据中心",
      "Industrial Power": "工业电力",
      "Telecom Networks": "通信网络",
      "Renewable Integration": "可再生能源集成",
      "Mission-Critical Sites": "关键任务站点",
      "Engineering & Design": "工程与设计",
      Installation: "安装",
      "Maintenance & Support": "维护与支持",
      "Energy Consulting": "能源咨询",
      "Lifecycle Services": "全生命周期服务",
      Telecommunications: "电信",
      Manufacturing: "制造业",
      Healthcare: "医疗健康",
      Utilities: "公用事业",
      "About Trident": "关于 Trident",
      Careers: "招聘",
      "News & Insights": "新闻与洞察",
      Sustainability: "可持续发展",
      "Contact us": "联系我们",
      "Privacy policy": "隐私政策",
      "Cookie policy": "Cookie 政策",
      "Terms of use": "使用条款",
      "Supply chain": "供应链",
    },
  },
  hero: {
    kicker: "为持续运行而设计",
    title: "为不能停顿的行业提供动力",
    subtitle:
      "为全球数据中心、通信与工业提供关键电源、储能与可再生能源系统",
    cta: "了解更多",
  },
  stats: {
    kicker: "业绩",
    title: "关键电源市场订单强劲增长",
    body: "随着企业持续投资于可用性、储能与清洁能源能力，对韧性电力基础设施的需求持续上升。",
    cta: "查看全部业绩",
    quarter: "2026 年第二季度",
    financialResults: "财务业绩",
    disclaimer:
      "可比口径数据。运营 EBITA 不含影响可比性的项目。过往业绩不代表未来表现。",
    metrics: {
      Orders: "订单",
      Revenues: "收入",
      "Income from Operations": "营业利润",
      "Operational EBITA": "运营 EBITA",
      "Basic EPS": "基本每股收益",
      "Cash Flow from Operating Activities": "经营活动现金流",
      "Return on Capital Employed": "已动用资本回报率",
      million: "百万",
    },
  },
  industries: {
    kicker: "行业",
    title: "助力行业提升韧性与能效",
    body: "我们帮助行业提升生产力与韧性，确保运营不中断。",
    cta: "探索全部行业",
    badge: "行业",
    items: {
      "Data Centres": {
        title: "数据中心",
        description: "面向超大规模与企业级设施的韧性电力架构。",
      },
      "UPS & Critical Power": {
        title: "UPS 与关键电源",
        description: "为持续运行为目标而设计的不间断电源系统。",
      },
      "Battery Energy Storage": {
        title: "电池储能",
        description: "电网级与用户侧储能，保障可靠供电。",
      },
      "Telecom Power": {
        title: "通信电源",
        description: "为不容中断的网络提供可靠电力。",
      },
      "Solar & Renewables": {
        title: "太阳能与可再生能源",
        description: "与工业基础设施融合的清洁能源系统。",
      },
    },
  },
  techLeader: {
    kicker: "能力",
    title: "值得信赖的关键电源与储能技术伙伴",
    body: "通过连接工程与数字化专长，我们帮助行业保持高效、高产与持续在线。",
    badge: "能力",
    learnMore: "了解更多",
  },
  people: {
    kicker: "招聘",
    title: "人才与文化",
    body: "我们的团队以诚信、专业与主人翁精神，设计、调试并支持关键行业运行所需系统。",
    cta: "探索职业机会",
  },
  news: {
    kicker: "洞察",
    title: "最新动态",
    body: "关于关键电源、储能以及我们助力持续运行的行业的最新更新。",
    cta: "加载更多新闻",
    readMore: "阅读更多",
  },
  technology: {
    kicker: "技术",
    title: "以技术引领",
    body: "从建模到调试，我们的工程平台与全生命周期项目帮助客户保障可用性、提升效率并现代化关键电力基础设施。",
    cta: "探索 Trident",
    links: {
      "Digital engineering": "数字化工程",
      "Lifecycle assurance": "全生命周期保障",
      Sustainability: "可持续发展",
    },
    stats: {
      countries: "服务国家/地区",
      years: "工程经验年限",
      projects: "交付项目",
    },
  },
  trustedBy: {
    kicker: "合作伙伴",
    title: "深受行业领导者信赖",
  },
  contact: {
    kicker: "联系",
    title: "与我们联系",
    body: "无论项目、合作伙伴关系还是区域支持，都能找到合适的团队。",
    cards: {
      person: {
        title: "联系合适的人",
        link: "查找联系人",
      },
      phone: {
        title: "致电 Trident Energy",
        link: "查看电话号码",
      },
      partner: {
        title: "与我们合作",
        link: "开始对话",
      },
    },
  },
  interior: {
    exploreProducts: "探索产品",
    learnMore: "了解更多",
    discoverMore: "发现更多",
  },
  explore: {
    whatWeDo: "我们做什么",
    industriesWePower: "我们服务的行业",
    productsServices: "产品与服务",
    aboutTrident: "关于 Trident",
    contactTrident: "联系 Trident",
    close: "关闭菜单",
  },
  search: {
    title: "搜索 Trident",
    placeholder: "搜索产品、解决方案、行业…",
    empty: "未找到结果。请尝试其他关键词。",
    close: "关闭搜索",
  },
  form: {
    kicker: "咨询",
    title: "发送消息",
    body: "请分享项目详情，我们的团队会将您的咨询转至合适的专家。",
    fields: {
      name: "姓名",
      email: "工作邮箱",
      company: "公司",
      phone: "电话",
      subject: "主题",
      message: "留言",
      file: "附件（可选）",
    },
    fileHint: "PDF、Word、Excel 或图片 - 最大 5 MB",
    privacy: "提交即表示您同意我们的隐私政策。我们仅将您的信息用于回复此咨询。",
    submit: "发送消息",
    sending: "发送中…",
    success: "感谢您。我们已收到您的消息。",
    error: "发送失败。请重试或直接致电我们。",
    errors: {
      name: "请输入您的姓名。",
      email: "请输入有效的邮箱地址。",
      message: "请输入至少 10 个字符的留言。",
    },
  },
};

const catalog: Record<Locale, Messages> = { en, zh };

export function getMessages(locale: Locale): Messages {
  return catalog[locale] ?? en;
}
