// =====================================================================
// Bilim — "generate" Edge Function (Supabase)
// Material yoki mavzu asosida Gemini yordamida savollar tuzadi.
// Supabase > Edge Functions > "generate" nomi bilan joylanadi.
// Kerakli maxfiy kalit (Secrets): GEMINI_API_KEY
// Ixtiyoriy: GEMINI_MODEL (masalan "gemini-2.5-flash"), bir nechtasini vergul bilan yozish mumkin
// =====================================================================

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const DEFAULT_MODELS = ["gemini-flash-latest", "gemini-flash-lite-latest"];
const TYPES = ["mcq", "tf", "fill", "match", "order"];
const MAX_MATERIAL = 60000;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

// Faqat tizimga kirgan o'qituvchi chaqira oladi.
async function getUser(req: Request) {
  const auth = req.headers.get("Authorization") || "";
  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY") || req.headers.get("apikey") || "";
  if (!auth.startsWith("Bearer ") || !url) return null;
  const res = await fetch(`${url}/auth/v1/user`, {
    headers: { Authorization: auth, apikey: anon },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return null;
  const user = await res.json();
  return user?.id ? user : null;
}

const TYPE_GUIDE: Record<string, string> = {
  mcq: `{"type":"mcq","q":"savol","options":["A","B","C","D"],"answer":0,"explain":"qisqa izoh"}  — 4 ta variant, faqat bittasi to'g'ri, "answer" — to'g'ri variant indeksi (0-3). Noto'g'ri variantlar ishonarli bo'lsin.`,
  tf: `{"type":"tf","q":"tasdiq","answer":true,"explain":"qisqa izoh"}  — aniq to'g'ri yoki aniq noto'g'ri tasdiq.`,
  fill: `{"type":"fill","q":"Gapda ___ bo'sh joy bor.","answer":"so'z","accept":["muqobil yozilishi"],"explain":"qisqa izoh"}  — "q" ichida aynan bitta ___ bo'lsin, javob 1-3 so'zdan iborat bo'lsin.`,
  match: `{"type":"match","q":"Moslang","pairs":[["tushuncha","ta'rif"],["...","..."],["...","..."],["...","..."]],"explain":"qisqa izoh"}  — 4 ta juftlik, chap va o'ng tomonlar takrorlanmasin.`,
  order: `{"type":"order","q":"To'g'ri tartibda joylashtiring","items":["1-qadam","2-qadam","3-qadam","4-qadam"],"explain":"qisqa izoh"}  — "items" to'g'ri tartibda, 4-5 ta element.`,
};

function buildPrompt(p: {
  material: string; topic: string; count: number; types: string[]; lang: string; level: string; extra: string;
}) {
  const langName = p.lang === "ru" ? "rus tilida" : "o'zbek tilida (lotin yozuvida)";
  const typeLines = p.types.map((t) => `- ${TYPE_GUIDE[t]}`).join("\n");
  const source = p.material
    ? `Savollar FAQAT quyidagi materialga asoslansin. Materialda yo'q faktlarni qo'shma.\n\n<material>\n${p.material}\n</material>`
    : `Mavzu: ${p.topic}\nMavzu bo'yicha ishonchli, darsliklarda keltiriladigan faktlardan foydalan.`;
  return `Sen tajribali o'qituvchisan. Dars uchun interaktiv o'yin savollarini tuz.

${source}

Talablar:
- Savollar soni: aniq ${p.count} ta.
- Barcha matnlar ${langName} bo'lsin.
- Auditoriya: ${p.level || "umumiy"}.
- Savol turlari (shu turlarni teng aralashtirib ishlat):
${typeLines}
- Har bir savol qisqa va bir ma'noli bo'lsin, javobi aniq bo'lsin.
- "explain" — 1-2 gapdan iborat izoh: nega bu javob to'g'ri.
${p.extra ? `- O'qituvchining qo'shimcha ko'rsatmasi: ${p.extra}` : ""}

Faqat JSON qaytar, boshqa hech narsa yozma:
{"title":"o'yin nomi (5-8 so'z)","description":"1 gaplik tavsif","questions":[ ... ]}`;
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "");

// AI javobini tekshiradi va to'g'rilaydi; yaroqsiz savollar tashlab yuboriladi.
function clean(q: any): any | null {
  if (!q || typeof q !== "object") return null;
  const type = str(q.type);
  const text = str(q.q);
  const explain = str(q.explain);
  if (!TYPES.includes(type) || !text) return null;

  if (type === "mcq") {
    const opts = Array.isArray(q.options) ? q.options.map(str).filter(Boolean) : [];
    const ans = Number(q.answer);
    if (opts.length !== 4 || !Number.isInteger(ans) || ans < 0 || ans > 3) return null;
    if (new Set(opts.map((o: string) => o.toLowerCase())).size !== 4) return null;
    const correct = opts[ans];
    const mixed = shuffle(opts);
    return { type, q: text, options: mixed, answer: mixed.indexOf(correct), explain };
  }
  if (type === "tf") {
    const a = q.answer === true || q.answer === "true" ? true : q.answer === false || q.answer === "false" ? false : null;
    if (a === null) return null;
    return { type, q: text, answer: a, explain };
  }
  if (type === "fill") {
    const answer = str(q.answer);
    if (!answer) return null;
    const qt = text.includes("___") ? text.replace(/_{3,}/, "___") : `${text} ___`;
    const accept = Array.isArray(q.accept) ? q.accept.map(str).filter((a: string) => a && a !== answer) : [];
    return { type, q: qt, answer, accept, explain };
  }
  if (type === "match") {
    const pairs = Array.isArray(q.pairs)
      ? q.pairs.filter((p: any) => Array.isArray(p) && p.length >= 2).map((p: any) => [str(p[0]), str(p[1])])
          .filter((p: string[]) => p[0] && p[1])
      : [];
    if (pairs.length < 3 || pairs.length > 6) return null;
    if (new Set(pairs.map((p: string[]) => p[0])).size !== pairs.length) return null;
    if (new Set(pairs.map((p: string[]) => p[1])).size !== pairs.length) return null;
    return { type, q: text, pairs, explain };
  }
  if (type === "order") {
    const items = Array.isArray(q.items) ? q.items.map(str).filter(Boolean) : [];
    if (items.length < 3 || items.length > 6 || new Set(items).size !== items.length) return null;
    return { type, q: text, items, explain };
  }
  return null;
}

function parseJson(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(text.slice(start, end + 1));
    throw new Error("bad_json");
  }
}

const MODEL_RE = /^gemini-(\d+(?:\.\d+)?)-flash(-lite)?$/;
let modelCache: string[] | null = null;

// Kalit uchun ochiq bo'lgan Flash modellarini Google'dan so'rab oladi (eng yangisi birinchi).
async function discoverModels(key: string): Promise<string[]> {
  if (modelCache) return modelCache;
  try {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", {
      headers: { "x-goog-api-key": key },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) {
      console.log(`model list: HTTP ${r.status}`);
      return [];
    }
    const d = await r.json();
    const names: string[] = (d.models || [])
      .filter((m: any) => (m.supportedGenerationMethods || []).includes("generateContent"))
      .map((m: any) => String(m.name || "").replace(/^models\//, ""));
    const flash = names.filter((n) => MODEL_RE.test(n)).sort((a, b) => {
      const [, va, la] = a.match(MODEL_RE)!;
      const [, vb, lb] = b.match(MODEL_RE)!;
      return Number(vb) - Number(va) || (la ? 1 : 0) - (lb ? 1 : 0);
    });
    modelCache = flash;
    console.log(`models: ${flash.join(", ")}`);
    return flash;
  } catch (e) {
    console.log(`model list failed: ${String(e)}`);
    return [];
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Bitta modelga so'rov: band bo'lsa qayta uradi.
async function runModel(key: string, model: string, prompt: string, signal: AbortSignal) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const gen: Record<string, unknown> = { responseMimeType: "application/json", temperature: 0.7 };
    const t0 = Date.now();
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: gen }),
      signal,
    });
    console.log(`gemini ${model}: HTTP ${res.status} after ${Date.now() - t0}ms`);
    if (res.ok) {
      const data = await res.json();
      const text = (data?.candidates?.[0]?.content?.parts || []).map((p: any) => p.text || "").join("");
      if (text) return { text, model };
      throw new Error("empty");
    }
    const body = await res.text();
    console.log(`gemini ${model}: ${body.slice(0, 200).replace(/\s+/g, " ")}`);
    if ((res.status === 400 || res.status === 401 || res.status === 403) && /API key|API_KEY|permission|PERMISSION/i.test(body)) {
      throw new Error("bad_key");
    }
    if (res.status === 429) throw new Error("rate_limited");
    if (res.status === 503 || res.status === 500) {
      await sleep(1500);
      continue;
    }
    throw new Error(`gemini_${res.status}`);
  }
  throw new Error("busy");
}

// Bir nechta modelga parallel so'rov yuboradi, birinchi kelgan javobni oladi.
async function callGemini(key: string, prompt: string): Promise<{ text: string; model: string } | { error: string }> {
  const fixed = (Deno.env.get("GEMINI_MODEL") || "").split(",").map((m) => m.trim()).filter(Boolean);
  let pool: string[];
  if (fixed.length) {
    pool = fixed.slice(0, 3);
  } else {
    const found = await discoverModels(key);
    pool = found.slice(0, 5);
    if (!pool.length) pool = DEFAULT_MODELS;
  }
  console.log(`racing: ${pool.join(", ")}`);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 100000);
  try {
    return await Promise.any(pool.map((m) => runModel(key, m, prompt, ctrl.signal)));
  } catch (agg) {
    const msgs = ((agg as AggregateError).errors || []).map((e: any) => String(e?.message || e));
    console.log(`all models failed: ${msgs.join(" | ")}`);
    const code = ["bad_key", "rate_limited", "busy"].find((c) => msgs.includes(c)) ||
      (msgs.some((m) => /abort|timed out/i.test(m)) ? "timeout" : msgs[0] || "no_model");
    return { error: code };
  } finally {
    clearTimeout(timer);
    ctrl.abort();
  }
}

// Sillabus (o'quv dasturi) dan haftalik mavzular, ma'ruza va seminar mavzularini ajratadi.
async function handleSyllabus(key: string, body: any) {
  const weeks = Math.min(Math.max(parseInt(body.weeks) || 15, 1), 30);
  const lpw = Math.min(Math.max(parseInt(body.lectures) || 0, 0), 4);
  const spw = Math.min(Math.max(parseInt(body.seminars) || 0, 0), 4);
  const lang = body.lang === "ru" ? "rus tilida" : "o'zbek tilida (lotin yozuvida)";
  const title = str(body.title).slice(0, 200);
  const syllabus = str(body.syllabus).slice(0, MAX_MATERIAL);
  const source = syllabus
    ? `Quyidagi o'quv dasturiga (sillabusga) tayan. Mavzular tartibini saqla.\n\n<sillabus>\n${syllabus}\n</sillabus>`
    : `O'quv dasturi berilmagan. "${title}" fani uchun oliy ta'limdagi odatiy mavzular ketma-ketligini tuz.`;
  const prompt = `Sen oliy ta'lim o'qituvchisi uchun kurs rejasini tuzasan.
Fan: ${title || "noma'lum"}

${source}

Vazifa: kursni aniq ${weeks} haftaga bo'l. Har bir hafta uchun:
- "topic": haftaning asosiy mavzusi (qisqa, 3-10 so'z)
- "lectures": aniq ${lpw} ta ma'ruza mavzusi (ro'yxat)
- "seminars": aniq ${spw} ta seminar/amaliy mashg'ulot mavzusi (ro'yxat)
Agar dasturdagi mavzular haftalardan ko'p bo'lsa, yaqinlarini birlashtir; kam bo'lsa, mantiqan bo'l.
Barcha matnlar ${lang} bo'lsin.

Faqat JSON qaytar:
{"title":"fan nomi","weeks":[{"week":1,"topic":"...","lectures":["..."],"seminars":["..."]}]}`;

  const result = await callGemini(key, prompt);
  if ("error" in result) return json({ error: result.error }, 502);
  let parsed: any;
  try {
    parsed = parseJson(result.text);
  } catch {
    return json({ error: "bad_json" }, 502);
  }
  const raw = Array.isArray(parsed?.weeks) ? parsed.weeks : [];
  const list = (arr: unknown, n: number) =>
    (Array.isArray(arr) ? arr.map(str).filter(Boolean) : []).slice(0, n);
  const out = [];
  for (let i = 0; i < weeks; i++) {
    const w = raw[i] || {};
    const topic = str(w.topic).slice(0, 200);
    const lectures = list(w.lectures, lpw);
    const seminars = list(w.seminars, spw);
    while (lectures.length < lpw) lectures.push(topic);
    while (seminars.length < spw) seminars.push(topic);
    out.push({ week: i + 1, topic, lectures, seminars });
  }
  if (!out.some((w) => w.topic)) return json({ error: "no_questions" }, 502);
  return json({ title: str(parsed?.title).slice(0, 200), weeks: out, model: result.model });
}

// Hafta mavzusi yoki ma'ruza matnidan takrorlash kartochkalari (old tomoni — atama/savol, orqa — javob).
async function handleCards(key: string, body: any) {
  const count = Math.min(Math.max(parseInt(body.count) || 12, 4), 30);
  const lang = body.lang === "ru" ? "rus tilida" : "o'zbek tilida (lotin yozuvida)";
  const topic = str(body.topic).slice(0, 500);
  const material = str(body.material).slice(0, MAX_MATERIAL);
  if (!topic && !material) return json({ error: "no_source" }, 400);
  const source = material
    ? `Kartochkalar FAQAT quyidagi materialga asoslansin:\n<material>\n${material}\n</material>`
    : `Mavzu: ${topic}`;
  const prompt = `Talabalar takrorlashi uchun ${count} ta kartochka tuz.
${source}

Har bir kartochka:
- "front": atama, tushuncha yoki qisqa savol (1-8 so'z)
- "back": aniq va qisqa javob yoki ta'rif (1-2 gap)
Kartochkalar takrorlanmasin, eng muhim tushunchalarni qamrasin. Barcha matnlar ${lang} bo'lsin.

Faqat JSON qaytar: {"cards":[{"front":"...","back":"..."}]}`;
  const result = await callGemini(key, prompt);
  if ("error" in result) return json({ error: result.error }, 502);
  let parsed: any;
  try {
    parsed = parseJson(result.text);
  } catch {
    return json({ error: "bad_json" }, 502);
  }
  const seen = new Set<string>();
  const cards = (Array.isArray(parsed?.cards) ? parsed.cards : [])
    .map((c: any) => ({ front: str(c?.front).slice(0, 200), back: str(c?.back).slice(0, 600) }))
    .filter((c: any) => c.front && c.back && !seen.has(c.front.toLowerCase()) && seen.add(c.front.toLowerCase()))
    .slice(0, count);
  if (!cards.length) return json({ error: "no_questions" }, 502);
  return json({ cards, model: result.model });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);

  const t0 = Date.now();
  let user = null;
  try {
    user = await getUser(req);
  } catch (e) {
    console.log(`auth check failed: ${String(e)}`);
  }
  console.log(`auth check: ${user ? "ok" : "no user"} after ${Date.now() - t0}ms`);
  if (!user) return json({ error: "unauthorized" }, 401);

  const key = Deno.env.get("GEMINI_API_KEY");
  if (!key) return json({ error: "no_key" }, 500);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }

  if (body.debug === "models") return json({ models: await discoverModels(key) });
  if (body.mode === "syllabus") return await handleSyllabus(key, body);
  if (body.mode === "cards") return await handleCards(key, body);

  const material = str(body.material).slice(0, MAX_MATERIAL);
  const topic = str(body.topic).slice(0, 500);
  if (!material && !topic) return json({ error: "no_source" }, 400);
  const count = Math.min(Math.max(parseInt(body.count) || 10, 1), 30);
  const types = (Array.isArray(body.types) ? body.types : []).filter((t: string) => TYPES.includes(t));
  const p = {
    material,
    topic,
    count,
    types: types.length ? types : ["mcq"],
    lang: body.lang === "ru" ? "ru" : "uz",
    level: str(body.level).slice(0, 100),
    extra: str(body.extra).slice(0, 1000),
  };

  const result = await callGemini(key, buildPrompt(p));
  if ("error" in result) return json({ error: result.error, detail: (result as any).detail }, 502);

  let parsed: any;
  try {
    parsed = parseJson(result.text);
  } catch {
    return json({ error: "bad_json" }, 502);
  }
  const raw = Array.isArray(parsed?.questions) ? parsed.questions : Array.isArray(parsed) ? parsed : [];
  const questions = raw.map(clean).filter(Boolean).slice(0, count);
  if (!questions.length) return json({ error: "no_questions" }, 502);

  return json({
    title: str(parsed?.title).slice(0, 120),
    description: str(parsed?.description).slice(0, 300),
    questions,
    model: result.model,
  });
});
