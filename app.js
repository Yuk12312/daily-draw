(function () {
  "use strict";

  const STORAGE_KEY = "daily-draw-v1";
  const AI_ENDPOINT = "https://daily-draw-ai.yuk-daily-draw.workers.dev/";
  const AI_DAILY_LIMIT = 5;
  const AI_TIMEOUT_MS = 9000;
  const AI_USAGE_KEY = "daily-draw-ai-usage-v1";
  /** Firebase emails with unlimited AI (case-insensitive). Add more as needed. */
  const ADMIN_EMAILS = [
    "timchoi12@gmail.com"
  ];
  /** Guest/admin toggle without Firebase: localStorage.setItem('daily-draw-admin-v1','1') */
  const ADMIN_FLAG_KEY = "daily-draw-admin-v1";
  /** Breath + shuffle + reveal gap + title hold stays about 3–4s. Reduced motion skips the hold. */
  const BREATH_MS = 800;
  const SHUFFLE_MS = 1600;
  const REVEAL_GAP_MS = 450;
  const TITLE_HOLD_MS = 500;

  const els = {
    home: document.getElementById("view-home"),
    draw: document.getElementById("view-draw"),
    result: document.getElementById("view-result"),
    locked: document.getElementById("view-locked"),
    btnStart: document.getElementById("btn-start"),
    btnBrandHome: document.getElementById("btn-brand-home"),
    btnDraw: document.getElementById("btn-draw"),
    btnCopy: document.getElementById("btn-copy"),
    btnShare: document.getElementById("btn-share"),
    btnDownload: document.getElementById("btn-download"),
    btnShowToday: document.getElementById("btn-show-today"),
    deck: document.getElementById("deck"),
    drawHint: document.getElementById("draw-hint"),
    stepLabel: document.getElementById("step-label"),
    resultDate: document.getElementById("result-date"),
    resultTheme: document.getElementById("result-theme"),
    resultQuestion: document.getElementById("result-question"),
    resultGlyph: document.getElementById("result-glyph"),
    resultTitle: document.getElementById("result-title"),
    resultReading: document.getElementById("result-reading"),
    resultImage: document.getElementById("result-image"),
    resultBridge: document.getElementById("result-bridge"),
    resultNudge: document.getElementById("result-nudge"),
    resultDaynote: document.getElementById("result-daynote"),
    resultBody: document.getElementById("result-body"),
    afterLine: document.getElementById("after-line"),
    resultCard: document.getElementById("result-card"),
    intention: document.getElementById("intention-input"),
    themeChips: document.getElementById("theme-chips"),
    aiCredits: document.getElementById("ai-credits"),
    streakMsg: document.getElementById("streak-msg"),
    toast: document.getElementById("toast"),
    historyBox: document.getElementById("history-box"),
    historyList: document.getElementById("history-list"),
    btnAccount: document.getElementById("btn-account"),
    accountChip: document.getElementById("account-chip"),
    authModal: document.getElementById("auth-modal"),
    authClose: document.getElementById("auth-close"),
    authHint: document.getElementById("auth-hint"),
    authStatus: document.getElementById("auth-status"),
    authGuest: document.getElementById("auth-guest"),
    authUser: document.getElementById("auth-user"),
    authEmail: document.getElementById("auth-email"),
    authPass: document.getElementById("auth-pass"),
    authError: document.getElementById("auth-error"),
    authEmailLine: document.getElementById("auth-email-line"),
    btnSignin: document.getElementById("btn-signin"),
    btnSignup: document.getElementById("btn-signup"),
    btnSignout: document.getElementById("btn-signout"),
    loginSoft: document.getElementById("login-soft"),
    loginSoftLocked: document.getElementById("login-soft-locked"),
  };

  const DEFAULT_QUESTION = "今日靈感指引";
  const DEFAULT_THEME = "今日氣場";
  const SITE_URL = "https://yuk12312.github.io/daily-draw/";
  const STREAK_KEY = "daily-draw-streak-v1";
  const HISTORY_KEY = "daily-draw-history-v1";
  const CLOUD_USER_COL = "dailyDrawUsers";
  let drawing = false;
  let drawTicket = 0;
  let pendingQuestion = "";
  let pendingTheme = DEFAULT_THEME;
  let _fb = null;
  let _fbAuth = null;
  let _fbDb = null;
  let _fbUser = null;
  let _authReady = false;

  function initFirebase() {
    if (_fb) return !!_fbAuth;
    if (typeof firebase === "undefined" || !window.FIREBASE_CONFIG || !window.FIREBASE_CONFIG.apiKey) {
      return false;
    }
    try {
      _fb = firebase.apps && firebase.apps.length
        ? firebase.app()
        : firebase.initializeApp(window.FIREBASE_CONFIG);
      _fbAuth = firebase.auth();
      _fbDb = firebase.firestore();
      _fbAuth.onAuthStateChanged(async (user) => {
        _fbUser = user;
        _authReady = true;
        updateAuthUI();
        if (user) {
          await maybeApplyCloudReadingMeta();
        }
      });
      return true;
    } catch (e) {
      console.warn(e);
      return false;
    }
  }

  function friendlyAuthError(e) {
    const code = (e && e.code) || "";
    const msg = (e && e.message) || String(e || "");
    const status = (e && (e.status || e.statusCode)) || "";
    const blob = [code, msg, status, e && e.details, e && e.customData && e.customData.message]
      .filter(Boolean)
      .join(" ");
    if (
      /API_KEY_HTTP_REFERRER_BLOCKED/i.test(blob) ||
      (/Requests from referer/i.test(blob) && /are blocked/i.test(blob)) ||
      (/PERMISSION_DENIED/i.test(blob) && /referer/i.test(blob)) ||
      (/PERMISSION_DENIED/i.test(blob) && /API[_ ]?key/i.test(blob) && /referer|referrer|blocked/i.test(blob))
    ) {
      return "本機預覽網址未加入 API key 允許清單。請喺 Google Cloud Console → APIs & Services → Credentials → 該 Browser key → Website restrictions 加入 http://127.0.0.1:8766/* 同 http://localhost:8766/*（以及 https://yuk12312.github.io/*）。";
    }
    if (code === "auth/invalid-email" || /invalid-email|badly formatted/i.test(msg)) {
      return "請輸入有效電郵地址";
    }
    if (code === "auth/missing-password" || code === "auth/weak-password") {
      return "密碼至少需要 6 個字元";
    }
    if (code === "auth/email-already-in-use") {
      return "此電郵已被註冊，請直接登入";
    }
    if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential") {
      return "電郵或密碼不正確";
    }
    if (code === "auth/too-many-requests") {
      return "嘗試次數過多，請稍後再試";
    }
    if (code === "auth/unauthorized-domain") {
      return "此網域尚未授權，請喺 Firebase Console 加入 localhost／正式域名";
    }
    if (code === "auth/network-request-failed") {
      return "網絡錯誤，請檢查連線";
    }
    if (code === "auth/operation-not-allowed") {
      return "電郵／密碼登入未開通：請喺 Firebase Console → Authentication 啟用 Email/Password";
    }
    if (/permission-denied/i.test(msg) || code === "permission-denied") {
      return "雲端權限不足，請檢查 Firestore rules（dailyDrawUsers）";
    }
    let clean = msg.replace(/^Firebase:\s*/i, "").replace(/\s*\([^)]*\)\.?\s*$/, "").trim();
    if (!clean || clean.length < 3) clean = "操作失敗，請稍後再試";
    if (/^Error$/i.test(clean)) {
      return "Error（請開 Console → Network 睇 identitytoolkit 是否 403／API_KEY_HTTP_REFERRER_BLOCKED；若係，將 http://127.0.0.1:8766/* 同 http://localhost:8766/* 加入 Browser key 嘅 Website restrictions）";
    }
    return clean;
  }

  function setAuthError(text) {
    if (!els.authError) return;
    if (!text) {
      els.authError.hidden = true;
      els.authError.textContent = "";
      return;
    }
    els.authError.hidden = false;
    els.authError.textContent = text;
  }

  function openAuthModal() {
    initFirebase();
    if (els.authModal) els.authModal.hidden = false;
    setAuthError("");
    updateAuthUI();
    if (els.authEmail && !_fbUser) {
      setTimeout(() => els.authEmail.focus(), 50);
    }
  }

  function closeAuthModal() {
    if (els.authModal) els.authModal.hidden = true;
    setAuthError("");
  }

  function updateAuthUI() {
    const signedIn = !!_fbUser;
    const email = (_fbUser && _fbUser.email) || "";
    if (els.accountChip) {
      els.accountChip.textContent = signedIn ? email : "訪客";
      els.accountChip.classList.toggle("is-in", signedIn);
      els.accountChip.title = signedIn ? email : "未登入";
    }
    if (els.btnAccount) {
      els.btnAccount.textContent = signedIn ? "帳號" : "登入／註冊";
    }
    if (els.authStatus) {
      els.authStatus.textContent = signedIn
        ? ("已登入：" + email)
        : "未登入 · 訪客進度只喺呢部裝置";
    }
    if (els.authHint) {
      els.authHint.textContent = signedIn
        ? "今日抽牌摘要會跟住帳號（僅供娛樂）。"
        : "用電郵註冊或登入；今日抽牌摘要可跟住帳號（僅供娛樂）。";
    }
    if (els.authGuest) els.authGuest.hidden = signedIn;
    if (els.authUser) els.authUser.hidden = !signedIn;
    if (els.authEmailLine) {
      els.authEmailLine.textContent = signedIn ? ("帳號：" + email) : "";
    }
    const softHtml = '登入後今日抽牌可跟住帳號（可選，唔強制）。<button type="button" class="login-soft-btn" data-open-auth>去登入</button>';
    [els.loginSoft, els.loginSoftLocked].forEach((node) => {
      if (!node) return;
      if (signedIn) {
        node.hidden = true;
      } else {
        node.hidden = false;
        node.innerHTML = softHtml;
      }
    });
    refreshAiCreditsUI();
  }

  function userDocRef() {
    if (!_fbDb || !_fbUser) return null;
    return _fbDb.collection(CLOUD_USER_COL).doc(_fbUser.uid);
  }

  async function pushReadingMeta(state) {
    const ref = userDocRef();
    if (!ref || !state || !state.reading) return;
    try {
      await ref.set({
        email: (_fbUser && _fbUser.email) || "",
        readingMeta: {
          date: state.date,
          theme: state.theme || DEFAULT_THEME,
          question: normalizeQuestion(state.question),
          title: state.reading.title,
          glyph: state.reading.glyph,
          reading: state.reading.reading,
          image: state.reading.image || "",
          bridge: state.reading.bridge || "",
          nudge: state.reading.nudge,
          id: state.reading.id,
          dayLine: state.reading.dayLine || "",
          dayNote: state.reading.dayNote || "",
          askLabel: state.reading.askLabel || "",
          aiLayer: !!state.reading.aiLayer,
          lean: state.reading.lean || "",
          drawnAt: state.reading.drawnAt || ""
        },
        updatedAt: Date.now()
      }, { merge: true });
    } catch (e) {
      console.warn(e);
    }
  }

  async function maybeApplyCloudReadingMeta() {
    const ref = userDocRef();
    if (!ref) return;
    try {
      const snap = await ref.get();
      if (!snap.exists) return;
      const meta = snap.data().readingMeta;
      if (!meta || meta.date !== todayKey()) return;
      const local = loadState();
      if (local && local.date === todayKey()) {
        // Keep local reading; refresh cloud from local instead of wiping.
        await pushReadingMeta(local);
        return;
      }
      // No local today reading — adopt cloud meta so free draw locks across devices.
      const reading = {
        id: meta.id || "cloud",
        glyph: meta.glyph || "✦",
        title: meta.title || "今日一抽",
        reading: meta.reading || "（已從帳號同步今日結果）",
        image: meta.image || "",
        bridge: meta.bridge || "",
        nudge: meta.nudge || "僅供娛樂",
        dayLine: meta.dayLine || "",
        dayNote: meta.dayNote || "",
        askLabel: meta.askLabel || "",
        aiLayer: !!meta.aiLayer,
        lean: meta.lean || "wait",
        drawnAt: meta.drawnAt || ""
      };
      const state = {
        date: meta.date,
        reading,
        question: meta.question || DEFAULT_QUESTION,
        theme: meta.theme || DEFAULT_THEME,
        fromCloud: true
      };
      saveState(state);
      recordHistory(state);
      fillResult(state.reading, state.date, state.question, state.theme);
      showView("locked");
      showToast("已從帳號載入今日抽牌");
    } catch (e) {
      console.warn(e);
    }
  }

  async function fbSignUp() {
    setAuthError("");
    if (!initFirebase()) {
      setAuthError("帳號服務未就緒");
      return;
    }
    const email = (els.authEmail && els.authEmail.value || "").trim();
    const pass = (els.authPass && els.authPass.value) || "";
    if (!email || !pass) {
      setAuthError("請輸入電郵同密碼");
      return;
    }
    if (pass.length < 6) {
      setAuthError("密碼至少需要 6 個字元");
      return;
    }
    try {
      await _fbAuth.createUserWithEmailAndPassword(email, pass);
      showToast("註冊成功");
      closeAuthModal();
    } catch (e) {
      setAuthError(friendlyAuthError(e));
    }
  }

  async function fbSignIn() {
    setAuthError("");
    if (!initFirebase()) {
      setAuthError("帳號服務未就緒");
      return;
    }
    const email = (els.authEmail && els.authEmail.value || "").trim();
    const pass = (els.authPass && els.authPass.value) || "";
    if (!email || !pass) {
      setAuthError("請輸入電郵同密碼");
      return;
    }
    try {
      await _fbAuth.signInWithEmailAndPassword(email, pass);
      showToast("登入成功");
      closeAuthModal();
    } catch (e) {
      setAuthError(friendlyAuthError(e));
    }
  }

  async function fbSignOut() {
    if (!_fbAuth) return;
    try {
      await _fbAuth.signOut();
      showToast("已登出（本機進度保留）");
      updateAuthUI();
      closeAuthModal();
    } catch (e) {
      setAuthError(friendlyAuthError(e));
    }
  }

  function todayKey() {
    return HKCalendar.todayKey();
  }

  function yesterdayKey() {
    return HKCalendar.yesterdayKey();
  }

  function formatDisplayDate(iso) {
    const [y, m, d] = iso.split("-");
    return `${y}年${Number(m)}月${Number(d)}日`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function updateStreak(date) {
    let streak = { count: 0, last: "" };
    try {
      streak = JSON.parse(localStorage.getItem(STREAK_KEY) || "{}") || streak;
    } catch {
      streak = { count: 0, last: "" };
    }
    if (streak.last === date) {
      return streak.count || 1;
    }
    const next = streak.last === yesterdayKey() ? (streak.count || 0) + 1 : 1;
    localStorage.setItem(STREAK_KEY, JSON.stringify({ count: next, last: date }));
    return next;
  }

  function showStreak(date) {
    if (!els.streakMsg) return;
    try {
      const streak = JSON.parse(localStorage.getItem(STREAK_KEY) || "{}");
      if (streak && streak.last === date && streak.count > 1) {
        els.streakMsg.hidden = false;
        els.streakMsg.textContent = `你已連續抽咗 ${streak.count} 日（純娛樂，無獎賞）`;
      } else {
        els.streakMsg.hidden = true;
      }
    } catch {
      els.streakMsg.hidden = true;
    }
  }

  function showView(name) {
    els.home.hidden = name !== "home";
    els.draw.hidden = name !== "draw";
    els.result.hidden = name !== "result";
    els.locked.hidden = name !== "locked";
  }

  function goHome() {
    // Leave today's saved draw in localStorage. Only drop an in-flight animation.
    drawTicket += 1;
    drawing = false;
    clearTimeout(revealBody._t);
    showView("home");
    refreshAiCreditsUI();
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (_) {
      window.scrollTo(0, 0);
    }
  }

  function recentAvoidIds() {
    const avoid = new Set();
    const hist = loadHistory().slice(0, 7);
    const all = DailyDeck.READINGS.concat(DailyDeck.FOOD_READINGS);
    for (let i = 0; i < hist.length; i++) {
      const row = hist[i];
      if (row && row.id) {
        avoid.add(row.id);
        continue;
      }
      if (row && row.title) {
        const hit = all.find(function (item) { return item.title === row.title; });
        if (hit) avoid.add(hit.id);
      }
    }
    try {
      const cur = loadState();
      if (cur && cur.reading && cur.reading.id) avoid.add(cur.reading.id);
    } catch (e) { /* ignore */ }
    return avoid;
  }

  function pickReading(question, theme) {
    return DailyDeck.pickReading(question, theme, recentAvoidIds());
  }

  function stampReading(reading, when) {
    const moment = when || new Date();
    const day = HKCalendar.annotate(moment, reading.lean || "wait");
    reading.dayLine = day.line;
    reading.dayNote = day.note;
    reading.day = {
      lunar: day.lunar,
      ganzhi: day.ganzhi,
      shichen: day.shichen,
      solar: day.solar,
      solarTag: day.solarTag,
      key: day.key
    };
    reading.drawnAt = moment.toISOString();
    return reading;
  }


  function loadAiUsage() {
    try {
      const raw = JSON.parse(localStorage.getItem(AI_USAGE_KEY) || "null");
      if (!raw || raw.date !== todayKey()) return { date: todayKey(), count: 0 };
      return { date: raw.date, count: Number(raw.count) || 0 };
    } catch (e) {
      return { date: todayKey(), count: 0 };
    }
  }

  function isAdmin() {
    try {
      if (localStorage.getItem(ADMIN_FLAG_KEY) === "1") return true;
    } catch (e) { /* ignore */ }
    const email = (_fbUser && _fbUser.email ? String(_fbUser.email) : "").trim().toLowerCase();
    if (!email) return false;
    return ADMIN_EMAILS.some(function (e) {
      return String(e || "").trim().toLowerCase() === email;
    });
  }

  function aiCreditsLeft() {
    if (isAdmin()) return Infinity;
    return Math.max(0, AI_DAILY_LIMIT - loadAiUsage().count);
  }

  function bumpAiUsage() {
    if (isAdmin()) return; // unlimited — do not count against the daily cap
    const u = loadAiUsage();
    u.date = todayKey();
    u.count = (Number(u.count) || 0) + 1;
    localStorage.setItem(AI_USAGE_KEY, JSON.stringify(u));
  }

  function refreshAiCreditsUI() {
    if (!els.aiCredits) return;
    if (isAdmin()) {
      els.aiCredits.textContent = "Admin · AI 無限";
      els.aiCredits.classList.add("is-admin");
      els.aiCredits.classList.remove("is-empty");
      els.aiCredits.hidden = false;
      return;
    }
    els.aiCredits.classList.remove("is-admin");
    const left = aiCreditsLeft();
    if (left <= 0) {
      els.aiCredits.textContent = "今日一念 AI 額已用完 · 改用牌庫";
      els.aiCredits.classList.add("is-empty");
    } else {
      els.aiCredits.textContent = "今日一念 AI 仲有 " + left + "／" + AI_DAILY_LIMIT + " 次";
      els.aiCredits.classList.remove("is-empty");
    }
    els.aiCredits.hidden = false;
  }

  /** AI only when user typed a custom 今日一念. Theme chips use the fixed pool. */
  function shouldTryAi(question, theme) {
    const q = normalizeQuestion(question);
    return q !== DEFAULT_QUESTION;
  }

  function applyAiLayer(stock, raw) {
    const layer = raw && raw.reading && typeof raw.reading === "object" ? raw.reading : raw;
    if (!layer || typeof layer !== "object") return null;
    const reading = String(layer.reading || "").trim();
    const nudge = String(layer.nudge || "").trim();
    const bridge = String(layer.bridge || "").trim();
    if (!reading || !nudge || !bridge) return null;
    if (layer.title && layer.title !== stock.title) return null;
    if (DailyDeck.hasBanned(reading) || DailyDeck.hasBanned(nudge) || DailyDeck.hasBanned(bridge)) return null;
    const size = DailyDeck.countChars(reading);
    if (size < 40 || size > 180) return null;
    return Object.assign({}, stock, {
      reading: reading,
      bridge: bridge,
      nudge: nudge,
      image: "",
      aiLayer: true
    });
  }

  async function fetchAiReading(stock, question, theme) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = setTimeout(function () {
      if (controller) controller.abort();
    }, AI_TIMEOUT_MS);
    const day = stock.day || {};
    try {
      const res = await fetch(AI_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: normalizeQuestion(question),
          theme: theme || DEFAULT_THEME,
          title: stock.title,
          stock: (stock.image || "") + (stock.bridge || ""),
          lunar: day.lunar || "",
          ganzhi: day.ganzhi || "",
          shichen: day.shichen || "",
          solar: day.solar || "",
          solarTag: day.solarTag || "",
          dayLine: stock.dayLine || ""
        }),
        signal: controller ? controller.signal : undefined
      });
      let data = null;
      try {
        data = await res.json();
      } catch (e) {
        data = null;
      }
      if (!res.ok || !data || !data.ok) {
        return {
          ok: false,
          error: (data && data.error) || ("http-" + res.status)
        };
      }
      const layered = applyAiLayer(stock, data);
      if (!layered) return { ok: false, error: "shape" };
      return { ok: true, reading: layered, source: data.source || "ai" };
    } catch (e) {
      const name = e && e.name ? e.name : "";
      return {
        ok: false,
        error: name === "AbortError" ? "timeout" : "network"
      };
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Always draw a stock card first. AI, if used, only rewrites that card's words.
   * Returns { reading, source: "ai"|"keyword", fallback: null|"limit"|"error" }
   */
  async function resolveReading(question, theme) {
    const drawnAt = new Date();
    const stock = stampReading(pickReading(question, theme), drawnAt);
    if (!shouldTryAi(question, theme)) {
      return { reading: stock, source: "keyword", fallback: null };
    }
    if (aiCreditsLeft() <= 0) {
      refreshAiCreditsUI();
      return { reading: stock, source: "keyword", fallback: "limit" };
    }
    const ai = await fetchAiReading(stock, question, theme);
    if (ai.ok && ai.reading) {
      bumpAiUsage();
      refreshAiCreditsUI();
      return { reading: ai.reading, source: "ai", fallback: null };
    }
    return { reading: stock, source: "keyword", fallback: "error" };
  }

  function alignReading(state) {
    if (!state || !state.reading) return state;
    if (state.reading.aiLayer) return state;
    if (String(state.reading.id || "").indexOf("ai-") === 0) return state;
    const intent = DailyDeck.resolveIntent(state.question, state.theme);
    const isFood = DailyDeck.FOOD_READINGS.some((item) => item.id === state.reading.id);
    if (intent.deck === "food" && !isFood) {
      state.reading = stampReading(pickReading(state.question, state.theme), new Date());
      saveState(state);
      recordHistory(state);
    }
    return state;
  }

  function loadHistory() {
    try {
      const rows = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      return Array.isArray(rows) ? rows : [];
    } catch {
      return [];
    }
  }

  function recordHistory(state) {
    if (!state || !state.reading) return;
    const row = {
      date: state.date,
      id: state.reading.id || "",
      glyph: state.reading.glyph,
      title: state.reading.title,
      theme: state.theme || DEFAULT_THEME,
      question: normalizeQuestion(state.question)
    };
    const rows = loadHistory().filter((item) => item.date !== row.date);
    rows.unshift(row);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(rows.slice(0, 14)));
  }

  function renderHistory(currentDate) {
    if (!els.historyBox || !els.historyList) return;
    const rows = loadHistory().filter((item) => item.date !== currentDate).slice(0, 7);
    if (!rows.length) {
      els.historyBox.hidden = true;
      return;
    }
    els.historyBox.hidden = false;
    els.historyList.innerHTML = rows.map((item) => {
      const q = item.question && item.question !== DEFAULT_QUESTION ? item.question : item.theme;
      return `<li><span class="h-glyph">${item.glyph || "✦"}</span><span>${item.date} · ${item.title} · ${q}</span></li>`;
    }).join("");
  }

  function normalizeQuestion(raw) {
    const q = (raw || "").trim();
    return q || DEFAULT_QUESTION;
  }

  function selectedTheme() {
    const on = els.themeChips && els.themeChips.querySelector(".chip.is-on");
    return (on && on.getAttribute("data-theme")) || DEFAULT_THEME;
  }

  function setText(node, value) {
    if (!node) return;
    node.textContent = value || "";
  }

  function fillAfterLine(nudge) {
    if (!els.afterLine) return;
    if (!nudge) {
      els.afterLine.textContent = "";
      els.afterLine.hidden = true;
      return;
    }
    els.afterLine.hidden = false;
    const action = String(nudge).replace(/。$/, "");
    els.afterLine.textContent = "抽完未完：呢張牌今日最想你做嘅係「" + action + "」。做咗就算完成今日一抽。";
  }

  function revealBody(animate) {
    if (!els.resultCard) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimeout(revealBody._t);
    if (!animate || reduce) {
      els.resultCard.classList.remove("is-title-hold");
      return;
    }
    els.resultCard.classList.add("is-title-hold");
    revealBody._t = setTimeout(function () {
      els.resultCard.classList.remove("is-title-hold");
    }, TITLE_HOLD_MS);
  }

  function fillResult(reading, dateIso, question, theme, options) {
    const q = normalizeQuestion(question);
    const t = theme || DEFAULT_THEME;
    const opts = options || {};
    setText(els.resultDate, reading.dayLine || formatDisplayDate(dateIso));
    if (els.resultTheme) els.resultTheme.textContent = reading.askLabel || t;
    els.resultQuestion.textContent = q === DEFAULT_QUESTION ? DEFAULT_QUESTION : `你嘅一念：『${q}』`;
    els.resultGlyph.textContent = reading.glyph;
    els.resultTitle.textContent = reading.title;
    const layered = !!reading.aiLayer;
    const hasImage = !layered && !!reading.image;
    if (els.resultImage) {
      els.resultImage.hidden = !hasImage;
      els.resultImage.textContent = hasImage ? reading.image : "";
    }
    if (els.resultReading) {
      els.resultReading.hidden = hasImage;
      els.resultReading.textContent = hasImage ? "" : (reading.reading || "");
    }
    if (els.resultBridge) {
      els.resultBridge.hidden = !reading.bridge;
      els.resultBridge.textContent = reading.bridge || "";
    }
    setText(els.resultNudge, reading.nudge);
    setText(els.resultDaynote, reading.dayNote);
    fillAfterLine(reading.nudge);
    if (els.resultCard) {
      els.resultCard.classList.remove("is-revealing");
      void els.resultCard.offsetWidth;
      els.resultCard.classList.add("is-revealing");
    }
    revealBody(!!opts.reveal);
    showStreak(dateIso);
    renderHistory(dateIso);
  }

  function showToast(msg) {
    els.toast.hidden = false;
    els.toast.textContent = msg;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      els.toast.hidden = true;
    }, 2200);
  }

  function startDrawFlow() {
    const existing = loadState();
    const today = todayKey();
    if (existing && existing.date === today) {
      fillResult(existing.reading, existing.date, existing.question, existing.theme);
      showView("locked");
      showToast("今日已抽過，聽日再嚟");
      return;
    }
    pendingQuestion = normalizeQuestion(els.intention ? els.intention.value : "");
    pendingTheme = selectedTheme();
    drawing = false;
    els.deck.classList.remove("drawing", "reveal");
    els.btnDraw.disabled = true;
    els.btnDraw.textContent = "深呼吸…";
    if (els.stepLabel) els.stepLabel.textContent = "閉吓眼 · 慢慢深呼吸";
    els.drawHint.textContent = "將一念放進牌裡…";
    showView("draw");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = reduceMotion ? 80 : BREATH_MS;
    setTimeout(() => {
      els.btnDraw.disabled = false;
      els.btnDraw.textContent = "或者撳呢度抽";
      els.drawHint.textContent = pendingQuestion === DEFAULT_QUESTION
        ? "準備好就撳張牌"
        : "你嘅一念已記下，準備好就撳張牌";
    }, wait);
  }

  function runDraw() {
    if (drawing || els.btnDraw.disabled) return;
    const existing = loadState();
    const today = todayKey();
    if (existing && existing.date === today) {
      fillResult(existing.reading, existing.date, existing.question, existing.theme);
      showView("locked");
      return;
    }

    drawing = true;
    const ticket = drawTicket;
    els.btnDraw.disabled = true;
    els.btnDraw.textContent = "抽緊…";
    els.drawHint.textContent = "牌氣聚集緊…";
    els.deck.classList.add("drawing");

    const q = pendingQuestion;
    const th = pendingTheme;
    // Kick off AI (if eligible) in parallel with the draw animation.
    const resolvePromise = resolveReading(q, th);
    const date = today;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = reduceMotion ? 200 : SHUFFLE_MS;

    setTimeout(function () {
      if (ticket !== drawTicket) return;
      els.deck.classList.remove("drawing");
      els.deck.classList.add("reveal");

      setTimeout(async function () {
        if (ticket !== drawTicket) return;
        let reading = null;
        let fallback = null;
        let source = "keyword";
        try {
          const resolved = await resolvePromise;
          reading = resolved.reading;
          fallback = resolved.fallback;
          source = resolved.source || "keyword";
        } catch (e) {
          reading = stampReading(pickReading(q, th), new Date());
          fallback = "error";
          source = "keyword";
        }
        if (!reading) {
          reading = stampReading(pickReading(q, th), new Date());
          fallback = fallback || "error";
          source = "keyword";
        }
        if (ticket !== drawTicket) return;

        updateStreak(date);
        const state = {
          date: date,
          reading: reading,
          question: pendingQuestion || DEFAULT_QUESTION,
          theme: pendingTheme || DEFAULT_THEME,
          source: source
        };
        saveState(state);
        recordHistory(state);
        if (_fbUser) pushReadingMeta(state);
        fillResult(reading, date, state.question, state.theme, { reveal: true });
        showView("result");
        drawing = false;
        if (fallback === "limit" || fallback === "error") {
          showToast("今日一念 AI 額用完，改用牌庫對題");
        }
      }, reduceMotion ? 50 : REVEAL_GAP_MS);
    }, wait);
  }

  function buildShareText() {
    const state = loadState();
    if (!state) return "";
    const r = state.reading;
    const question = normalizeQuestion(state.question);
    const themeLine = r.askLabel || state.theme || DEFAULT_THEME;
    const lines = [
      "【今日一抽】",
      r.dayLine || formatDisplayDate(state.date),
      `主題：${themeLine}`,
      `一念：${question}`,
      `牌：${r.title}`
    ];
    if (r.aiLayer && r.reading) lines.push(r.reading);
    else if (r.image) lines.push(r.image);
    if (r.bridge) lines.push(r.bridge);
    if (!r.aiLayer && !r.image && r.reading) lines.push(r.reading);
    if (r.nudge) lines.push("提示：" + r.nudge);
    if (r.dayNote) lines.push(r.dayNote);
    lines.push("（僅供娛樂）");
    lines.push(SITE_URL);
    return lines.join("\n");
  }

  function copyResult() {
    const text = buildShareText();
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("已複製結果文案 ✓"),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function shareResult() {
    const text = buildShareText();
    if (!text) return;
    if (navigator.share) {
      navigator.share({
        title: "每日一抽",
        text,
        url: SITE_URL
      }).then(
        () => showToast("已打開分享"),
        () => copyResult()
      );
    } else {
      copyResult();
      showToast("已複製，可貼去 WhatsApp／IG");
    }
  }

  function downloadCard() {
    const card = els.resultCard;
    if (!card || typeof html2canvas !== "function") {
      showToast("下載暫時未能用，試下截圖");
      return;
    }
    showToast("整緊結果卡…");
    card.classList.remove("is-title-hold");
    html2canvas(card, {
      backgroundColor: "#141225",
      scale: 2,
      useCORS: true
    }).then((canvas) => {
      const link = document.createElement("a");
      link.download = "每日一抽-結果卡.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast("已下載結果卡 ✓");
    }).catch(() => {
      showToast("下載失敗，試下截圖分享");
    });
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("已複製結果文案 ✓");
    } catch {
      showToast("複製失敗，試下手動選取");
    }
    document.body.removeChild(ta);
  }

  function boot() {
    const state = loadState();
    const today = todayKey();

    if (state && state.date === today) {
      const aligned = alignReading(state);
      recordHistory(aligned);
      fillResult(aligned.reading, aligned.date, aligned.question, aligned.theme);
      showView("locked");
    } else {
      showView("home");
    }

    if (els.themeChips) {
      els.themeChips.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        els.themeChips.querySelectorAll(".chip").forEach((chip) => {
          chip.classList.toggle("is-on", chip === btn);
          chip.setAttribute("aria-pressed", chip === btn ? "true" : "false");
        });
      });
    }

    if (els.btnBrandHome) {
      els.btnBrandHome.addEventListener("click", function () {
        goHome();
      });
    }
    document.querySelectorAll("[data-nav=\"home\"]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        goHome();
      });
    });

    els.btnStart.addEventListener("click", startDrawFlow);
    els.btnDraw.addEventListener("click", runDraw);
    els.deck.addEventListener("click", runDraw);
    els.deck.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        runDraw();
      }
    });
    els.btnCopy.addEventListener("click", copyResult);
    if (els.btnShare) els.btnShare.addEventListener("click", shareResult);
    if (els.btnDownload) els.btnDownload.addEventListener("click", downloadCard);
    els.btnShowToday.addEventListener("click", () => {
      const s = alignReading(loadState());
      if (s) {
        fillResult(s.reading, s.date, s.question, s.theme);
        showView("result");
      }
    });

    if (els.btnAccount) {
      els.btnAccount.addEventListener("click", openAuthModal);
    }
    if (els.authClose) {
      els.authClose.addEventListener("click", closeAuthModal);
    }
    if (els.authModal) {
      els.authModal.addEventListener("click", (e) => {
        if (e.target === els.authModal) closeAuthModal();
      });
    }
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-auth]");
      if (btn) {
        e.preventDefault();
        openAuthModal();
      }
    });
    if (els.btnSignin) els.btnSignin.addEventListener("click", fbSignIn);
    if (els.btnSignup) els.btnSignup.addEventListener("click", fbSignUp);
    if (els.btnSignout) els.btnSignout.addEventListener("click", fbSignOut);
    if (els.authPass) {
      els.authPass.addEventListener("keydown", (e) => {
        if (e.key === "Enter") fbSignIn();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && els.authModal && !els.authModal.hidden) {
        closeAuthModal();
      }
    });

    initFirebase();
    updateAuthUI();
    refreshAiCreditsUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
