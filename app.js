// =====================================================================
// Bilim — dars o'yinlari platformasi
// =====================================================================
import { t, getLang, setLang } from "./i18n.js?v=20261216f";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js?v=20261216f";
import { courseRoutes } from "./course.js?v=20261216f";
import { examRoutes } from "./exam.js?v=20261216f";
import { reportRoutes } from "./report.js?v=20261216f";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: true, autoRefreshToken: true },
});

const $app = document.getElementById("app");
const $top = document.getElementById("topbar");
const TYPES = ["mcq", "tf", "fill", "match", "order"];
const MAX_MATERIAL = 60000;
const PAIR_COLORS = ["#2f6fdb", "#de4f3a", "#1c8a57", "#c98c00", "#7b3fd1", "#0f8a9c"];

let session = null;
let cleanups = [];
let rid = 0;
let keepState = false;
let saveHook = null;
let editCache = null;
let newCache = null;

// ---------------------------------------------------------------------
// Yordamchilar
// ---------------------------------------------------------------------
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tt = (k, v) => esc(t(k, v));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const clone = (o) => JSON.parse(JSON.stringify(o));

function onCleanup(fn) {
  cleanups.push(fn);
}
function every(ms, fn) {
  const id = setInterval(() => {
    if (!document.hidden) fn();
  }, ms);
  onCleanup(() => clearInterval(id));
}

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function errMsg(e) {
  const m = (e && (e.message || e.error_description || e.error)) || String(e || "");
  const codes = ["game_not_found", "game_closed", "name_required", "already_answered", "bad_player", "no_key", "bad_key", "rate_limited", "no_questions", "unauthorized", "busy", "timeout", "course_not_found", "not_member", "login_required", "not_allowed", "bad_index", "exam_not_found", "exam_closed", "no_attempts", "time_up", "exam_empty", "bad_code", "too_many_tries"];
  for (const c of codes) if (m.includes(c)) return t("e_" + c);
  if (/Failed to fetch|NetworkError|Load failed|network/i.test(m)) return t("e_network");
  if (/Invalid login credentials/i.test(m)) return t("e_invalid_credentials");
  return t("e_generic", { msg: m });
}

function errBox(e) {
  return `<div class="notice err" role="alert">${esc(typeof e === "string" ? e : errMsg(e))}</div>`;
}

async function rpc(fn, args) {
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw error;
  return data;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function grade(pct) {
  return pct >= 86 ? 5 : pct >= 71 ? 4 : pct >= 55 ? 3 : 2;
}

function fmtDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
}

function fmtDuration(ms) {
  if (!ms || ms < 0) return "";
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function baseUrl() {
  return location.origin + location.pathname;
}
function joinUrl(pin) {
  return `${baseUrl()}#/join/${pin}`;
}

function qrSvg(text) {
  try {
    const qr = window.qrcode(0, "M");
    qr.addData(text);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true, alt: "QR" });
  } catch {
    return "";
  }
}

function pinCells(pin) {
  return String(pin || "")
    .split("")
    .map((d) => `<span>${esc(d)}</span>`)
    .join("");
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if ($(`script[src="${src}"]`)) return resolve();
    const s = document.createElement("script");
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error("script_load_failed"));
    document.head.appendChild(s);
  });
}

function isStudentUser() {
  return session?.user?.user_metadata?.role === "student";
}

function teacherName() {
  const u = session?.user;
  return (u?.user_metadata?.full_name || (u?.email || "").split("@")[0] || "").trim();
}

function savePlayer(p) {
  try {
    localStorage.setItem("bilim_player", JSON.stringify(p));
  } catch {}
}
function loadPlayer() {
  try {
    return JSON.parse(localStorage.getItem("bilim_player") || "null");
  } catch {
    return null;
  }
}
function clearPlayer() {
  try {
    localStorage.removeItem("bilim_player");
  } catch {}
}

function blankQuestion(type) {
  switch (type) {
    case "mcq": return { type, q: "", options: ["", "", "", ""], answer: 0, explain: "" };
    case "tf": return { type, q: "", answer: true, explain: "" };
    case "fill": return { type, q: "", answer: "", accept: [], explain: "" };
    case "match": return { type, q: "", pairs: [["", ""], ["", ""], ["", ""]], explain: "" };
    case "order": return { type, q: "", items: ["", "", ""], explain: "" };
  }
}

// AI orqali savol yaratish (Supabase Edge Function)
async function aiGenerate(body) {
  const { data, error } = await sb.functions.invoke("generate", { body });
  if (error) {
    let code = "";
    try {
      const j = await error.context.json();
      code = j.error || "";
    } catch {}
    throw new Error(code || error.message || "generate_failed");
  }
  if (data?.error) throw new Error(data.error);
  return data;
}

// Fayldan matn olish: PDF, DOCX, TXT
async function readFileText(file) {
  const name = file.name.toLowerCase();
  if (name.endsWith(".txt") || name.endsWith(".md") || file.type.startsWith("text/")) return await file.text();
  if (name.endsWith(".pdf")) {
    const base = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/";
    const pdfjs = await import(base + "pdf.min.mjs");
    try {
      const blob = new Blob([`import "${base}pdf.worker.min.mjs";`], { type: "text/javascript" });
      pdfjs.GlobalWorkerOptions.workerPort = new Worker(URL.createObjectURL(blob), { type: "module" });
    } catch {
      pdfjs.GlobalWorkerOptions.workerSrc = base + "pdf.worker.min.mjs";
    }
    const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    let out = "";
    for (let p = 1; p <= doc.numPages && out.length < MAX_MATERIAL; p++) {
      const page = await doc.getPage(p);
      const tc = await page.getTextContent();
      out += tc.items.map((i) => i.str + (i.hasEOL ? "\n" : " ")).join("") + "\n\n";
    }
    return out;
  }
  if (name.endsWith(".docx")) {
    await loadScript("https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js");
    const r = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return r.value || "";
  }
  throw new Error("unsupported");
}

// ---------------------------------------------------------------------
// Yuqori panel va marshrutlash
// ---------------------------------------------------------------------
function renderTop(path) {
  if (path.startsWith("/screen/")) {
    $top.innerHTML = "";
    return;
  }
  const student = path.startsWith("/play") || path.startsWith("/join/");
  const learner = !!session && !student && isStudentUser();
  const teacher = !!session && !student && !learner;
  const cur = (p) => (path === p || (p === "/dars" && path.startsWith("/dars")) ? 'aria-current="page"' : "");
  $top.innerHTML = `
    <header class="topbar ${teacher || learner ? "teacher" : ""}">
      <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true"></span>bilim</a>
      ${teacher ? `<nav class="topnav" aria-label="menu">
        <a href="#/dashboard" ${cur("/dashboard")}>${tt("nav_games")}</a>
        <a href="#/new" ${cur("/new")}>${tt("nav_new")}</a>
        <a href="#/dars" ${cur("/dars")}>${tt("nav_dars")}</a>
      </nav>` : ""}
      ${learner ? `<nav class="topnav" aria-label="menu">
        <a href="#/dars" ${cur("/dars")}>${tt("nav_my_courses")}</a>
      </nav>` : ""}
      <div class="topbar-right">
        <div class="lang-switch" role="group" aria-label="Til / Язык">
          <button type="button" data-lang="uz" aria-pressed="${getLang() === "uz"}">UZ</button>
          <button type="button" data-lang="ru" aria-pressed="${getLang() === "ru"}">RU</button>
        </div>
        ${teacher || learner ? `<button type="button" class="btn small ghost" id="logoutBtn">${tt("nav_logout")}</button>` : ""}
        ${!session && !student && path !== "/login" ? `<a class="btn small ghost" href="#/login">${tt("nav_teacher")}</a>` : ""}
      </div>
    </header>`;
  $$("[data-lang]", $top).forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.lang === getLang()) return;
      if (saveHook) saveHook();
      setLang(b.dataset.lang);
      keepState = true;
      route();
    })
  );
  $("#logoutBtn", $top)?.addEventListener("click", async () => {
    await sb.auth.signOut();
    session = null;
    location.hash = "#/";
  });
}

const routes = [
  [/^\/?$/, viewHome],
  [/^\/join\/(\d{6})$/, viewJoin],
  [/^\/play$/, viewPlay],
  [/^\/login$/, viewLogin],
  [/^\/dashboard$/, viewDashboard, true, true],
  [/^\/new$/, viewNew, true, true],
  [/^\/edit\/([\w-]+)$/, viewEdit, true, true],
  [/^\/game\/([\w-]+)$/, viewWatch, true, true],
  [/^\/screen\/([\w-]+)$/, viewScreen, true, true],
  [/^\/report\/([\w-]+)$/, viewReport, true, true],
];

async function route() {
  cleanups.forEach((f) => {
    try {
      f();
    } catch {}
  });
  cleanups = [];
  saveHook = null;
  const my = ++rid;
  const keep = keepState;
  keepState = false;
  if (!keep) {
    editCache = null;
    newCache = null;
  }
  let path = location.hash.replace(/^#/, "") || "/";
  if (/access_token=|error_description=|type=signup/.test(path)) path = session ? (isStudentUser() ? "/dars" : "/dashboard") : "/login";
  for (const [re, fn, needAuth, teacherOnly] of routes) {
    const m = path.match(re);
    if (!m) continue;
    if (needAuth && !session) {
      try {
        sessionStorage.setItem("bilim_after_login", path);
      } catch {}
      location.hash = "#/login";
      return;
    }
    if (teacherOnly && isStudentUser()) {
      location.hash = "#/dars";
      return;
    }
    renderTop(path);
    if (!keep) window.scrollTo(0, 0);
    try {
      await fn({ live: () => my === rid }, ...m.slice(1));
    } catch (e) {
      console.error(e);
      if (my === rid) $app.innerHTML = `<div class="page narrow">${errBox(e)}</div>`;
    }
    return;
  }
  renderTop(path);
  $app.innerHTML = `<div class="page narrow"><div class="sheet"><h2>${tt("e_not_found")}</h2><p style="margin-top:12px"><a href="#/">${tt("play_home")}</a></p></div></div>`;
}

function loadingView() {
  $app.innerHTML = `<div class="page narrow"><div class="row"><div class="spinner"></div><span class="muted">${tt("loading")}</span></div></div>`;
}

// ---------------------------------------------------------------------
// Bosh sahifa: PIN kiritish
// ---------------------------------------------------------------------
function viewHome() {
  const cells = Array.from({ length: 6 }, (_, i) =>
    `<input type="text" inputmode="numeric" autocomplete="off" maxlength="1" aria-label="${i + 1}">`).join("");
  $app.innerHTML = `
  <div class="page">
    <section class="hero">
      <div class="hero-text">
        <h1>${tt("home_title")}</h1>
        <p class="lead">${tt("home_lead")}</p>
        <div class="hero-teacher">
          <span class="muted">${tt("home_teacher_q")}</span>
          ${session && isStudentUser()
            ? `<a class="btn ghost" href="#/dars">${tt("nav_my_courses")}</a>`
            : `<a class="btn ghost" href="${session ? "#/new" : "#/login"}">${tt("home_teacher_cta")}</a>
          ${session ? `<a href="#/dashboard">${tt("nav_games")}</a>` : ""}`}
        </div>
      </div>
      <form class="sheet pin-form stack" id="pinForm" novalidate>
        <div class="field">
          <label id="pinLabel">${tt("home_pin_label")}</label>
          <div class="pin-cells" role="group" aria-labelledby="pinLabel">${cells}</div>
          <span class="hint">${tt("home_pin_hint")}</span>
        </div>
        <div id="pinErr"></div>
        <button class="btn big block" type="submit">${tt("home_join")}</button>
      </form>
    </section>
    <section class="how" aria-label="${tt("how_title")}">
      ${[1, 2, 3].map((n) => `
        <div class="how-step">
          <div class="num" aria-hidden="true">${n}</div>
          <h3>${tt(`how_${n}_t`)}</h3>
          <p>${tt(`how_${n}_d`)}</p>
        </div>`).join("")}
    </section>
    <section style="margin-top:36px">
      <h2>${tt("types_title")}</h2>
      <div class="type-list">${TYPES.map((x) => `<span class="type-chip">${tt("t_" + x)}</span>`).join("")}</div>
    </section>
  </div>`;

  const inputs = $$(".pin-cells input");
  const form = $("#pinForm");
  const pin = () => inputs.map((i) => i.value).join("");
  const fill = (digits, from = 0) => {
    digits.split("").forEach((d, k) => {
      if (inputs[from + k]) inputs[from + k].value = d;
    });
    const next = inputs.find((i) => !i.value) || inputs[5];
    next.focus();
    if (pin().length === 6) form.requestSubmit();
  };
  inputs.forEach((inp, i) => {
    inp.addEventListener("input", () => {
      const d = inp.value.replace(/\D/g, "");
      inp.value = "";
      if (d) fill(d.slice(0, 6 - i), i);
    });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !inp.value && i > 0) {
        inputs[i - 1].value = "";
        inputs[i - 1].focus();
        e.preventDefault();
      }
      if (e.key === "ArrowLeft" && i > 0) inputs[i - 1].focus();
      if (e.key === "ArrowRight" && i < 5) inputs[i + 1].focus();
    });
    inp.addEventListener("paste", (e) => {
      const d = (e.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, 6);
      if (d) {
        e.preventDefault();
        inputs.forEach((x) => (x.value = ""));
        fill(d, 0);
      }
    });
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (pin().length !== 6) {
      $("#pinErr").innerHTML = errBox(t("home_pin_hint"));
      inputs.find((i) => !i.value)?.focus();
      return;
    }
    location.hash = `#/join/${pin()}`;
  });
  if (window.matchMedia("(min-width: 900px)").matches) inputs[0].focus();
}

// ---------------------------------------------------------------------
// O'quvchi: ism kiritish
// ---------------------------------------------------------------------
async function viewJoin({ live }, pin) {
  loadingView();
  let game;
  try {
    game = await rpc("game_by_pin", { p_pin: pin });
  } catch (e) {
    if (live()) $app.innerHTML = `<div class="page play">${errBox(e)}</div>`;
    return;
  }
  if (!live()) return;
  if (!game) {
    $app.innerHTML = `<div class="page play"><div class="sheet stack">
      ${errBox(t("e_game_not_found"))}
      <a class="btn ghost" href="#/">${tt("btn_back")}</a></div></div>`;
    return;
  }
  const saved = loadPlayer();
  const canResume = saved && saved.pin === pin && !saved.finished;
  $app.innerHTML = `
  <div class="page play">
    <form class="sheet stack" id="joinForm" novalidate>
      <div>
        <p class="muted small">PIN ${esc(pin)}</p>
        <h1 style="font-size:clamp(1.6rem,5vw,2.2rem)">${esc(game.title || "bilim")}</h1>
        ${game.description ? `<p class="muted" style="margin-top:8px">${esc(game.description)}</p>` : ""}
        <p class="muted small" style="margin-top:8px">${tt("q_count", { n: game.count })}</p>
      </div>
      <div class="field">
        <label for="pname">${tt("play_name_label")}</label>
        <input id="pname" type="text" maxlength="40" autocomplete="name" placeholder="${tt("play_name_ph")}" value="${esc(saved?.name || session?.user?.user_metadata?.full_name || "")}">
      </div>
      <div id="joinErr"></div>
      <button class="btn big block" type="submit">${tt("play_start")}</button>
      ${canResume ? `<button class="btn ghost block" type="button" id="resumeBtn">${tt("play_resume")}: ${esc(saved.name)}</button>` : ""}
    </form>
  </div>`;
  $("#pname").focus();
  $("#resumeBtn")?.addEventListener("click", () => (location.hash = "#/play"));
  $("#joinForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#pname").value.trim();
    if (!name) {
      $("#joinErr").innerHTML = errBox(t("e_name_required"));
      return;
    }
    const btn = e.submitter || $("#joinForm button[type=submit]");
    btn.disabled = true;
    try {
      const r = await rpc("join_game", { p_pin: pin, p_name: name });
      savePlayer({ pin, name, player_id: r.player_id, token: r.token, finished: false });
      location.hash = "#/play";
    } catch (err) {
      $("#joinErr").innerHTML = errBox(err);
      btn.disabled = false;
    }
  });
}

// ---------------------------------------------------------------------
// O'quvchi: o'yin
// ---------------------------------------------------------------------
async function viewPlay({ live }) {
  const me = loadPlayer();
  if (!me) {
    location.hash = "#/";
    return;
  }
  loadingView();
  let st;
  try {
    st = await rpc("player_state", { p_player: me.player_id, p_token: me.token });
  } catch (e) {
    if (!live()) return;
    if (errMsg(e) === t("e_bad_player")) clearPlayer();
    $app.innerHTML = `<div class="page play"><div class="sheet stack">${errBox(e)}
      <div class="row"><button class="btn" id="retry">${tt("play_start")}</button><a class="btn ghost" href="#/">${tt("play_home")}</a></div></div></div>`;
    $("#retry").addEventListener("click", () => route());
    return;
  }
  if (!live()) return;

  const qs = st.questions || [];
  const n = qs.length;
  const home = st.mode === "home";
  const courseId = st.game?.course_id || me.course_id || null;
  const done = new Set((st.answered || []).map((a) => a.q));
  let score = st.score || 0;
  let correct = st.correct || 0;

  const nextIndex = () => {
    for (let i = 0; i < n; i++) if (!done.has(i)) return i;
    return -1;
  };

  function head(i) {
    return `
      <div class="play-head">
        <div class="play-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${done.size}"><i style="width:${n ? (done.size / n) * 100 : 0}%"></i></div>
        <span class="play-score">${tt("play_score", { n: score })}</span>
      </div>
      <div class="play-meta"><span>${tt("play_q_of", { i: i + 1, n })}${home ? ` <b class="hp-tag">${tt("hp_badge")}</b>` : ""}</span><span>${tt("t_" + qs[i].type)}</span></div>`;
  }

  async function showResult() {
    me.finished = true;
    savePlayer(me);
    $app.innerHTML = `<div class="page play"><div class="sheet plain result" id="res"><div class="row" style="justify-content:center"><div class="spinner"></div></div></div></div>`;
    let lb = null;
    try {
      lb = await rpc("game_leaderboard", { p_player: me.player_id, p_token: me.token });
    } catch {}
    if (!live()) return;
    const pct = n ? Math.round((correct / n) * 100) : 0;
    const g = grade(pct);
    $("#res").innerHTML = `
      <h1 style="font-size:1.6rem">${tt("play_done_title")}</h1>
      <div class="grade" aria-label="${tt("rep_grade")}: ${g}">${g}</div>
      <div class="praise">${tt("praise_" + g)}</div>
      <div class="score">${tt("play_done_score", { n: score })}</div>
      <p class="muted">${tt("play_done_correct", { c: correct, n })}</p>
      ${lb && lb.total ? `<p style="margin-top:6px;font-weight:600">${tt("play_rank", { rank: lb.rank, total: lb.total })}</p>` : ""}
      ${home ? `<p class="muted small" style="margin-top:6px">${tt("hp_note")}</p>` : ""}
      ${lb && lb.top?.length ? `
        <h3 style="margin-top:24px;text-align:left">${tt(home ? "hp_top" : "play_top")}</h3>
        <ol class="top-list">${lb.top.map((r, k) => `<li class="${r.me ? "me" : ""}"><span>${k + 1}. ${esc(r.name)}</span><b>${esc(r.score)}</b></li>`).join("")}</ol>` : ""}
      <div class="row" style="justify-content:center;margin-top:24px">
        <button class="btn" id="again">${tt(home ? "hp_again" : "play_again")}</button>
        ${courseId && session ? `<a class="btn ghost" href="#/dars/${esc(courseId)}" id="home">${tt("hp_back_course")}</a>`
          : `<a class="btn ghost" href="#/" id="home">${tt("play_home")}</a>`}
      </div>`;
    $("#again").addEventListener("click", async () => {
      if (!home) {
        clearPlayer();
        location.hash = `#/join/${me.pin}`;
        return;
      }
      $("#again").disabled = true;
      try {
        const r = await rpc("home_start", { p_game: me.game_id });
        savePlayer({ ...me, player_id: r.player_id, token: r.token, finished: false });
        route();
      } catch (e) {
        toast(errMsg(e));
        $("#again").disabled = false;
      }
    });
    $("#home").addEventListener("click", () => clearPlayer());
  }

  function revealHtml(q, rv) {
    if (!rv) return "";
    let body = "";
    if (q.type === "mcq") body = esc(q.options[rv.answer]);
    else if (q.type === "tf") body = esc(rv.answer ? t("play_true") : t("play_false"));
    else if (q.type === "fill") body = esc(rv.answer);
    else if (q.type === "match") body = `<ul>${(rv.pairs || []).map((p) => `<li>${esc(p[0])} — ${esc(p[1])}</li>`).join("")}</ul>`;
    else if (q.type === "order") body = `<ol>${(rv.items || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
    return `<p><b>${tt("play_correct_was")}</b> ${q.type === "match" || q.type === "order" ? "" : body}</p>${q.type === "match" || q.type === "order" ? body : ""}`;
  }

  function showQuestion(i) {
    const q = qs[i];
    const started = performance.now();
    let locked = false;
    let body = "";

    if (q.type === "mcq") {
      body = `<div class="options">${q.options.map((o, k) => `
        <button type="button" class="opt" data-k="${k}"><span class="letter">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
    } else if (q.type === "tf") {
      body = `<div class="options tf">
        <button type="button" class="opt" data-v="true"><span class="letter">A</span><span>${tt("play_true")}</span></button>
        <button type="button" class="opt" data-v="false"><span class="letter">B</span><span>${tt("play_false")}</span></button></div>`;
    } else if (q.type === "fill") {
      body = `<form class="fill-row" id="fillForm"><input type="text" id="fillIn" autocomplete="off" aria-label="${tt("play_fill_ph")}" placeholder="${tt("play_fill_ph")}">
        <button class="btn big" type="submit">${tt("play_submit")}</button></form>`;
    } else if (q.type === "match") {
      body = `<p class="muted small" style="margin-top:10px">${tt("play_match_hint")}</p>
        <div class="match"><div class="match-col" id="mL"></div><div class="match-col" id="mR"></div></div>
        <button class="btn big block" type="button" id="matchGo" style="margin-top:14px" disabled>${tt("play_submit")}</button>`;
    } else if (q.type === "order") {
      body = `<p class="muted small" style="margin-top:10px">${tt("play_order_hint")}</p>
        <ol class="order-list" id="ordList"></ol>
        <button class="btn big block" type="button" id="ordGo" style="margin-top:14px">${tt("play_submit")}</button>`;
    }

    const qText = q.type === "fill"
      ? esc(q.q).replace("___", `<span class="blank" aria-label="___">&nbsp;</span>`)
      : esc(q.q);

    $app.innerHTML = `<div class="page play">
      ${head(i)}
      <div class="sheet plain">
        <p class="play-q">${qText}</p>
        ${body}
        <div id="fb" aria-live="polite"></div>
        <p class="muted small" style="margin-top:14px">${tt("play_speed")}</p>
      </div></div>`;

    async function submit(response, markFn) {
      if (locked) return;
      locked = true;
      $$("#app button, #app input").forEach((b) => (b.disabled = true));
      let r;
      try {
        r = await rpc("submit_answer", {
          p_player: me.player_id, p_token: me.token, p_index: i,
          p_response: response, p_time_ms: Math.round(performance.now() - started),
        });
      } catch (e) {
        if (!live()) return;
        if (errMsg(e) === t("e_already_answered")) return route();
        $("#fb").innerHTML = errBox(e);
        locked = false;
        $$("#app button, #app input").forEach((b) => (b.disabled = false));
        return;
      }
      if (!live()) return;
      done.add(i);
      score = r.score;
      if (r.correct) correct++;
      if (markFn) markFn(r);
      const last = nextIndex() === -1;
      $(".play-score").textContent = t("play_score", { n: score });
      $(".play-progress > i").style.width = `${(done.size / n) * 100}%`;
      $("#fb").innerHTML = `
        <div class="feedback feedback-enter ${r.correct ? "right" : "wrong"}">
          <span class="verdict">${tt(r.correct ? "play_right" : "play_wrong")}</span>
          ${r.correct ? `<span class="pts">${tt("play_points", { n: r.points })}</span>` : ""}
          ${r.correct ? "" : revealHtml(q, r.reveal)}
          ${r.reveal?.explain ? `<p>${esc(r.reveal.explain)}</p>` : ""}
        </div>
        <button class="btn big block" id="nextBtn" style="margin-top:14px">${tt(last ? "play_finish" : "play_next")}</button>`;
      const nb = $("#nextBtn");
      nb.focus();
      nb.addEventListener("click", () => {
        const k = nextIndex();
        if (k === -1) showResult();
        else showQuestion(k);
      });
    }

    if (q.type === "mcq") {
      $$(".opt").forEach((b) =>
        b.addEventListener("click", () =>
          submit(Number(b.dataset.k), (r) => {
            b.classList.add(r.correct ? "is-right" : "is-wrong");
            if (!r.correct && r.reveal) $(`.opt[data-k="${r.reveal.answer}"]`)?.classList.add("is-right");
          })
        )
      );
    } else if (q.type === "tf") {
      $$(".opt").forEach((b) =>
        b.addEventListener("click", () =>
          submit(b.dataset.v === "true", (r) => {
            b.classList.add(r.correct ? "is-right" : "is-wrong");
            if (!r.correct && r.reveal) $(`.opt[data-v="${r.reveal.answer}"]`)?.classList.add("is-right");
          })
        )
      );
    } else if (q.type === "fill") {
      const inp = $("#fillIn");
      inp.focus();
      $("#fillForm").addEventListener("submit", (e) => {
        e.preventDefault();
        if (!inp.value.trim()) return inp.focus();
        submit(inp.value.trim(), (r) => inp.classList.add(r.correct ? "is-right" : "is-wrong"));
      });
    } else if (q.type === "match") {
      const left = q.left || [];
      const right = shuffle(q.right || []);
      const pairOf = new Array(left.length).fill(null); // chap indeks -> o'ng indeks
      let sel = null;
      const draw = () => {
        $("#mL").innerHTML = left.map((x, k) => {
          const p = pairOf[k];
          return `<button type="button" class="chip ${sel === k ? "sel" : ""}" data-l="${k}" ${p !== null ? `data-pair style="--pc:${PAIR_COLORS[k % PAIR_COLORS.length]}"` : ""}>${esc(x)}</button>`;
        }).join("");
        $("#mR").innerHTML = right.map((x, k) => {
          const owner = pairOf.indexOf(k);
          return `<button type="button" class="chip" data-r="${k}" ${owner !== -1 ? `data-pair style="--pc:${PAIR_COLORS[owner % PAIR_COLORS.length]}"` : ""}>${esc(x)}</button>`;
        }).join("");
        $("#matchGo").disabled = locked || pairOf.some((p) => p === null);
        if (locked) $$("#mL button, #mR button").forEach((b) => (b.disabled = true));
      };
      draw();
      $(".match").addEventListener("click", (e) => {
        if (locked) return;
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.l !== undefined) {
          sel = Number(b.dataset.l);
        } else if (b.dataset.r !== undefined) {
          const r = Number(b.dataset.r);
          const owner = pairOf.indexOf(r);
          if (sel === null) {
            if (owner !== -1) pairOf[owner] = null;
          } else {
            if (owner !== -1) pairOf[owner] = null;
            pairOf[sel] = r;
            sel = pairOf.findIndex((p) => p === null);
            if (sel === -1) sel = null;
          }
        }
        draw();
      });
      $("#matchGo").addEventListener("click", () =>
        submit(pairOf.map((r) => right[r]), (r) => {
          locked = true;
          draw();
          const truth = new Map((r.reveal?.pairs || []).map((p) => [p[0], p[1]]));
          $$("#mL .chip").forEach((c) => {
            const k = Number(c.dataset.l);
            c.classList.add(truth.get(left[k]) === right[pairOf[k]] ? "is-right" : "is-wrong");
          });
        })
      );
    } else if (q.type === "order") {
      let items = shuffle(q.items || []);
      const draw = () => {
        $("#ordList").innerHTML = items.map((x, k) => `
          <li><span class="n">${k + 1}</span><span>${esc(x)}</span>
            <button type="button" class="icon-btn" data-up="${k}" aria-label="${tt("edit_up")}" ${k === 0 || locked ? "disabled" : ""}>↑</button>
            <button type="button" class="icon-btn" data-down="${k}" aria-label="${tt("edit_down")}" ${k === items.length - 1 || locked ? "disabled" : ""}>↓</button>
          </li>`).join("");
      };
      draw();
      $("#ordList").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b || locked) return;
        const k = Number(b.dataset.up ?? b.dataset.down);
        const j = b.dataset.up !== undefined ? k - 1 : k + 1;
        if (j < 0 || j >= items.length) return;
        [items[k], items[j]] = [items[j], items[k]];
        draw();
        $(`#ordList [data-${b.dataset.up !== undefined ? "up" : "down"}="${j}"]`)?.focus();
      });
      $("#ordGo").addEventListener("click", () => submit(items.slice(), () => { locked = true; draw(); }));
    }
  }

  if (!home && st.game?.status !== "active" && nextIndex() !== -1) {
    $app.innerHTML = `<div class="page play"><div class="sheet stack">${errBox(t("e_game_closed"))}
      <a class="btn ghost" href="#/">${tt("play_home")}</a></div></div>`;
    return;
  }
  const k = nextIndex();
  if (k === -1 || st.finished) showResult();
  else showQuestion(k);
}

// ---------------------------------------------------------------------
// O'qituvchi: kirish / ro'yxatdan o'tish
// ---------------------------------------------------------------------
function viewLogin() {
  if (session) {
    location.hash = isStudentUser() ? "#/dars" : "#/dashboard";
    return;
  }
  let wantRole = "teacher";
  try {
    wantRole = sessionStorage.getItem("bilim_signup_role") === "student" ? "student" : "teacher";
  } catch {}
  let mode = wantRole === "student" ? "signup" : "login";
  const draw = () => {
    $app.innerHTML = `
    <div class="page narrow" style="max-width:520px">
      <form class="sheet stack" id="authForm" novalidate>
        <h1 style="font-size:1.8rem">${tt(mode === "login" ? "auth_title_login_any" : "auth_title_signup")}</h1>
        ${mode === "signup" ? `
          <fieldset class="field" style="border:0;padding:0;margin:0">
            <legend style="font-weight:600;margin-bottom:6px">${tt("auth_role")}</legend>
            <div class="checks">
              <label class="check"><input type="radio" name="aRole" value="teacher" ${wantRole === "teacher" ? "checked" : ""}>${tt("role_teacher")}</label>
              <label class="check"><input type="radio" name="aRole" value="student" ${wantRole === "student" ? "checked" : ""}>${tt("role_student")}</label>
            </div>
          </fieldset>
          <div class="field"><label for="aName">${tt("auth_name")}</label><input id="aName" type="text" autocomplete="name" maxlength="60"></div>` : ""}
        <div class="field"><label for="aEmail">${tt("auth_email")}</label><input id="aEmail" type="email" autocomplete="email"></div>
        <div class="field"><label for="aPass">${tt("auth_password")}</label>
          <input id="aPass" type="password" autocomplete="${mode === "login" ? "current-password" : "new-password"}" minlength="6">
          ${mode === "signup" ? `<span class="hint">${tt("auth_password_hint")}</span>` : ""}</div>
        <div id="authMsg"></div>
        <button class="btn big block" type="submit">${tt(mode === "login" ? "auth_login" : "auth_signup")}</button>
        <p><button type="button" class="linkbtn" id="authToggle">${tt(mode === "login" ? "auth_to_signup" : "auth_to_login")}</button></p>
      </form>
    </div>`;
    $(mode === "signup" ? "#aName" : "#aEmail").focus();
    $("#authToggle").addEventListener("click", () => {
      mode = mode === "login" ? "signup" : "login";
      draw();
    });
    $("#authForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = $("#aEmail").value.trim();
      const password = $("#aPass").value;
      const btn = $("#authForm button[type=submit]");
      btn.disabled = true;
      $("#authMsg").innerHTML = "";
      try {
        if (mode === "login") {
          const { data, error } = await sb.auth.signInWithPassword({ email, password });
          if (error) throw error;
          session = data.session;
        } else {
          const full_name = $("#aName").value.trim();
          const role = $('input[name="aRole"]:checked')?.value === "student" ? "student" : "teacher";
          const { data, error } = await sb.auth.signUp({
            email, password, options: { data: { full_name, role }, emailRedirectTo: baseUrl() },
          });
          if (error) throw error;
          if (!data.session) {
            $("#authMsg").innerHTML = `<div class="notice ok">${tt("auth_check_email")}</div>`;
            mode = "login";
            btn.disabled = false;
            return;
          }
          session = data.session;
        }
        let next = isStudentUser() ? "/dars" : "/dashboard";
        try {
          next = sessionStorage.getItem("bilim_after_login") || next;
          sessionStorage.removeItem("bilim_after_login");
          sessionStorage.removeItem("bilim_signup_role");
        } catch {}
        location.hash = "#" + next;
      } catch (err) {
        $("#authMsg").innerHTML = errBox(err);
        btn.disabled = false;
      }
    });
  };
  draw();
}

// ---------------------------------------------------------------------
// O'qituvchi: o'yinlar ro'yxati
// ---------------------------------------------------------------------
async function viewDashboard({ live }) {
  loadingView();
  let games = await rpc("my_games");
  if (!live()) return;
  let filter = "all";
  let query = "";

  $app.innerHTML = `
  <div class="page">
    <div class="dash-head">
      <h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${tt("dash_hello", { name: teacherName() })}</h1>
      <div class="dash-stats" id="dashStats"></div>
    </div>
    <div class="toolbar">
      <a class="btn" href="#/new">${tt("nav_new")}</a>
      <input type="search" id="dSearch" placeholder="${tt("dash_search")}" aria-label="${tt("dash_search")}">
      <div class="seg" id="dFilter" role="group"></div>
    </div>
    <div id="dList"></div>
  </div>`;

  const drawStats = () => {
    const playing = games.reduce((s, g) => s + g.playing_now, 0);
    const attempts = games.reduce((s, g) => s + g.attempts, 0);
    $("#dashStats").innerHTML = `
      <div class="stat"><b>${playing}</b><span>${tt("dash_playing")}</span></div>
      <div class="stat"><b>${attempts}</b><span>${tt("dash_attempts")}</span></div>`;
  };

  const drawList = () => {
    const counts = { all: games.length, active: 0, draft: 0, closed: 0 };
    games.forEach((g) => counts[g.status]++);
    $("#dFilter").innerHTML = ["all", "active", "draft", "closed"].map((f) =>
      `<button type="button" data-f="${f}" aria-pressed="${filter === f}">${tt("f_" + f)}<span class="count">${counts[f]}</span></button>`).join("");
    const q = query.toLowerCase();
    const list = games.filter((g) => (filter === "all" || g.status === filter) && (!q || (g.title || "").toLowerCase().includes(q)));
    if (!games.length) {
      $("#dList").innerHTML = `<div class="empty"><h2>${tt("dash_empty_t")}</h2><p class="muted">${tt("dash_empty_d")}</p>
        <a class="btn" href="#/new" style="margin-top:16px">${tt("nav_new")}</a></div>`;
      return;
    }
    if (!list.length) {
      $("#dList").innerHTML = `<p class="muted" style="margin-top:24px">${tt("dash_nothing_found")}</p>`;
      return;
    }
    $("#dList").innerHTML = `<ul class="game-list">${list.map((g) => `
      <li class="game-row">
        <div>
          <span class="pill ${esc(g.status)}">${tt("st_" + g.status)}</span>
          <h3 style="margin-top:4px"><a href="#/${g.status === "draft" ? "edit" : "game"}/${esc(g.id)}">${esc(g.title || "—")}</a></h3>
          <div class="game-meta">
            <span>${tt("q_count", { n: g.question_count })}</span>
            <span>${tt("attempts_n", { n: g.attempts })}</span>
            ${g.playing_now ? `<span style="color:var(--ok);font-weight:600">${tt("playing_n", { n: g.playing_now })}</span>` : ""}
            ${g.pin && g.status === "active" ? `<span>PIN ${esc(g.pin)}</span>` : ""}
            <span>${esc(fmtDate(g.created_at))}</span>
          </div>
        </div>
        <div class="game-actions">
          ${g.status !== "draft" ? `<a class="btn small" href="#/game/${esc(g.id)}">${tt("btn_watch")}</a>` : ""}
          <a class="btn small ghost" href="#/edit/${esc(g.id)}">${tt("btn_edit")}</a>
          <button type="button" class="btn small ghost" data-copy="${esc(g.id)}">${tt("btn_copy")}</button>
          <button type="button" class="btn small danger" data-del="${esc(g.id)}">${tt("btn_delete")}</button>
        </div>
      </li>`).join("")}</ul>`;
  };

  drawStats();
  drawList();
  $("#dSearch").addEventListener("input", (e) => {
    query = e.target.value;
    drawList();
  });
  $("#dFilter").addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    filter = b.dataset.f;
    drawList();
  });
  $("#dList").addEventListener("click", async (e) => {
    const c = e.target.closest("[data-copy]");
    const d = e.target.closest("[data-del]");
    if (c) {
      c.disabled = true;
      const { data: src, error } = await sb.from("games").select("title,description,lang,questions,settings").eq("id", c.dataset.copy).single();
      if (error) return toast(errMsg(error));
      const { data: ins, error: e2 } = await sb.from("games").insert({ ...src, title: `${src.title} ${t("copy_suffix")}`.trim() }).select("id").single();
      if (e2) return toast(errMsg(e2));
      location.hash = `#/edit/${ins.id}`;
    }
    if (d) {
      const g = games.find((x) => x.id === d.dataset.del);
      if (!confirm(t("confirm_delete", { title: g?.title || "" }))) return;
      const { error } = await sb.from("games").delete().eq("id", d.dataset.del);
      if (error) return toast(errMsg(error));
      games = games.filter((x) => x.id !== d.dataset.del);
      drawStats();
      drawList();
    }
  });
  every(10000, async () => {
    try {
      const fresh = await rpc("my_games");
      if (!live()) return;
      games = fresh;
      drawStats();
      drawList();
    } catch {}
  });
}

// ---------------------------------------------------------------------
// O'qituvchi: yangi o'yin (AI bilan)
// ---------------------------------------------------------------------
function viewNew() {
  const st = newCache || {
    src: "topic", text: "", fileText: "", fileName: "", topic: "",
    lang: getLang(), count: 10, types: ["mcq", "tf", "fill", "match", "order"], level: "school", extra: "",
  };
  newCache = st;
  const levels = ["primary", "school", "college", "uni", "adult"];

  $app.innerHTML = `
  <div class="page narrow">
    <h1 style="font-size:clamp(1.8rem,4vw,2.4rem);margin-bottom:20px">${tt("new_title")}</h1>
    <form class="sheet stack" id="newForm" novalidate>
      <div class="seg" role="group" id="srcSeg">
        ${["topic", "text", "file"].map((s) => `<button type="button" data-src="${s}" aria-pressed="${st.src === s}">${tt("src_" + s)}</button>`).join("")}
      </div>
      <div id="srcBox"></div>
      <div class="grid-2">
        <div class="field"><label for="nLang">${tt("set_lang")}</label>
          <select id="nLang"><option value="uz" ${st.lang === "uz" ? "selected" : ""}>${tt("lang_uz")}</option><option value="ru" ${st.lang === "ru" ? "selected" : ""}>${tt("lang_ru")}</option></select></div>
        <div class="field"><label for="nCount">${tt("set_count")}</label>
          <select id="nCount">${[5, 10, 15, 20, 25, 30].map((c) => `<option ${st.count === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
        <div class="field"><label for="nLevel">${tt("set_level")}</label>
          <select id="nLevel">${levels.map((l) => `<option value="${l}" ${st.level === l ? "selected" : ""}>${tt("lvl_" + l)}</option>`).join("")}</select></div>
      </div>
      <fieldset class="field" style="border:0;padding:0;margin:0">
        <legend style="font-weight:600;margin-bottom:6px">${tt("set_types")}</legend>
        <div class="checks">${TYPES.map((x) => `<label class="check"><input type="checkbox" value="${x}" ${st.types.includes(x) ? "checked" : ""}>${tt("t_" + x)}</label>`).join("")}</div>
      </fieldset>
      <div class="field"><label for="nExtra">${tt("set_extra")}</label>
        <input id="nExtra" type="text" maxlength="300" placeholder="${tt("set_extra_ph")}" value="${esc(st.extra)}"></div>
      <div id="newMsg" aria-live="polite"></div>
      <div class="row">
        <button class="btn big" type="submit" id="genBtn">${tt("btn_generate")}</button>
        <button class="btn ghost" type="button" id="manualBtn">${tt("btn_manual")}</button>
      </div>
    </form>
  </div>`;

  const collect = () => {
    st.lang = $("#nLang").value;
    st.count = Number($("#nCount").value);
    st.level = $("#nLevel").value;
    st.extra = $("#nExtra").value;
    st.types = $$('.checks input:checked').map((i) => i.value);
    if ($("#nText")) st.text = $("#nText").value;
    if ($("#nTopic")) st.topic = $("#nTopic").value;
  };
  saveHook = collect;

  const drawSrc = () => {
    const box = $("#srcBox");
    if (st.src === "text") {
      box.innerHTML = `<div class="field"><label for="nText" class="sr-only">${tt("src_text")}</label>
        <textarea id="nText" rows="10" placeholder="${tt("src_text_ph")}">${esc(st.text)}</textarea></div>`;
    } else if (st.src === "topic") {
      box.innerHTML = `<div class="field"><label for="nTopic" class="sr-only">${tt("src_topic")}</label>
        <input id="nTopic" type="text" maxlength="300" placeholder="${tt("src_topic_ph")}" value="${esc(st.topic)}"></div>`;
    } else {
      box.innerHTML = `<label class="dropzone" id="drop">
          <span class="muted">${tt("src_file_hint")}</span>
          <span class="btn ghost small">${tt("src_file_pick")}</span>
          <input type="file" id="nFile" accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" class="sr-only">
        </label>
        <div id="fileMsg" style="margin-top:10px">${st.fileName ? `<div class="notice ok">${tt("src_file_ok", { name: st.fileName, n: st.fileText.length })}</div>` : ""}</div>`;
      const handle = async (file) => {
        if (!file) return;
        $("#fileMsg").innerHTML = `<div class="row"><div class="spinner"></div><span>${tt("src_file_read")}</span></div>`;
        try {
          const txt = (await readFileText(file)).replace(/\n{3,}/g, "\n\n").trim();
          if (!txt) throw new Error("empty");
          st.fileText = txt;
          st.fileName = file.name;
          $("#fileMsg").innerHTML = `<div class="notice ok">${tt("src_file_ok", { name: file.name, n: txt.length })}</div>`;
        } catch {
          st.fileText = "";
          st.fileName = "";
          $("#fileMsg").innerHTML = errBox(t("src_file_err"));
        }
      };
      $("#nFile").addEventListener("change", (e) => handle(e.target.files[0]));
      const drop = $("#drop");
      ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("drag"); }));
      ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("drag"); }));
      drop.addEventListener("drop", (e) => handle(e.dataTransfer.files[0]));
    }
  };
  drawSrc();

  $("#srcSeg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-src]");
    if (!b) return;
    collect();
    st.src = b.dataset.src;
    $$("#srcSeg button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    drawSrc();
  });

  $("#manualBtn").addEventListener("click", async () => {
    collect();
    const { data, error } = await sb.from("games").insert({ title: "", lang: st.lang, questions: [], settings: {} }).select("id").single();
    if (error) return ($("#newMsg").innerHTML = errBox(error));
    newCache = null;
    location.hash = `#/edit/${data.id}`;
  });

  $("#newForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    collect();
    const material = st.src === "text" ? st.text.trim() : st.src === "file" ? st.fileText : "";
    const topic = st.src === "topic" ? st.topic.trim() : "";
    if (!material && !topic) return ($("#newMsg").innerHTML = errBox(t("need_source")));
    if (!st.types.length) return ($("#newMsg").innerHTML = errBox(t("need_types")));
    const trimmed = material.length > MAX_MATERIAL;
    const settings = { material: material.slice(0, MAX_MATERIAL), topic, level: t("lvl_" + st.level), types: st.types, extra: st.extra.trim(), count: st.count };
    $("#genBtn").disabled = true;
    $("#manualBtn").disabled = true;
    $("#newMsg").innerHTML = `${trimmed ? `<div class="notice" style="margin-bottom:10px">${tt("src_trimmed", { n: MAX_MATERIAL })}</div>` : ""}
      <div class="gen-wait"><div class="spinner"></div><span>${tt("gen_wait")}</span></div>`;
    try {
      const r = await aiGenerate({ ...settings, lang: st.lang });
      const { data, error } = await sb.from("games").insert({
        title: r.title || topic || "", description: r.description || "", lang: st.lang, questions: r.questions, settings,
      }).select("id").single();
      if (error) throw error;
      newCache = null;
      location.hash = `#/edit/${data.id}`;
    } catch (err) {
      $("#newMsg").innerHTML = errBox(err);
      $("#genBtn").disabled = false;
      $("#manualBtn").disabled = false;
    }
  });
}

// ---------------------------------------------------------------------
// O'qituvchi: savollar muharriri
// ---------------------------------------------------------------------
function validateQuestions(qs) {
  const errs = [];
  qs.forEach((q, i) => {
    const n = i + 1;
    const s = (v) => String(v ?? "").trim();
    if (!s(q.q) && q.type !== "match" && q.type !== "order") errs.push(t("err_q_empty", { n }));
    if (q.type === "mcq" && q.options.filter((o) => s(o)).length !== 4) errs.push(t("err_mcq", { n }));
    if (q.type === "fill" && (!s(q.q).includes("___") || !s(q.answer))) errs.push(t("err_fill", { n }));
    if (q.type === "match") {
      const full = q.pairs.filter((p) => s(p[0]) && s(p[1]));
      if (full.length < 3 || new Set(full.map((p) => s(p[0]))).size !== full.length || new Set(full.map((p) => s(p[1]))).size !== full.length)
        errs.push(t("err_match", { n }));
    }
    if (q.type === "order") {
      const items = q.items.map(s).filter(Boolean);
      if (items.length < 3 || new Set(items).size !== items.length) errs.push(t("err_order", { n }));
    }
  });
  return errs;
}

function cleanQuestions(qs, strict) {
  const s = (v) => String(v ?? "").trim();
  return qs.map((q) => {
    const base = { type: q.type, q: s(q.q), explain: s(q.explain) };
    if (q.type === "mcq") return { ...base, options: q.options.map(s), answer: Number(q.answer) || 0 };
    if (q.type === "tf") return { ...base, answer: !!q.answer };
    if (q.type === "fill") return { ...base, answer: s(q.answer), accept: (q.accept || []).map(s).filter(Boolean) };
    if (q.type === "match") {
      const pairs = q.pairs.map((p) => [s(p[0]), s(p[1])]);
      return { ...base, q: base.q || t("t_match"), pairs: strict ? pairs.filter((p) => p[0] && p[1]) : pairs };
    }
    if (q.type === "order") {
      const items = q.items.map(s);
      return { ...base, q: base.q || t("t_order"), items: strict ? items.filter(Boolean) : items };
    }
    return base;
  });
}

function qEditorBody(q, i) {
  const qField = (labelKey) => `<div class="field"><label for="q${i}">${tt(labelKey)}</label>
    <textarea id="q${i}" rows="2" data-q="${i}" data-f="q">${esc(q.q)}</textarea></div>`;
  let b = "";
  if (q.type === "mcq") {
    b = qField("edit_q") + `<div>${q.options.map((o, k) => `
      <div class="opt-row">
        <input type="radio" name="ans${i}" data-q="${i}" data-f="ans" value="${k}" ${Number(q.answer) === k ? "checked" : ""} aria-label="${tt("edit_correct")}: ${tt("edit_option", { n: k + 1 })}">
        <input type="text" data-q="${i}" data-f="opt" data-k="${k}" value="${esc(o)}" placeholder="${tt("edit_option", { n: k + 1 })}" aria-label="${tt("edit_option", { n: k + 1 })}">
      </div>`).join("")}</div>`;
  } else if (q.type === "tf") {
    b = qField("edit_q") + `<div class="checks" role="radiogroup" aria-label="${tt("edit_answer")}">
      <label class="check"><input type="radio" name="tf${i}" data-q="${i}" data-f="tf" value="true" ${q.answer ? "checked" : ""}>${tt("edit_true")}</label>
      <label class="check"><input type="radio" name="tf${i}" data-q="${i}" data-f="tf" value="false" ${!q.answer ? "checked" : ""}>${tt("edit_false")}</label></div>`;
  } else if (q.type === "fill") {
    b = qField("edit_fill_q") + `<div class="grid-2">
      <div class="field"><label for="fa${i}">${tt("edit_answer")}</label><input id="fa${i}" type="text" data-q="${i}" data-f="answer" value="${esc(q.answer)}"></div>
      <div class="field"><label for="fc${i}">${tt("edit_accept")}</label><input id="fc${i}" type="text" data-q="${i}" data-f="accept" value="${esc((q.accept || []).join(", "))}"></div></div>`;
  } else if (q.type === "match") {
    b = qField("edit_q") + `<div>${q.pairs.map((p, k) => `
      <div class="pair-row">
        <input type="text" data-q="${i}" data-f="pl" data-k="${k}" value="${esc(p[0])}" placeholder="${tt("edit_pair_left")}" aria-label="${tt("edit_pair_left")} ${k + 1}">
        <input type="text" data-q="${i}" data-f="pr" data-k="${k}" value="${esc(p[1])}" placeholder="${tt("edit_pair_right")}" aria-label="${tt("edit_pair_right")} ${k + 1}">
        <button type="button" class="icon-btn danger" data-act="rmpair" data-q="${i}" data-k="${k}" aria-label="${tt("edit_remove")}" ${q.pairs.length <= 3 ? "disabled" : ""}>✕</button>
      </div>`).join("")}
      ${q.pairs.length < 6 ? `<button type="button" class="btn small ghost" data-act="addpair" data-q="${i}" style="margin-top:8px">+ ${tt("edit_add_pair")}</button>` : ""}</div>`;
  } else if (q.type === "order") {
    b = qField("edit_q") + `<p class="muted small">${tt("edit_order_hint")}</p><div>${q.items.map((x, k) => `
      <div class="item-row">
        <span class="n">${k + 1}</span>
        <input type="text" data-q="${i}" data-f="item" data-k="${k}" value="${esc(x)}" aria-label="${tt("edit_item")} ${k + 1}">
        <button type="button" class="icon-btn" data-act="itemup" data-q="${i}" data-k="${k}" aria-label="${tt("edit_up")}" ${k === 0 ? "disabled" : ""}>↑</button>
        <button type="button" class="icon-btn" data-act="itemdown" data-q="${i}" data-k="${k}" aria-label="${tt("edit_down")}" ${k === q.items.length - 1 ? "disabled" : ""}>↓</button>
        <button type="button" class="icon-btn danger" data-act="rmitem" data-q="${i}" data-k="${k}" aria-label="${tt("edit_remove")}" ${q.items.length <= 3 ? "disabled" : ""}>✕</button>
      </div>`).join("")}
      ${q.items.length < 6 ? `<button type="button" class="btn small ghost" data-act="additem" data-q="${i}" style="margin-top:8px">+ ${tt("edit_add_item")}</button>` : ""}</div>`;
  }
  b += `<div class="field"><label for="ex${i}">${tt("edit_explain")}</label>
    <input id="ex${i}" type="text" data-q="${i}" data-f="explain" value="${esc(q.explain)}"></div>`;
  return b;
}

// Muharrir maydonlaridagi o'zgarishni savollar ro'yxatiga yozadi (o'yin va savollar banki uchun umumiy)
function qEditorInput(qs, el) {
  const i = Number(el.dataset.q);
  if (Number.isNaN(i) || !qs[i]) return false;
  const q = qs[i];
  const k = Number(el.dataset.k);
  switch (el.dataset.f) {
    case "q": q.q = el.value; break;
    case "opt": q.options[k] = el.value; break;
    case "answer": q.answer = el.value; break;
    case "accept": q.accept = el.value.split(",").map((x) => x.trim()).filter(Boolean); break;
    case "pl": q.pairs[k][0] = el.value; break;
    case "pr": q.pairs[k][1] = el.value; break;
    case "item": q.items[k] = el.value; break;
    case "explain": q.explain = el.value; break;
    default: return false;
  }
  return true;
}

function qEditorChange(qs, el) {
  const i = Number(el.dataset.q);
  if (Number.isNaN(i) || !qs[i]) return false;
  if (el.dataset.f === "ans") qs[i].answer = Number(el.value);
  else if (el.dataset.f === "tf") qs[i].answer = el.value === "true";
  else return false;
  return true;
}

// Juftlik / element qo'shish, olib tashlash, tartibini almashtirish
function qEditorAction(q, act, k) {
  switch (act) {
    case "addpair": q.pairs.push(["", ""]); break;
    case "rmpair": q.pairs.splice(k, 1); break;
    case "additem": q.items.push(""); break;
    case "rmitem": q.items.splice(k, 1); break;
    case "itemup": if (k > 0) [q.items[k - 1], q.items[k]] = [q.items[k], q.items[k - 1]]; break;
    case "itemdown": if (k < q.items.length - 1) [q.items[k + 1], q.items[k]] = [q.items[k], q.items[k + 1]]; break;
    default: return false;
  }
  return true;
}

async function viewEdit({ live }, id) {
  let g;
  let players = 0;
  if (editCache && editCache.id === id) {
    g = editCache.g;
    players = editCache.players;
  } else {
    loadingView();
    const { data, error } = await sb.from("games").select("*").eq("id", id).single();
    if (error) throw error;
    const { count } = await sb.from("players").select("id", { count: "exact", head: true }).eq("game_id", id);
    if (!live()) return;
    g = data;
    players = count || 0;
    editCache = { id, g, players, dirty: false };
  }

  if (players > 0) {
    $app.innerHTML = `<div class="page narrow"><div class="sheet stack">
      <h1 style="font-size:1.8rem">${esc(g.title || "—")}</h1>
      <div class="notice">${tt("edit_locked", { n: players })}</div>
      <div class="row"><button class="btn" id="cpy">${tt("btn_copy")}</button><a class="btn ghost" href="#/game/${esc(id)}">${tt("btn_back")}</a></div>
    </div></div>`;
    $("#cpy").addEventListener("click", async () => {
      const { data: ins, error } = await sb.from("games").insert({
        title: `${g.title} ${t("copy_suffix")}`.trim(), description: g.description, lang: g.lang, questions: g.questions, settings: g.settings,
      }).select("id").single();
      if (error) return toast(errMsg(error));
      location.hash = `#/edit/${ins.id}`;
    });
    return;
  }

  const qs = g.questions;
  const hasAI = !!(g.settings && (g.settings.material || g.settings.topic));
  const markDirty = () => (editCache.dirty = true);

  $app.innerHTML = `
  <div class="page narrow">
    <div class="row between" style="margin-bottom:16px">
      ${g.course_id ? `<a href="#/dars/${esc(g.course_id)}">${tt("nav_dars")}</a>` : `<a href="#/dashboard">${tt("nav_games")}</a>`}
      <span class="pill ${esc(g.status)}">${tt("st_" + g.status)}</span>
    </div>
    <div class="sheet stack">
      <div class="field"><label for="eTitle">${tt("edit_title")}</label><input id="eTitle" type="text" maxlength="120" value="${esc(g.title)}"></div>
      <div class="field"><label for="eDesc">${tt("edit_desc")}</label><input id="eDesc" type="text" maxlength="300" value="${esc(g.description)}"></div>
    </div>
    <h2 style="margin:28px 0 12px">${tt("edit_questions")} <span class="muted" id="qCount" style="font-weight:500"></span></h2>
    <div id="qList"></div>
    <div class="sheet plain stack" style="margin-top:16px">
      <h3>${tt("edit_add")}</h3>
      <div class="add-types">
        ${TYPES.map((x) => `<button type="button" class="btn small ghost" data-add="${x}">+ ${tt("t_" + x)}</button>`).join("")}
        ${hasAI ? `<button type="button" class="btn small" id="aiMore">${tt("edit_ai_more")}</button>` : ""}
      </div>
      <div id="aiMsg" aria-live="polite"></div>
    </div>
    <div id="editMsg" aria-live="polite" style="margin-top:12px"></div>
    <div class="editor-bar">
      <button type="button" class="btn ghost" id="saveBtn">${tt("btn_save")}</button>
      <button type="button" class="btn" id="pubBtn">${tt(g.status === "draft" ? "btn_publish" : "btn_save")}</button>
    </div>
  </div>`;

  $("#eTitle").addEventListener("input", (e) => { g.title = e.target.value; markDirty(); });
  $("#eDesc").addEventListener("input", (e) => { g.description = e.target.value; markDirty(); });

  const tools = (i) => `
    <div class="q-tools">
      ${hasAI ? `<button type="button" class="btn small ghost" data-act="regen" data-q="${i}">${tt("edit_regen")}</button>` : ""}
      <button type="button" class="icon-btn" data-act="up" data-q="${i}" aria-label="${tt("edit_up")}" ${i === 0 ? "disabled" : ""}>↑</button>
      <button type="button" class="icon-btn" data-act="down" data-q="${i}" aria-label="${tt("edit_down")}" ${i === qs.length - 1 ? "disabled" : ""}>↓</button>
      <button type="button" class="icon-btn danger" data-act="del" data-q="${i}" aria-label="${tt("btn_delete")}">✕</button>
    </div>`;

  const drawList = () => {
    $("#qCount").textContent = qs.length ? `(${qs.length})` : "";
    $("#qList").innerHTML = qs.length
      ? qs.map((q, i) => `
        <article class="q-card" id="qc${i}">
          <div class="q-head"><span class="q-num">${i + 1}</span><span class="q-type">${tt("t_" + q.type)}</span>${tools(i)}</div>
          <div class="stack">${qEditorBody(q, i)}</div>
          <div class="qmsg" aria-live="polite"></div>
        </article>`).join("")
      : `<div class="sheet plain"><p class="muted">${tt("edit_empty")}</p></div>`;
  };
  drawList();

  $("#qList").addEventListener("input", (e) => {
    if (qEditorInput(qs, e.target)) markDirty();
  });
  $("#qList").addEventListener("change", (e) => {
    if (qEditorChange(qs, e.target)) markDirty();
  });

  async function regen(i) {
    const card = $(`#qc${i}`);
    const msg = $(".qmsg", card);
    msg.innerHTML = `<div class="gen-wait" style="margin-top:10px"><div class="spinner"></div><span>${tt("gen_wait")}</span></div>`;
    try {
      const s = g.settings || {};
      const r = await aiGenerate({ material: s.material, topic: s.topic, level: s.level, extra: s.extra, lang: g.lang, count: 1, types: [qs[i].type] });
      if (!live()) return;
      qs[i] = r.questions[0];
      markDirty();
      drawList();
    } catch (err) {
      msg.innerHTML = errBox(err);
    }
  }

  $("#qList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const i = Number(b.dataset.q);
    const k = Number(b.dataset.k);
    const q = qs[i];
    switch (b.dataset.act) {
      case "up": if (i > 0) [qs[i - 1], qs[i]] = [qs[i], qs[i - 1]]; break;
      case "down": if (i < qs.length - 1) [qs[i + 1], qs[i]] = [qs[i], qs[i + 1]]; break;
      case "del": qs.splice(i, 1); break;
      case "regen": return regen(i);
      default: qEditorAction(q, b.dataset.act, k);
    }
    markDirty();
    drawList();
  });

  $$("[data-add]").forEach((b) =>
    b.addEventListener("click", () => {
      qs.push(blankQuestion(b.dataset.add));
      markDirty();
      drawList();
      const last = $(`#qc${qs.length - 1}`);
      last.scrollIntoView({ behavior: "smooth", block: "center" });
      $("textarea", last)?.focus();
    })
  );

  $("#aiMore")?.addEventListener("click", async () => {
    const btn = $("#aiMore");
    btn.disabled = true;
    $("#aiMsg").innerHTML = `<div class="gen-wait"><div class="spinner"></div><span>${tt("gen_wait")}</span></div>`;
    try {
      const s = g.settings || {};
      const r = await aiGenerate({ material: s.material, topic: s.topic, level: s.level, extra: s.extra, lang: g.lang, count: 5, types: s.types || TYPES });
      if (!live()) return;
      qs.push(...r.questions);
      markDirty();
      drawList();
      $("#aiMsg").innerHTML = "";
    } catch (err) {
      $("#aiMsg").innerHTML = errBox(err);
    }
    btn.disabled = false;
  });

  async function save(strict) {
    const payload = {
      title: (g.title || "").trim(),
      description: (g.description || "").trim(),
      questions: cleanQuestions(qs, strict),
      updated_at: new Date().toISOString(),
    };
    const { error } = await sb.from("games").update(payload).eq("id", id);
    if (error) throw error;
    editCache.dirty = false;
  }

  $("#saveBtn").addEventListener("click", async () => {
    try {
      await save(false);
      toast(t("saved"));
    } catch (err) {
      $("#editMsg").innerHTML = errBox(err);
    }
  });

  $("#pubBtn").addEventListener("click", async () => {
    const errs = [];
    if (!(g.title || "").trim()) errs.push(t("err_title"));
    errs.push(...validateQuestions(qs));
    if (!qs.length) errs.push(t("edit_empty"));
    if (errs.length) {
      $("#editMsg").innerHTML = `<div class="notice err" role="alert"><ul style="margin:0;padding-left:18px">${errs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
      $("#editMsg").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    $("#pubBtn").disabled = true;
    try {
      await save(true);
      if (g.status === "draft") await rpc("publish_game", { p_game: id });
      toast(t(g.status === "draft" ? "published" : "saved"));
      editCache = null;
      location.hash = `#/game/${id}`;
    } catch (err) {
      $("#editMsg").innerHTML = errBox(err);
      $("#pubBtn").disabled = false;
    }
  });

  const onKey = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      $("#saveBtn").click();
    }
  };
  const onUnload = (e) => {
    if (editCache?.dirty) {
      e.preventDefault();
      e.returnValue = "";
    }
  };
  document.addEventListener("keydown", onKey);
  window.addEventListener("beforeunload", onUnload);
  onCleanup(() => {
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("beforeunload", onUnload);
  });
}

// ---------------------------------------------------------------------
// O'qituvchi: kuzatish (jonli reyting)
// ---------------------------------------------------------------------
function playerStatus(p) {
  if (p.finished_at) return "done";
  return Date.now() - new Date(p.last_seen).getTime() < 3 * 60 * 1000 ? "playing" : "left";
}

async function fetchResults(id) {
  const [{ data: players, error: e1 }, { data: answers, error: e2 }] = await Promise.all([
    sb.from("players").select("id,name,score,correct,answered,started_at,finished_at,last_seen").eq("game_id", id).eq("mode", "live").order("score", { ascending: false }),
    sb.from("answers").select("player_id,q_index,is_correct,time_ms").eq("game_id", id).limit(10000),
  ]);
  if (e1) throw e1;
  if (e2) throw e2;
  const liveIds = new Set((players || []).map((p) => p.id));
  return { players: players || [], answers: (answers || []).filter((a) => liveIds.has(a.player_id)) };
}

function qStats(questions, answers) {
  return questions.map((q, i) => {
    const a = answers.filter((x) => x.q_index === i);
    const ok = a.filter((x) => x.is_correct).length;
    return { i, q, total: a.length, ok, pct: a.length ? Math.round((ok / a.length) * 100) : null };
  });
}

const barClass = (pct) => (pct >= 70 ? "good" : pct >= 45 ? "mid" : "low");

async function viewWatch({ live }, id) {
  loadingView();
  const { data: g, error } = await sb.from("games").select("*").eq("id", id).single();
  if (error) throw error;
  if (!live()) return;
  const n = g.questions.length;

  const draw = () => {
    const share = g.pin && g.status !== "draft"
      ? `<p class="muted small">PIN</p>
         <div class="share-pin" aria-label="PIN ${esc(g.pin)}">${pinCells(g.pin)}</div>
         <div class="qr">${g.status === "active" ? qrSvg(joinUrl(g.pin)) : ""}</div>
         <p class="small" style="margin-top:10px"><b>${tt("watch_link")}:</b></p>
         <p class="share-link">${esc(joinUrl(g.pin))}</p>
         <div class="stack" style="margin-top:12px">
           <button type="button" class="btn small ghost block" id="copyLink">${tt("btn_copy_link")}</button>
           <a class="btn small ghost block" href="#/screen/${esc(id)}">${tt("btn_screen")}</a>
           <a class="btn small ghost block" href="#/report/${esc(id)}">${tt("btn_report")}</a>
           <a class="btn small ghost block" href="#/edit/${esc(id)}">${tt("btn_edit")}</a>
           ${g.status === "active"
             ? `<button type="button" class="btn small danger block" id="closeGame">${tt("btn_close_game")}</button>`
             : `<button type="button" class="btn small block" id="reopen">${tt("btn_reopen")}</button>`}
         </div>`
      : `<div class="notice">${tt("watch_draft")}</div>
         <div class="stack" style="margin-top:12px">
           <a class="btn block" href="#/edit/${esc(id)}">${tt("btn_publish_now")}</a>
         </div>`;
    $app.innerHTML = `
    <div class="page">
      <div class="row between" style="margin-bottom:12px">
        ${g.course_id ? `<a href="#/dars/${esc(g.course_id)}">${tt("nav_dars")}</a>` : `<a href="#/dashboard">${tt("nav_games")}</a>`}
        <span class="pill ${esc(g.status)}">${tt("st_" + g.status)}</span>
      </div>
      <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem);margin-bottom:20px">${esc(g.title || "—")}</h1>
      ${g.status === "closed" ? `<div class="notice" style="margin-bottom:16px">${tt("watch_closed")}</div>` : ""}
      <div class="watch-grid">
        <aside class="sheet plain">
          <h3>${tt("watch_share")}</h3>
          <div style="margin-top:8px">${share}</div>
        </aside>
        <section class="stack">
          <div class="stats-row" id="wStats"></div>
          <div class="sheet plain">
            <h3>${tt("w_board")}</h3>
            <div id="wBoard" class="table-wrap" style="margin-top:8px"></div>
          </div>
          <div class="sheet plain">
            <h3>${tt("w_questions")}</h3>
            <div id="wQs" class="table-wrap" style="margin-top:8px"></div>
          </div>
        </section>
      </div>
    </div>`;

    $("#copyLink")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(joinUrl(g.pin));
        toast(t("copied"));
      } catch {
        toast(joinUrl(g.pin));
      }
    });
    $("#closeGame")?.addEventListener("click", async () => {
      if (!confirm(t("confirm_close"))) return;
      const { error: e } = await sb.from("games").update({ status: "closed", updated_at: new Date().toISOString() }).eq("id", id);
      if (e) return toast(errMsg(e));
      g.status = "closed";
      draw();
      refresh();
    });
    $("#reopen")?.addEventListener("click", async () => {
      try {
        await rpc("publish_game", { p_game: id });
        g.status = "active";
        draw();
        refresh();
      } catch (e) {
        toast(errMsg(e));
      }
    });
  };

  const refresh = async () => {
    let res;
    try {
      res = await fetchResults(id);
    } catch {
      return;
    }
    if (!live() || !$("#wBoard")) return;
    const { players, answers } = res;
    const statuses = players.map(playerStatus);
    const nowPlaying = statuses.filter((s) => s === "playing").length;
    const finished = players.filter((p) => p.finished_at);
    const avg = finished.length && n ? Math.round(finished.reduce((s, p) => s + p.correct / n, 0) / finished.length * 100) : null;
    $("#wStats").innerHTML = `
      <div class="stat"><b>${nowPlaying}</b><span>${tt("w_now")}</span></div>
      <div class="stat"><b>${finished.length}</b><span>${tt("w_done")}</span></div>
      <div class="stat"><b>${avg === null ? "—" : avg + "%"}</b><span>${tt("w_avg")}</span></div>`;
    $("#wBoard").innerHTML = players.length
      ? `<table><thead><tr><th>#</th><th>${tt("col_name")}</th><th class="num">${tt("col_score")}</th><th>${tt("col_progress")}</th><th class="num">${tt("col_correct")}</th><th>${tt("col_status")}</th></tr></thead>
         <tbody>${players.map((p, k) => `<tr>
           <td class="rank ${k < 3 ? "top" : ""}">${k + 1}</td>
           <td>${esc(p.name)}</td>
           <td class="num"><b>${p.score}</b></td>
           <td><div class="bar" title="${p.answered}/${n}"><i style="width:${n ? (p.answered / n) * 100 : 0}%"></i></div></td>
           <td class="num">${p.correct}/${n}</td>
           <td class="small">${tt("ps_" + statuses[k])}</td></tr>`).join("")}</tbody></table>`
      : `<p class="muted">${tt("w_board_empty")}</p>`;
    const stats = qStats(g.questions, answers);
    $("#wQs").innerHTML = `<table><tbody>${stats.map((s) => `<tr>
        <td class="rank">${s.i + 1}</td>
        <td>${esc(s.q.q)}<div class="muted small">${tt("t_" + s.q.type)}</div></td>
        <td style="width:30%"><div class="bar ${s.pct === null ? "" : barClass(s.pct)}"><i style="width:${s.pct ?? 0}%"></i></div></td>
        <td class="num small">${s.pct === null ? "—" : s.pct + "%"}</td></tr>`).join("")}</tbody></table>`;
  };

  draw();
  await refresh();
  every(4000, refresh);
}

// ---------------------------------------------------------------------
// O'qituvchi: katta ekran (proyektor uchun)
// ---------------------------------------------------------------------
async function viewScreen({ live }, id) {
  loadingView();
  const { data: g, error } = await sb.from("games").select("id,title,pin,status").eq("id", id).single();
  if (error) throw error;
  if (!live()) return;
  const shortUrl = (location.host + location.pathname).replace(/\/$/, "");
  $app.innerHTML = `
    <div class="screen">
      <div>
        <h1>${esc(g.title || "bilim")}</h1>
        ${g.pin && g.status === "active" ? `
          <p class="join-line">${tt("screen_join", { url: shortUrl })}</p>
          <div class="big-pin" aria-label="PIN ${esc(g.pin)}">${pinCells(g.pin)}</div>
          <div class="qr">${qrSvg(joinUrl(g.pin))}</div>` : `<div class="notice" style="margin-top:2vw">${tt(g.status === "draft" ? "watch_draft" : "watch_closed")}</div>`}
      </div>
      <div class="screen-board">
        <h2 id="sCount"></h2>
        <ol id="sList"></ol>
      </div>
    </div>
    <div class="screen-tools no-print">
      <button type="button" class="btn small ghost" id="fsBtn">${tt("screen_full")}</button>
      <a class="btn small ghost" href="#/game/${esc(id)}">${tt("btn_back")}</a>
    </div>`;
  $("#fsBtn").addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  });
  const refresh = async () => {
    const { data: players } = await sb.from("players").select("name,score").eq("game_id", id).order("score", { ascending: false }).limit(200);
    if (!live() || !$("#sList")) return;
    const list = players || [];
    $("#sCount").textContent = t("screen_players", { n: list.length });
    $("#sList").innerHTML = list.slice(0, 10).map((p, k) => `<li><span>${k + 1}. ${esc(p.name)}</span><b>${p.score}</b></li>`).join("");
  };
  await refresh();
  every(3000, refresh);
}

// ---------------------------------------------------------------------
// O'qituvchi: hisobot va Excel
// ---------------------------------------------------------------------
async function viewReport({ live }, id) {
  loadingView();
  const { data: g, error } = await sb.from("games").select("*").eq("id", id).single();
  if (error) throw error;
  const { players, answers } = await fetchResults(id);
  if (!live()) return;
  const n = g.questions.length;
  const rows = players.map((p, k) => {
    const pct = n ? Math.round((p.correct / n) * 100) : 0;
    const dur = p.finished_at ? new Date(p.finished_at) - new Date(p.started_at) : null;
    return { rank: k + 1, name: p.name, score: p.score, correct: p.correct, answered: p.answered, pct, grade: p.finished_at ? grade(pct) : "", time: fmtDuration(dur), status: playerStatus(p) };
  });
  const stats = qStats(g.questions, answers);
  const finished = rows.filter((r) => r.status === "done");
  const avg = finished.length ? Math.round(finished.reduce((s, r) => s + r.pct, 0) / finished.length) : null;
  const hardest = stats.filter((s) => s.pct !== null).sort((a, b) => a.pct - b.pct)[0];

  $app.innerHTML = `
  <div class="page">
    <div class="row between no-print" style="margin-bottom:12px">
      <a href="#/game/${esc(id)}">${tt("btn_back")}</a>
      <button type="button" class="btn small" id="xlsBtn" ${players.length ? "" : "disabled"}>${tt("rep_export")}</button>
    </div>
    <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem)">${tt("rep_title")}: ${esc(g.title || "—")}</h1>
    <div class="stats-row" style="margin-top:20px">
      <div class="stat"><b>${players.length}</b><span>${tt("rep_players")}</span></div>
      <div class="stat"><b>${avg === null ? "—" : avg + "%"}</b><span>${tt("rep_avg")}</span></div>
      <div class="stat"><b>${hardest ? hardest.i + 1 + "-" : "—"}</b><span>${tt("rep_hardest")}${hardest ? ` (${hardest.pct}%)` : ""}</span></div>
    </div>
    <div class="sheet plain" style="margin-top:20px">
      <h2>${tt("rep_by_student")}</h2>
      ${rows.length ? `<div class="table-wrap" style="margin-top:8px"><table>
        <thead><tr><th>#</th><th>${tt("col_name")}</th><th class="num">${tt("col_score")}</th><th class="num">${tt("col_correct")}</th><th class="num">%</th><th class="num">${tt("rep_grade")}</th><th class="num">${tt("rep_time")}</th><th>${tt("col_status")}</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td class="rank">${r.rank}</td><td>${esc(r.name)}</td><td class="num"><b>${r.score}</b></td><td class="num">${r.correct}/${n}</td><td class="num">${r.pct}%</td><td class="num">${r.grade}</td><td class="num">${r.time}</td><td class="small">${tt("ps_" + r.status)}</td></tr>`).join("")}</tbody>
      </table></div>` : `<p class="muted" style="margin-top:8px">${tt("rep_empty")}</p>`}
    </div>
    <div class="sheet plain" style="margin-top:20px">
      <h2>${tt("rep_by_question")}</h2>
      <div class="table-wrap" style="margin-top:8px"><table>
        <thead><tr><th>#</th><th>${tt("col_question")}</th><th>${tt("col_type")}</th><th>${tt("col_rate")}</th><th class="num">%</th><th class="num">${tt("col_answers")}</th></tr></thead>
        <tbody>${stats.map((s) => `<tr><td class="rank">${s.i + 1}</td><td>${esc(s.q.q)}</td><td class="small">${tt("t_" + s.q.type)}</td>
          <td style="width:22%"><div class="bar ${s.pct === null ? "" : barClass(s.pct)}"><i style="width:${s.pct ?? 0}%"></i></div></td>
          <td class="num">${s.pct === null ? "—" : s.pct + "%"}</td><td class="num">${s.total}</td></tr>`).join("")}</tbody>
      </table></div>
    </div>
  </div>`;

  $("#xlsBtn")?.addEventListener("click", async () => {
    try {
      await loadScript("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js");
      const X = window.XLSX;
      const wb = X.utils.book_new();
      const s1 = [["#", t("col_name"), t("col_score"), t("col_correct"), "%", t("rep_grade"), t("rep_time"), t("col_status")],
        ...rows.map((r) => [r.rank, r.name, r.score, `${r.correct}/${n}`, r.pct, r.grade, r.time, t("ps_" + r.status)])];
      const s2 = [["#", t("col_question"), t("col_type"), "%", t("col_answers")],
        ...stats.map((s) => [s.i + 1, s.q.q, t("t_" + s.q.type), s.pct ?? "", s.total])];
      const ws1 = X.utils.aoa_to_sheet(s1);
      ws1["!cols"] = [{ wch: 4 }, { wch: 28 }, { wch: 8 }, { wch: 9 }, { wch: 6 }, { wch: 7 }, { wch: 8 }, { wch: 14 }];
      const ws2 = X.utils.aoa_to_sheet(s2);
      ws2["!cols"] = [{ wch: 4 }, { wch: 70 }, { wch: 22 }, { wch: 6 }, { wch: 10 }];
      X.utils.book_append_sheet(wb, ws1, t("rep_by_student").slice(0, 31));
      X.utils.book_append_sheet(wb, ws2, t("rep_by_question").slice(0, 31));
      const safe = (g.title || "bilim").replace(/[^\p{L}\p{N} _-]+/gu, "").trim().slice(0, 60) || "bilim";
      X.writeFile(wb, `${safe} - ${t("rep_title")}.xlsx`);
    } catch (e) {
      toast(errMsg(e));
    }
  });
}

// ---------------------------------------------------------------------
// "Alohida dars" bo'limi (kurslar) — course.js
// ---------------------------------------------------------------------
routes.push(...courseRoutes({
  sb, t, tt, esc, $, $$, rpc, toast, errBox, errMsg, loadingView, aiGenerate, readFileText,
  qrSvg, pinCells, every, onCleanup, getLang, fmtDate, baseUrl, loadScript,
  TYPES, MAX_MATERIAL,
  session: () => session,
  isStudent: isStudentUser,
  savePlayer,
  setSaveHook: (fn) => (saveHook = fn),
}));
routes.push(...examRoutes({
  sb, t, tt, esc, $, $$, rpc, toast, errBox, errMsg, loadingView, aiGenerate, every, onCleanup, loadScript,
  TYPES, grade, shuffle, PAIR_COLORS, qEditorBody, qEditorInput, qEditorChange, qEditorAction,
  blankQuestion, validateQuestions, cleanQuestions,
}));
routes.push(...reportRoutes({
  sb, t, tt, esc, $, $$, rpc, toast, errBox, errMsg, loadingView, every, onCleanup, loadScript, grade, fmtDate, getLang,
}));

// ---------------------------------------------------------------------
// Ishga tushirish
// ---------------------------------------------------------------------
async function start() {
  try {
    const { data } = await sb.auth.getSession();
    session = data.session;
  } catch {}
  sb.auth.onAuthStateChange((event, s) => {
    session = s;
    if (event === "SIGNED_OUT" && !/^#\/(play|join)/.test(location.hash)) location.hash = "#/";
  });
  window.addEventListener("hashchange", () => route());
  route();
}

start();
