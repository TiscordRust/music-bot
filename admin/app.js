/* Standalone Tiscord Music Bot Admin Console — strict CSP safe (zero innerHTML) */
(() => {
  "use strict";

  const TOKEN_KEY = "tiscord.musicbot.token";
  const LANG_KEY = "tiscord.musicbot.lang";
  const AUTOREFRESH_KEY = "tiscord.musicbot.autorefresh";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const I18N = {
    en: {
      appTitle: "Tiscord Music Bot",
      consoleTag: "Music",
      signInTitle: "Sign in to Music Bot Console",
      signInSub: "Enter MUSIC_BOT_ADMIN_PASSWORD to manage this standalone bot node.",
      passwordPlaceholder: "Admin password",
      signInBtn: "Sign In",
      signingIn: "Signing in…",
      logOut: "Log Out",
      refresh: "Refresh",
      autoRefreshOn: "Live: 10s",
      autoRefreshOff: "Live: Off",
      navMain: "Monitor",
      navConfig: "Configuration",
      navTools: "Tools",
      tabOverview: "Overview",
      tabGuilds: "Guilds & Player",
      tabNetwork: "Network & Sidecar",
      tabCookies: "YouTube Cookies",
      tabProviders: "Providers & Cache",
      tabDiagnostics: "Diagnostics",
      kpiBridge: "Tiscord Bridge",
      kpiCookies: "Cookie Pool",
      kpiProxy: "Outbound Proxy",
      kpiCache: "Audio Cache",
      connected: "Connected",
      offline: "Offline",
      reconnecting: "Reconnecting",
      unconfigured: "Unconfigured",
      active: "Active",
      direct: "Direct",
      noProxy: "Direct connection",
      ready: "Ready",
      auth: "Authenticated",
      basic: "Basic",
      none: "Empty",
      bridgeCardTitle: "Tiscord Server Bridge",
      bridgeCardSub: "Outbound WebSocket connection authenticated with your Bot Token (zero open inbound ports).",
      quickActionsTitle: "Quick Actions",
      quickActionsSub: "Run live health checks or copy a redacted diagnostic snapshot for bug reports.",
      testProxy: "Test Connectivity",
      testSidecar: "Test Sidecar",
      refreshSc: "Refresh SoundCloud ID",
      copyDiag: "Copy Diagnostics JSON",
      diagCopied: "Diagnostics JSON copied to clipboard.",
      copyFailed: "Could not copy to clipboard.",
      uptime: "Uptime",
      linkedPlayers: "Linked servers",
      retries: "Retries",
      guildsTitle: "Active Guilds",
      guildsSub: "Servers with stored queues or settings on this bot node. Select a server to inspect or control playback.",
      noGuilds: "No guilds have used this music bot yet.",
      noGuildsHint: "Link this bot in a Tiscord server and queue a track to see live playback state here.",
      inspect: "Inspect",
      playing: "Playing",
      pausedIdle: "Paused / Idle",
      nowPlaying: "Now Playing",
      nothingPlaying: "Nothing is currently playing",
      play: "Play",
      pause: "Pause",
      skip: "Skip",
      stop: "Stop",
      shuffle: "Shuffle",
      clearQueue: "Clear Queue",
      volume: "Volume",
      repeat: "Repeat",
      queueMode: "Queue Mode",
      queueTitle: "Queue",
      queueEmpty: "The queue is empty.",
      playlistsTitle: "Saved Playlists",
      noPlaylists: "No saved playlists in this guild.",
      proxyCardTitle: "Outbound Proxy (HTTP / HTTPS / SOCKS5)",
      proxyCardSub: "Route YouTube, YT Music, SoundCloud, Spotify, and audio downloads through a proxy on filtered networks.",
      saveProxy: "Save Proxy",
      clearProxy: "Clear Proxy",
      proxySaved: "Proxy saved and applied live.",
      proxyCleared: "Proxy cleared.",
      sidecarCardTitle: "Optional yt-dlp + bgutil PO-Token Sidecar",
      sidecarCardSub: "Enables native YouTube / YT Music extraction with PO Tokens and JS deciphering (docker compose --profile youtube up -d).",
      saveSidecar: "Save Sidecar",
      clearToken: "Clear Token",
      disableSidecar: "Disable Sidecar",
      sidecarSaved: "Sidecar configuration saved.",
      sidecarDisabled: "Sidecar disabled.",
      sidecarTokenCleared: "Sidecar bearer token cleared.",
      configured: "Configured",
      disabled: "Disabled",
      tokenSet: "Bearer Token Set",
      noToken: "No Token",
      cookiesCardTitle: "YouTube / YT Music Cookie Failover Pool",
      cookiesCardSub: "Up to 20 ordered cookies. Automatically fails over on bot-check, LOGIN_REQUIRED, or HTTP 401/403/429. Raw secrets are never returned.",
      resetAllHealth: "Reset All Health",
      clearAllCookies: "Clear All Cookies",
      addCookieBtn: "Add Cookie to Pool",
      uploadCookieBtn: "Upload cookies.txt",
      dropHint: "Drop a Netscape cookies.txt file here or pick a file to upload.",
      cookieAdded: "Cookie added to failover pool.",
      cookieUploaded: "Cookie file uploaded to pool.",
      cookieHealthReset: "Cookie health reset.",
      allCookieHealthReset: "All cookie health counters reset.",
      noCookies: "No YouTube cookies configured yet.",
      noCookiesHint: "Add a cookie header or upload a Netscape cookies.txt file for authenticated YouTube playback.",
      cacheCardTitle: "Disk Audio Cache",
      cacheCardSub: "Bounded LRU cache storing downloaded tracks for instant seeking and Range/206 streaming.",
      purgeCache: "Purge Cache",
      saveProviders: "Save Providers & Limits",
      providersCardTitle: "External Providers & Fallbacks",
      providersCardSub: "Optional Spotify API credentials, SoundCloud client_id override, and Invidious/Piped fallback URLs.",
      clearSecret: "Clear Secret",
      providersSaved: "Provider settings updated.",
      secretCleared: "Spotify client secret cleared.",
      scRefreshed: "SoundCloud client_id refreshed.",
      resolveCardTitle: "Resolve & Search Tester",
      resolveCardSub: "Test URL extraction or search resolution across YouTube, YT Music, SoundCloud, and Spotify.",
      runResolve: "Test Resolve",
      running: "Running…",
      debugCardTitle: "YouTube Debug Matrix",
      debugCardSub: "Probes every cookie (plus anonymous), every InnerTube client profile, Watch HTML, fallbacks, and SoundCloud matching — including end-of-file Tail probe.",
      runDebug: "Run YouTube Debug",
      playableFound: "Playable Path Found",
      blocked: "Blocked",
      diagnosisTitle: "Diagnosis",
      matrixTitle: "Client & Cookie Matrix",
      fallbacksTitle: "Fallback Instances",
      scFallbackTitle: "SoundCloud Fallback Matches",
      cancel: "Cancel",
      confirm: "Confirm",
      confirmPurgeTitle: "Purge audio cache?",
      confirmPurgeMsg: "This deletes all cached audio files on disk. Active tracks will be re-downloaded on demand.",
      confirmClearCookiesTitle: "Remove all cookies?",
      confirmClearCookiesMsg: "This removes every cookie from the failover pool immediately.",
      confirmClearQueueTitle: "Clear guild queue?",
      confirmClearQueueMsg: "This stops playback and removes every queued track in this server.",
      confirmDisableSidecarTitle: "Disable yt-dlp sidecar?",
      confirmDisableSidecarMsg: "This clears the sidecar URL and token. YouTube resolution will fall back to native InnerTube/SoundCloud.",
      confirmClearProxyTitle: "Clear outbound proxy?",
      confirmClearProxyMsg: "All outbound media requests will immediately switch back to direct connections.",
      backToGuilds: "All Guilds",
      colGuild: "Guild ID",
      colState: "State",
      colQueue: "Queue",
      colMode: "Mode / Repeat",
      colNowPlaying: "Now Playing",
      colActions: "Actions",
      colPriority: "Priority",
      colLabel: "Label",
      colHealth: "Health",
      colAuth: "Auth",
      colStats: "Stats",
      colPlatform: "Platform",
      colStatus: "Status",
      colLatency: "Latency",
      colTitle: "Title",
      colArtist: "Artist",
      colDuration: "Duration",
      colSource: "Source",
      colRequester: "Requested By",
      healthy: "Healthy",
      untested: "Untested",
      cooldown: "Cooldown",
      primary: "Primary",
      backup: "Backup",
      reset: "Reset",
      remove: "Remove",
      version: "Version",
    },
    fa: {
      appTitle: "ربات موزیک Tiscord",
      consoleTag: "موزیک",
      signInTitle: "ورود به پنل مدیریت ربات موزیک",
      signInSub: "برای مدیریت این نود مستقل، رمز MUSIC_BOT_ADMIN_PASSWORD را وارد کنید.",
      passwordPlaceholder: "رمز مدیریت",
      signInBtn: "ورود",
      signingIn: "در حال ورود…",
      logOut: "خروج",
      refresh: "بروزرسانی",
      autoRefreshOn: "زنده: ۱۰ ثانیه",
      autoRefreshOff: "زنده: خاموش",
      navMain: "پایش",
      navConfig: "پیکربندی",
      navTools: "ابزارها",
      tabOverview: "نمای کلی",
      tabGuilds: "سرورها و پخش‌کننده",
      tabNetwork: "شبکه و سایدکار",
      tabCookies: "کوکی‌های یوتوب",
      tabProviders: "سرویس‌ها و کش",
      tabDiagnostics: "عیب‌یابی و تست",
      kpiBridge: "اتصال به Tiscord",
      kpiCookies: "استخر کوکی",
      kpiProxy: "پروکسی خروجی",
      kpiCache: "کش صوتی",
      connected: "متصل",
      offline: "آفلاین",
      reconnecting: "در حال اتصال مجدد",
      unconfigured: "تنظیم نشده",
      active: "فعال",
      direct: "مستقیم",
      noProxy: "اتصال مستقیم",
      ready: "آماده",
      auth: "احراز هویت شده",
      basic: "پایه",
      none: "خالی",
      bridgeCardTitle: "پل ارتباطی سرور Tiscord",
      bridgeCardSub: "اتصال WebSocket خروجی با Bot Token (بدون نیاز به باز کردن پورت ورودی روی سرور ربات).",
      quickActionsTitle: "عملیات سریع",
      quickActionsSub: "تست سریع سلامت سرویس‌ها یا کپی گزارش عیب‌یابی بدون اطلاعات محرمانه.",
      testProxy: "تست اتصال پلتفرم‌ها",
      testSidecar: "تست سایدکار",
      refreshSc: "نوسازی SoundCloud ID",
      copyDiag: "کپی JSON عیب‌یابی",
      diagCopied: "گزارش عیب‌یابی در کلیپ‌بورد کپی شد.",
      copyFailed: "کپی در کلیپ‌بورد انجام نشد.",
      uptime: "مدت اتصال",
      linkedPlayers: "سرورهای متصل",
      retries: "تلاش مجدد",
      guildsTitle: "سرورهای فعال",
      guildsSub: "سرورهایی که صف یا تنظیمات فعال روی این نود دارند. برای مشاهده و کنترل پخش انتخاب کنید.",
      noGuilds: "هنوز هیچ سروری از این ربات موزیک استفاده نکرده است.",
      noGuildsHint: "ربات را در سرور Tiscord لینک کنید و یک آهنگ پخش کنید تا وضعیت زنده اینجا نمایش داده شود.",
      inspect: "مشاهده",
      playing: "در حال پخش",
      pausedIdle: "متوقف / آماده",
      nowPlaying: "در حال پخش",
      nothingPlaying: "در حال حاضر آهنگی پخش نمی‌شود",
      play: "پخش",
      pause: "مکث",
      skip: "بعدی",
      stop: "توقف",
      shuffle: "بُر زدن",
      clearQueue: "پاک کردن صف",
      volume: "صدا",
      repeat: "تکرار",
      queueMode: "حالت صف",
      queueTitle: "صف پخش",
      queueEmpty: "صف پخش خالی است.",
      playlistsTitle: "پلی‌لیست‌های ذخیره‌شده",
      noPlaylists: "پلی‌لیستی در این سرور ذخیره نشده است.",
      proxyCardTitle: "پروکسی خروجی (HTTP / HTTPS / SOCKS5)",
      proxyCardSub: "عبور درخواست‌های YouTube، YT Music، SoundCloud، Spotify و دانلود صوت از طریق پروکسی.",
      saveProxy: "ذخیره پروکسی",
      clearProxy: "حذف پروکسی",
      proxySaved: "پروکسی ذخیره و به‌صورت زنده اعمال شد.",
      proxyCleared: "پروکسی حذف شد.",
      sidecarCardTitle: "سایدکار اختیاری yt-dlp + bgutil",
      sidecarCardSub: "استخراج کامل از یوتوب با PO-Token و دیکد JS (با docker compose --profile youtube up -d).",
      saveSidecar: "ذخیره سایدکار",
      clearToken: "حذف توکن",
      disableSidecar: "غیرفعال‌سازی",
      sidecarSaved: "تنظیمات سایدکار ذخیره شد.",
      sidecarDisabled: "سایدکار غیرفعال شد.",
      sidecarTokenCleared: "توکن سایدکار حذف شد.",
      configured: "پیکربندی شده",
      disabled: "غیرفعال",
      tokenSet: "توکن تنظیم شده",
      noToken: "بدون توکن",
      cookiesCardTitle: "استخر کوکی یوتوب (Failover Pool)",
      cookiesCardSub: "تا ۲۰ کوکی با اولویت‌بندی و جابه‌جایی خودکار هنگام خطای ربات یا 401/403/429. مقادیر کوکی هرگز برگردانده نمی‌شوند.",
      resetAllHealth: "ریست سلامت همه",
      clearAllCookies: "حذف همه کوکی‌ها",
      addCookieBtn: "افزودن کوکی به استخر",
      uploadCookieBtn: "آپلود cookies.txt",
      dropHint: "فایل Netscape cookies.txt را اینجا بکشید یا انتخاب کنید.",
      cookieAdded: "کوکی به استخر اضافه شد.",
      cookieUploaded: "فایل کوکی با موفقیت آپلود شد.",
      cookieHealthReset: "وضعیت سلامت کوکی ریست شد.",
      allCookieHealthReset: "سلامت همه کوکی‌ها ریست شد.",
      noCookies: "هنوز کوکی یوتوبی ثبت نشده است.",
      noCookiesHint: "برای پخش پایدار از یوتوب، هدر Cookie یا فایل cookies.txt را اضافه کنید.",
      cacheCardTitle: "کش صوتی دیسک",
      cacheCardSub: "کش LRU محدود برای پخش فوری و پشتیبانی از Range/206.",
      purgeCache: "پاک‌سازی کامل کش",
      saveProviders: "ذخیره تنظیمات سرویس‌ها",
      providersCardTitle: "سرویس‌های جانبی و Fallback",
      providersCardSub: "اعتبارنامه اختیاری Spotify، مقدار جایگزین SoundCloud client_id و آدرس‌های Invidious/Piped.",
      clearSecret: "حذف Secret",
      providersSaved: "تنظیمات سرویس‌ها بروزرسانی شد.",
      secretCleared: "Spotify Client Secret حذف شد.",
      scRefreshed: "SoundCloud client_id نوسازی شد.",
      resolveCardTitle: "تست جست‌وجو و استخراج لینک",
      resolveCardSub: "تست استخراج لینک یا جست‌وجو در YouTube، YT Music، SoundCloud و Spotify.",
      runResolve: "اجرای تست",
      running: "در حال اجرا…",
      debugCardTitle: "ماتریس دیباگ یوتوب",
      debugCardSub: "بررسی تک‌تک کوکی‌ها، کلاینت‌های InnerTube، Watch HTML، Fallbackها و تطبیق SoundCloud به همراه تست Tail.",
      runDebug: "اجرای دیباگ یوتوب",
      playableFound: "مسیر قابل پخش پیدا شد",
      blocked: "مسدود شده",
      diagnosisTitle: "تحلیل و تشخیص",
      matrixTitle: "ماتریس کلاینت و کوکی",
      fallbacksTitle: "سرورهای Fallback",
      scFallbackTitle: "نتایج جایگزین SoundCloud",
      cancel: "انصراف",
      confirm: "تأیید",
      confirmPurgeTitle: "پاک‌سازی کامل کش صوتی؟",
      confirmPurgeMsg: "تمام فایل‌های صوتی کش‌شده روی دیسک حذف می‌شوند و در صورت نیاز دوباره دانلود خواهند شد.",
      confirmClearCookiesTitle: "حذف تمام کوکی‌ها؟",
      confirmClearCookiesMsg: "تمام کوکی‌های موجود در استخر بلافاصله حذف می‌شوند.",
      confirmClearQueueTitle: "پاک کردن صف سرور؟",
      confirmClearQueueMsg: "پخش متوقف می‌شود و تمام آهنگ‌های صف این سرور حذف می‌شوند.",
      confirmDisableSidecarTitle: "غیرفعال‌سازی سایدکار yt-dlp؟",
      confirmDisableSidecarMsg: "آدرس و توکن سایدکار حذف می‌شود و یوتوب به مسیر بومی InnerTube/SoundCloud برمی‌گردد.",
      confirmClearProxyTitle: "حذف پروکسی خروجی؟",
      confirmClearProxyMsg: "تمام درخواست‌های خروجی بلافاصله به حالت اتصال مستقیم برمی‌گردند.",
      backToGuilds: "همه سرورها",
      colGuild: "شناسه سرور",
      colState: "وضعیت",
      colQueue: "صف",
      colMode: "حالت / تکرار",
      colNowPlaying: "در حال پخش",
      colActions: "عملیات",
      colPriority: "اولویت",
      colLabel: "برچسب",
      colHealth: "سلامت",
      colAuth: "احراز",
      colStats: "آمار",
      colPlatform: "پلتفرم",
      colStatus: "وضعیت",
      colLatency: "تأخیر",
      colTitle: "عنوان",
      colArtist: "هنرمند",
      colDuration: "مدت",
      colSource: "منبع",
      colRequester: "درخواست‌کننده",
      healthy: "سالم",
      untested: "تست نشده",
      cooldown: "کول‌داون",
      primary: "اصلی",
      backup: "پشتیبان",
      reset: "ریست",
      remove: "حذف",
      version: "نسخه",
    },
  };

  let token = sessionStorage.getItem(TOKEN_KEY) || "";
  let lang = localStorage.getItem(LANG_KEY) === "fa" ? "fa" : "en";
  let autoRefresh = localStorage.getItem(AUTOREFRESH_KEY) !== "0";
  let activeTab = "overview";
  let selectedGuildId = null;
  let lastOverview = null;
  let lastGuildState = null;
  let refreshTimer = null;
  let noticeTimer = null;

  const root = document.getElementById("app");
  let noticeEl = null;

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.title = t("appTitle");
  }

  function el(tag, text, cls) {
    const n = document.createElement(tag);
    if (text !== null && text !== undefined) n.textContent = String(text);
    if (cls) n.className = cls;
    return n;
  }

  function svgIcon(paths) {
    const s = document.createElementNS(SVG_NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    for (const d of paths) {
      const p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", d);
      s.append(p);
    }
    return s;
  }

  const ICONS = {
    music: ["M9 18V5l12-2v13", "M6 18a3 3 0 1 0 3 3 3 3 0 0 0-3-3z", "M18 16a3 3 0 1 0 3 3 3 3 0 0 0-3-3z"],
    overview: ["M3 13h8V3H3z", "M13 21h8v-6h-8z", "M13 3h8v8h-8z", "M3 17h8v4H3z"],
    guilds: ["M4 6h16", "M4 12h16", "M4 18h10", "M18 15l4 3-4 3z"],
    network: ["M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z", "M2 12h20", "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"],
    cookies: ["M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5", "M8.5 8.5v.01", "M16 15.5v.01", "M12 12v.01", "M11 17v.01", "M7 14v.01"],
    providers: ["M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"],
    diagnostics: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  };

  function pill(text, kind) {
    return el("span", text, "badge" + (kind ? " " + kind : ""));
  }

  function card(title, sub, actions) {
    const c = el("article", null, "card");
    if (title || sub || actions) {
      const head = el("div", null, "card-head");
      const left = el("div", null, "card-head-left");
      if (title) left.append(el("h3", title));
      if (sub) left.append(el("p", sub, "muted"));
      head.append(left);
      if (actions) {
        const right = el("div", null, "card-head-actions");
        for (const a of actions) right.append(a);
        head.append(right);
      }
      c.append(head);
    }
    return c;
  }

  function fmtBytes(b) {
    const n = Number(b || 0);
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    if (n < 1024 * 1024 * 1024) return (n / (1024 * 1024)).toFixed(1) + " MB";
    return (n / (1024 * 1024 * 1024)).toFixed(2) + " GB";
  }

  function fmtDur(ms) {
    const total = Math.max(0, Math.floor(Number(ms || 0) / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return h + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    return m + ":" + String(s).padStart(2, "0");
  }

  function fmtUptime(sinceUnix) {
    if (!sinceUnix) return "—";
    const secs = Math.max(0, Math.floor(Date.now() / 1000) - Number(sinceUnix));
    const d = Math.floor(secs / 86400);
    const h = Math.floor((secs % 86400) / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (d > 0) return d + "d " + h + "h " + m + "m";
    if (h > 0) return h + "h " + m + "m";
    if (m > 0) return m + "m " + s + "s";
    return s + "s";
  }

  function ensureNotice() {
    if (!noticeEl || !document.body.contains(noticeEl)) {
      noticeEl = el("div", "", "");
      noticeEl.id = "notice";
      noticeEl.setAttribute("role", "status");
      noticeEl.setAttribute("aria-live", "polite");
      noticeEl.hidden = true;
      document.body.append(noticeEl);
    }
    return noticeEl;
  }

  function notice(msg, isErr) {
    const n = ensureNotice();
    n.textContent = msg;
    n.className = isErr ? "err" : "";
    n.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { n.hidden = true; }, 5500);
  }

  function confirmDialog(title, message, confirmLabel, isDanger) {
    return new Promise(resolve => {
      const backdrop = el("div", null, "modal-backdrop");
      const box = el("div", null, "modal-card");
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.append(el("h3", title), el("p", message, "muted"));
      const acts = el("div", null, "modal-actions");
      const cancelBtn = el("button", t("cancel"), "secondary");
      cancelBtn.type = "button";
      const okBtn = el("button", confirmLabel || t("confirm"), isDanger ? "danger" : "");
      okBtn.type = "button";
      const close = val => {
        window.removeEventListener("keydown", onKey);
        backdrop.remove();
        resolve(val);
      };
      const onKey = e => {
        if (e.key === "Escape") close(false);
      };
      window.addEventListener("keydown", onKey);
      backdrop.onclick = e => { if (e.target === backdrop) close(false); };
      cancelBtn.onclick = () => close(false);
      okBtn.onclick = () => close(true);
      acts.append(cancelBtn, okBtn);
      box.append(acts);
      backdrop.append(box);
      document.body.append(backdrop);
      okBtn.focus();
    });
  }

  async function api(path, method = "GET", body) {
    const headers = {};
    if (token) headers["Authorization"] = "Bearer " + token;
    const opts = { method, headers };
    if (body instanceof FormData) {
      opts.body = body;
    } else if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
    const resp = await fetch("/api/admin/" + path, opts);
    if (resp.status === 401) {
      token = "";
      sessionStorage.removeItem(TOKEN_KEY);
      stopAutoRefresh();
      renderLogin();
      throw new Error("Authentication required");
    }
    if (resp.status === 204) return null;
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(data.error || ("HTTP " + resp.status));
    return data;
  }

  async function run(fn, btn) {
    const origText = btn ? btn.textContent : null;
    if (btn) {
      btn.disabled = true;
      btn.textContent = t("running");
    }
    try {
      await fn();
    } catch (e) {
      notice(e.message || String(e), true);
    } finally {
      if (btn && document.body.contains(btn)) {
        btn.disabled = false;
        btn.textContent = origText;
      }
    }
  }

  function makeTable(parent, headers, rows, onRowClick) {
    const wrap = el("div", null, "table-wrap");
    const tbl = el("table");
    const thead = el("thead");
    const hr = el("tr");
    for (const h of headers) hr.append(el("th", h));
    thead.append(hr);
    tbl.append(thead);
    const tb = el("tbody");
    for (const row of rows) {
      const cells = Array.isArray(row) ? row : row.cells;
      const tr = el("tr");
      if (!Array.isArray(row) && row.selected) tr.className = "selected";
      if (onRowClick && !Array.isArray(row) && row.key !== undefined) {
        tr.onclick = e => {
          if (e.target.closest("button")) return;
          onRowClick(row.key);
        };
      }
      for (const cell of cells) {
        const td = el("td");
        if (cell instanceof Node) td.append(cell);
        else td.textContent = cell === null || cell === undefined || cell === "" ? "—" : String(cell);
        tr.append(td);
      }
      tb.append(tr);
    }
    tbl.append(tb);
    wrap.append(tbl);
    parent.append(wrap);
  }

  function makeMeter(label, rightText, ratio, kind) {
    const pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));
    const m = el("div", null, "meter");
    const top = el("div", null, "meter-top");
    top.append(el("span", label, "muted"), el("span", rightText, "mono"));
    const track = el("div", null, "meter-track");
    const fill = el("div", null, "meter-fill" + (kind ? " " + kind : ""));
    fill.style.width = pct + "%";
    track.append(fill);
    m.append(top, track);
    return m;
  }

  function makeBrand() {
    const b = el("div", null, "brand");
    const mark = el("span", null, "brand-mark");
    mark.append(svgIcon(ICONS.music));
    b.append(mark, el("span", t("appTitle")));
    return b;
  }

  function makeLangBtn() {
    const b = el("button", lang === "en" ? "فارسی" : "English", "secondary btn-sm");
    b.type = "button";
    b.onclick = () => {
      lang = lang === "en" ? "fa" : "en";
      localStorage.setItem(LANG_KEY, lang);
      applyLang();
      if (lastOverview) renderShell();
      else renderLogin();
    };
    return b;
  }

  function stopAutoRefresh() {
    if (refreshTimer) {
      clearInterval(refreshTimer);
      refreshTimer = null;
    }
  }

  function isUserTyping() {
    const a = document.activeElement;
    return Boolean(a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT"));
  }

  function startAutoRefresh() {
    stopAutoRefresh();
    if (!autoRefresh) return;
    refreshTimer = setInterval(() => {
      if (document.hidden || isUserTyping()) return;
      if (activeTab === "diagnostics" || activeTab === "network" || activeTab === "providers") return;
      void refreshData(true);
    }, 10000);
  }

  function renderLogin() {
    applyLang();
    stopAutoRefresh();
    root.replaceChildren();
    const wrap = el("div", null, "login-wrap");
    const box = el("article", null, "login-card");
    const head = el("div", null, "login-brand");
    head.append(makeBrand(), makeLangBtn());
    box.append(head, el("h2", t("signInTitle")), el("p", t("signInSub"), "muted"));
    const f = el("form", null, "stack");
    const pw = el("input");
    pw.type = "password";
    pw.placeholder = t("passwordPlaceholder");
    pw.autocomplete = "current-password";
    const err = el("p", "", "err-text");
    const btn = el("button", t("signInBtn"));
    f.onsubmit = async e => {
      e.preventDefault();
      err.textContent = "";
      btn.disabled = true;
      btn.textContent = t("signingIn");
      try {
        const res = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: pw.value }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Invalid password");
        token = data.token;
        sessionStorage.setItem(TOKEN_KEY, token);
        await refreshData(false);
      } catch (ex) {
        err.textContent = ex.message;
        btn.disabled = false;
        btn.textContent = t("signInBtn");
      }
    };
    f.append(pw, err, btn);
    box.append(f);
    wrap.append(box);
    root.append(wrap);
    pw.focus();
  }

  async function refreshData(silent) {
    try {
      lastOverview = await api("overview");
      if (activeTab === "guilds" && selectedGuildId) {
        try {
          lastGuildState = await api("guilds/" + encodeURIComponent(selectedGuildId));
        } catch {
          lastGuildState = null;
        }
      }
      renderShell();
      startAutoRefresh();
    } catch (e) {
      if (!silent) notice(e.message || String(e), true);
    }
  }

  async function openGuild(guildId) {
    selectedGuildId = guildId;
    activeTab = "guilds";
    try {
      lastGuildState = await api("guilds/" + encodeURIComponent(guildId));
    } catch (e) {
      lastGuildState = null;
      notice(e.message || String(e), true);
    }
    renderShell();
  }

  function renderShell() {
    applyLang();
    const data = lastOverview;
    if (!data) return;

    root.replaceChildren();
    const panel = el("div");
    panel.id = "panel";

    const br = data.bridge || {};
    const guilds = data.guilds || [];
    const cookies = data.cookies || [];

    // Sidebar
    const aside = el("aside");
    const aHead = el("div", null, "aside-head");
    aHead.append(makeBrand(), el("span", t("consoleTag"), "aside-tag"));
    aside.append(aHead);

    const nav = el("nav");
    const navGroups = [
      {
        label: t("navMain"),
        items: [
          { id: "overview", label: t("tabOverview"), icon: ICONS.overview },
          { id: "guilds", label: t("tabGuilds"), icon: ICONS.guilds, count: guilds.length },
        ],
      },
      {
        label: t("navConfig"),
        items: [
          { id: "network", label: t("tabNetwork"), icon: ICONS.network },
          { id: "cookies", label: t("tabCookies"), icon: ICONS.cookies, count: cookies.length },
          { id: "providers", label: t("tabProviders"), icon: ICONS.providers },
        ],
      },
      {
        label: t("navTools"),
        items: [
          { id: "diagnostics", label: t("tabDiagnostics"), icon: ICONS.diagnostics },
        ],
      },
    ];

    for (const grp of navGroups) {
      nav.append(el("div", grp.label, "nav-group"));
      for (const item of grp.items) {
        const b = el("button", null, "nav-item");
        b.type = "button";
        if (activeTab === item.id) b.setAttribute("aria-current", "page");
        b.append(svgIcon(item.icon), el("span", item.label));
        if (item.count !== undefined) b.append(el("span", String(item.count), "nav-count"));
        b.onclick = () => {
          activeTab = item.id;
          if (item.id === "guilds" && !selectedGuildId && guilds.length) {
            void openGuild(guilds[0].guild_id);
          } else {
            renderShell();
          }
        };
        nav.append(b);
      }
    }
    aside.append(nav);

    const foot = el("div", null, "aside-foot");
    const chip = el("div", null, "bot-chip");
    const dot = el("span", null, "live-dot" + (br.connected ? "" : (br.configured ? " warn" : " off")));
    const meta = el("div", null, "bot-chip-meta");
    meta.append(
      el("strong", br.bot_username ? ("@" + br.bot_username) : (br.connected ? t("connected") : t("offline"))),
      el("small", data.engine?.engine || "tiscord-music-bot"),
    );
    chip.append(dot, meta);
    foot.append(chip);
    aside.append(foot);

    // Workspace
    const ws = el("div", null, "workspace");

    // Topbar
    const topbar = el("header", null, "topbar");
    const tbLeft = el("div", null, "topbar-title");
    const tabTitleMap = {
      overview: t("tabOverview"),
      guilds: t("tabGuilds"),
      network: t("tabNetwork"),
      cookies: t("tabCookies"),
      providers: t("tabProviders"),
      diagnostics: t("tabDiagnostics"),
    };
    tbLeft.append(el("h1", tabTitleMap[activeTab] || t("appTitle")));
    const crumb = el("div", null, "crumb");
    crumb.append(
      el("span", null, "live-dot" + (br.connected ? "" : (br.configured ? " warn" : " off"))),
      el("span", br.connected ? (br.tiscord_url || t("connected")) : (br.configured ? t("reconnecting") : t("unconfigured"))),
    );
    tbLeft.append(crumb);

    const tbRight = el("div", null, "topbar-actions");
    const autoBtn = el("button", autoRefresh ? t("autoRefreshOn") : t("autoRefreshOff"), autoRefresh ? "ok-btn btn-sm" : "secondary btn-sm");
    autoBtn.type = "button";
    autoBtn.onclick = () => {
      autoRefresh = !autoRefresh;
      localStorage.setItem(AUTOREFRESH_KEY, autoRefresh ? "1" : "0");
      if (autoRefresh) startAutoRefresh();
      else stopAutoRefresh();
      renderShell();
    };
    const refBtn = el("button", t("refresh"), "secondary btn-sm");
    refBtn.type = "button";
    refBtn.onclick = () => void run(() => refreshData(false), refBtn);
    tbRight.append(autoBtn, refBtn, makeLangBtn());
    if (data.password_required) {
      const outBtn = el("button", t("logOut"), "ghost btn-sm");
      outBtn.type = "button";
      outBtn.onclick = () => {
        stopAutoRefresh();
        fetch("/api/admin/logout", { method: "POST", headers: token ? { Authorization: "Bearer " + token } : {} })
          .finally(() => {
            token = "";
            lastOverview = null;
            lastGuildState = null;
            sessionStorage.removeItem(TOKEN_KEY);
            renderLogin();
          });
      };
      tbRight.append(outBtn);
    }
    topbar.append(tbLeft, tbRight);

    const main = el("main", null, "main");
    if (activeTab === "overview") renderOverviewTab(main, data);
    else if (activeTab === "guilds") renderGuildsTab(main, data);
    else if (activeTab === "network") renderNetworkTab(main, data);
    else if (activeTab === "cookies") renderCookiesTab(main, data);
    else if (activeTab === "providers") renderProvidersTab(main, data);
    else if (activeTab === "diagnostics") renderDiagnosticsTab(main, data);

    ws.append(topbar, main);
    panel.append(aside, ws);
    root.append(panel);
  }

  function renderOverviewTab(main, data) {
    const br = data.bridge || {};
    const cache = data.cache || {};
    const cacheRatio = cache.limit_bytes > 0 ? (cache.total_bytes || 0) / cache.limit_bytes : 0;
    const cacheKind = cacheRatio > 0.9 ? "bad" : (cacheRatio > 0.7 ? "warn" : "ok");

    // KPI Grid
    const stats = el("div", null, "stats");

    const k1 = el("div", null, "stat");
    const k1t = el("div", null, "stat-top");
    k1t.append(el("span", t("kpiBridge"), "stat-label"), pill(br.connected ? t("connected") : t("offline"), br.connected ? "ok" : "bad"));
    k1.append(k1t, el("strong", br.bot_username ? ("@" + br.bot_username) : (br.connected ? t("connected") : t("offline"))), el("span", br.connected ? (t("uptime") + ": " + fmtUptime(br.connected_since)) : (br.configured ? t("reconnecting") : t("unconfigured")), "stat-sub"));

    const k2 = el("div", null, "stat");
    const k2t = el("div", null, "stat-top");
    k2t.append(el("span", t("kpiCookies"), "stat-label"), pill(data.cookie?.looks_authenticated ? t("auth") : t("none"), data.cookie?.looks_authenticated ? "ok" : ""));
    k2.append(k2t, el("strong", (data.cookie_healthy_count || 0) + " / " + (data.cookie_pool_count || 0) + " " + t("ready")), el("span", (data.cookie?.cookie_count || 0) + " cookies", "stat-sub"));

    const k3 = el("div", null, "stat");
    const k3t = el("div", null, "stat-top");
    k3t.append(el("span", t("kpiProxy"), "stat-label"), pill(data.proxy?.configured ? t("active") : t("direct"), data.proxy?.configured ? "info" : ""));
    k3.append(k3t, el("strong", data.proxy?.configured ? t("active") : t("direct")), el("span", data.proxy?.endpoint_redacted || t("noProxy"), "stat-sub mono"));

    const k4 = el("div", null, "stat");
    const k4t = el("div", null, "stat-top");
    k4t.append(el("span", t("kpiCache"), "stat-label"), pill((cache.file_count || 0) + " files", ""));
    k4.append(k4t, el("strong", fmtBytes(cache.total_bytes)), makeMeter(fmtBytes(cache.limit_bytes), Math.round(cacheRatio * 100) + "%", cacheRatio, cacheKind));

    stats.append(k1, k2, k3, k4);
    main.append(stats);

    // Two-column row: Bridge + Quick Actions
    const row = el("div", null, "grid-2");

    const brCard = card(t("bridgeCardTitle"), t("bridgeCardSub"));
    const brStrip = el("div", null, "controls-strip");
    brStrip.append(
      pill(br.connected ? t("connected") : t("offline"), br.connected ? "ok" : "bad"),
      pill("URL: " + (br.tiscord_url || "unset"), "mono"),
      pill(t("linkedPlayers") + ": " + ((br.active_guilds || []).length), "info"),
      ...(br.connected_since ? [pill(t("uptime") + ": " + fmtUptime(br.connected_since), "ok")] : []),
      ...(br.reconnect_attempts ? [pill(t("retries") + ": " + br.reconnect_attempts, "warn")] : []),
    );
    brCard.append(brStrip);
    if (br.last_error) brCard.append(el("pre", "Last error: " + br.last_error));

    const qaCard = card(t("quickActionsTitle"), t("quickActionsSub"));
    const qaStrip = el("div", null, "controls-strip");
    const qaOut = el("div");

    const bProxy = el("button", t("testProxy"), "secondary btn-sm");
    bProxy.type = "button";
    bProxy.onclick = () => run(async () => {
      const res = await api("proxy/test", "POST", {});
      qaOut.replaceChildren();
      makeTable(qaOut, [t("colPlatform"), t("colStatus"), t("colLatency")], (res.results || []).map(r => [
        r.platform,
        pill(r.ok ? ("HTTP " + r.status) : (r.error || ("HTTP " + r.status)), r.ok ? "ok" : "bad"),
        (r.elapsed_ms || 0) + " ms",
      ]));
    }, bProxy);

    const bSidecar = el("button", t("testSidecar"), "secondary btn-sm");
    bSidecar.type = "button";
    bSidecar.onclick = () => run(async () => {
      const res = await api("sidecar/test", "POST", {});
      qaOut.replaceChildren();
      const s = el("div", null, "controls-strip");
      s.append(
        pill(res.ok ? "Sidecar OK" : "Sidecar Unavailable", res.ok ? "ok" : "bad"),
        ...(res.health?.yt_dlp ? [pill("yt-dlp " + res.health.yt_dlp, "indigo")] : []),
        ...(res.health?.pot_ok !== undefined ? [pill(res.health.pot_ok ? "bgutil OK" : "bgutil Down", res.health.pot_ok ? "ok" : "warn")] : []),
      );
      qaOut.append(s);
      if (res.error) qaOut.append(el("pre", res.error));
    }, bSidecar);

    const bSc = el("button", t("refreshSc"), "secondary btn-sm");
    bSc.type = "button";
    bSc.onclick = () => run(async () => {
      await api("soundcloud/refresh", "POST", {});
      notice(t("scRefreshed"));
    }, bSc);

    const bCopy = el("button", t("copyDiag"), "secondary btn-sm");
    bCopy.type = "button";
    bCopy.onclick = async () => {
      const snapshot = {
        captured_at: new Date().toISOString(),
        engine: data.engine,
        bridge: {
          configured: br.configured,
          connected: br.connected,
          connected_since: br.connected_since,
          reconnect_attempts: br.reconnect_attempts,
          active_guild_count: (br.active_guilds || []).length,
          last_error: br.last_error,
        },
        proxy: data.proxy,
        ytdlp_sidecar: data.ytdlp_sidecar,
        cookie_pool: {
          total: data.cookie_pool_count,
          healthy: data.cookie_healthy_count,
          looks_authenticated: Boolean(data.cookie?.looks_authenticated),
        },
        cache: {
          file_count: cache.file_count,
          total_bytes: cache.total_bytes,
          limit_bytes: cache.limit_bytes,
        },
        spotify_configured: Boolean(data.spotify_client_id && data.spotify_secret_set),
        soundcloud_override_set: Boolean(data.soundcloud_override_set),
        invidious_count: (data.invidious_instances || []).length,
        piped_count: (data.piped_instances || []).length,
      };
      try {
        await navigator.clipboard.writeText(JSON.stringify(snapshot, null, 2));
        notice(t("diagCopied"));
      } catch {
        qaOut.replaceChildren(el("pre", JSON.stringify(snapshot, null, 2)));
        notice(t("copyFailed"), true);
      }
    };

    qaStrip.append(bProxy, bSidecar, bSc, bCopy);
    qaCard.append(qaStrip, qaOut);

    row.append(brCard, qaCard);
    main.append(row);

    // Guilds summary
    const gCard = card(t("guildsTitle"), t("guildsSub"));
    const guilds = data.guilds || [];
    if (!guilds.length) {
      const emp = el("div", null, "empty-state");
      emp.append(el("strong", t("noGuilds")), el("small", t("noGuildsHint")));
      gCard.append(emp);
    } else {
      makeTable(gCard, [t("colGuild"), t("colState"), t("colQueue"), t("colMode"), t("colNowPlaying"), t("colActions")], guilds.map(g => {
        const inspectBtn = el("button", t("inspect"), "secondary btn-sm");
        inspectBtn.type = "button";
        inspectBtn.onclick = () => void openGuild(g.guild_id);
        return {
          key: g.guild_id,
          cells: [
            el("code", g.guild_id),
            pill(g.is_playing ? t("playing") : t("pausedIdle"), g.is_playing ? "ok" : ""),
            String(g.queue_len),
            g.queue_mode + " / " + g.repeat_mode,
            g.current_title || "—",
            inspectBtn,
          ],
        };
      }), gid => void openGuild(gid));
    }
    main.append(gCard);
  }

  function renderGuildsTab(main, data) {
    const guilds = data.guilds || [];
    const listCard = card(t("guildsTitle"), t("guildsSub"));
    if (!guilds.length) {
      const emp = el("div", null, "empty-state");
      emp.append(el("strong", t("noGuilds")), el("small", t("noGuildsHint")));
      listCard.append(emp);
      main.append(listCard);
      return;
    }

    makeTable(listCard, [t("colGuild"), t("colState"), t("colQueue"), t("colMode"), t("colNowPlaying"), t("colActions")], guilds.map(g => {
      const btn = el("button", t("inspect"), g.guild_id === selectedGuildId ? "btn-sm" : "secondary btn-sm");
      btn.type = "button";
      btn.onclick = () => void openGuild(g.guild_id);
      return {
        key: g.guild_id,
        selected: g.guild_id === selectedGuildId,
        cells: [
          el("code", g.guild_id),
          pill(g.is_playing ? t("playing") : t("pausedIdle"), g.is_playing ? "ok" : ""),
          String(g.queue_len),
          g.queue_mode + " / " + g.repeat_mode,
          g.current_title || "—",
          btn,
        ],
      };
    }), gid => void openGuild(gid));
    main.append(listCard);

    if (!selectedGuildId || !lastGuildState) return;
    const gs = lastGuildState;
    const pb = gs.playback || {};
    const st = gs.settings || {};
    const cur = pb.current_track;
    const queue = gs.queue || [];
    const playlists = gs.playlists || [];

    const sendCtrl = async (op, payload, btn) => {
      await run(async () => {
        lastGuildState = await api("guilds/" + encodeURIComponent(selectedGuildId) + "/control", "POST", { op, payload });
        lastOverview = await api("overview");
        renderShell();
      }, btn);
    };

    const inspCard = card("Guild " + selectedGuildId, null, [
      pill(pb.is_playing ? t("playing") : t("pausedIdle"), pb.is_playing ? "ok" : ""),
      pill(t("volume") + ": " + (st.volume ?? 80) + "%", "info"),
      pill(st.queue_mode + " / " + st.repeat_mode, "indigo"),
    ]);

    // Now Playing Box
    const np = el("div", null, "now-playing");
    const npHead = el("div", null, "now-playing-head");
    const npInfo = el("div", null, "stack");
    if (cur) {
      npInfo.append(
        el("small", t("nowPlaying")),
        el("div", cur.title || "Untitled", "now-playing-title"),
        el("p", [cur.artist, cur.duration_ms ? fmtDur(cur.duration_ms) : null, cur.requested_by_name ? ("• " + cur.requested_by_name) : null].filter(Boolean).join(" "), "muted"),
      );
      const npBadges = el("div", null, "controls-strip");
      npBadges.append(
        pill(cur.source || "youtube", "indigo"),
        pill(cur.status || "ready", cur.status === "error" ? "bad" : (cur.status === "playing" || cur.status === "ready" ? "ok" : "warn")),
      );
      npHead.append(npInfo, npBadges);
    } else {
      npInfo.append(el("small", t("nowPlaying")), el("div", t("nothingPlaying"), "now-playing-title"));
      npHead.append(npInfo);
    }
    np.append(npHead);

    // Controls strip
    const ctrls = el("div", null, "controls-strip");
    const playBtn = el("button", pb.is_playing ? t("pause") : t("play"), "btn-sm");
    playBtn.type = "button";
    playBtn.onclick = () => void sendCtrl("control", { action: pb.is_playing ? "pause" : "play" }, playBtn);

    const skipBtn = el("button", t("skip"), "secondary btn-sm");
    skipBtn.type = "button";
    skipBtn.onclick = () => void sendCtrl("control", { action: "skip" }, skipBtn);

    const stopBtn = el("button", t("stop"), "secondary btn-sm");
    stopBtn.type = "button";
    stopBtn.onclick = () => void sendCtrl("control", { action: "stop" }, stopBtn);

    const shufBtn = el("button", t("shuffle"), "secondary btn-sm");
    shufBtn.type = "button";
    shufBtn.onclick = () => void sendCtrl("control", { action: "shuffle" }, shufBtn);

    const nextRepeat = st.repeat_mode === "off" ? "track" : (st.repeat_mode === "track" ? "queue" : "off");
    const repBtn = el("button", t("repeat") + ": " + (st.repeat_mode || "off"), "secondary btn-sm");
    repBtn.type = "button";
    repBtn.onclick = () => void sendCtrl("control", { action: "set_repeat", repeat_mode: nextRepeat }, repBtn);

    const nextMode = st.queue_mode === "fair" ? "linear" : "fair";
    const modeBtn = el("button", t("queueMode") + ": " + (st.queue_mode || "fair"), "secondary btn-sm");
    modeBtn.type = "button";
    modeBtn.onclick = () => void sendCtrl("control", { action: "set_queue_mode", queue_mode: nextMode }, modeBtn);

    const volWrap = el("div", null, "vol-wrap");
    const volLbl = el("small", (st.volume ?? 80) + "%", "mono");
    const volIn = el("input");
    volIn.type = "range";
    volIn.min = "0";
    volIn.max = "200";
    volIn.step = "5";
    volIn.value = String(st.volume ?? 80);
    volIn.oninput = () => { volLbl.textContent = volIn.value + "%"; };
    volIn.onchange = () => void sendCtrl("control", { action: "set_volume", volume: Number(volIn.value) });
    volWrap.append(el("small", t("volume")), volIn, volLbl);

    const clrQBtn = el("button", t("clearQueue"), "danger btn-sm");
    clrQBtn.type = "button";
    clrQBtn.onclick = async () => {
      if (await confirmDialog(t("confirmClearQueueTitle"), t("confirmClearQueueMsg"), t("clearQueue"), true)) {
        await sendCtrl("clear_queue", {}, clrQBtn);
      }
    };

    ctrls.append(playBtn, skipBtn, stopBtn, shufBtn, repBtn, modeBtn, volWrap, clrQBtn);
    np.append(ctrls);
    inspCard.append(np);

    // Queue table
    inspCard.append(el("h3", t("queueTitle") + " (" + queue.length + ")"));
    if (!queue.length) {
      inspCard.append(el("p", t("queueEmpty"), "muted"));
    } else {
      makeTable(inspCard, ["#", t("colTitle"), t("colArtist"), t("colDuration"), t("colSource"), t("colStatus"), t("colRequester"), t("colActions")], queue.map((tr, idx) => {
        const acts = el("div", null, "controls-strip");
        if (idx > 0) {
          const topB = el("button", "↑", "secondary btn-icon");
          topB.type = "button";
          topB.title = "Move to top";
          topB.onclick = () => void sendCtrl("move_track", { track_id: tr.id, direction: "top" }, topB);
          const upB = el("button", "▲", "secondary btn-icon");
          upB.type = "button";
          upB.title = "Move up";
          upB.onclick = () => void sendCtrl("move_track", { track_id: tr.id, direction: "up" }, upB);
          acts.append(topB, upB);
        }
        if (idx + 1 < queue.length) {
          const dnB = el("button", "▼", "secondary btn-icon");
          dnB.type = "button";
          dnB.title = "Move down";
          dnB.onclick = () => void sendCtrl("move_track", { track_id: tr.id, direction: "down" }, dnB);
          acts.append(dnB);
        }
        const rmB = el("button", "✕", "danger btn-icon");
        rmB.type = "button";
        rmB.title = t("remove");
        rmB.onclick = () => void sendCtrl("remove_track", { track_id: tr.id }, rmB);
        acts.append(rmB);

        const isCur = cur && cur.id === tr.id;
        return {
          selected: isCur,
          cells: [
            isCur ? pill("▶", "ok") : String(idx + 1),
            tr.title,
            tr.artist || "—",
            tr.duration_ms ? fmtDur(tr.duration_ms) : "—",
            pill(tr.source || "youtube", ""),
            pill(tr.status || "queued", tr.status === "error" ? "bad" : (tr.status === "ready" || tr.status === "playing" ? "ok" : "warn")),
            tr.requested_by_name || tr.requested_by || "—",
            acts,
          ],
        };
      }));
    }

    // Playlists
    if (playlists.length) {
      inspCard.append(el("h3", t("playlistsTitle") + " (" + playlists.length + ")"));
      makeTable(inspCard, [t("colLabel"), "Tracks", "ID"], playlists.map(p => [
        p.name || "Untitled",
        String(p.item_count ?? (p.items || []).length),
        el("code", p.id),
      ]));
    }

    main.append(inspCard);
  }

  function renderNetworkTab(main, data) {
    // Proxy Card
    const pxCard = card(t("proxyCardTitle"), t("proxyCardSub"), [
      pill(data.proxy?.configured ? t("active") : t("direct"), data.proxy?.configured ? "info" : ""),
      ...(data.proxy?.endpoint_redacted ? [pill(data.proxy.endpoint_redacted, "mono")] : []),
    ]);
    const pxForm = el("form", null, "toolbar");
    const pxIn = el("input");
    pxIn.type = "password";
    pxIn.placeholder = data.proxy?.configured
      ? ("Current: " + (data.proxy.endpoint_redacted || "set") + " — paste new proxy to replace")
      : "socks5h://user:pass@127.0.0.1:1080 or http://127.0.0.1:20619";
    const pxSave = el("button", t("saveProxy"));
    pxForm.append(pxIn, pxSave);
    if (data.proxy?.configured) {
      const pxClr = el("button", t("clearProxy"), "danger");
      pxClr.type = "button";
      pxClr.onclick = async () => {
        if (!(await confirmDialog(t("confirmClearProxyTitle"), t("confirmClearProxyMsg"), t("clearProxy"), true))) return;
        await run(async () => {
          lastOverview = await api("proxy", "DELETE");
          notice(t("proxyCleared"));
          renderShell();
        }, pxClr);
      };
      pxForm.append(pxClr);
    }
    pxForm.onsubmit = e => {
      e.preventDefault();
      if (!pxIn.value.trim()) return;
      void run(async () => {
        lastOverview = await api("config", "PUT", { proxy_url: pxIn.value.trim() });
        notice(t("proxySaved"));
        renderShell();
      }, pxSave);
    };

    const pxTestOut = el("div");
    const pxTestBtn = el("button", t("testProxy"), "secondary");
    pxTestBtn.type = "button";
    pxTestBtn.onclick = () => void run(async () => {
      const res = await api("proxy/test", "POST", {});
      pxTestOut.replaceChildren();
      makeTable(pxTestOut, [t("colPlatform"), t("colStatus"), t("colLatency")], (res.results || []).map(r => [
        r.platform,
        pill(r.ok ? ("HTTP " + r.status) : (r.error || ("HTTP " + r.status)), r.ok ? "ok" : "bad"),
        (r.elapsed_ms || 0) + " ms",
      ]));
    }, pxTestBtn);
    const pxRow = el("div", null, "controls-strip");
    pxRow.append(pxTestBtn);
    pxCard.append(pxForm, pxRow, pxTestOut);
    main.append(pxCard);

    // Sidecar Card
    const scMeta = data.ytdlp_sidecar || {};
    const scCard = card(t("sidecarCardTitle"), t("sidecarCardSub"), [
      pill(scMeta.configured ? t("configured") : t("disabled"), scMeta.configured ? "ok" : ""),
      ...(scMeta.url ? [pill(scMeta.url, "mono")] : []),
      pill(scMeta.token_set ? t("tokenSet") : t("noToken"), scMeta.token_set ? "info" : ""),
    ]);
    const scForm = el("form", null, "toolbar");
    const scUrl = el("input");
    scUrl.placeholder = "http://ytdlp-sidecar:8096";
    scUrl.value = scMeta.url || "";
    const scTok = el("input");
    scTok.type = "password";
    scTok.placeholder = scMeta.token_set ? "Bearer token set (leave blank to keep)" : "Optional Bearer token";
    const scSave = el("button", t("saveSidecar"));
    scForm.append(scUrl, scTok, scSave);
    if (scMeta.token_set) {
      const clrTok = el("button", t("clearToken"), "secondary");
      clrTok.type = "button";
      clrTok.onclick = () => void run(async () => {
        lastOverview = await api("config", "PUT", { clear_sidecar_token: true });
        notice(t("sidecarTokenCleared"));
        renderShell();
      }, clrTok);
      scForm.append(clrTok);
    }
    if (scMeta.configured) {
      const scClr = el("button", t("disableSidecar"), "danger");
      scClr.type = "button";
      scClr.onclick = async () => {
        if (!(await confirmDialog(t("confirmDisableSidecarTitle"), t("confirmDisableSidecarMsg"), t("disableSidecar"), true))) return;
        await run(async () => {
          lastOverview = await api("sidecar", "DELETE");
          notice(t("sidecarDisabled"));
          renderShell();
        }, scClr);
      };
      scForm.append(scClr);
    }
    scForm.onsubmit = e => {
      e.preventDefault();
      if (!scUrl.value.trim()) return;
      void run(async () => {
        const body = { ytdlp_sidecar_url: scUrl.value.trim() };
        if (scTok.value.trim()) body.ytdlp_sidecar_token = scTok.value.trim();
        lastOverview = await api("config", "PUT", body);
        notice(t("sidecarSaved"));
        renderShell();
      }, scSave);
    };

    const scOut = el("div", null, "stack");
    const scTestBtn = el("button", t("testSidecar"), "secondary");
    scTestBtn.type = "button";
    scTestBtn.onclick = () => void run(async () => {
      const res = await api("sidecar/test", "POST", {});
      scOut.replaceChildren();
      const s = el("div", null, "controls-strip");
      s.append(
        pill(res.ok ? "Healthy" : "Unavailable", res.ok ? "ok" : "bad"),
        ...(res.health?.yt_dlp ? [pill("yt-dlp " + res.health.yt_dlp, "indigo")] : []),
        ...(res.health?.node !== undefined ? [pill(res.health.node ? "Node.js OK" : "No Node.js", res.health.node ? "ok" : "warn")] : []),
        ...(res.health?.pot_ok !== undefined ? [pill(res.health.pot_ok ? "bgutil OK" : "bgutil Down", res.health.pot_ok ? "ok" : "warn")] : []),
        ...(res.health?.pot_detail ? [pill(res.health.pot_detail, "mono")] : []),
      );
      scOut.append(s);
      if (res.error) scOut.append(el("pre", res.error));
    }, scTestBtn);
    const scRow = el("div", null, "controls-strip");
    scRow.append(scTestBtn);
    scCard.append(scForm, scRow, scOut);
    main.append(scCard);
  }

  function renderCookiesTab(main, data) {
    const cookies = data.cookies || [];
    const headActions = [];
    if (cookies.length) {
      const rstAll = el("button", t("resetAllHealth"), "secondary btn-sm");
      rstAll.type = "button";
      rstAll.onclick = () => void run(async () => {
        lastOverview = await api("cookies/reset-all-health", "POST", {});
        notice(t("allCookieHealthReset"));
        renderShell();
      }, rstAll);
      const clrAll = el("button", t("clearAllCookies"), "danger btn-sm");
      clrAll.type = "button";
      clrAll.onclick = async () => {
        if (!(await confirmDialog(t("confirmClearCookiesTitle"), t("confirmClearCookiesMsg"), t("clearAllCookies"), true))) return;
        await run(async () => {
          lastOverview = await api("cookies", "DELETE");
          renderShell();
        }, clrAll);
      };
      headActions.push(rstAll, clrAll);
    }

    const ckCard = card(t("cookiesCardTitle"), t("cookiesCardSub"), headActions);

    if (!cookies.length) {
      const emp = el("div", null, "empty-state");
      emp.append(el("strong", t("noCookies")), el("small", t("noCookiesHint")));
      ckCard.append(emp);
    } else {
      makeTable(ckCard, [t("colPriority"), t("colLabel"), t("colHealth"), t("colAuth"), t("colStats"), t("colActions")], cookies.map((c, idx) => {
        const h = c.health || {};
        const st = c.stats || {};
        const healthCell = el("div", null, "stack");
        const hPill = h.state === "cooldown"
          ? pill(t("cooldown") + " " + Math.ceil((h.cooldown_secs_left || 0) / 60) + "m", "warn")
          : pill(h.state === "healthy" ? t("healthy") : t("untested"), h.state === "healthy" ? "ok" : "");
        healthCell.append(hPill);
        if (h.last_error) {
          const errSm = el("small", h.last_error, "muted");
          errSm.title = h.last_error;
          healthCell.append(errSm);
        }

        const authCell = el("div", null, "controls-strip");
        authCell.append(
          pill(st.looks_authenticated ? t("auth") : t("basic"), st.looks_authenticated ? "ok" : ""),
          el("small", (st.cookie_count || 0) + " keys", "mono muted"),
        );

        const acts = el("div", null, "controls-strip");
        if (idx > 0) {
          const topBtn = el("button", "↑", "secondary btn-icon");
          topBtn.type = "button";
          topBtn.title = "Make primary";
          topBtn.onclick = () => void run(async () => { lastOverview = await api("cookies/" + encodeURIComponent(c.id) + "/move", "POST", { dir: "top" }); renderShell(); }, topBtn);
          const upBtn = el("button", "▲", "secondary btn-icon");
          upBtn.type = "button";
          upBtn.title = "Move up";
          upBtn.onclick = () => void run(async () => { lastOverview = await api("cookies/" + encodeURIComponent(c.id) + "/move", "POST", { dir: "up" }); renderShell(); }, upBtn);
          acts.append(topBtn, upBtn);
        }
        if (idx + 1 < cookies.length) {
          const dnBtn = el("button", "▼", "secondary btn-icon");
          dnBtn.type = "button";
          dnBtn.title = "Move down";
          dnBtn.onclick = () => void run(async () => { lastOverview = await api("cookies/" + encodeURIComponent(c.id) + "/move", "POST", { dir: "down" }); renderShell(); }, dnBtn);
          acts.append(dnBtn);
        }
        const rstBtn = el("button", t("reset"), "secondary btn-sm");
        rstBtn.type = "button";
        rstBtn.onclick = () => void run(async () => {
          lastOverview = await api("cookies/" + encodeURIComponent(c.id) + "/reset-health", "POST", {});
          notice(t("cookieHealthReset"));
          renderShell();
        }, rstBtn);
        const rmBtn = el("button", t("remove"), "danger btn-sm");
        rmBtn.type = "button";
        rmBtn.onclick = () => void run(async () => {
          lastOverview = await api("cookies/" + encodeURIComponent(c.id), "DELETE");
          renderShell();
        }, rmBtn);
        acts.append(rstBtn, rmBtn);

        return [
          idx === 0 ? ("#1 " + t("primary")) : ("#" + (idx + 1) + " " + t("backup")),
          c.label,
          healthCell,
          authCell,
          (h.ok_count || 0) + " ok / " + (h.fail_count || 0) + " fail",
          acts,
        ];
      }));
    }

    // Add cookie form
    const ckForm = el("form", null, "stack");
    const ckLbl = el("input");
    ckLbl.placeholder = "Cookie label (e.g. Account 1)";
    const ckVal = el("textarea", null, "mono-area");
    ckVal.rows = 3;
    ckVal.placeholder = "Paste raw Cookie header or Netscape cookies.txt content...";
    const addBtn = el("button", t("addCookieBtn"));
    const ckRow = el("div", null, "controls-strip");
    ckRow.append(addBtn);
    ckForm.onsubmit = e => {
      e.preventDefault();
      if (!ckVal.value.trim()) return;
      void run(async () => {
        lastOverview = await api("cookies", "POST", { label: ckLbl.value.trim(), cookie: ckVal.value });
        notice(t("cookieAdded"));
        renderShell();
      }, addBtn);
    };
    ckForm.append(ckLbl, ckVal, ckRow);

    // Drag & drop upload
    const dz = el("div", null, "dropzone");
    const dzLeft = el("div", null, "stack");
    dzLeft.append(el("strong", t("uploadCookieBtn")), el("small", t("dropHint")));
    const upForm = el("form", null, "controls-strip");
    const upFile = el("input");
    upFile.type = "file";
    upFile.accept = ".txt,.cookies";
    const upBtn = el("button", t("uploadCookieBtn"), "secondary");
    upForm.append(upFile, upBtn);
    const doUpload = file => {
      if (!file) return;
      const fd = new FormData();
      fd.append("file", file);
      void run(async () => {
        lastOverview = await api("cookies/upload", "POST", fd);
        notice(t("cookieUploaded"));
        renderShell();
      }, upBtn);
    };
    upForm.onsubmit = e => {
      e.preventDefault();
      doUpload(upFile.files?.[0]);
    };
    dz.ondragover = e => { e.preventDefault(); dz.classList.add("drag-over"); };
    dz.ondragleave = () => dz.classList.remove("drag-over");
    dz.ondrop = e => {
      e.preventDefault();
      dz.classList.remove("drag-over");
      doUpload(e.dataTransfer?.files?.[0]);
    };
    dz.append(dzLeft, upForm);

    ckCard.append(ckForm, dz);
    main.append(ckCard);
  }

  function renderProvidersTab(main, data) {
    // Cache Card
    const cache = data.cache || {};
    const ratio = cache.limit_bytes > 0 ? (cache.total_bytes || 0) / cache.limit_bytes : 0;
    const kind = ratio > 0.9 ? "bad" : (ratio > 0.7 ? "warn" : "ok");
    const purgeBtn = el("button", t("purgeCache"), "danger btn-sm");
    purgeBtn.type = "button";
    purgeBtn.onclick = async () => {
      if (!(await confirmDialog(t("confirmPurgeTitle"), t("confirmPurgeMsg"), t("purgeCache"), true))) return;
      await run(async () => {
        const r = await api("cache/clear", "POST", {});
        notice("Cleared " + r.removed_files + " files (" + fmtBytes(r.freed_bytes) + ")");
        await refreshData(true);
      }, purgeBtn);
    };
    const cacheCard = card(t("cacheCardTitle"), t("cacheCardSub"), [purgeBtn]);
    cacheCard.append(
      makeMeter(
        fmtBytes(cache.total_bytes) + " / " + fmtBytes(cache.limit_bytes) + " (" + (cache.file_count || 0) + " files)",
        Math.round(ratio * 100) + "%",
        ratio,
        kind,
      ),
    );
    if (cache.cache_dir) {
      const dirStrip = el("div", null, "controls-strip");
      dirStrip.append(el("small", "Directory:", "muted"), el("code", cache.cache_dir));
      cacheCard.append(dirStrip);
    }
    main.append(cacheCard);

    // Providers form
    const provCard = card(t("providersCardTitle"), t("providersCardSub"), [
      pill(data.spotify_secret_set ? "Spotify Secret Set" : "Spotify Secret Unset", data.spotify_secret_set ? "ok" : ""),
      pill(data.soundcloud_override_set ? "SC Override Active" : "SC Auto ID", data.soundcloud_override_set ? "info" : ""),
    ]);

    const pf = el("form", null, "stack");

    const gridTop = el("div", null, "fields");
    const lSpId = el("label", "Spotify Client ID", "field");
    const spId = el("input");
    spId.placeholder = "Spotify Client ID";
    spId.value = data.spotify_client_id || "";
    lSpId.append(spId);

    const lSpSec = el("label", "Spotify Client Secret", "field");
    const spSec = el("input");
    spSec.type = "password";
    spSec.placeholder = data.spotify_secret_set ? "Secret set (leave blank to keep)" : "Spotify Client Secret";
    lSpSec.append(spSec);

    const lScId = el("label", "SoundCloud client_id Override", "field");
    const scId = el("input");
    scId.placeholder = data.soundcloud_override_set ? "Override active (enter new or clear)" : "Leave blank for automatic discovery";
    lScId.append(scId);

    const lLim = el("label", "Cache Limit (MB)", "field");
    const lim = el("input");
    lim.type = "number";
    lim.min = "64";
    lim.max = "51200";
    lim.value = String(data.engine?.cache_limit_mb || 1024);
    lLim.append(lim);

    gridTop.append(lSpId, lSpSec, lScId, lLim);

    const gridFallbacks = el("div", null, "fields");
    const lInv = el("label", "Invidious Instances (one URL per line)", "field");
    const inv = el("textarea", null, "mono-area");
    inv.rows = 3;
    inv.placeholder = "https://invidious.example.org";
    inv.value = (data.invidious_instances || []).join("\n");
    lInv.append(inv);

    const lPip = el("label", "Piped Instances (one URL per line)", "field");
    const pip = el("textarea", null, "mono-area");
    pip.rows = 3;
    pip.placeholder = "https://pipedapi.example.org";
    pip.value = (data.piped_instances || []).join("\n");
    lPip.append(pip);

    gridFallbacks.append(lInv, lPip);

    const pRow = el("div", null, "controls-strip");
    const saveBtn = el("button", t("saveProviders"));
    pRow.append(saveBtn);

    if (data.spotify_secret_set) {
      const clrSpBtn = el("button", t("clearSecret"), "secondary");
      clrSpBtn.type = "button";
      clrSpBtn.onclick = () => void run(async () => {
        lastOverview = await api("config", "PUT", { clear_spotify_secret: true });
        notice(t("secretCleared"));
        renderShell();
      }, clrSpBtn);
      pRow.append(clrSpBtn);
    }

    const scRefBtn = el("button", t("refreshSc"), "secondary");
    scRefBtn.type = "button";
    scRefBtn.onclick = () => void run(async () => {
      await api("soundcloud/refresh", "POST", {});
      notice(t("scRefreshed"));
    }, scRefBtn);
    pRow.append(scRefBtn);

    pf.onsubmit = e => {
      e.preventDefault();
      void run(async () => {
        const body = {
          invidious_instances: inv.value,
          piped_instances: pip.value,
          spotify_client_id: spId.value,
          cache_limit_mb: Number(lim.value || 1024),
        };
        if (spSec.value.trim()) body.spotify_client_secret = spSec.value.trim();
        if (scId.value.trim()) body.soundcloud_client_id = scId.value.trim();
        lastOverview = await api("config", "PUT", body);
        notice(t("providersSaved"));
        renderShell();
      }, saveBtn);
    };

    pf.append(gridTop, gridFallbacks, pRow);
    provCard.append(pf);
    main.append(provCard);
  }

  function renderDiagnosticsTab(main) {
    // Resolve Tester Card
    const resCard = card(t("resolveCardTitle"), t("resolveCardSub"));
    const rf = el("form", null, "toolbar");
    const rIn = el("input");
    rIn.placeholder = "Paste YouTube / YT Music / SoundCloud / Spotify URL or search query...";
    const rSrc = el("select");
    for (const [val, label] of [["auto", "Auto"], ["ytmusic", "YT Music"], ["youtube", "YouTube"], ["soundcloud", "SoundCloud"]]) {
      const o = el("option", label);
      o.value = val;
      rSrc.append(o);
    }
    const rBtn = el("button", t("runResolve"));
    const rOut = el("div", null, "stack");
    rf.onsubmit = e => {
      e.preventDefault();
      if (!rIn.value.trim()) return;
      void run(async () => {
        rOut.replaceChildren(el("p", t("running"), "muted"));
        const res = await api("test", "POST", { input: rIn.value.trim(), source: rSrc.value });
        rOut.replaceChildren();
        const strip = el("div", null, "controls-strip");
        strip.append(
          pill(res.ok ? "OK" : "Failed", res.ok ? "ok" : "bad"),
          ...(res.kind ? [pill(res.kind, "indigo")] : []),
          ...(res.count !== undefined ? [pill(res.count + " tracks", "info")] : []),
          pill((res.elapsed_ms || 0) + " ms", "mono"),
        );
        rOut.append(strip);
        if (res.error) rOut.append(el("pre", res.error));
        if (res.sample?.length) {
          makeTable(rOut, [t("colTitle"), t("colArtist"), t("colDuration"), t("colSource")], res.sample.map(tr => [
            tr.title,
            tr.artist || "—",
            tr.duration_ms ? fmtDur(tr.duration_ms) : "—",
            pill(tr.source || res.kind || "—", ""),
          ]));
        }
      }, rBtn);
    };
    rf.append(rIn, rSrc, rBtn);
    resCard.append(rf, rOut);
    main.append(resCard);

    // YouTube Debug Matrix Card
    const dbgCard = card(t("debugCardTitle"), t("debugCardSub"));
    const df = el("form", null, "toolbar");
    const di = el("input");
    di.placeholder = "Paste YouTube URL, 11-char video ID, or search query...";
    const dBtn = el("button", t("runDebug"));
    const dOut = el("div", null, "stack");
    df.onsubmit = e => {
      e.preventDefault();
      if (!di.value.trim()) return;
      void run(async () => {
        dOut.replaceChildren(el("p", t("running"), "muted"));
        const res = await api("youtube/debug", "POST", { input: di.value.trim() });
        dOut.replaceChildren();

        // Verdict + Track Metadata
        const banner = el("div", null, "banner " + (res.ok ? "ok" : "bad"));
        const bLeft = el("div", null, "stack");
        bLeft.append(
          el("strong", (res.ok ? t("playableFound") : t("blocked")) + (res.title ? (" — " + res.title) : "")),
          el("small", [res.artist, res.duration_ms ? fmtDur(res.duration_ms) : null, res.video_id ? ("ID: " + res.video_id) : null].filter(Boolean).join(" • ")),
        );
        banner.append(bLeft, pill(res.ok ? "OK" : "BLOCKED", res.ok ? "ok" : "bad"));
        dOut.append(banner);

        // Summary KPI strip
        if (res.summary) {
          const sm = res.summary;
          const sStrip = el("div", null, "controls-strip");
          sStrip.append(
            pill("Attempts: " + (sm.total_attempts ?? 0), ""),
            pill("Playable: " + (sm.playable ?? 0), (sm.playable || 0) > 0 ? "ok" : "bad"),
            pill("256K Gated: " + (sm.gated_256k ?? 0), (sm.gated_256k || 0) > 0 ? "warn" : ""),
            pill("HTTP 403/401/429: " + (sm.stream_403 ?? 0), (sm.stream_403 || 0) > 0 ? "bad" : ""),
            pill("Bot Check: " + (sm.bot_check ?? 0), (sm.bot_check || 0) > 0 ? "warn" : ""),
          );
          dOut.append(sStrip);
        }

        // Diagnosis list
        if (res.diagnosis?.length) {
          dOut.append(el("h3", t("diagnosisTitle")));
          const ul = el("ul", null, "diag-list");
          for (const line of res.diagnosis) ul.append(el("li", line));
          dOut.append(ul);
        }

        // Matrix table
        if (res.matrix?.length) {
          dOut.append(el("h3", t("matrixTitle")));
          const fmtP = v => v && typeof v === "object" ? ("Ok" in v ? String(v.Ok) : String(v.Err)) : "—";
          makeTable(dOut, ["Cookie", "Client", "API", "Playability", "0–1B", "Tail", t("colLatency"), "Verdict"], res.matrix.map(r => [
            r.cookie_label,
            r.profile,
            String(r.api_status ?? "—"),
            [r.playability_status, r.playability_reason].filter(Boolean).join(": ") || "—",
            fmtP(r.probe_0_1),
            fmtP(r.probe_300k),
            (r.latency_ms || 0) + " ms",
            pill(r.verdict, r.verdict === "playable" ? "ok" : (r.verdict === "bot_check" || r.verdict === "gated_256k" ? "warn" : "bad")),
          ]));
        }

        // Fallbacks table
        if (res.fallbacks?.length) {
          dOut.append(el("h3", t("fallbacksTitle")));
          makeTable(dOut, ["Provider", "Instance", t("colStatus"), t("colLatency"), "Detail"], res.fallbacks.map(f => [
            f.kind || f.provider || "fallback",
            el("code", f.instance || f.url || "—"),
            pill(f.ok ? "OK" : "Failed", f.ok ? "ok" : "bad"),
            (f.latency_ms || 0) + " ms",
            f.error || (f.api_status != null ? "API " + f.api_status : "—"),
          ]));
        }

        // SoundCloud Fallback matches
        const scMatches = res.soundcloud_fallback?.matches || [];
        if (scMatches.length) {
          dOut.append(el("h3", t("scFallbackTitle")));
          makeTable(dOut, ["Query", t("colTitle"), t("colArtist"), t("colDuration"), "Score", t("colStatus")], scMatches.map(m => [
            m.query,
            m.title,
            m.artist || "—",
            m.duration_ms ? fmtDur(m.duration_ms) : "—",
            String(m.score ?? 0),
            pill(m.accepted ? "Accepted" : "Rejected", m.accepted ? "ok" : "warn"),
          ]));
        }
      }, dBtn);
    };
    df.append(di, dBtn);
    dbgCard.append(df, dOut);
    main.append(dbgCard);
  }

  (async () => {
    applyLang();
    try {
      const info = await fetch("/api/admin/auth/info").then(r => r.json());
      if (!info.password_required || token) await refreshData(true);
      else renderLogin();
    } catch {
      renderLogin();
    }
  })();
})();
