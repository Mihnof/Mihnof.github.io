const COPY = {
  en: {
    nav_work: "Live product",
    nav_code: "Open source",
    nav_kit: "Starter kit",
    nav_services: "Services",
    nav_cta: "Message on Telegram",
    hero_title: "Telegram bots, Mini Apps, and live crypto market tools.",
    hero_lead:
      "I design, build, and deploy practical automation in Python and TypeScript: cross-exchange scanners, Telegram Mini Apps, scrapers, alert pipelines, and AI workflows that run reliably in production.",
    hero_cta_primary: "Discuss a project on Telegram",
    hero_cta_secondary: "View GitHub repositories",
    fact_stack_label: "Core stack",
    fact_delivery_label: "Typical prototype",
    fact_delivery_val: "Working build with tests in 1–3 days",
    fact_pay_label: "Settlement",
    widget_title: "Live feed from my production API",
    widget_loading: "Connecting to funding-radar-bot.onrender.com...",
    widget_live: "Live",
    tab_clean: "Clean spreads",
    tab_crowding: "OI crowding",
    widget_open_bot: "Open @PerpFundingRadarBot",
    widget_open_app: "Open full Mini App",
    feat_heading: "Featured production system",
    feat_sub:
      "A live commercial Telegram bot, Mini App, and public alerts channel built end-to-end with zero third-party runtime dependencies.",
    feat_desc:
      "Monitors over 2,500 perpetual futures contracts across Bybit, Bitget, OKX, and Hyperliquid in real time. Normalizes 1h, 4h, and 8h funding schedules into comparable APR using fixed-point Decimal math, flags mark-price basis traps, estimates 4-leg taker break-even hours, and tracks Open Interest crowding zones.",
    feat_p1: "Telegram Bot + embedded HTTPS Mini App served from one Render instance",
    feat_p2: "Automated 4-hour market digests posted to @PerpFundingAlerts",
    feat_p3: "Built-in Telegram Stars & on-chain crypto subscription workflow plus 7-day feedback trials",
    feat_p4: "Verified public listing on TG.app with open-source scanner core and unit tests",
    feat_btn_bot: "Launch Telegram Bot",
    feat_btn_tgapp: "Verified on TG.app",
    feat_btn_src: "Inspect source",
    repos_heading: "Public repositories & contributions",
    repos_sub: "Clean, testable code you can run locally in seconds — no bloated frameworks or broken dependencies.",
    repo_hl_desc:
      "Zero-dependency TypeScript/Node.js CLI monitor for Hyperliquid perpetual funding crowding, Open Interest depth, and squeeze zones. Supports JSON piping, watch mode, and node:test suites.",
    repo_perp_desc:
      "Open-source multi-exchange perpetual funding scanner core powering @PerpFundingRadarBot. Concurrent Bybit, Bitget, OKX, and Hyperliquid fetching with exact Decimal math and GitHub Actions CI.",
    repo_spot_desc:
      "Concurrent spot quote and cross-exchange spread monitor across Bitget, Bybit, OKX, and KuCoin with Telegram threshold alerts and an HTML snapshot dashboard.",
    repo_lead_desc:
      "Lightweight Python Telegram lead intake bot with SQLite persistence, instant admin routing, CSV export, and automated unit tests.",
    repo_bytex_desc:
      "Open-source pull requests to the .NET 10 algorithmic trading engine: built-in STOCHRSI indicator (#3943), Bitget spot sandbox adapter config (#3944), C# plugin strategy (#3945), and Ichimoku/MFI strategy (#4110).",
    view_code: "Repository",
    view_prs: "Pull requests",
    kit_heading: "Ready-to-deploy Starter Kit",
    kit_sub: "Want to launch your own monetized Telegram bot + Mini App this weekend without building boilerplate from scratch?",
    kit_name: "Telegram Bot + Mini App Starter Kit (v1.0)",
    kit_price: "$49 one-time",
    kit_desc:
      "Complete zero-dependency Python 3.11+ source archive ready to deploy on Render Free Tier in 5 minutes. Ships with a live Hyperliquid/Bybit feed you can swap for your own API or scraper in one function.",
    kit_p1: "Free (Top 3) vs PRO (Top 15 + background alerts) user gating in SQLite WAL mode",
    kit_p2: "Built-in Telegram Stars instant checkout + EVM / Solana TX payment verification & /grant admin flow",
    kit_p3: "Embedded mobile-first HTTPS Mini App (/app), CORS JSON API (/api/data), and catalog-ready /privacy page",
    kit_p4: "One-time 7-day PRO feedback trial funnel + automated unit test suite & Render Blueprint",
    kit_btn_buy: "Get Starter Kit ($49 USDT / Stars)",
    kit_btn_demo: "Preview live Mini App",
    kit_files_title: "Included in the archive (8 files)",
    kf_bot: "Bot engine, Stars/crypto PRO & web server",
    kf_app: "Dark mobile Telegram WebApp & Privacy page",
    kf_feed: "Pluggable live Hyperliquid + Bybit data feed",
    kf_store: "SQLite WAL storage for users & TX claims",
    kf_test: "Unit tests covering bot, payments & HTTP API",
    kf_render: "1-click Render Free Tier cloud config",
    kf_readme: "5-minute deploy + @BotFather setup guide",
    srv_heading: "What you can hire me to build",
    srv_sub: "Fixed-scope tasks or ongoing tool development. Direct communication, clear milestones, and clean handoff.",
    srv1_title: "Telegram bots & Mini Apps",
    srv1_desc:
      "Lead capture funnels, paid subscription bots with Telegram Stars or crypto verification, interactive WebApps, admin notifications, and scheduled channel autoposting.",
    srv2_title: "Crypto scanners & data feeds",
    srv2_desc:
      "Read-only exchange monitors across CEX & DEX APIs (Bybit, Bitget, OKX, Hyperliquid), Open Interest and funding trackers, price alert engines, and custom dashboards.",
    srv3_title: "Scrapers & AI automations",
    srv3_desc:
      "Automated web and Telegram monitoring, LLM content and triage workflows, Google Sheets / SQLite / Postgres pipelines, and reliable background workers.",
    cta_title: "Have a bot, scanner, or automation in mind?",
    cta_desc: "Send a short description of your task on Telegram. I usually reply quickly with an honest scope estimate and timeline.",
    cta_btn: "Write to @MihnofDev",
    meta_loaded: (n, ex) => `${n} live perp contracts across ${ex.join(", ")}`,
    meta_offline: "Live API is waking up on Render — open the Mini App directly below.",
  },
  ru: {
    nav_work: "Живой продукт",
    nav_code: "Код на GitHub",
    nav_kit: "Готовый кит",
    nav_services: "Услуги",
    nav_cta: "Написать в Telegram",
    hero_title: "Telegram-боты, Mini Apps и живые крипто-сканеры.",
    hero_lead:
      "Разрабатываю и запускаю прикладные инструменты на Python и TypeScript: мультибиржевые сканеры, Telegram Mini Apps, парсеры, системы алертов и ИИ-автоматизации под реальные задачи.",
    hero_cta_primary: "Обсудить задачу в Telegram",
    hero_cta_secondary: "Открыть GitHub",
    fact_stack_label: "Основной стек",
    fact_delivery_label: "Первый прототип",
    fact_delivery_val: "Рабочий билд с тестами за 1–3 дня",
    fact_pay_label: "Оплата",
    widget_title: "Живые данные с моего API",
    widget_loading: "Подключаюсь к funding-radar-bot.onrender.com...",
    widget_live: "Онлайн",
    tab_clean: "Чистые спреды",
    tab_crowding: "Перегрев OI",
    widget_open_bot: "Открыть @PerpFundingRadarBot",
    widget_open_app: "Открыть Mini App целиком",
    feat_heading: "Главный живой проект",
    feat_sub:
      "Коммерческий Telegram-бот, встроенное Mini App и публичный канал алертов, собранные с нуля без тяжёлых зависимостей.",
    feat_desc:
      "Сканирует больше 2 500 бессрочных контрактов на Bybit, Bitget, OKX и Hyperliquid в реальном времени. Приводит разные интервалы фандинга (1ч, 4ч, 8ч) к единому APR через точную Decimal-математику, отсекает ценовые ловушки по базису, считает часы окупаемости комиссий и ловит зоны перегруза Open Interest.",
    feat_p1: "Telegram-бот и HTTPS Mini App работают с одного сервера Render",
    feat_p2: "Автоматические дайджесты каждые 4 часа в канале @PerpFundingAlerts",
    feat_p3: "Встроенная оплата PRO через Telegram Stars и крипту + 7 дней триала за отзыв",
    feat_p4: "Верифицированная карточка в каталоге TG.app, открытое ядро сканера и автотесты",
    feat_btn_bot: "Запустить бота",
    feat_btn_tgapp: "Карточка на TG.app",
    feat_btn_src: "Смотреть код",
    repos_heading: "Открытые репозитории и вклад в OSS",
    repos_sub: "Чистый код с тестами, который запускается локально за пару секунд без раздутых фреймворков.",
    repo_hl_desc:
      "Лёгкий CLI-монитор на TypeScript/Node.js для перегруженности фандинга и Open Interest на Hyperliquid. Поддерживает JSON-вывод для пайплайнов, режим --watch и тесты на node:test.",
    repo_perp_desc:
      "Открытое ядро мультибиржевого сканера фандинга из @PerpFundingRadarBot: параллельный опрос Bybit, Bitget, OKX и Hyperliquid, Decimal-математика и GitHub Actions CI.",
    repo_spot_desc:
      "Параллельный монитор спотовых спредов по Bitget, Bybit, OKX и KuCoin с Telegram-алертами и HTML-дашбордом.",
    repo_lead_desc:
      "Лёгкий Telegram-бот приёма заявок на Python с хранением в SQLite, мгновенными алертами админу, экспортом в CSV и юнит-тестами.",
    repo_bytex_desc:
      "Принятые и открытые PR в .NET 10 алготрейдинг-движок BYTEX: индикатор STOCHRSI (#3943), конфиг Bitget (#3944), C#-стратегия (#3945) и стратегия Ichimoku/MFI (#4110).",
    view_code: "Репозиторий",
    view_prs: "Pull requests",
    kit_heading: "Готовый шаблон под ключ",
    kit_sub: "Хотите запустить своего Telegram-бота с Mini App и монетизацией за один вечер без сборки базы с нуля?",
    kit_name: "Telegram Bot + Mini App Starter Kit (v1.0)",
    kit_price: "$49 разово",
    kit_desc:
      "Чистый архив исходного кода на Python 3.11+ без сторонних зависимостей — деплоится на бесплатный Render за 5 минут. Внутри уже работает живой фид Hyperliquid/Bybit, который заменяется на ваш API или парсер в одной функции.",
    kit_p1: "Разделение Free (Топ-3) и PRO (Топ-15 + фоновые алерты) на SQLite WAL",
    kit_p2: "Готовый приём Telegram Stars + проверка крипто-оплат EVM/Solana и админ-команда /grant",
    kit_p3: "Встроенное мобильное HTTPS Mini App (/app), JSON API с CORS (/api/data) и страница /privacy для каталогов",
    kit_p4: "Воронка «7 дней PRO за отзыв», автотесты и конфиг render.yaml для бесплатного хостинга",
    kit_btn_buy: "Купить Starter Kit ($49 USDT / Stars)",
    kit_btn_demo: "Посмотреть живое Mini App",
    kit_files_title: "Внутри архива (8 файлов)",
    kf_bot: "Движок бота, оплата Stars/криптой и веб-сервер",
    kf_app: "Тёмное мобильное Mini App и страница Privacy",
    kf_feed: "Подключаемый живой фид Hyperliquid + Bybit",
    kf_store: "База SQLite WAL под юзеров и заявки на оплату",
    kf_test: "Юнит-тесты бота, оплат и HTTP API",
    kf_render: "Конфиг деплоя на бесплатный Render",
    kf_readme: "Гайд запуска за 5 минут + настройка @BotFather",
    srv_heading: "Какие задачи беру в работу",
    srv_sub: "Разовые проекты или доработка инструментов. Прямая связь, понятные этапы и аккуратная передача кода.",
    srv1_title: "Telegram-боты и Mini Apps",
    srv1_desc:
      "Воронки сбора заявок, боты с подписками (Telegram Stars или крипта), интерактивные WebApp, уведомления админу и автопостинг в каналы.",
    srv2_title: "Крипто-сканеры и трекеры",
    srv2_desc:
      "Read-only мониторы по API бирж и DEX (Bybit, Bitget, OKX, Hyperliquid), трекеры фандинга и Open Interest, алерты по условиям и дашборды.",
    srv3_title: "Парсеры и ИИ-автоматизация",
    srv3_desc:
      "Автоматический мониторинг сайтов и Telegram, связки с LLM для обработки заявок и контента, интеграции с Google Sheets, SQLite и Postgres.",
    cta_title: "Нужен бот, сканер или автоматизация?",
    cta_desc: "Напишите коротко суть задачи в Telegram — быстро оценю сроки, формат работы и предложу рабочее решение.",
    cta_btn: "Написать @MihnofDev",
    meta_loaded: (n, ex) => `${n} живых контрактов: ${ex.join(", ")}`,
    meta_offline: "API на Render просыпается — можно открыть Mini App напрямую по ссылке ниже.",
  },
};

let currentLang = localStorage.getItem("mihnof_lang") === "ru" ? "ru" : "en";
let currentTab = "clean";
let marketData = null;
let marketFailed = false;

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem("mihnof_lang", lang);
  document.documentElement.lang = lang;
  const dict = COPY[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] && typeof dict[key] === "string") {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  renderMarket();
}

function renderMarket() {
  const listEl = document.getElementById("widget-list");
  const metaEl = document.getElementById("widget-meta");
  const dict = COPY[currentLang];
  if (!marketData) {
    if (marketFailed) {
      metaEl.textContent = dict.meta_offline;
      listEl.innerHTML = `<div class="widget-error">${dict.meta_offline}</div>`;
    }
    return;
  }
  const exchanges = marketData.exchanges && marketData.exchanges.length
    ? marketData.exchanges
    : ["Bybit", "Bitget", "OKX", "Hyperliquid"];
  metaEl.textContent = dict.meta_loaded(marketData.total_quotes || 0, exchanges);

  if (currentTab === "clean") {
    const rows = (marketData.clean || []).slice(0, 5);
    if (!rows.length) {
      listEl.innerHTML = `<div class="widget-error">${dict.meta_offline}</div>`;
      return;
    }
    listEl.innerHTML = rows
      .map(
        (s) => `
      <div class="wrow">
        <div class="wrow-left">
          <div class="wrow-coin">
            <span>${escapeHtml(s.base)}</span>
            <span class="tag-pill">CLEAN</span>
          </div>
          <div class="wrow-meta">Long ${escapeHtml(s.long_ex)} / Short ${escapeHtml(s.short_ex)} · Basis ${s.basis >= 0 ? "+" : ""}${Number(s.basis).toFixed(2)}% · BE ${s.be_h !== null ? s.be_h + "h" : "n/a"}</div>
        </div>
        <div class="wrow-apr">+${Number(s.apr).toFixed(1)}% APR</div>
      </div>`,
      )
      .join("");
    return;
  }

  const whales = (marketData.whales || []).slice(0, 5);
  if (!whales.length) {
    listEl.innerHTML = `<div class="widget-error">${dict.meta_offline}</div>`;
    return;
  }
  listEl.innerHTML = whales
    .map(
      (w) => `
    <div class="wrow">
      <div class="wrow-left">
        <div class="wrow-coin">
          <span>${escapeHtml(w.base)}</span>
          <span class="tag-pill ${w.crowd === "SHORT" ? "short" : ""}">${escapeHtml(w.crowd)} CROWD</span>
        </div>
        <div class="wrow-meta">${escapeHtml(w.ex || "Hyperliquid")} · OI $${w.oi_m}M · 24h Vol $${w.vol_m}M · 24h ${w.chg24 >= 0 ? "+" : ""}${Number(w.chg24).toFixed(1)}%</div>
      </div>
      <div class="wrow-apr ${w.apr < 0 ? "neg" : ""}">${w.apr >= 0 ? "+" : ""}${Number(w.apr).toFixed(1)}% APR</div>
    </div>`,
    )
    .join("");
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

async function fetchLiveMarket() {
  try {
    const res = await fetch("https://funding-radar-bot.onrender.com/api/data", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    marketData = await res.json();
    marketFailed = false;
    renderMarket();
  } catch {
    marketFailed = true;
    renderMarket();
  }
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang")));
});

document.querySelectorAll(".wtab").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentTab = btn.getAttribute("data-tab");
    document.querySelectorAll(".wtab").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderMarket();
  });
});

applyLang(currentLang);
fetchLiveMarket();
