(() => {
  const THEME_KEY = "color-scheme";
  const LANG_KEY = "podstrat-lang";
  const THEME_COLOR = { light: "#f5f7f5", dark: "#0a0c0d" };
  const MODES = ["risk", "fundamentals", "valuation", "technicals", "macro"];

  const COPY = {
    "zh-CN": {
      title: "Spontra | 你的个人投研经理",
      description: "Spontra 是你的个人投研经理。替你完成风控、仓位控制、基本面、估值、技术面与宏观分析，不用懂专业知识，也不用天天盯消息，就能像专业基金一样维护自己的账户。",
      skip: "跳到功能演示",
      "brand.label": "Spontra，回到顶部",
      "nav.label": "主导航",
      "nav.features": "功能演示",
      "nav.setup": "获取应用",
      "nav.github": "GitHub",
      "nav.cta": "获取 iOS 版",
      "lang.label": "语言",
      "theme.toDark": "切换到深色主题",
      "theme.toLight": "切换到浅色主题",
      "hero.h1a": "不懂金融，不盯消息，",
      "hero.h1b": "像专业基金一样管账户。",
      "hero.lead": "Spontra 是你的个人投研经理。替你做好风控、仓位控制、基本面、估值、技术面与宏观分析，复杂工作交给我们，你只需看懂结论。",
      "hero.modesLabel": "选择核心模块",
      "modes.risk": "风控仓位",
      "modes.fundamentals": "基本面",
      "modes.valuation": "估值",
      "modes.technicals": "技术面",
      "modes.macro": "宏观",
      "hero.risk.title": "个人投研经理 · 风控与仓位",
      "hero.risk.sub": "无需盯盘 · 主动守护账户",
      "hero.risk.status": "风控已达标",
      "hero.risk.m1": "单只占比",
      "hero.risk.m2": "现金安全垫",
      "hero.risk.m3": "安全红线",
      "hero.risk.foot": "建议将偏重持仓小幅减仓 5%，降低波动同时留足现金缓冲。",
      "hero.fun.title": "基本面体检 · Alphabet",
      "hero.fun.sub": "最新季度财报已读完并核实",
      "hero.fun.status": "健康向好",
      "hero.fun.text": "云业务增长 31% 且利润率继续提升，核心搜索业务保持稳健，没有新增财务隐患。",
      "hero.fun.foot": "已替你读完几百页公告并核对原文，只保留真正影响持股的结论。",
      "hero.val.title": "估值判断 · Alphabet",
      "hero.val.sub": "不用懂公式，一眼看贵还是便宜",
      "hero.val.bearLabel": "保守",
      "hero.val.baseLabel": "正常",
      "hero.val.bullLabel": "乐观",
      "hero.val.foot": "当前价格处于合理偏低区间，较正常价值仍有 +12.7% 安全边际。",
      "hero.tech.title": "技术面节奏 · Alphabet",
      "hero.tech.sub": "不用学 K 线，看清趋势与支撑",
      "hero.tech.status": "震荡上行",
      "hero.tech.m1": "下方支撑",
      "hero.tech.m2": "上方压力",
      "hero.tech.m3": "操作节奏",
      "hero.tech.v3": "可分批",
      "hero.tech.foot": "中期趋势健康且未短期过热，无需追高，回踩支撑区更从容。",
      "hero.mac.title": "宏观大环境",
      "hero.mac.sub": "不用刷新闻，环境变化主动告知",
      "hero.mac.regime": "偏宽松",
      "hero.mac.m1": "利率曲线",
      "hero.mac.v1": "转正",
      "hero.mac.m2": "资金压力",
      "hero.mac.v2": "缓和",
      "hero.mac.m3": "避险情绪",
      "hero.mac.v3": "平稳",
      "hero.mac.foot": "当前资金环境对成长股友好；若气候转紧会提前提醒你调整防御仓位。",
      "ch1.cat": "风控与仓位控制",
      "ch1.h2a": "先守住风险底线，",
      "ch1.h2b": "再决定买多少。",
      "ch1.desc": "像基金风控官一样实时盯着单票占比、期权敞口与现金缓冲。调整前先用大白话问一句，就能提前看清结果。",
      "ch1.sim5": "减仓 5%",
      "ch1.sim10": "减仓 10%",
      "ch1.sim0": "保持不动",
      "ch1.briefTitle": "投研经理主动提醒",
      "ch1.briefBody": "NVDA 含期权敞口升至 28.4%，超出你设定的 25% 单票安全上限。",
      "ch1.promptLabel": "用大白话问一句",
      "ch1.simCardTitle": "调整前仓位推演",
      "ch1.m1": "单只占比",
      "ch1.m2": "现金安全垫",
      "ch1.m3": "安全上限",
      "ch1.s0": "主动提醒",
      "ch1.s1": "试算仓位",
      "ch1.s2": "守住红线",
      "ch2.cat": "基本面获取",
      "ch2.h2a": "几百页财报和公告，",
      "ch2.h2b": "提炼成几句大白话。",
      "ch2.desc": "不用自己蹲财报、翻英文公告，也不必担心被碎片消息带偏。每份公司变化都拆清业务结构，并经双重核对留存出处。",
      "ch2.title": "Alphabet · 季度基本面体检",
      "ch2.sub": "最新季报已读完并完成拆解",
      "ch2.sigTitle": "盈利能力继续增强，没有新增风险",
      "ch2.sigBody": "云业务增长 31% 带动整体利润抬升，搜索主业现金流稳健。",
      "ch2.seg1": "利润率继续提升，企业 AI 需求加速落地",
      "ch2.seg2Title": "核心搜索业务",
      "ch2.seg2": "稳定贡献现金流，基本盘保持扎实",
      "ch2.seg3Title": "YouTube 与其他",
      "ch2.seg3": "订阅与品牌广告保持平稳增长",
      "ch2.verify": "已双重核对原始财报 · 每一条结论均可回查原文段落，不凭空编造",
      "ch2.s0": "看懂变化",
      "ch2.s1": "拆清业务",
      "ch2.s2": "核对出处",
      "ch3.cat": "估值判断",
      "ch3.h2a": "不用懂估值公式，",
      "ch3.h2b": "也能看清贵还是便宜。",
      "ch3.desc": "把复杂的财务模型变成直观的价格标尺：保守值多少、正常值多少、乐观值多少，当前买安全边际够不够，一眼看清。",
      "ch3.bear": "保守看",
      "ch3.base": "正常看",
      "ch3.bull": "乐观",
      "ch3.sheetSub": "合理价值区间与当前定价对比",
      "ch3.marketNote": "现价 $138.40",
      "ch3.m1": "未来三年年均增长",
      "ch3.m2": "长期盈利水平",
      "ch3.m3": "对应估值倍数",
      "ch3.gapLabel": "经理判断",
      "ch3.s0": "对照现价",
      "ch3.s1": "切换情景",
      "ch3.s2": "看清边际",
      "ch4.cat": "技术面分析",
      "ch4.h2a": "不用学会看 K 线，",
      "ch4.h2b": "也能把握买卖节奏。",
      "ch4.desc": "自动识别中期趋势、关键支撑压力位与短期过热信号。好公司也不必盲目追高，帮你用更稳妥的节奏分批应对。",
      "ch4.title": "GOOGL · 技术面与节奏",
      "ch4.sub": "趋势结构 · 支撑压力 · 短期温度",
      "ch4.status": "震荡上行",
      "ch4.axisLeft": "下方支撑 $132.5",
      "ch4.axisRight": "上方压力 $150.0",
      "ch4.m1": "趋势方向",
      "ch4.v1": "震荡上行",
      "ch4.m2": "距支撑位",
      "ch4.m3": "短期温度",
      "ch4.v3": "适中未热",
      "ch4.ruleLabel": "操作节奏建议",
      "ch4.ruleBody": "中期上升结构保持完好，短期未出现过热信号。无需追高，靠近支撑区可分批布局。",
      "ch4.s0": "识别趋势",
      "ch4.s1": "标出价位",
      "ch4.s2": "提示节奏",
      "ch5.cat": "宏观分析",
      "ch5.h2a": "不用天天刷新闻，",
      "ch5.h2b": "大环境变了主动告诉你。",
      "ch5.desc": "后台持续监测利率升降、资金松紧与避险情绪，不必每天刷财经资讯，直接把宏观变化翻译成对你持仓的影响。",
      "ch5.title": "市场宏观气候",
      "ch5.sub": "利率 · 资金松紧 · 避险情绪",
      "ch5.regime": "偏宽松",
      "ch5.m1": "长短利率差",
      "ch5.m2": "实际利率",
      "ch5.m3": "避险情绪",
      "ch5.v3": "平稳",
      "ch5.axisLeft": "6 个月前偏紧",
      "ch5.axisRight": "当前偏宽松",
      "ch5.ruleLabel": "对持仓的影响",
      "ch5.ruleBody": "当前资金环境相对友好；一旦市场避险情绪急升或利率异常，会主动发简报提醒你加强防御。",
      "ch5.s0": "监测大环境",
      "ch5.s1": "判断气候变化",
      "ch5.s2": "关联你的账户",
      "inst.cat": "获取 Spontra",
      "inst.h2a": "把专业投研团队，",
      "inst.h2b": "装进你的手机。",
      "inst.cta": "申请 TestFlight 体验",
      "inst.req1": "iPhone 与 iPad",
      "inst.req2": "iOS 18 或更高版本",
      "inst.st1t": "加入 TestFlight 或本地构建",
      "inst.st1p": "发邮件申请 TestFlight 内部测试邀请，或从 SpontraApp 仓库用 Xcode 直接运行。",
      "inst.st2t": "不用学金融，也不用看新闻",
      "inst.st2p": "打开即可看懂公司基本面、估值与技术节奏；受邀账号可用邮箱验证码同步自选与持仓。",
      "inst.st3t": "像专业基金一样打理账户",
      "inst.st3p": "自动盯住仓位比例与安全红线，环境变化时主动简报提醒，需要调仓前先试算结果。",
      "foot.privacy": "隐私与支持",
      "foot.ios": "iOS 源码",
      "foot.engine": "研究引擎",
      "foot.org": "聚策 PodStrat"
    },
    en: {
      title: "Spontra | Your Personal Investment Research Manager",
      description: "Spontra is your personal investment research manager on iOS. It handles risk control, position sizing, fundamentals, valuation, technicals, and macro so you can run your account like a professional fund without chasing the news.",
      skip: "Skip to features",
      "brand.label": "Spontra, back to top",
      "nav.label": "Primary",
      "nav.features": "Features",
      "nav.setup": "Get App",
      "nav.github": "GitHub",
      "nav.cta": "Get iOS App",
      "lang.label": "Language",
      "theme.toDark": "Switch to dark theme",
      "theme.toLight": "Switch to light theme",
      "hero.h1a": "No jargon. No news noise. ",
      "hero.h1b": "Run your account like a fund.",
      "hero.lead": "Spontra is your personal research manager. It handles risk control, position sizing, fundamentals, valuation, technicals, and macro so you only see clear answers.",
      "hero.modesLabel": "Choose a capability",
      "modes.risk": "Risk",
      "modes.fundamentals": "Basics",
      "modes.valuation": "Value",
      "modes.technicals": "Trend",
      "modes.macro": "Macro",
      "hero.risk.title": "Personal Manager · Risk & Sizing",
      "hero.risk.sub": "Always watching your account",
      "hero.risk.status": "Within limits",
      "hero.risk.m1": "Single stock",
      "hero.risk.m2": "Cash cushion",
      "hero.risk.m3": "Safety cap",
      "hero.risk.foot": "Trimming an overweight position by 5% brings exposure back inside your safety cap.",
      "hero.fun.title": "Company Checkup · Alphabet",
      "hero.fun.sub": "Latest quarterly report verified",
      "hero.fun.status": "Improving",
      "hero.fun.text": "Cloud grew 31% with expanding margins while core Search stayed steady and free of new balance-sheet risks.",
      "hero.fun.foot": "Hundreds of filing pages distilled and verified against original disclosures.",
      "hero.val.title": "Fair Value · Alphabet",
      "hero.val.sub": "Clear range, no formulas needed",
      "hero.val.bearLabel": "Conservative",
      "hero.val.baseLabel": "Normal",
      "hero.val.bullLabel": "Optimistic",
      "hero.val.foot": "Trading below normal fair value with a +12.7% margin of safety.",
      "hero.tech.title": "Trend & Timing · Alphabet",
      "hero.tech.sub": "Clear levels without studying charts",
      "hero.tech.status": "Uptrend",
      "hero.tech.m1": "Support",
      "hero.tech.m2": "Resistance",
      "hero.tech.m3": "Pacing",
      "hero.tech.v3": "Steady",
      "hero.tech.foot": "Healthy trend without overheated momentum. No need to chase spikes.",
      "hero.mac.title": "Macro Climate",
      "hero.mac.sub": "Tracked automatically in background",
      "hero.mac.regime": "Supportive",
      "hero.mac.m1": "Yield curve",
      "hero.mac.v1": "Positive",
      "hero.mac.m2": "Rate pressure",
      "hero.mac.v2": "Easing",
      "hero.mac.m3": "Market stress",
      "hero.mac.v3": "Calm",
      "hero.mac.foot": "Conditions favor growth holdings. You will be alerted early if stress rises.",
      "ch1.cat": "Risk & Sizing",
      "ch1.h2a": "Guard your downside first, ",
      "ch1.h2b": "size every move clearly.",
      "ch1.desc": "Like a fund's risk desk, Spontra watches single-stock exposure, options risk, and cash cushion. Ask in plain language and simulate changes before you act.",
      "ch1.sim5": "Trim 5%",
      "ch1.sim10": "Trim 10%",
      "ch1.sim0": "Hold",
      "ch1.briefTitle": "Proactive Manager Alert",
      "ch1.briefBody": "NVDA option-adjusted exposure reached 28.4%, above your 25% safety cap.",
      "ch1.promptLabel": "Ask in plain language",
      "ch1.simCardTitle": "Pre-trade Sizing Preview",
      "ch1.m1": "Single stock",
      "ch1.m2": "Cash cushion",
      "ch1.m3": "Safety cap",
      "ch1.s0": "Proactive alert",
      "ch1.s1": "Simulate sizing",
      "ch1.s2": "Guard limits",
      "ch2.cat": "Fundamentals",
      "ch2.h2a": "Hundreds of filing pages, ",
      "ch2.h2b": "distilled to plain answers.",
      "ch2.desc": "Skip reading dense filings or chasing noisy headlines. Every company update breaks down what drives the business and stays verified against original disclosures.",
      "ch2.title": "Alphabet · Quarterly Checkup",
      "ch2.sub": "Latest quarterly report distilled & verified",
      "ch2.sigTitle": "Profitability improving with no new balance-sheet risk",
      "ch2.sigBody": "Cloud grew 31% and lifted margins while Search continued generating steady cash flow.",
      "ch2.seg1": "Expanding margins as enterprise AI demand scales",
      "ch2.seg2Title": "Core Search",
      "ch2.seg2": "Resilient cash engine anchoring overall earnings",
      "ch2.seg3Title": "YouTube & Other",
      "ch2.seg3": "Steady subscription and brand ad momentum",
      "ch2.verify": "Double-checked against original filings. Every conclusion links back to its source.",
      "ch2.s0": "Grasp the shift",
      "ch2.s1": "Map segments",
      "ch2.s2": "Verify sources",
      "ch3.cat": "Valuation",
      "ch3.h2a": "No valuation math required ",
      "ch3.h2b": "to see fair value clearly.",
      "ch3.desc": "Complex models translated into one intuitive price range: conservative, normal, and optimistic value versus today's price, so your margin of safety is unmistakable.",
      "ch3.bear": "Conservative",
      "ch3.base": "Normal",
      "ch3.bull": "Optimistic",
      "ch3.sheetSub": "Fair value range vs. today's price",
      "ch3.marketNote": "Price $138.40",
      "ch3.m1": "3-year annual growth",
      "ch3.m2": "Long-term profit margin",
      "ch3.m3": "Valuation multiple",
      "ch3.gapLabel": "Manager Takeaway",
      "ch3.s0": "Check price",
      "ch3.s1": "Test scenarios",
      "ch3.s2": "See margin",
      "ch4.cat": "Technicals",
      "ch4.h2a": "Read trend and timing ",
      "ch4.h2b": "without studying charts.",
      "ch4.desc": "Automatically identifies trend direction, key support and resistance zones, and overheated signals, helping you avoid chasing spikes and pace entries calmly.",
      "ch4.title": "GOOGL · Trend & Timing",
      "ch4.sub": "Trend structure · Key levels · Momentum",
      "ch4.status": "Uptrend",
      "ch4.axisLeft": "Support $132.5",
      "ch4.axisRight": "Resistance $150.0",
      "ch4.m1": "Trend",
      "ch4.v1": "Uptrend",
      "ch4.m2": "To support",
      "ch4.m3": "Heat",
      "ch4.v3": "Balanced",
      "ch4.ruleLabel": "Pacing guidance",
      "ch4.ruleBody": "Medium-term uptrend remains intact without overheated momentum. Scale in calmly near support.",
      "ch4.s0": "Detect trend",
      "ch4.s1": "Mark key levels",
      "ch4.s2": "Pace entries",
      "ch5.cat": "Macro",
      "ch5.h2a": "Skip daily market noise, ",
      "ch5.h2b": "get alerted when regimes shift.",
      "ch5.desc": "Background monitoring tracks interest rates, liquidity, and market stress so you never have to chase headlines, translating shifts directly into portfolio impact.",
      "ch5.title": "Macro Climate",
      "ch5.sub": "Interest rates · Liquidity · Market stress",
      "ch5.regime": "Supportive",
      "ch5.m1": "Yield curve",
      "ch5.m2": "Real rate",
      "ch5.m3": "Market stress",
      "ch5.v3": "Calm",
      "ch5.axisLeft": "6M ago: Tighter",
      "ch5.axisRight": "Now: Supportive",
      "ch5.ruleLabel": "Impact on your account",
      "ch5.ruleBody": "Liquidity remains supportive. You will receive an early briefing if market stress jumps or rates turn restrictive.",
      "ch5.s0": "Track climate",
      "ch5.s1": "Spot shifts",
      "ch5.s2": "Link to account",
      "inst.cat": "Get Spontra",
      "inst.h2a": "Put a fund-grade desk ",
      "inst.h2b": "in your pocket.",
      "inst.cta": "Request TestFlight",
      "inst.req1": "iPhone & iPad",
      "inst.req2": "iOS 18 or later",
      "inst.st1t": "Join TestFlight or build locally",
      "inst.st1p": "Email us for a TestFlight internal beta invite, or build directly from SpontraApp in Xcode.",
      "inst.st2t": "No jargon, no daily news chasing",
      "inst.st2p": "Read plain-language company checkups, fair value ranges, and trend levels immediately. Invited users can sync watchlists and holdings.",
      "inst.st3t": "Run your account like a professional fund",
      "inst.st3p": "Keep position weights and safety limits watched around the clock, and simulate any move before acting.",
      "foot.privacy": "Privacy & Support",
      "foot.ios": "iOS Source",
      "foot.engine": "Research Engine",
      "foot.org": "PodStrat"
    }
  };

  const SCENARIOS = {
    bear: {
      fair: "$112.00",
      x: 106,
      y: 71,
      cagr: "8.0%",
      margin: "26.0%",
      multiple: "16.0x",
      tone: "down",
      upside: { "zh-CN": "保守 -19.1%", en: "Conservative -19.1%" },
      note: { "zh-CN": "保守目标 $112.00", en: "Conservative $112.00" },
      gap: {
        "zh-CN": "按偏保守情景估算，假设 AI 投入短期拉低自由现金流且广告增速放缓。",
        en: "Conservative view assuming heavier AI spending and slower ad growth near term."
      }
    },
    base: {
      fair: "$156.00",
      x: 210,
      y: 22,
      cagr: "13.0%",
      margin: "32.0%",
      multiple: "21.0x",
      tone: "up",
      upside: { "zh-CN": "正常 +12.7%", en: "Normal +12.7%" },
      note: { "zh-CN": "正常目标 $156.00", en: "Normal $156.00" },
      gap: {
        "zh-CN": "当前股价还未充分反映云业务盈利改善，仍留有约 +12.7% 安全边际。",
        en: "Today's price does not fully reflect improving Cloud profitability, leaving a +12.7% safety margin."
      }
    },
    bull: {
      fair: "$198.00",
      x: 314,
      y: 71,
      cagr: "18.0%",
      margin: "36.0%",
      multiple: "25.0x",
      tone: "up",
      upside: { "zh-CN": "乐观 +43.1%", en: "Optimistic +43.1%" },
      note: { "zh-CN": "乐观目标 $198.00", en: "Optimistic $198.00" },
      gap: {
        "zh-CN": "若企业 AI 订单持续兑现并带动整体利润率抬升，合理价值可上移至 $198。",
        en: "If enterprise AI backlog converts faster and lifts margins, fair value expands toward $198."
      }
    }
  };

  const SIMS = {
    trim5: {
      weight: "23.4%",
      cash: "18.0%",
      tone: "up",
      status: { "zh-CN": "已回到安全仓位", en: "Back inside safety cap" },
      prompt: {
        "zh-CN": "“如果把 NVDA 减仓 5%，账户风险和现金缓冲会变成多少？”",
        en: "\"What happens to my account risk and cash cushion if I trim NVDA by 5%?\""
      }
    },
    trim10: {
      weight: "18.4%",
      cash: "23.0%",
      tone: "up",
      status: { "zh-CN": "现金缓冲充足", en: "Comfortable cash buffer" },
      prompt: {
        "zh-CN": "“如果把 NVDA 减仓 10%，仓位占比和抗波动缓冲会怎么变？”",
        en: "\"How do position weight and downside buffer change if I trim NVDA by 10%?\""
      }
    },
    hold: {
      weight: "28.4%",
      cash: "13.0%",
      tone: "down",
      status: { "zh-CN": "超出 25% 安全红线", en: "Above 25% safety cap" },
      prompt: {
        "zh-CN": "“如果先不调整当前持仓，我的账户风险处于什么水平？”",
        en: "\"If I leave my current positions unchanged, where does account risk stand?\""
      }
    }
  };

  const MODE_CURVES = {
    risk: { spread: 0.30, lift: 0.40, skew: 0.06 },
    fundamentals: { spread: 0.34, lift: 0.28, skew: 0.14 },
    valuation: { spread: 0.22, lift: 0.42, skew: -0.18 },
    technicals: { spread: 0.26, lift: 0.36, skew: 0.28 },
    macro: { spread: 0.44, lift: 0.31, skew: -0.26 }
  };

  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeColorMeta = document.getElementById("theme-color-meta");
  const descMeta = document.querySelector('meta[name="description"]');
  const brandLink = document.querySelector("header .brand");
  const primaryNav = document.querySelector("header nav");
  const langSwitch = document.querySelector(".lang-switch");
  const researchShow = document.querySelector(".research-show");
  const themeToggle = document.getElementById("theme-toggle");
  const langButtons = Array.from(document.querySelectorAll("[data-set-lang]"));
  const modeContainer = document.querySelector(".modes");
  const modeButtons = Array.from(document.querySelectorAll(".modes button"));
  const focusCards = Array.from(document.querySelectorAll(".focus-card"));
  const scenarioButtons = Array.from(document.querySelectorAll(".scenario-switch button"));
  const simButtons = Array.from(document.querySelectorAll(".sim-switch button"));
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let currentLang = "zh-CN";
  let currentMode = "risk";
  let currentScenario = "base";
  let currentSim = "trim5";

  const getStorage = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };

  const setStorage = (key, value) => {
    try { localStorage.setItem(key, value); } catch {}
  };

  const removeStorage = (key) => {
    try { localStorage.removeItem(key); } catch {}
  };

  const getStoredScheme = () => {
    const v = getStorage(THEME_KEY);
    return v === "light" || v === "dark" ? v : null;
  };

  const isDarkActive = () => {
    const stored = getStoredScheme();
    return (stored ?? (media.matches ? "dark" : "light")) === "dark";
  };

  const applyScheme = (stored) => {
    if (schemeMeta) schemeMeta.content = stored ?? "light dark";
    if (themeColorMeta) themeColorMeta.content = THEME_COLOR[isDarkActive() ? "dark" : "light"];
    if (drawCurves) drawCurves();
  };

  const normalizeLang = (raw) => {
    if (!raw) return null;
    const lower = raw.trim().toLowerCase();
    if (lower === "zh" || lower.startsWith("zh-")) return "zh-CN";
    if (lower === "en" || lower.startsWith("en-")) return "en";
    return null;
  };

  const resolveInitialLang = () => {
    const fromHtml = normalizeLang(document.documentElement.lang);
    if (fromHtml) return fromHtml;
    const fromStorage = normalizeLang(getStorage(LANG_KEY));
    if (fromStorage) return fromStorage;
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
    return langs.some((l) => /^zh\b/i.test(l || "")) ? "zh-CN" : "en";
  };

  // Ambient contour curves behind the hero card: static at rest, smoothly morphs only on mode change.
  let drawCurves = null;
  const canvas = document.querySelector(".curves");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let currentShape = { ...MODE_CURVES.risk };
      let targetShape = { ...MODE_CURVES.risk };
      let animStart = null;
      let animFrom = { ...currentShape };
      let rafId = null;

      const rgba = (rgb, a) => `rgba(${rgb}, ${a})`;

      const render = (shape) => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (!width || !height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.round(width * dpr);
        const targetH = Math.round(height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(dpr, 0, 0, dpr, canvas.width / 2, canvas.height / 2);

        const dark = isDarkActive();
        const palettes = dark
          ? [
              { mid: "59, 158, 255", edge: "36, 102, 168", alpha: 0.25, offset: -0.45 },
              { mid: "121, 217, 205", edge: "53, 128, 119", alpha: 0.21, offset: 0.14 },
              { mid: "112, 122, 128", edge: "72, 80, 84", alpha: 0.28, offset: 0.56 }
            ]
          : [
              { mid: "0, 102, 204", edge: "92, 158, 224", alpha: 0.18, offset: -0.45 },
              { mid: "9, 107, 95", edge: "82, 162, 151", alpha: 0.19, offset: 0.14 },
              { mid: "113, 128, 121", edge: "156, 168, 162", alpha: 0.22, offset: 0.56 }
            ];

        const half = width / 2;
        const count = width < 640 ? 22 : 34;
        const lift = height * shape.lift;

        for (const side of [-1, 1]) {
          ctx.save();
          ctx.scale(side, 1);
          const turn = -side;
          for (const [layerIdx, layer] of palettes.entries()) {
            const grad = ctx.createLinearGradient(0, 0, half, 0);
            grad.addColorStop(0, rgba(layer.mid, 0));
            grad.addColorStop(0.18, rgba(layer.mid, 1));
            grad.addColorStop(0.84, rgba(layer.edge, 1));
            grad.addColorStop(1, rgba(layer.edge, 0));
            ctx.strokeStyle = grad;
            ctx.globalAlpha = layer.alpha;
            ctx.lineWidth = layerIdx === 2 ? 0.9 : 1;

            for (let i = 0; i < count; i++) {
              const f = i / (count - 1);
              const z = f * 2 - 1;
              const twist = Math.sin(f * Math.PI + shape.skew * 1.4);
              const waist = half * (0.28 + layer.offset * 0.05 + z * 0.04);
              const peak = half * (0.62 + 0.03 * layerIdx + z * 0.09);
              const y0 = z * 4;
              const yWaist = lift * (z * 0.14 + layer.offset * 0.20 * turn + shape.skew * 0.10);
              const crest = lift * turn * (layer.offset * 0.72 + z * shape.spread * 1.45 + twist * 0.22 * shape.skew);
              const trough = lift * turn * (-layer.offset * 0.62 - z * shape.spread * 1.25 - twist * 0.14);
              const slope = lift * (0.11 * z + 0.09 * layer.offset * turn);
              ctx.beginPath();
              ctx.moveTo(0, y0);
              ctx.bezierCurveTo(waist * 0.58, -slope * 1.6, waist - half * 0.08, yWaist - slope, waist, yWaist);
              ctx.bezierCurveTo(waist + half * 0.09, yWaist + slope, peak - half * 0.12, crest, peak, crest);
              ctx.bezierCurveTo(peak + half * 0.18, crest, half * 0.90, trough, half * 1.08, trough);
              ctx.stroke();
            }
          }
          ctx.restore();
        }
      };

      drawCurves = () => render(currentShape);

      window.morphCurvesTo = (mode) => {
        const next = MODE_CURVES[mode] || MODE_CURVES.risk;
        if (reducedMotion.matches) {
          currentShape = { ...next };
          render(currentShape);
          return;
        }
        if (rafId) cancelAnimationFrame(rafId);
        animFrom = { ...currentShape };
        targetShape = { ...next };
        animStart = performance.now();
        const duration = 620;
        const step = (now) => {
          const raw = Math.min(1, (now - animStart) / duration);
          const t = 1 - Math.pow(1 - raw, 3);
          currentShape = {
            spread: animFrom.spread + (targetShape.spread - animFrom.spread) * t,
            lift: animFrom.lift + (targetShape.lift - animFrom.lift) * t,
            skew: animFrom.skew + (targetShape.skew - animFrom.skew) * t
          };
          render(currentShape);
          if (raw < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            rafId = null;
          }
        };
        rafId = requestAnimationFrame(step);
      };

      new ResizeObserver(() => render(currentShape)).observe(canvas.parentElement);
      render(currentShape);
    }
  }

  const updateScenarioUI = () => {
    const data = SCENARIOS[currentScenario] || SCENARIOS.base;
    const fairEl = document.getElementById("val-fair-price");
    const upEl = document.getElementById("val-upside");
    const noteEl = document.getElementById("val-case-note");
    const cagrEl = document.getElementById("val-cagr");
    const marginEl = document.getElementById("val-margin");
    const multEl = document.getElementById("val-multiple");
    const gapEl = document.getElementById("val-gap-text");
    const lineEl = document.getElementById("val-case-line");
    const dotEl = document.getElementById("val-case-dot");

    if (fairEl) fairEl.textContent = data.fair;
    if (upEl) {
      upEl.textContent = data.upside[currentLang];
      upEl.className = data.tone;
    }
    if (noteEl) noteEl.textContent = data.note[currentLang];
    if (cagrEl) cagrEl.textContent = data.cagr;
    if (marginEl) marginEl.textContent = data.margin;
    if (multEl) multEl.textContent = data.multiple;
    if (gapEl) gapEl.textContent = data.gap[currentLang];
    if (lineEl) {
      lineEl.setAttribute("x1", String(data.x));
      lineEl.setAttribute("x2", String(data.x));
      lineEl.setAttribute("y1", String(data.y));
    }
    if (dotEl) {
      dotEl.setAttribute("cx", String(data.x));
      dotEl.setAttribute("cy", String(data.y));
    }
    scenarioButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.scenario === currentScenario));
    });
  };

  const updateSimUI = () => {
    const data = SIMS[currentSim] || SIMS.trim5;
    const statusEl = document.getElementById("sim-status");
    const weightEl = document.getElementById("sim-weight");
    const cashEl = document.getElementById("sim-cash");
    const promptEl = document.getElementById("sim-prompt");

    if (statusEl) {
      statusEl.textContent = data.status[currentLang];
      statusEl.className = data.tone;
    }
    if (weightEl) weightEl.textContent = data.weight;
    if (cashEl) cashEl.textContent = data.cash;
    if (promptEl) promptEl.textContent = data.prompt[currentLang];

    simButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.sim === currentSim));
    });
  };

  const applyMode = (mode) => {
    const index = MODES.indexOf(mode);
    if (index < 0) return;
    currentMode = mode;
    if (modeContainer) modeContainer.style.setProperty("--mode", String(index));
    modeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.mode === mode));
    });
    focusCards.forEach((card) => {
      card.hidden = card.dataset.mode !== mode;
    });
    if (window.morphCurvesTo) window.morphCurvesTo(mode);
  };

  const applyLang = (lang) => {
    currentLang = lang;
    const copy = COPY[lang] || COPY["zh-CN"];
    document.documentElement.lang = lang;
    document.title = copy.title;
    if (descMeta) descMeta.content = copy.description;
    if (brandLink) brandLink.setAttribute("aria-label", copy["brand.label"]);
    if (primaryNav) primaryNav.setAttribute("aria-label", copy["nav.label"]);
    if (langSwitch) langSwitch.setAttribute("aria-label", copy["lang.label"]);
    if (researchShow) researchShow.setAttribute("aria-label", copy["hero.modesLabel"]);
    if (modeContainer) modeContainer.setAttribute("aria-label", copy["hero.modesLabel"]);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.hasOwn(copy, key)) {
        el.textContent = copy[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-lang") === lang));
    });

    updateScenarioUI();
    updateSimUI();
  };

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const system = media.matches ? "dark" : "light";
      const rendered = getStoredScheme() ?? system;
      const target = rendered === "dark" ? "light" : "dark";
      if (target === system) {
        removeStorage(THEME_KEY);
        applyScheme(null);
      } else {
        setStorage(THEME_KEY, target);
        applyScheme(target);
      }
    });
  }

  media.addEventListener("change", () => applyScheme(getStoredScheme()));

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = normalizeLang(btn.getAttribute("data-set-lang"));
      if (!next) return;
      setStorage(LANG_KEY, next);
      applyLang(next);
      try {
        const url = new URL(location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", next);
          history.replaceState(null, "", url.toString());
        }
      } catch {}
    });
  });

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyMode(btn.dataset.mode));
  });

  scenarioButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentScenario = btn.dataset.scenario || "base";
      updateScenarioUI();
    });
  });

  simButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSim = btn.dataset.sim || "trim5";
      updateSimUI();
    });
  });

  document.querySelectorAll("figure.demo").forEach((demo) => {
    const steps = Array.from(demo.querySelectorAll(".step"));
    let timers = [];

    const clearTimers = () => {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    };

    const setStep = (idx) => {
      demo.dataset.step = String(idx);
    };

    steps.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        clearTimers();
        setStep(idx);
      });
    });

    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      let played = false;
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !played) {
            played = true;
            observer.disconnect();
            setStep(0);
            timers.push(setTimeout(() => setStep(1), 1100));
            timers.push(setTimeout(() => setStep(2), 2300));
          }
        }
      }, { threshold: 0.38 });
      observer.observe(demo);
    } else {
      setStep(2);
    }
  });

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link) {
      document.documentElement.classList.add("link-scroll");
      setTimeout(() => document.documentElement.classList.remove("link-scroll"), 800);
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === THEME_KEY) {
      applyScheme(getStoredScheme());
    } else if (event.key === LANG_KEY) {
      const next = normalizeLang(event.newValue);
      if (next) applyLang(next);
    }
  });

  applyScheme(getStoredScheme());
  applyLang(resolveInitialLang());
  applyMode(currentMode);
})();
