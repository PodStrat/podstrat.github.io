(() => {
  const THEME_KEY = "color-scheme";
  const LANG_KEY = "podstrat-lang";
  const THEME_COLOR = { light: "#f5f7f5", dark: "#0a0c0d" };
  const MODES = ["valuation", "filings", "business", "macro", "agent"];

  const COPY = {
    "zh-CN": {
      title: "Spontra | 美股基本面研究 iOS 应用",
      description: "Spontra 是面向个人投资者的美股基本面研究 iOS 应用。聚合 SEC 披露、业务地图、估值情景、宏观定锚与持仓推演，原生构建于 iPhone 与 iPad。",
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
      "hero.h1a": "穿透财报原件，",
      "hero.h1b": "看清估值依据。",
      "hero.lead": "财报拆解、业务地图、估值情景、宏观与持仓分析，原生构建于 iPhone 与 iPad。",
      "hero.modesLabel": "选择核心模块",
      "modes.valuation": "估值",
      "modes.filings": "财报",
      "modes.business": "业务",
      "modes.macro": "宏观",
      "modes.agent": "智能体",
      "hero.val.sub": "GOOGL · 估值光谱",
      "hero.val.price": "$138.40",
      "hero.val.bearLabel": "悲观",
      "hero.val.baseLabel": "基准",
      "hero.val.bullLabel": "乐观",
      "hero.val.foot": "基准隐含 +12.7% 上行空间 · 市场隐含 CAGR 10.4%",
      "hero.fil.sub": "Alphabet · SEC EDGAR 申报",
      "hero.fil.date": "2026-10-29",
      "hero.fil.text": "Cloud 营业利润率升至 17.1%，自研 TPU 集群支撑单位算力成本下降。",
      "hero.fil.foot": "独立审查已核验 · 关联 14 处 SEC 申报原文段落",
      "hero.biz.title": "分部营收结构",
      "hero.biz.sub": "FY26 Q3 · 营业部口径",
      "hero.biz.total": "$88.3B",
      "hero.mac.title": "宏观定锚舞台",
      "hero.mac.sub": "八大支柱利率与流动性账本",
      "hero.mac.regime": "温和扩张",
      "hero.mac.m1": "10Y-2Y 利差",
      "hero.mac.m2": "10Y 实际利率",
      "hero.mac.m3": "HY 信用利差",
      "hero.mac.foot": "长端实际利率回落，高久期科技股估值倍数的贴现压力趋缓。",
      "hero.agt.title": "持仓调仓推演",
      "hero.agt.sub": "只读模拟 · NVDA 减仓 5%",
      "hero.agt.pass": "风控已达标",
      "hero.agt.m1": "单票权重",
      "hero.agt.m2": "现金比例",
      "hero.agt.m3": "上限红线",
      "hero.agt.foot": "仅基于当前持仓与风控规则做只读推演，不自动触发下单。",
      "ch1.cat": "估值情景",
      "ch1.h2a": "看懂市场定价，",
      "ch1.h2b": "校准安全边际。",
      "ch1.desc": "对比悲观、基准与乐观三档模型，并排检视市场现价隐含的增长假设与预期差。",
      "ch1.bear": "悲观",
      "ch1.base": "基准",
      "ch1.bull": "乐观",
      "ch1.sheetSub": "估值区间与市场隐含预期",
      "ch1.marketNote": "现价 $138.40",
      "ch1.m1": "3Y 营收 CAGR",
      "ch1.m2": "稳定期营业利润率",
      "ch1.m3": "终值倍数 (EV/EBIT)",
      "ch1.gapLabel": "市场预期差",
      "ch1.s0": "定位现价",
      "ch1.s1": "展开情景",
      "ch1.s2": "核对预期差",
      "ch2.cat": "财报与审查",
      "ch2.h2a": "每条财报结论，",
      "ch2.h2b": "都回溯到原件段落。",
      "ch2.desc": "按公告披露日整理 10-Q 与 10-K 关键变化，经独立审查核验后再发布，点击即可查看原件引文。",
      "ch2.doc": "FY26 Q3 · Form 10-Q",
      "ch2.filed": "披露日期 2026-10-29 · 截至 2026-09-30",
      "ch2.sigTitle": "营业利润率同比扩张 +2.6 pp",
      "ch2.sigBody": "Cloud 收入同比增长 31% 至 $11.4B，规模效应抵消基础设施折旧抬升。",
      "ch2.review": "独立审查已通过 · 0 项 P0/P1 未决异议 · 宿主复算校验一致",
      "ch2.quote": "“Google Cloud operating income increased to $1.95B for the three months ended September 30, 2026, compared to $0.86B in the prior year period.”",
      "ch2.cite": "来源：Item 2 MD&A · 段落引用 #sec-10q-2026q3-p18",
      "ch2.s0": "捕获 SEC 披露",
      "ch2.s1": "独立审查核验",
      "ch2.s2": "溯源原件段落",
      "ch3.cat": "业务地图",
      "ch3.h2a": "拆开增长引擎，",
      "ch3.h2b": "看清每一块业务。",
      "ch3.desc": "把分部营收构成、利润率变化与跨期商业观察组织在一起，快速定位核心驱动力。",
      "ch3.title": "业务结构树 · GOOGL",
      "ch3.sub": "同口径分部比较 · FY26 Q3",
      "ch3.seg1": "营业利润率 17.1% (+3.4 pp YoY)",
      "ch3.seg2": "商业查询量与 AI 摘要转化稳健",
      "ch3.seg3": "订阅与品牌广告双轮驱动",
      "ch3.noteLabel": "跨期观察记录",
      "ch3.noteBody": "上期“企业 AI 工作负载积压增长”观察在本季获营收增速确认，利润率连续三季提升。",
      "ch3.s0": "拆解分部占比",
      "ch3.s1": "对照跨期观察",
      "ch3.s2": "定位核心驱动",
      "ch4.cat": "宏观定锚",
      "ch4.h2a": "跟踪流动性与利率，",
      "ch4.h2b": "给估值定下坐标。",
      "ch4.desc": "同步收益率曲线、实际利率与信用利差账本，将宏观制度变化直接关联至资产估值与风控规则。",
      "ch4.title": "宏观流动性账本",
      "ch4.sub": "美债曲线 · 实际利率 · 信用利差",
      "ch4.regime": "温和扩张",
      "ch4.m1": "10Y-2Y 利差",
      "ch4.m2": "10Y 实际利率",
      "ch4.m3": "HY 信用利差",
      "ch4.axisLeft": "6 个月前 -18 bps",
      "ch4.axisRight": "当前 +24 bps",
      "ch4.ruleLabel": "风控联动阈值",
      "ch4.ruleBody": "已订阅：当 10Y-2Y 利差跌破 0 bps 或 HY OAS 突破 400 bps 时，自动生成离线简报提醒。",
      "ch4.s0": "监测利率与利差",
      "ch4.s1": "识别流动性状态",
      "ch4.s2": "联动风控阈值",
      "ch5.cat": "智能体与持仓",
      "ch5.h2a": "带着你的持仓提问，",
      "ch5.h2b": "先推演再做决定。",
      "ch5.desc": "在首页与持久研究智能体对话，结合离线风控简报与调仓前后对比，实时检验单票权重与保证金安全垫。",
      "ch5.sim5": "减仓 5%",
      "ch5.sim10": "减仓 10%",
      "ch5.sim0": "保持不动",
      "ch5.briefTitle": "离线简报 · 1 条风控提醒",
      "ch5.briefBody": "NVDA 含期权敞口升至 28.4%，高于 25% 单票红线。",
      "ch5.promptLabel": "你的提问",
      "ch5.simCardTitle": "只读调仓推演",
      "ch5.m1": "单票权重",
      "ch5.m2": "现金比例",
      "ch5.m3": "单票红线",
      "ch5.s0": "收到离线简报",
      "ch5.s1": "对话发起推演",
      "ch5.s2": "核对风控红线",
      "inst.cat": "获取 Spontra",
      "inst.h2a": "从第一家公司",
      "inst.h2b": "开始研究。",
      "inst.cta": "申请 TestFlight 体验",
      "inst.req1": "iPhone 与 iPad",
      "inst.req2": "iOS 18 或更高版本",
      "inst.st1t": "加入 TestFlight 或本地构建",
      "inst.st1p": "发邮件申请 TestFlight 内部测试邀请，或从 SpontraApp 仓库使用 Xcode 直接运行。",
      "inst.st2t": "免登录浏览公开研究",
      "inst.st2p": "所有已发布的财报拆解、业务地图与估值研究均可直接查看；受邀账号可使用邮箱验证码同步自选股与持仓。",
      "inst.st3t": "开启持续跟踪",
      "inst.st3p": "在公司页对比估值情景与 SEC 原文，或在主页直接向研究智能体提问并设置个人风控红线。",
      "foot.privacy": "隐私与支持",
      "foot.ios": "iOS 源码",
      "foot.engine": "研究引擎",
      "foot.org": "聚策 PodStrat"
    },
    en: {
      title: "Spontra | U.S. Equity Research App for iOS",
      description: "Spontra is a native iOS app for individual investors. Combines SEC filings, business maps, valuation scenarios, macro regimes, and portfolio risk on iPhone and iPad.",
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
      "hero.h1a": "From SEC filings ",
      "hero.h1b": "to clear conviction.",
      "hero.lead": "SEC filings, business maps, valuation scenarios, macro regimes, and portfolio risk, built natively for iPhone and iPad.",
      "hero.modesLabel": "Choose a research module",
      "modes.valuation": "Valuation",
      "modes.filings": "Filings",
      "modes.business": "Business",
      "modes.macro": "Macro",
      "modes.agent": "Agent",
      "hero.val.sub": "GOOGL · Valuation Spectrum",
      "hero.val.price": "$138.40",
      "hero.val.bearLabel": "Bear",
      "hero.val.baseLabel": "Base",
      "hero.val.bullLabel": "Bull",
      "hero.val.foot": "Base implies +12.7% upside · Market implies 10.4% CAGR",
      "hero.fil.sub": "Alphabet · SEC EDGAR Filing",
      "hero.fil.date": "2026-10-29",
      "hero.fil.text": "Cloud operating margin expanded to 17.1% as custom TPU clusters lowered unit compute cost.",
      "hero.fil.foot": "Independently reviewed · Linked to 14 SEC filing citations",
      "hero.biz.title": "Segment Revenue Mix",
      "hero.biz.sub": "FY26 Q3 · Segment Basis",
      "hero.biz.total": "$88.3B",
      "hero.mac.title": "Macro Anchor Stage",
      "hero.mac.sub": "8-pillar rates and liquidity ledger",
      "hero.mac.regime": "Supportive",
      "hero.mac.m1": "10Y-2Y Spread",
      "hero.mac.m2": "10Y Real Yield",
      "hero.mac.m3": "HY OAS",
      "hero.mac.foot": "Easing real yields relieve valuation discount pressure on long-duration tech cash flows.",
      "hero.agt.title": "Rebalance Simulation",
      "hero.agt.sub": "Read-only · Trim NVDA 5%",
      "hero.agt.pass": "Guardrail Pass",
      "hero.agt.m1": "Single Weight",
      "hero.agt.m2": "Cash Share",
      "hero.agt.m3": "Max Cap",
      "hero.agt.foot": "Read-only simulation against your live positions and guardrails. Never executes orders.",
      "ch1.cat": "Valuation",
      "ch1.h2a": "See what's priced in, ",
      "ch1.h2b": "test every assumption.",
      "ch1.desc": "Compare Bear, Base, and Bull models side by side against market-implied growth and margin expectations.",
      "ch1.bear": "Bear",
      "ch1.base": "Base",
      "ch1.bull": "Bull",
      "ch1.sheetSub": "Fair-value spectrum & market expectations",
      "ch1.marketNote": "Price $138.40",
      "ch1.m1": "3Y Revenue CAGR",
      "ch1.m2": "Terminal Operating Margin",
      "ch1.m3": "Exit Multiple (EV/EBIT)",
      "ch1.gapLabel": "Expectations Gap",
      "ch1.s0": "Anchor price",
      "ch1.s1": "Compare cases",
      "ch1.s2": "Inspect gap",
      "ch2.cat": "Filings & Review",
      "ch2.h2a": "Every filing insight, ",
      "ch2.h2b": "traced to the source.",
      "ch2.desc": "Track 10-Q and 10-K disclosures by filing date, audited by independent review before publication and linked directly to source text.",
      "ch2.doc": "FY26 Q3 · Form 10-Q",
      "ch2.filed": "Filed 2026-10-29 · Period ended 2026-09-30",
      "ch2.sigTitle": "Operating margin expanded +2.6 pp YoY",
      "ch2.sigBody": "Cloud revenue grew 31% YoY to $11.4B, outpacing infrastructure depreciation growth.",
      "ch2.review": "Independent review approved · 0 unresolved P0/P1 findings · Host math verified",
      "ch2.quote": "\"Google Cloud operating income increased to $1.95B for the three months ended September 30, 2026, compared to $0.86B in the prior year period.\"",
      "ch2.cite": "Source: Item 2 MD&A · Citation #sec-10q-2026q3-p18",
      "ch2.s0": "Ingest SEC filing",
      "ch2.s1": "Independent review",
      "ch2.s2": "Trace source quote",
      "ch3.cat": "Business Map",
      "ch3.h2a": "Break down the business, ",
      "ch3.h2b": "segment by segment.",
      "ch3.desc": "Organize segment revenue mix, operating margins, and cross-quarter observations to isolate what actually drives earnings.",
      "ch3.title": "Business Tree · GOOGL",
      "ch3.sub": "Normalized segments · FY26 Q3",
      "ch3.seg1": "Operating margin 17.1% (+3.4 pp YoY)",
      "ch3.seg2": "Commercial query volume and AI overview monetization steady",
      "ch3.seg3": "Subscription and brand spend balanced",
      "ch3.noteLabel": "Cross-quarter observation",
      "ch3.noteBody": "Prior observation of enterprise AI backlog expansion confirmed by accelerating Cloud revenue and three straight quarters of margin gains.",
      "ch3.s0": "Map segment mix",
      "ch3.s1": "Compare periods",
      "ch3.s2": "Isolate drivers",
      "ch4.cat": "Macro Anchor",
      "ch4.h2a": "Track rates and liquidity ",
      "ch4.h2b": "behind every multiple.",
      "ch4.desc": "Monitor yield curves, real yields, and credit spreads, and link regime shifts directly to valuation assumptions and portfolio alerts.",
      "ch4.title": "Macro Liquidity Ledger",
      "ch4.sub": "Treasury Curve · Real Yields · Credit Spreads",
      "ch4.regime": "Supportive",
      "ch4.m1": "10Y-2Y Spread",
      "ch4.m2": "10Y Real Yield",
      "ch4.m3": "HY OAS",
      "ch4.axisLeft": "6M ago -18 bps",
      "ch4.axisRight": "Now +24 bps",
      "ch4.ruleLabel": "Linked guardrail threshold",
      "ch4.ruleBody": "Subscribed: triggers an offline briefing alert if 10Y-2Y drops below 0 bps or HY OAS exceeds 400 bps.",
      "ch4.s0": "Monitor curves",
      "ch4.s1": "Classify regime",
      "ch4.s2": "Link alert rules",
      "ch5.cat": "Agent & Portfolio",
      "ch5.h2a": "Ask with your portfolio, ",
      "ch5.h2b": "simulate before you act.",
      "ch5.desc": "Converse with your persistent research agent, review offline guardrail briefings, and simulate position sizing before making any move.",
      "ch5.sim5": "Trim 5%",
      "ch5.sim10": "Trim 10%",
      "ch5.sim0": "Hold",
      "ch5.briefTitle": "Offline Briefing · 1 Guardrail Notice",
      "ch5.briefBody": "NVDA option-adjusted exposure reached 28.4%, above your 25% single-name cap.",
      "ch5.promptLabel": "Your prompt",
      "ch5.simCardTitle": "Read-only Simulation",
      "ch5.m1": "Single Weight",
      "ch5.m2": "Cash Share",
      "ch5.m3": "Max Cap",
      "ch5.s0": "Receive briefing",
      "ch5.s1": "Simulate rebalance",
      "ch5.s2": "Verify guardrails",
      "inst.cat": "Get Spontra",
      "inst.h2a": "Start with your ",
      "inst.h2b": "first company.",
      "inst.cta": "Request TestFlight",
      "inst.req1": "iPhone & iPad",
      "inst.req2": "iOS 18 or later",
      "inst.st1t": "Join TestFlight or build locally",
      "inst.st1p": "Email us for a TestFlight internal beta invite, or build directly from the SpontraApp repository in Xcode.",
      "inst.st2t": "Browse public research without signing in",
      "inst.st2p": "Read published filings, business maps, and valuation scenarios right away. Invited users can sign in by email code to sync watchlists and holdings.",
      "inst.st3t": "Keep every thesis up to date",
      "inst.st3p": "Inspect filing citations on company pages, or ask the home agent to simulate position changes against your guardrails.",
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
      upside: { "zh-CN": "悲观 -19.1%", en: "Bear -19.1%" },
      note: { "zh-CN": "悲观目标 $112.00", en: "Bear target $112.00" },
      gap: {
        "zh-CN": "反映 AI 资本开支挤压自由现金流且搜索广告增速放缓至高个位数的下行情景。",
        en: "Reflects slower Search growth and heavier AI capex compressing near-term free cash flow."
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
      upside: { "zh-CN": "基准 +12.7%", en: "Base +12.7%" },
      note: { "zh-CN": "基准目标 $156.00", en: "Base target $156.00" },
      gap: {
        "zh-CN": "现价隐含 Cloud 利润率停留在 13%，低于基准路径中的 17% 稳态假设。",
        en: "Current price implies Cloud margin stalling near 13%, below the 17% Base path."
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
      upside: { "zh-CN": "乐观 +43.1%", en: "Bull +43.1%" },
      note: { "zh-CN": "乐观目标 $198.00", en: "Bull target $198.00" },
      gap: {
        "zh-CN": "Cloud 积压订单加速兑现叠加运营杠杆释放，估值倍数重估至 25x EBIT。",
        en: "Accelerating Cloud backlog conversion and operating leverage re-rate EV/EBIT toward 25x."
      }
    }
  };

  const SIMS = {
    trim5: {
      weight: "23.4%",
      cash: "18.0%",
      tone: "up",
      status: { "zh-CN": "已符合 25% 单票上限", en: "Within 25% cap" },
      prompt: {
        "zh-CN": "“如果把 NVDA 减仓 5%，组合单票权重和现金比例会变成多少？”",
        en: "\"What happens to my single-name weight and cash share if I trim NVDA by 5%?\""
      }
    },
    trim10: {
      weight: "18.4%",
      cash: "23.0%",
      tone: "up",
      status: { "zh-CN": "风险缓冲充足", en: "Comfortable buffer" },
      prompt: {
        "zh-CN": "“如果把 NVDA 减仓 10%，单票敞口和现金安全垫会如何变化？”",
        en: "\"How do single-name exposure and cash buffer change if I trim NVDA by 10%?\""
      }
    },
    hold: {
      weight: "28.4%",
      cash: "13.0%",
      tone: "down",
      status: { "zh-CN": "超出 25% 单票红线", en: "Above 25% cap" },
      prompt: {
        "zh-CN": "“如果暂不调整当前持仓，我的风控红线状态是什么？”",
        en: "\"If I hold my current position unchanged, what is my guardrail status?\""
      }
    }
  };

  const MODE_CURVES = {
    valuation: { spread: 0.22, lift: 0.42, skew: -0.18 },
    filings: { spread: 0.34, lift: 0.28, skew: 0.14 },
    business: { spread: 0.26, lift: 0.36, skew: 0.28 },
    macro: { spread: 0.44, lift: 0.31, skew: -0.26 },
    agent: { spread: 0.30, lift: 0.40, skew: 0.06 }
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
  let currentMode = "valuation";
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
      let currentShape = { ...MODE_CURVES.valuation };
      let targetShape = { ...MODE_CURVES.valuation };
      let animStart = null;
      let animFrom = { ...currentShape };
      let rafId = null;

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
        ctx.setTransform(dpr, 0, 0, dpr, width / 2, height / 2);
        ctx.clearRect(-width / 2, -height / 2, width, height);

        const dark = isDarkActive();
        const palettes = dark
          ? [
              { stroke: "#3b9eff", alpha: 0.20, offset: -0.42 },
              { stroke: "#79d9cd", alpha: 0.18, offset: 0.14 },
              { stroke: "#636c70", alpha: 0.26, offset: 0.52 }
            ]
          : [
              { stroke: "#0066cc", alpha: 0.16, offset: -0.42 },
              { stroke: "#096b5f", alpha: 0.18, offset: 0.14 },
              { stroke: "#718079", alpha: 0.22, offset: 0.52 }
            ];

        const half = width / 2;
        const count = width < 640 ? 18 : 28;
        const lift = height * shape.lift;

        for (const layer of palettes) {
          ctx.strokeStyle = layer.stroke;
          ctx.globalAlpha = layer.alpha;
          ctx.lineWidth = 1;
          for (let i = 0; i < count; i++) {
            const f = i / (count - 1);
            const z = f * 2 - 1;
            const y0 = z * lift * shape.spread + layer.offset * lift * 0.25;
            const c1x = -half * 0.48;
            const c1y = y0 - lift * (0.45 * shape.skew + z * 0.28);
            const c2x = half * 0.42;
            const c2y = y0 + lift * (0.55 * shape.skew - z * 0.22);
            const endY = y0 + lift * (layer.offset * 0.22 - z * 0.15);
            ctx.beginPath();
            ctx.moveTo(-half * 1.06, y0 - lift * 0.12);
            ctx.bezierCurveTo(c1x, c1y, c2x, c2y, half * 1.06, endY);
            ctx.stroke();
          }
        }
      };

      drawCurves = () => render(currentShape);

      window.morphCurvesTo = (mode) => {
        const next = MODE_CURVES[mode] || MODE_CURVES.valuation;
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

  // Click handlers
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

  // Chapter 3-step controls & single-pass scroll sequence (stops cleanly at step 2; never loops)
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

  // Smooth anchor scrolling only when user clicks in-page links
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
