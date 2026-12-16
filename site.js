(() => {
  const THEME_KEY = "color-scheme";
  const LANG_KEY = "podstrat-lang";
  const THEME_COLOR = { light: "#faf9f6", dark: "#111311" };

  const COPY = {
    "zh-CN": {
      title: "聚策 PodStrat",
      description: "聚策 PodStrat，开发 Mac 离线语音输入与文件处理工具语记（Yuji），以及美股基本面研究应用 Spontra。",
      skip: "跳到正文",
      "wordmark.label": "聚策 PodStrat 首页",
      "nav.label": "主导航",
      "nav.products": "产品",
      "nav.about": "关于",
      "nav.github": "GitHub",
      "lang.label": "语言",
      "theme.toDark": "切换到深色主题",
      "theme.toLight": "切换到浅色主题",
      "hero.line1": "把复杂的信息，",
      "hero.line2": "变成清楚的判断",
      "hero.lead": "聚策做两类工具：让表达少一些打断，让投资研究多一些依据。",
      "hero.cta": "查看产品",
      "products.heading": "产品",
      "yuji.name": "语记",
      "yuji.sub": "Yuji",
      "yuji.subLang": "en",
      "yuji.desc": "Mac 上的离线语音输入与文件处理工具。在当前应用里直接听写、中英互译与改写，也能在 Finder 中用语音处理文件。",
      "yuji.link": "访问语记官网",
      "spontra.desc": "面向个人投资者的美股基本面研究 iOS 应用。聚合 SEC 披露、业务地图、估值情景、宏观与持仓分析，配以持续跟进的 AI 研究智能体。",
      "spontra.link": "查看项目",
      "about.heading": "关于聚策",
      "about.body": "好工具不该让人多做一遍工作。语记把口述直接变成光标处的文字与本机文件结果，Spontra 把 SEC 披露、业务结构、估值假设与持仓脉络放在一起，让每一次研究判断都有据可查。",
      "footer.brand": "聚策 PodStrat",
      "footer.github": "公司 GitHub"
    },
    en: {
      title: "PodStrat",
      description: "PodStrat builds Yuji, an offline voice input and file-processing tool for Mac, and Spontra, a U.S. equity fundamental research app.",
      skip: "Skip to main content",
      "wordmark.label": "PodStrat home",
      "nav.label": "Primary",
      "nav.products": "Products",
      "nav.about": "About",
      "nav.github": "GitHub",
      "lang.label": "Language",
      "theme.toDark": "Switch to dark theme",
      "theme.toLight": "Switch to light theme",
      "hero.line1": "Turn complex information",
      "hero.line2": "into clear judgment.",
      "hero.lead": "PodStrat builds two kinds of tools: less friction when you express ideas, and clearer evidence when you research investments.",
      "hero.cta": "Explore products",
      "products.heading": "Products",
      "yuji.name": "Yuji",
      "yuji.sub": "语记",
      "yuji.subLang": "zh-CN",
      "yuji.desc": "Offline voice input and file processing for Apple Silicon Macs. Dictate, translate, and rewrite in place, or run local file tasks straight from Finder.",
      "yuji.link": "Visit Yuji",
      "spontra.desc": "U.S. equity fundamental research on iOS for individual investors. Combines SEC filings, business maps, valuation scenarios, macro and portfolio views, and a persistent AI research agent.",
      "spontra.link": "View project",
      "about.heading": "About PodStrat",
      "about.body": "Good tools shouldn't make you do the same work twice. Yuji turns speech directly into text at your cursor and local file actions on your Mac. Spontra brings SEC disclosures, business structure, valuation assumptions, and portfolio context into one place so every research judgment stays grounded in evidence.",
      "footer.brand": "PodStrat",
      "footer.github": "PodStrat on GitHub"
    }
  };

  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeColorMeta = document.getElementById("theme-color-meta");
  const descMeta = document.querySelector('meta[name="description"]');
  const wordmark = document.querySelector(".wordmark");
  const primaryNav = document.querySelector("header nav");
  const langSwitch = document.querySelector(".lang-switch");
  const yujiSub = document.getElementById("yuji-subname");
  const themeToggle = document.getElementById("theme-toggle");
  const langButtons = Array.from(document.querySelectorAll("[data-set-lang]"));
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  const getStorage = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const setStorage = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Storage may be disabled. */
    }
  };

  const removeStorage = (key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      /* Storage may be disabled. */
    }
  };

  const getStoredScheme = () => {
    const val = getStorage(THEME_KEY);
    return val === "light" || val === "dark" ? val : null;
  };

  const applyScheme = (stored) => {
    if (schemeMeta) {
      schemeMeta.content = stored ?? "light dark";
    }
    const resolved = stored ?? (media.matches ? "dark" : "light");
    if (themeColorMeta) {
      themeColorMeta.content = THEME_COLOR[resolved];
    }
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

  const applyLang = (lang) => {
    const copy = COPY[lang] || COPY["zh-CN"];
    document.documentElement.lang = lang;
    document.title = copy.title;
    if (descMeta) descMeta.content = copy.description;
    if (wordmark) wordmark.setAttribute("aria-label", copy["wordmark.label"]);
    if (primaryNav) primaryNav.setAttribute("aria-label", copy["nav.label"]);
    if (langSwitch) langSwitch.setAttribute("aria-label", copy["lang.label"]);
    if (yujiSub) {
      yujiSub.textContent = copy["yuji.sub"];
      yujiSub.lang = copy["yuji.subLang"];
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.hasOwn(copy, key)) {
        el.textContent = copy[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-lang") === lang));
    });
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

  media.addEventListener("change", () => {
    applyScheme(getStoredScheme());
  });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = normalizeLang(btn.getAttribute("data-set-lang"));
      if (!next) return;
      setStorage(LANG_KEY, next);
      applyLang(next);
      try {
        const url = new URL(location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", next === "en" ? "en" : "zh-CN");
          history.replaceState(null, "", url.toString());
        }
      } catch {
        /* Ignore URL update errors. */
      }
    });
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
})();
