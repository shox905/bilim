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

const DEFAULT_MODELS = ["gemini-flash-latest", "gemini-3.7-flash", "gemini-3.5-flash", "gemini-2.5-flash"];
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
  const res = await fetch(`${url}/auth/v1/user`, { headers: { Authorization: auth, apikey: anon } });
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

async function callGemini(key: string, prompt: string) {
  const models = (Deno.env.get("GEMINI_MODEL") || "").split(",").map((m) => m.trim()).filter(Boolean);
  const list = models.length ? models : DEFAULT_MODELS;
  let lastError = "no_model";
  for (const model of list) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.7 },
      }),
    });
    if (res.status === 429) return { error: "rate_limited" };
    if (res.status === 400 || res.status === 401 || res.status === 403) {
      const t = await res.text();
      if (/API key|API_KEY|permission|PERMISSION/i.test(t)) return { error: "bad_key", detail: t.slice(0, 300) };
      lastError = `gemini_${res.status}`;
      continue;
    }
    if (!res.ok) {
      lastError = `gemini_${res.status}`;
      continue; // masalan 404: bu model yo'q — keyingisini sinaymiz
    }
    const data = await res.json();
    const text = (data?.candidates?.[0]?.content?.parts || []).map((p: any) => p.text || "").join("");
    if (!text) {
      lastError = "empty";
      continue;
    }
    return { text, model };
  }
  return { error: lastError };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);

  const user = await getUser(req);
  if (!user) return json({ error: "unauthorized" }, 401);

  const key = Deno.env.get("GEMINI_API_KEY");
  if (!key) return json({ error: "no_key" }, 500);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }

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
