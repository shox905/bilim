// =====================================================================
// Bilim — savollar banki va imtihon (kurslar bo'limi ichida)
// =====================================================================
import { addStrings } from "./i18n.js?v=20261216g";

addStrings({
  uz: {
    bk_title: "Savollar banki",
    bk_lead: "Kursning barcha savollari bir joyda. Imtihon savollari shu yerdan tasodifiy tanlanadi.",
    bk_week: "Hafta",
    bk_type: "Savol turi",
    bk_search: "Qidirish",
    bk_all_weeks: "Barcha haftalar",
    bk_no_week: "Haftasiz",
    bk_all_types: "Barcha turlar",
    bk_import: "Kurs o'yinlaridan yig'ish",
    bk_import_done: "Bankka {n} ta yangi savol qo'shildi.",
    bk_import_none: "Yangi savol topilmadi: kurs o'yinlaridagi savollar bankda bor.",
    bk_ai: "AI bilan 10 ta savol",
    bk_ai_pick_week: "AI savollar tuzishi uchun yuqoridan haftani tanlang.",
    bk_ai_done: "{n} ta yangi savol qo'shildi.",
    bk_add: "Qo'lda qo'shish:",
    bk_count: "{n} ta savol",
    bk_count_of: "{n} / {total} ta savol",
    bk_empty: "Bank hali bo'sh. Kurs o'yinlaridagi savollarni yig'ing yoki AI bilan tuzing.",
    bk_empty_filter: "Bu filtr bo'yicha savol yo'q.",
    bk_more: "Yana ko'rsatish",
    bk_answer: "Javob",
    bk_cancel: "Bekor qilish",
    bk_del_confirm: "Savol bankdan o'chiriladi. Davom etasizmi?",
    bk_saved: "Savol saqlandi.",
    e_duplicate: "Bunday savol bankda allaqachon bor.",

    ex_title: "Imtihonlar",
    ex_lead: "Imtihon savollari bankdan olinadi: har bir talabaga tasodifiy savollar tushadi, vaqt server tomonida hisoblanadi.",
    ex_new: "Imtihon yaratish",
    ex_empty: "Hali imtihon yo'q.",
    ex_bank_empty: "Savollar banki bo'sh. Imtihon uchun avval bankni to'ldiring.",
    ex_open_bank: "Savollar bankini ochish",
    ex_meta: "{q} ta savol, {m} daqiqa",
    ex_attempts_n: "Urinishlar: {n}",
    ex_closes: "Yopiladi: {d}",
    ex_closed_at: "Yopilgan: {d}",
    ex_submitted: "Topshirdi: {n}",
    ex_writing: "Yozmoqda: {n}",
    st_draft_ex: "Qoralama",
    st_open_ex: "Ochiq",
    st_closed_ex: "Yopilgan",
    ex_do_open: "Ochish",
    ex_do_close: "Yopish",
    ex_results: "Natijalar",
    ex_del_confirm: "Imtihon va uning barcha natijalari o'chiriladi. Davom etasizmi?",
    ex_reopen_past: "Yopilish vaqti o'tib ketgan. Imtihonni ochish uchun yopilish vaqtini o'zgartiring.",

    exf_new: "Yangi imtihon",
    exf_edit: "Imtihonni tahrirlash",
    exf_name: "Imtihon nomi",
    exf_name_ph: "Masalan: 1-oraliq nazorat",
    exf_weeks: "Qaysi haftalar",
    exf_weeks_hint: "Hech biri belgilanmasa — barcha haftalar va haftasiz savollar.",
    exf_types: "Savol turlari",
    exf_count: "Har bir talabaga savollar soni",
    exf_time: "Vaqt (daqiqa)",
    exf_attempts: "Urinishlar soni",
    exf_closes: "Yopilish vaqti (ixtiyoriy)",
    exf_closes_hint: "Bu vaqtdan keyin imtihonni boshlab bo'lmaydi; boshlaganlarning vaqti ham shu paytda tugaydi.",
    exf_show: "Imtihon yopilgandan keyin talabalar o'z javoblari va to'g'ri javoblarni ko'ra oladi",
    exf_pool: "Tanlangan haftalar va turlar bo'yicha bankda {n} ta savol bor. Har bir talabaga ulardan {m} tasi tasodifiy tushadi.",
    exf_pool_low: "Bankda {n} ta savol bor, siz {m} ta so'radingiz: har bir talabaga {n} ta savol tushadi.",
    exf_pool_zero: "Tanlangan haftalar va turlar bo'yicha bankda savol yo'q.",
    exf_save: "Qoralama sifatida saqlash",
    exf_save_open: "Saqlash va ochish",
    exf_err_name: "Imtihon nomini yozing.",
    exf_err_types: "Kamida bitta savol turini tanlang.",

    exr_title: "Imtihon natijalari",
    exr_count: "Topshirganlar",
    exr_avg: "O'rtacha",
    exr_grades: "Baholar",
    exr_none: "Hali hech kim imtihonni boshlamagan.",
    exr_result: "Natija",
    exr_time: "Sarflangan vaqt",
    exr_leaves: "Oynadan chiqish",
    exr_status: "Holat",
    exr_done: "Yakunladi",
    exr_writing: "Yozmoqda, {t} qoldi",
    exr_reset: "Bekor qilish",
    exr_reset_confirm: "{name}ning urinishi o'chiriladi va u imtihonni qaytadan topshira oladi. Davom etasizmi?",
    exr_questions: "Savollar tahlili",
    exr_questions_hint: "Eng ko'p xato qilingan savollar birinchi. Foiz — shu savol tushgan talabalarning nechtasi to'g'ri javob bergani.",
    exr_shown: "{n} marta tushdi",
    exr_leaves_note: "Oynadan chiqish — imtihon vaqtida talaba boshqa ilova yoki sahifaga o'tgan marta.",

    exs_title: "Imtihonlar",
    exs_open: "Ochiq",
    exs_closed: "Yopilgan",
    exs_go: "Kirish",
    exs_best: "Natijangiz: {p}% (baho {g})",
    exs_intro_rules: "Qoidalar",
    exs_rule_q: "{n} ta savol, vaqt — {m} daqiqa. Vaqt boshlash tugmasi bosilganda boshlanadi.",
    exs_rule_save: "Javoblar avtomatik saqlanadi. Vaqt tugaguncha javobni o'zgartirishingiz mumkin.",
    exs_rule_end: "Vaqt tugaganda imtihon o'zi yakunlanadi va saqlangan javoblar baholanadi.",
    exs_rule_leave: "Imtihon oynasidan chiqishlar (boshqa ilova yoki sahifaga o'tish) o'qituvchiga ko'rinadi.",
    exs_rule_attempts: "Urinishlar: {used} / {n}.",
    exs_start: "Imtihonni boshlash",
    exs_continue: "Imtihonni davom ettirish",
    exs_no_attempts: "Barcha urinishlaringizdan foydalandingiz.",
    exs_not_open: "Imtihon hozir yopiq.",
    exs_view_result: "Natijani ko'rish",

    ext_answered: "Javob berildi: {a} / {n}",
    ext_prev: "Oldingi",
    ext_next: "Keyingi",
    ext_finish: "Imtihonni yakunlash",
    ext_finish_q: "Javob berilmagan savollar: {n}. Imtihonni yakunlaysizmi? Keyin javoblarni o'zgartirib bo'lmaydi.",
    ext_finish_q_all: "Barcha savollarga javob berdingiz. Imtihonni yakunlaysizmi?",
    ext_finish_yes: "Ha, yakunlash",
    ext_finish_no: "Davom etish",
    ext_saving: "Saqlanmoqda…",
    ext_saved: "Javob saqlandi",
    ext_cleared: "Javob olib tashlandi",
    ext_order_save: "Shu tartibda saqlash",
    ext_fill_hint: "Javob maydondan chiqqanda yoki Enter bosilganda saqlanadi.",
    ext_leave_note: "Imtihon oynasidan chiqish qayd etildi: {n} marta.",
    ext_time_up: "Vaqt tugadi. Javoblaringiz baholanmoqda…",
    ext_nav: "Savollar",
    ext_q_of: "{i}-savol / {n}",
    ext_done_title: "Imtihon yakunlandi",
    ext_done_score: "{c} / {n} to'g'ri, {p}%",
    ext_review_later: "To'g'ri javoblar imtihon yopilgandan keyin shu sahifada ko'rinadi.",
    ext_review: "Javoblar tahlili",
    ext_your: "Sizning javobingiz",
    ext_right: "To'g'ri javob",
    ext_no_answer: "Javob berilmagan",
    e_exam_not_found: "Imtihon topilmadi.",
    e_exam_closed: "Imtihon yopiq.",
    e_no_attempts: "Urinishlar tugagan.",
    e_time_up: "Imtihon vaqti tugagan.",
    e_exam_empty: "Imtihon uchun bankda savol yo'q. O'qituvchiga murojaat qiling.",
  },
  ru: {
    bk_title: "Банк вопросов",
    bk_lead: "Все вопросы курса в одном месте. Вопросы для экзамена выбираются отсюда случайным образом.",
    bk_week: "Неделя",
    bk_type: "Тип вопроса",
    bk_search: "Поиск",
    bk_all_weeks: "Все недели",
    bk_no_week: "Без недели",
    bk_all_types: "Все типы",
    bk_import: "Собрать из игр курса",
    bk_import_done: "В банк добавлено новых вопросов: {n}.",
    bk_import_none: "Новых вопросов нет: вопросы из игр курса уже в банке.",
    bk_ai: "10 вопросов с ИИ",
    bk_ai_pick_week: "Чтобы ИИ составил вопросы, выберите неделю в фильтре выше.",
    bk_ai_done: "Добавлено новых вопросов: {n}.",
    bk_add: "Добавить вручную:",
    bk_count: "Вопросов: {n}",
    bk_count_of: "Вопросов: {n} из {total}",
    bk_empty: "Банк пока пуст. Соберите вопросы из игр курса или составьте их с ИИ.",
    bk_empty_filter: "По этому фильтру вопросов нет.",
    bk_more: "Показать ещё",
    bk_answer: "Ответ",
    bk_cancel: "Отмена",
    bk_del_confirm: "Вопрос будет удалён из банка. Продолжить?",
    bk_saved: "Вопрос сохранён.",
    e_duplicate: "Такой вопрос уже есть в банке.",

    ex_title: "Экзамены",
    ex_lead: "Вопросы экзамена берутся из банка: каждому студенту достаются случайные вопросы, время считает сервер.",
    ex_new: "Создать экзамен",
    ex_empty: "Экзаменов пока нет.",
    ex_bank_empty: "Банк вопросов пуст. Сначала заполните банк.",
    ex_open_bank: "Открыть банк вопросов",
    ex_meta: "{q} вопр., {m} мин",
    ex_attempts_n: "Попыток: {n}",
    ex_closes: "Закроется: {d}",
    ex_closed_at: "Закрыт: {d}",
    ex_submitted: "Сдали: {n}",
    ex_writing: "Пишут: {n}",
    st_draft_ex: "Черновик",
    st_open_ex: "Открыт",
    st_closed_ex: "Закрыт",
    ex_do_open: "Открыть",
    ex_do_close: "Закрыть",
    ex_results: "Результаты",
    ex_del_confirm: "Экзамен и все его результаты будут удалены. Продолжить?",
    ex_reopen_past: "Время закрытия уже прошло. Чтобы открыть экзамен, измените время закрытия.",

    exf_new: "Новый экзамен",
    exf_edit: "Редактировать экзамен",
    exf_name: "Название экзамена",
    exf_name_ph: "Например: Рубежный контроль 1",
    exf_weeks: "Какие недели",
    exf_weeks_hint: "Если ничего не отмечено — все недели и вопросы без недели.",
    exf_types: "Типы вопросов",
    exf_count: "Вопросов каждому студенту",
    exf_time: "Время (минуты)",
    exf_attempts: "Количество попыток",
    exf_closes: "Время закрытия (необязательно)",
    exf_closes_hint: "После этого времени начать экзамен нельзя; у начавших время тоже закончится в этот момент.",
    exf_show: "После закрытия экзамена студенты увидят свои ответы и правильные ответы",
    exf_pool: "По выбранным неделям и типам в банке {n} вопр. Каждому студенту случайно достанется {m}.",
    exf_pool_low: "В банке {n} вопр., а вы указали {m}: каждому студенту достанется {n}.",
    exf_pool_zero: "По выбранным неделям и типам в банке нет вопросов.",
    exf_save: "Сохранить как черновик",
    exf_save_open: "Сохранить и открыть",
    exf_err_name: "Напишите название экзамена.",
    exf_err_types: "Выберите хотя бы один тип вопросов.",

    exr_title: "Результаты экзамена",
    exr_count: "Сдали",
    exr_avg: "Средний",
    exr_grades: "Оценки",
    exr_none: "Пока никто не начал экзамен.",
    exr_result: "Результат",
    exr_time: "Затрачено",
    exr_leaves: "Выходы из окна",
    exr_status: "Статус",
    exr_done: "Завершил(а)",
    exr_writing: "Пишет, осталось {t}",
    exr_reset: "Аннулировать",
    exr_reset_confirm: "Попытка студента {name} будет удалена, и он(а) сможет сдать экзамен заново. Продолжить?",
    exr_questions: "Анализ вопросов",
    exr_questions_hint: "Сначала вопросы с наибольшим числом ошибок. Процент — сколько студентов, которым достался вопрос, ответили верно.",
    exr_shown: "встречался {n} раз",
    exr_leaves_note: "Выход из окна — сколько раз студент переходил в другое приложение или вкладку во время экзамена.",

    exs_title: "Экзамены",
    exs_open: "Открыт",
    exs_closed: "Закрыт",
    exs_go: "Перейти",
    exs_best: "Ваш результат: {p}% (оценка {g})",
    exs_intro_rules: "Правила",
    exs_rule_q: "{n} вопр., время — {m} мин. Время пойдёт после нажатия кнопки начала.",
    exs_rule_save: "Ответы сохраняются автоматически. До конца времени ответ можно изменить.",
    exs_rule_end: "Когда время выйдет, экзамен завершится сам, и сохранённые ответы будут оценены.",
    exs_rule_leave: "Выходы из окна экзамена (переход в другое приложение или вкладку) видны преподавателю.",
    exs_rule_attempts: "Попытки: {used} / {n}.",
    exs_start: "Начать экзамен",
    exs_continue: "Продолжить экзамен",
    exs_no_attempts: "Вы использовали все попытки.",
    exs_not_open: "Экзамен сейчас закрыт.",
    exs_view_result: "Посмотреть результат",

    ext_answered: "Отвечено: {a} / {n}",
    ext_prev: "Назад",
    ext_next: "Далее",
    ext_finish: "Завершить экзамен",
    ext_finish_q: "Без ответа вопросов: {n}. Завершить экзамен? Изменить ответы потом будет нельзя.",
    ext_finish_q_all: "Вы ответили на все вопросы. Завершить экзамен?",
    ext_finish_yes: "Да, завершить",
    ext_finish_no: "Продолжить",
    ext_saving: "Сохраняем…",
    ext_saved: "Ответ сохранён",
    ext_cleared: "Ответ убран",
    ext_order_save: "Сохранить в этом порядке",
    ext_fill_hint: "Ответ сохранится, когда вы выйдете из поля или нажмёте Enter.",
    ext_leave_note: "Выход из окна экзамена зафиксирован: {n} раз.",
    ext_time_up: "Время вышло. Ответы оцениваются…",
    ext_nav: "Вопросы",
    ext_q_of: "Вопрос {i} из {n}",
    ext_done_title: "Экзамен завершён",
    ext_done_score: "Верно {c} из {n}, {p}%",
    ext_review_later: "Правильные ответы появятся на этой странице после закрытия экзамена.",
    ext_review: "Разбор ответов",
    ext_your: "Ваш ответ",
    ext_right: "Правильный ответ",
    ext_no_answer: "Нет ответа",
    e_exam_not_found: "Экзамен не найден.",
    e_exam_closed: "Экзамен закрыт.",
    e_no_attempts: "Попытки закончились.",
    e_time_up: "Время экзамена истекло.",
    e_exam_empty: "Для экзамена в банке нет вопросов. Обратитесь к преподавателю.",
  },
});

export function examRoutes(ctx) {
  const { sb, t, tt, esc, $, $$, rpc, toast, errBox, errMsg, loadingView, aiGenerate, every, onCleanup, loadScript,
    TYPES, grade, shuffle, PAIR_COLORS, qEditorBody, qEditorInput, qEditorChange, qEditorAction,
    blankQuestion, validateQuestions, cleanQuestions } = ctx;

  const p2 = (n) => String(n).padStart(2, "0");
  const fmtDT = (iso) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return `${p2(d.getDate())}.${p2(d.getMonth() + 1)}.${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
  };
  const toLocalInput = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}`;
  };
  const mmss = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(s / 3600);
    return h ? `${h}:${p2(Math.floor((s % 3600) / 60))}:${p2(s % 60)}` : `${p2(Math.floor(s / 60))}:${p2(s % 60)}`;
  };
  const weekName = (n) => (n ? t("cn_week", { n }) : t("bk_no_week"));
  const isOpen = (e) => e.status === "open" && (!e.closes_at || new Date(e.closes_at) > new Date());
  const statusPill = (e) => {
    const st = isOpen(e) ? "open" : e.status === "draft" ? "draft" : "closed";
    return `<span class="pill ${st === "open" ? "active" : st}">${tt(`st_${st}_ex`)}</span>`;
  };
  const shortErr = (msg) => {
    const x = String(msg).replace(/^[^:]*:\s*/, "");
    return x.charAt(0).toUpperCase() + x.slice(1);
  };
  const dupAware = (e) => (e && (e.code === "23505" || /duplicate key/i.test(e.message || "")) ? t("e_duplicate") : errMsg(e));

  // To'g'ri javobning qisqa ko'rinishi (bank ro'yxati uchun)
  function answerSummary(q) {
    if (q.type === "mcq") return esc(q.options?.[Number(q.answer)] ?? "");
    if (q.type === "tf") return esc(q.answer ? t("play_true") : t("play_false"));
    if (q.type === "fill") return esc([q.answer, ...(q.accept || [])].filter(Boolean).join(" / "));
    if (q.type === "match") return (q.pairs || []).map((p) => `${esc(p[0])} — ${esc(p[1])}`).join("; ");
    if (q.type === "order") return (q.items || []).map(esc).join(" → ");
    return "";
  }

  async function loadCourse(id) {
    const { data, error } = await sb.from("courses").select("id,title,weeks,lang").eq("id", id).single();
    if (error) throw error;
    return data;
  }

  // ===================================================================
  // Savollar banki (o'qituvchi)
  // ===================================================================
  async function viewBank({ live }, id) {
    loadingView();
    const [course, bRes, wRes] = await Promise.all([
      loadCourse(id),
      sb.from("bank_questions").select("id,week_no,q,created_at").eq("course_id", id)
        .order("week_no", { ascending: true, nullsFirst: false }).order("created_at"),
      sb.from("course_weeks").select("week_no,topic,material,lectures,seminars").eq("course_id", id),
    ]);
    if (!live()) return;
    if (bRes.error) throw bRes.error;
    let bank = bRes.data || [];
    const weeks = wRes.data || [];
    const fKey = `bilim_bank_${id}`;
    let f = { week: "all", type: "all", text: "" };
    try {
      f = { ...f, ...JSON.parse(sessionStorage.getItem(fKey) || "{}") };
    } catch {}
    let limit = 40;
    let aiBusy = false;
    // Tahrirlanayotgan savollar: key = bank id yoki "new-N"
    const drafts = [];
    let newN = 0;
    const draftQs = () => drafts.map((d) => d.q);
    const draftOf = (key) => drafts.find((d) => d.key === key);

    const weekOpts = (sel, withAll) => [
      ...(withAll ? [`<option value="all" ${sel === "all" ? "selected" : ""}>${tt("bk_all_weeks")}</option>`] : []),
      ...Array.from({ length: course.weeks }, (_, i) => i + 1).map((n) =>
        `<option value="${n}" ${String(sel) === String(n) ? "selected" : ""}>${tt("cn_week", { n })}</option>`),
      `<option value="none" ${sel === "none" || sel === null ? "selected" : ""}>${tt("bk_no_week")}</option>`,
    ].join("");

    const matches = (r) => {
      if (f.week === "none" ? r.week_no != null : f.week !== "all" && String(r.week_no) !== String(f.week)) return false;
      if (f.type !== "all" && r.q.type !== f.type) return false;
      if (f.text) {
        const hay = JSON.stringify(r.q).toLowerCase();
        if (!f.text.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w))) return false;
      }
      return true;
    };

    const editorCard = (d) => {
      const i = drafts.indexOf(d);
      return `<article class="q-card editing" data-key="${esc(d.key)}">
        <div class="q-head">
          <span class="q-type">${tt("t_" + d.q.type)}</span>
          <label class="sr-only" for="wk-${i}">${tt("bk_week")}</label>
          <select id="wk-${i}" data-weekfor="${esc(d.key)}" style="width:auto;min-height:36px;padding:4px 10px">${weekOpts(d.week ?? "none", false)}</select>
        </div>
        <div class="stack">${qEditorBody(d.q, i)}</div>
        <div class="row" style="margin-top:12px">
          <button type="button" class="btn small" data-save="${esc(d.key)}">${tt("btn_save")}</button>
          <button type="button" class="btn small ghost" data-cancel="${esc(d.key)}">${tt("bk_cancel")}</button>
        </div>
        <div class="qmsg" aria-live="polite"></div>
      </article>`;
    };

    const viewCard = (r, n) => `<article class="q-card bank-q" data-id="${esc(r.id)}">
        <div class="q-head">
          <span class="q-num">${n}</span>
          <span class="q-type">${tt("t_" + r.q.type)}</span>
          <span class="wk-chip">${esc(weekName(r.week_no))}</span>
          <div class="q-tools">
            <button type="button" class="btn small ghost" data-edit="${esc(r.id)}">${tt("btn_edit")}</button>
            <button type="button" class="icon-btn danger" data-del="${esc(r.id)}" aria-label="${tt("btn_delete")}">✕</button>
          </div>
        </div>
        <p class="bank-q-text">${esc(r.q.q)}</p>
        <p class="bank-ans small"><b>${tt("bk_answer")}:</b> ${answerSummary(r.q)}</p>
      </article>`;

    const drawList = () => {
      const list = bank.filter(matches);
      $("#bCount").textContent = list.length === bank.length ? t("bk_count", { n: bank.length }) : t("bk_count_of", { n: list.length, total: bank.length });
      const fresh = drafts.filter((d) => d.key.startsWith("new-"));
      const body = list.slice(0, limit).map((r, k) => {
        const d = draftOf(r.id);
        return d ? editorCard(d) : viewCard(r, k + 1);
      }).join("");
      $("#bList").innerHTML = fresh.map(editorCard).join("") + (body || (fresh.length ? "" :
        `<div class="sheet plain"><p class="muted">${tt(bank.length ? "bk_empty_filter" : "bk_empty")}</p></div>`));
      $("#bMore").innerHTML = list.length > limit ? `<button type="button" class="btn ghost" id="bMoreBtn">${tt("bk_more")}</button>` : "";
      $("#bMoreBtn")?.addEventListener("click", () => {
        limit += 40;
        drawList();
      });
    };

    const setMsg = (html) => ($("#bMsg").innerHTML = html);
    const saveFilters = () => {
      try {
        sessionStorage.setItem(fKey, JSON.stringify(f));
      } catch {}
    };

    $("#app").innerHTML = `
    <div class="page">
      <div class="row between" style="margin-bottom:12px"><a href="#/dars/${esc(id)}">${esc(course.title)}</a></div>
      <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem)">${tt("bk_title")}</h1>
      <p class="muted" style="margin-top:6px;max-width:70ch">${tt("bk_lead")}</p>
      <div class="sheet stack" style="margin-top:16px">
        <div class="bank-filters">
          <div class="field"><label for="fWeek">${tt("bk_week")}</label><select id="fWeek">${weekOpts(f.week, true)}</select></div>
          <div class="field"><label for="fType">${tt("bk_type")}</label><select id="fType">
            <option value="all">${tt("bk_all_types")}</option>
            ${TYPES.map((x) => `<option value="${x}" ${f.type === x ? "selected" : ""}>${tt("t_" + x)}</option>`).join("")}</select></div>
          <div class="field"><label for="fText">${tt("bk_search")}</label><input id="fText" type="search" value="${esc(f.text)}"></div>
        </div>
        <div class="row">
          <button type="button" class="btn small ghost" id="bImport">${tt("bk_import")}</button>
          <button type="button" class="btn small" id="bAi">${tt("bk_ai")}</button>
        </div>
        <div class="row small"><span class="muted">${tt("bk_add")}</span>
          ${TYPES.map((x) => `<button type="button" class="btn small ghost" data-add="${x}">+ ${tt("t_" + x)}</button>`).join("")}</div>
        <div id="bMsg" aria-live="polite"></div>
      </div>
      <h2 id="bCount" style="margin:24px 0 12px"></h2>
      <div id="bList"></div>
      <div id="bMore" class="row" style="justify-content:center;margin-top:14px"></div>
    </div>`;
    drawList();

    $("#fWeek").addEventListener("change", (e) => { f.week = e.target.value; limit = 40; saveFilters(); drawList(); });
    $("#fType").addEventListener("change", (e) => { f.type = e.target.value; limit = 40; saveFilters(); drawList(); });
    let tmr = null;
    $("#fText").addEventListener("input", (e) => {
      clearTimeout(tmr);
      tmr = setTimeout(() => { f.text = e.target.value.trim(); limit = 40; saveFilters(); drawList(); }, 250);
    });

    $("#bImport").addEventListener("click", async () => {
      const b = $("#bImport");
      b.disabled = true;
      try {
        const n = await rpc("bank_import_games", { p_course: id });
        if (n) {
          const { data } = await sb.from("bank_questions").select("id,week_no,q,created_at").eq("course_id", id)
            .order("week_no", { ascending: true, nullsFirst: false }).order("created_at");
          if (!live()) return;
          bank = data || bank;
          drawList();
        }
        setMsg(`<div class="notice ok">${tt(n ? "bk_import_done" : "bk_import_none", { n })}</div>`);
      } catch (err) {
        setMsg(errBox(err));
      }
      b.disabled = false;
    });

    $("#bAi").addEventListener("click", async () => {
      if (aiBusy) return;
      const n = Number(f.week);
      if (!n) return setMsg(`<div class="notice">${tt("bk_ai_pick_week")}</div>`);
      const w = weeks.find((x) => x.week_no === n) || {};
      aiBusy = true;
      $("#bAi").disabled = true;
      setMsg(`<div class="gen-wait"><div class="spinner"></div><span>${tt("gen_wait")}</span></div>`);
      try {
        const topic = [course.title, w.topic, ...(w.lectures || []), ...(w.seminars || [])].filter(Boolean).join(". ");
        const types = f.type !== "all" ? [f.type] : TYPES;
        const r = await aiGenerate({ topic, material: (w.material || "").trim(), count: 10, types, lang: course.lang, level: t("lvl_uni") });
        const rows = (r.questions || []).map((q) => ({ course_id: id, week_no: n, q }));
        const { data, error } = await sb.from("bank_questions")
          .upsert(rows, { onConflict: "course_id,qhash", ignoreDuplicates: true }).select("id,week_no,q,created_at");
        if (error) throw error;
        if (!live()) return;
        bank = [...bank, ...(data || [])];
        drawList();
        setMsg(`<div class="notice ok">${tt("bk_ai_done", { n: (data || []).length })}</div>`);
      } catch (err) {
        if (live()) setMsg(errBox(err));
      }
      aiBusy = false;
      if ($("#bAi")) $("#bAi").disabled = false;
    });

    $$("[data-add]").forEach((b) =>
      b.addEventListener("click", () => {
        const wk = Number(f.week) || null;
        drafts.unshift({ key: `new-${++newN}`, week: wk, q: blankQuestion(b.dataset.add) });
        drawList();
        $(`#bList [data-key="new-${newN}"] textarea`)?.focus();
      })
    );

    const list = $("#bList");
    list.addEventListener("input", (e) => qEditorInput(draftQs(), e.target));
    list.addEventListener("change", (e) => {
      if (e.target.dataset.weekfor) {
        const d = draftOf(e.target.dataset.weekfor);
        if (d) d.week = e.target.value === "none" ? null : Number(e.target.value);
        return;
      }
      qEditorChange(draftQs(), e.target);
    });
    list.addEventListener("click", async (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.act) {
        const q = draftQs()[Number(b.dataset.q)];
        if (q && qEditorAction(q, b.dataset.act, Number(b.dataset.k))) drawList();
        return;
      }
      if (b.dataset.edit) {
        const r = bank.find((x) => x.id === b.dataset.edit);
        if (r && !draftOf(r.id)) drafts.push({ key: r.id, week: r.week_no, q: JSON.parse(JSON.stringify(r.q)) });
        drawList();
        $(`#bList [data-key="${r.id}"] textarea`)?.focus();
        return;
      }
      if (b.dataset.cancel) {
        drafts.splice(drafts.indexOf(draftOf(b.dataset.cancel)), 1);
        drawList();
        return;
      }
      if (b.dataset.del) {
        if (!confirm(t("bk_del_confirm"))) return;
        const { error } = await sb.from("bank_questions").delete().eq("id", b.dataset.del);
        if (error) return toast(errMsg(error));
        bank = bank.filter((x) => x.id !== b.dataset.del);
        drawList();
        return;
      }
      if (b.dataset.save) {
        const d = draftOf(b.dataset.save);
        const card = b.closest(".q-card");
        const errs = validateQuestions([d.q]);
        if (errs.length) {
          $(".qmsg", card).innerHTML = `<div class="notice err" role="alert" style="margin-top:10px">${errs.map((x) => esc(shortErr(x))).join("<br>")}</div>`;
          return;
        }
        const q = cleanQuestions([d.q], true)[0];
        b.disabled = true;
        const isNew = d.key.startsWith("new-");
        const req = isNew
          ? sb.from("bank_questions").insert({ course_id: id, week_no: d.week, q }).select("id,week_no,q,created_at").single()
          : sb.from("bank_questions").update({ week_no: d.week, q }).eq("id", d.key).select("id,week_no,q,created_at").single();
        const { data, error } = await req;
        if (error) {
          b.disabled = false;
          $(".qmsg", card).innerHTML = `<div class="notice err" role="alert" style="margin-top:10px">${esc(dupAware(error))}</div>`;
          return;
        }
        drafts.splice(drafts.indexOf(d), 1);
        if (isNew) bank.push(data);
        else bank = bank.map((x) => (x.id === data.id ? data : x));
        drawList();
        toast(t("bk_saved"));
      }
    });
  }

  // ===================================================================
  // Imtihonlar ro'yxati (o'qituvchi)
  // ===================================================================
  async function viewExams({ live }, id) {
    loadingView();
    const [course, eRes, bRes] = await Promise.all([
      loadCourse(id),
      sb.from("exams").select("*").eq("course_id", id).order("created_at", { ascending: false }),
      sb.from("bank_questions").select("id", { count: "exact", head: true }).eq("course_id", id),
    ]);
    if (!live()) return;
    if (eRes.error) throw eRes.error;
    let exams = eRes.data || [];
    const bankN = bRes.count || 0;
    let att = [];
    if (exams.length) {
      const { data } = await sb.from("exam_attempts").select("exam_id,finished_at,deadline").in("exam_id", exams.map((e) => e.id));
      att = data || [];
    }
    if (!live()) return;

    const draw = () => {
      $("#app").innerHTML = `
      <div class="page">
        <div class="row between" style="margin-bottom:12px"><a href="#/dars/${esc(id)}">${esc(course.title)}</a></div>
        <div class="dash-head">
          <div>
            <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem)">${tt("ex_title")}</h1>
            <p class="muted" style="margin-top:6px;max-width:70ch">${tt("ex_lead")}</p>
          </div>
          <div class="game-actions">
            <a class="btn small ghost" href="#/dars/${esc(id)}/bank">${tt("bk_title")} (${bankN})</a>
            ${bankN ? `<a class="btn" href="#/dars/${esc(id)}/exams/new">${tt("ex_new")}</a>` : ""}
          </div>
        </div>
        ${bankN ? "" : `<div class="notice" style="margin-top:16px">${tt("ex_bank_empty")} <a href="#/dars/${esc(id)}/bank">${tt("ex_open_bank")}</a></div>`}
        <div id="exMsg" style="margin-top:12px"></div>
        ${exams.length ? `<div class="stack" style="margin-top:16px">${exams.map((e) => {
          const mine = att.filter((a) => a.exam_id === e.id);
          const done = mine.filter((a) => a.finished_at).length;
          const writing = mine.filter((a) => !a.finished_at && new Date(a.deadline) > new Date()).length;
          return `<div class="sheet plain exam-row">
            <div>
              <div class="row">${statusPill(e)}<h3 style="font-size:1.15rem">${esc(e.title)}</h3></div>
              <div class="game-meta" style="margin-top:6px">
                <span>${tt("ex_meta", { q: e.q_count, m: e.time_limit })}</span>
                <span>${tt("ex_attempts_n", { n: e.attempts })}</span>
                ${e.closes_at ? `<span>${tt(new Date(e.closes_at) > new Date() ? "ex_closes" : "ex_closed_at", { d: fmtDT(e.closes_at) })}</span>` : ""}
                <span>${tt("ex_submitted", { n: done })}</span>
                ${writing ? `<span><b>${tt("ex_writing", { n: writing })}</b></span>` : ""}
              </div>
            </div>
            <div class="game-actions">
              ${isOpen(e) ? `<button type="button" class="btn small ghost" data-close="${esc(e.id)}">${tt("ex_do_close")}</button>`
                : `<button type="button" class="btn small" data-open="${esc(e.id)}">${tt("ex_do_open")}</button>`}
              <a class="btn small ghost" href="#/dars/${esc(id)}/exams/${esc(e.id)}">${tt("ex_results")}</a>
              <a class="btn small ghost" href="#/dars/${esc(id)}/exams/${esc(e.id)}/edit">${tt("btn_edit")}</a>
              <button type="button" class="icon-btn danger" data-del="${esc(e.id)}" aria-label="${tt("btn_delete")}">✕</button>
            </div>
          </div>`;
        }).join("")}</div>` : bankN ? `<div class="sheet plain" style="margin-top:16px"><p class="muted">${tt("ex_empty")}</p></div>` : ""}
      </div>`;
    };
    draw();

    const onClick = async (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      const eid = b.dataset.open || b.dataset.close || b.dataset.del;
      if (!eid) return;
      const e = exams.find((x) => x.id === eid);
      if (b.dataset.del) {
        if (!confirm(t("ex_del_confirm"))) return;
        const { error } = await sb.from("exams").delete().eq("id", eid);
        if (error) return toast(errMsg(error));
        exams = exams.filter((x) => x.id !== eid);
        return draw();
      }
      if (b.dataset.open && e.closes_at && new Date(e.closes_at) <= new Date()) {
        $("#exMsg").innerHTML = `<div class="notice">${tt("ex_reopen_past")}</div>`;
        return;
      }
      b.disabled = true;
      const status = b.dataset.open ? "open" : "closed";
      const { data, error } = await sb.from("exams").update({ status, updated_at: new Date().toISOString() }).eq("id", eid).select("*").single();
      if (error) {
        b.disabled = false;
        return toast(errMsg(error));
      }
      exams = exams.map((x) => (x.id === eid ? data : x));
      draw();
    };
    $("#app").addEventListener("click", onClick);
    onCleanup(() => $("#app").removeEventListener("click", onClick));
  }

  // ===================================================================
  // Imtihon yaratish / tahrirlash (o'qituvchi)
  // ===================================================================
  async function viewExamForm({ live }, id, eid) {
    loadingView();
    const [course, bRes, eRes] = await Promise.all([
      loadCourse(id),
      sb.from("bank_questions").select("week_no,q").eq("course_id", id),
      eid ? sb.from("exams").select("*").eq("id", eid).single() : Promise.resolve({ data: null }),
    ]);
    if (!live()) return;
    if (bRes.error) throw bRes.error;
    if (eRes.error) throw eRes.error;
    const pool = (bRes.data || []).filter((r) => !validateQuestions([r.q]).length);
    const ex = eRes.data || { title: "", weeks: [], types: TYPES.slice(), q_count: 20, time_limit: 30, attempts: 1, closes_at: null, show_answers: false };

    const usedWeeks = new Set(pool.map((r) => r.week_no).filter(Boolean));
    $("#app").innerHTML = `
    <div class="page narrow">
      <div class="row between" style="margin-bottom:12px"><a href="#/dars/${esc(id)}/exams">${tt("ex_title")}</a></div>
      <h1 style="font-size:clamp(1.6rem,3.5vw,2.2rem)">${tt(eid ? "exf_edit" : "exf_new")}</h1>
      <form class="sheet stack" id="exForm" novalidate style="margin-top:16px">
        <div class="field"><label for="xTitle">${tt("exf_name")}</label>
          <input id="xTitle" type="text" maxlength="120" value="${esc(ex.title)}" placeholder="${tt("exf_name_ph")}"></div>
        <fieldset class="field plain-set">
          <legend>${tt("exf_weeks")}</legend>
          <p class="hint">${tt("exf_weeks_hint")}</p>
          <div class="checks" id="xWeeks">${Array.from({ length: course.weeks }, (_, i) => i + 1).map((n) => `
            <label class="check ${usedWeeks.has(n) ? "" : "dim"}"><input type="checkbox" value="${n}" ${ex.weeks.includes(n) ? "checked" : ""}>${n}</label>`).join("")}</div>
        </fieldset>
        <fieldset class="field plain-set">
          <legend>${tt("exf_types")}</legend>
          <div class="checks" id="xTypes">${TYPES.map((x) => `
            <label class="check"><input type="checkbox" value="${x}" ${ex.types.includes(x) ? "checked" : ""}>${tt("t_" + x)}</label>`).join("")}</div>
        </fieldset>
        <div class="grid-3">
          <div class="field"><label for="xCount">${tt("exf_count")}</label><input id="xCount" type="number" min="1" max="100" value="${ex.q_count}"></div>
          <div class="field"><label for="xTime">${tt("exf_time")}</label><input id="xTime" type="number" min="1" max="300" value="${ex.time_limit}"></div>
          <div class="field"><label for="xAtt">${tt("exf_attempts")}</label><input id="xAtt" type="number" min="1" max="5" value="${ex.attempts}"></div>
        </div>
        <div class="field"><label for="xCloses">${tt("exf_closes")}</label>
          <input id="xCloses" type="datetime-local" value="${esc(toLocalInput(ex.closes_at))}" style="max-width:280px">
          <span class="hint">${tt("exf_closes_hint")}</span></div>
        <label class="check" style="align-self:flex-start"><input type="checkbox" id="xShow" ${ex.show_answers ? "checked" : ""}>${tt("exf_show")}</label>
        <div id="xPool" aria-live="polite"></div>
        <div id="xMsg"></div>
        <div class="row">
          <button type="submit" class="btn ghost" data-mode="draft">${tt("exf_save")}</button>
          <button type="submit" class="btn" data-mode="open">${tt("exf_save_open")}</button>
        </div>
      </form>
    </div>`;

    const read = () => {
      const weeksSel = $$("#xWeeks input:checked").map((x) => Number(x.value));
      const types = $$("#xTypes input:checked").map((x) => x.value);
      const clamp = (v, a, b, d) => Math.min(b, Math.max(a, Math.round(Number(v)) || d));
      const closes = $("#xCloses").value;
      return {
        title: $("#xTitle").value.trim(), weeks: weeksSel, types,
        q_count: clamp($("#xCount").value, 1, 100, 20), time_limit: clamp($("#xTime").value, 1, 300, 30),
        attempts: clamp($("#xAtt").value, 1, 5, 1),
        closes_at: closes ? new Date(closes).toISOString() : null, show_answers: $("#xShow").checked,
      };
    };
    const poolSize = (x) => pool.filter((r) => (!x.weeks.length || x.weeks.includes(r.week_no)) && x.types.includes(r.q.type)).length;
    const drawPool = () => {
      const x = read();
      const n = poolSize(x);
      $("#xPool").innerHTML = `<div class="notice ${n ? (n < x.q_count ? "" : "ok") : "err"}">${tt(
        !n ? "exf_pool_zero" : n < x.q_count ? "exf_pool_low" : "exf_pool", { n, m: x.q_count })}</div>`;
      return n;
    };
    drawPool();
    $("#exForm").addEventListener("input", drawPool);
    $("#exForm").addEventListener("change", drawPool);
    $("#exForm").addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const mode = ev.submitter?.dataset.mode || "draft";
      const x = read();
      const errs = [];
      if (!x.title) errs.push(t("exf_err_name"));
      if (!x.types.length) errs.push(t("exf_err_types"));
      if (!poolSize(x)) errs.push(t("exf_pool_zero"));
      if (mode === "open" && x.closes_at && new Date(x.closes_at) <= new Date()) errs.push(t("ex_reopen_past"));
      if (errs.length) {
        $("#xMsg").innerHTML = `<div class="notice err" role="alert">${errs.map(esc).join("<br>")}</div>`;
        return;
      }
      $$("#exForm button").forEach((b) => (b.disabled = true));
      const payload = { ...x, updated_at: new Date().toISOString() };
      if (mode === "open") payload.status = "open";
      const req = eid
        ? sb.from("exams").update(payload).eq("id", eid)
        : sb.from("exams").insert({ ...payload, course_id: id, status: mode === "open" ? "open" : "draft" });
      const { error } = await req;
      if (error) {
        $$("#exForm button").forEach((b) => (b.disabled = false));
        $("#xMsg").innerHTML = errBox(error);
        return;
      }
      toast(t("saved"));
      location.hash = `#/dars/${id}/exams`;
    });
  }

  // ===================================================================
  // Imtihon natijalari (o'qituvchi)
  // ===================================================================
  async function viewExamResults({ live }, id, eid) {
    loadingView();
    const [course, eRes, res0] = await Promise.all([
      loadCourse(id),
      sb.from("exams").select("*").eq("id", eid).single(),
      rpc("exam_results", { p_exam: eid }),
    ]);
    if (!live()) return;
    if (eRes.error) throw eRes.error;
    let ex = eRes.data;
    let res = res0;
    let skew = new Date(res.now).getTime() - Date.now();

    const draw = () => {
      const rows = res.attempts || [];
      const done = rows.filter((r) => r.finished_at);
      const avg = done.length ? Math.round(done.reduce((s, r) => s + (r.pct || 0), 0) / done.length) : null;
      const dist = [5, 4, 3, 2].map((g) => done.filter((r) => grade(r.pct || 0) === g).length);
      const now = Date.now() + skew;
      $("#app").innerHTML = `
      <div class="page">
        <div class="row between no-print" style="margin-bottom:12px">
          <a href="#/dars/${esc(id)}/exams">${tt("ex_title")}</a>
          <div class="game-actions">
            ${isOpen(ex) ? `<button type="button" class="btn small ghost" id="xToggle" data-to="closed">${tt("ex_do_close")}</button>`
              : `<button type="button" class="btn small ghost" id="xToggle" data-to="open">${tt("ex_do_open")}</button>`}
            <button type="button" class="btn small" id="xls" ${rows.length ? "" : "disabled"}>${tt("rep_export")}</button>
          </div>
        </div>
        <p class="muted">${esc(course.title)}</p>
        <div class="row" style="margin-top:4px">${statusPill(ex)}<h1 style="font-size:clamp(1.5rem,3.5vw,2.2rem)">${esc(ex.title)}</h1></div>
        <div id="xMsg"></div>
        <div class="dash-stats" style="margin-top:16px">
          <div class="stat"><b>${done.length}</b><span>${tt("exr_count")}</span></div>
          <div class="stat"><b>${avg == null ? "—" : avg + "%"}</b><span>${tt("exr_avg")}</span></div>
          <div class="stat"><b class="grade-dist">${dist.map((n, k) => `<span title="${5 - k}">${5 - k}: ${n}</span>`).join(" ")}</b><span>${tt("exr_grades")}</span></div>
        </div>
        <div class="sheet plain" style="margin-top:16px">
          ${rows.length ? `<div class="table-wrap"><table>
            <thead><tr><th>#</th><th>${tt("col_name")}</th><th>${tt("cs_group")}</th><th class="num">${tt("exr_result")}</th><th class="num">%</th>
              <th class="num">${tt("rep_grade")}</th><th class="num">${tt("exr_time")}</th><th class="num">${tt("exr_leaves")}</th><th>${tt("exr_status")}</th><th class="no-print"></th></tr></thead>
            <tbody>${rows.map((r, k) => {
              const fin = !!r.finished_at;
              const spent = (fin ? new Date(r.finished_at) : new Date(now)) - new Date(r.started_at);
              return `<tr>
                <td class="rank">${k + 1}</td>
                <td>${esc(r.full_name)}</td>
                <td>${esc(r.group_name)}</td>
                <td class="num">${fin ? `${r.correct}/${r.total}` : `${r.answered}/${r.total}`}</td>
                <td class="num">${fin ? `<b>${r.pct}%</b>` : "—"}</td>
                <td class="num">${fin ? `<b>${grade(r.pct)}</b>` : "—"}</td>
                <td class="num">${mmss(spent)}</td>
                <td class="num ${r.leaves >= 3 ? "warn" : ""}">${r.leaves}</td>
                <td class="small">${fin ? tt("exr_done") : tt("exr_writing", { t: mmss(new Date(r.deadline) - now) })}</td>
                <td class="no-print"><button type="button" class="btn small danger" data-reset="${esc(r.id)}">${tt("exr_reset")}</button></td>
              </tr>`;
            }).join("")}</tbody></table></div>
            <p class="muted small" style="margin-top:10px">${tt("exr_leaves_note")}</p>` : `<p class="muted">${tt("exr_none")}</p>`}
        </div>
        ${(res.questions || []).length ? `
        <h2 style="margin:28px 0 6px">${tt("exr_questions")}</h2>
        <p class="muted small" style="max-width:70ch">${tt("exr_questions_hint")}</p>
        <div class="sheet plain stack" style="margin-top:12px">
          ${res.questions.map((q) => `<div class="qa-row">
            <div><p>${esc(q.q)}</p><p class="small muted">${tt("t_" + q.type)}, ${tt("exr_shown", { n: q.shown })}</p></div>
            <div class="qa-bar" role="img" aria-label="${q.pct}%"><i style="width:${q.pct}%" class="${q.pct < 40 ? "low" : q.pct < 70 ? "mid" : ""}"></i><span>${q.pct}%</span></div>
          </div>`).join("")}
        </div>` : ""}
      </div>`;
    };
    draw();

    const refresh = async () => {
      try {
        const r = await rpc("exam_results", { p_exam: eid });
        if (!live() || !$("#xls")) return;
        res = r;
        skew = new Date(res.now).getTime() - Date.now();
        draw();
      } catch {}
    };
    every(10000, () => {
      if (isOpen(ex) || (res.attempts || []).some((a) => !a.finished_at)) refresh();
    });

    const onClick = async (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      if (b.id === "xToggle") {
        const to = b.dataset.to;
        if (to === "open" && ex.closes_at && new Date(ex.closes_at) <= new Date()) {
          $("#xMsg").innerHTML = `<div class="notice" style="margin-top:12px">${tt("ex_reopen_past")}</div>`;
          return;
        }
        b.disabled = true;
        const { data, error } = await sb.from("exams").update({ status: to, updated_at: new Date().toISOString() }).eq("id", eid).select("*").single();
        if (error) {
          b.disabled = false;
          return toast(errMsg(error));
        }
        ex = data;
        return refresh().then(draw);
      }
      if (b.dataset.reset) {
        const r = (res.attempts || []).find((x) => x.id === b.dataset.reset);
        if (!confirm(t("exr_reset_confirm", { name: r?.full_name || "" }))) return;
        const { error } = await sb.from("exam_attempts").delete().eq("id", b.dataset.reset);
        if (error) return toast(errMsg(error));
        return refresh();
      }
      if (b.id === "xls") {
        try {
          await loadScript("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js");
          const X = window.XLSX;
          const wb = X.utils.book_new();
          const rows = res.attempts || [];
          const aoa = [["#", t("col_name"), t("cs_group"), t("exr_result"), "%", t("rep_grade"), t("exr_time"), t("exr_leaves"), t("exr_status")],
            ...rows.map((r, k) => {
              const fin = !!r.finished_at;
              return [k + 1, r.full_name, r.group_name, fin ? `${r.correct}/${r.total}` : `${r.answered}/${r.total}`, fin ? r.pct : "",
                fin ? grade(r.pct) : "", mmss((fin ? new Date(r.finished_at) : new Date()) - new Date(r.started_at)), r.leaves,
                fin ? t("exr_done") : t("exr_writing", { t: mmss(new Date(r.deadline) - Date.now() - skew) })];
            })];
          const ws = X.utils.aoa_to_sheet(aoa);
          ws["!cols"] = [{ wch: 4 }, { wch: 30 }, { wch: 12 }, { wch: 10 }, { wch: 6 }, { wch: 6 }, { wch: 10 }, { wch: 10 }, { wch: 18 }];
          X.utils.book_append_sheet(wb, ws, t("exr_result").slice(0, 31));
          if ((res.questions || []).length) {
            const qs = X.utils.aoa_to_sheet([[t("bk_title"), t("bk_type"), t("exr_shown", { n: "" }).trim(), "%"],
              ...res.questions.map((q) => [q.q, t("t_" + q.type), q.shown, q.pct])]);
            qs["!cols"] = [{ wch: 70 }, { wch: 22 }, { wch: 12 }, { wch: 6 }];
            X.utils.book_append_sheet(wb, qs, t("exr_questions").slice(0, 31));
          }
          const safe = (ex.title || "imtihon").replace(/[^\p{L}\p{N} _-]+/gu, "").trim().slice(0, 60) || "imtihon";
          X.writeFile(wb, `${safe}.xlsx`);
        } catch (e) {
          toast(errMsg(e));
        }
      }
    };
    $("#app").addEventListener("click", onClick);
    onCleanup(() => $("#app").removeEventListener("click", onClick));
  }

  // ===================================================================
  // Talaba: imtihonga kirish sahifasi
  // ===================================================================
  async function viewExamIntro({ live }, id, eid) {
    loadingView();
    const list = await rpc("exams_for_student", { p_course: id });
    if (!live()) return;
    const e = (list || []).find((x) => x.id === eid);
    if (!e) throw new Error("exam_not_found");
    const canStart = e.open && e.used < e.attempts;
    $("#app").innerHTML = `
    <div class="page narrow">
      <div class="row between" style="margin-bottom:12px"><a href="#/dars/${esc(id)}">${tt("hp_back_course")}</a></div>
      <div class="sheet stack">
        <div class="row">${e.open ? `<span class="pill active">${tt("exs_open")}</span>` : `<span class="pill closed">${tt("exs_closed")}</span>`}</div>
        <h1 style="font-size:clamp(1.6rem,4vw,2.2rem)">${esc(e.title)}</h1>
        ${e.best_pct != null ? `<p class="exam-best">${tt("exs_best", { p: e.best_pct, g: grade(e.best_pct) })}</p>` : ""}
        <h2 style="font-size:1.1rem">${tt("exs_intro_rules")}</h2>
        <ul class="rules">
          <li>${tt("exs_rule_q", { n: e.q_count, m: e.time_limit })}</li>
          <li>${tt("exs_rule_save")}</li>
          <li>${tt("exs_rule_end")}</li>
          <li>${tt("exs_rule_leave")}</li>
          <li>${tt("exs_rule_attempts", { used: e.used, n: e.attempts })}</li>
          ${e.closes_at ? `<li>${tt("ex_closes", { d: fmtDT(e.closes_at) })}</li>` : ""}
        </ul>
        <div id="sMsg"></div>
        <div class="row">
          ${e.active ? `<a class="btn big" href="#/imtihon/${esc(e.active)}">${tt("exs_continue")}</a>`
            : canStart ? `<button type="button" class="btn big" id="sStart">${tt("exs_start")}</button>`
            : `<p class="muted">${tt(e.open ? "exs_no_attempts" : "exs_not_open")}</p>`}
          ${e.last ? `<a class="btn ghost" href="#/imtihon/${esc(e.last)}">${tt("exs_view_result")}</a>` : ""}
        </div>
      </div>
    </div>`;
    $("#sStart")?.addEventListener("click", async () => {
      const b = $("#sStart");
      b.disabled = true;
      try {
        const aid = await rpc("exam_start", { p_exam: eid });
        location.hash = `#/imtihon/${aid}`;
      } catch (err) {
        b.disabled = false;
        $("#sMsg").innerHTML = errBox(err);
      }
    });
  }

  // ===================================================================
  // Talaba: imtihon topshirish
  // ===================================================================
  function respText(q, r) {
    if (r === undefined || r === null) return `<span class="muted">${tt("ext_no_answer")}</span>`;
    if (q.type === "mcq") return esc(q.options?.[Number(r)] ?? "");
    if (q.type === "tf") return esc(r ? t("play_true") : t("play_false"));
    if (q.type === "fill") return esc(r);
    if (q.type === "match") return (q.left || []).map((l, k) => `${esc(l)} — ${esc(r[k] ?? "")}`).join("<br>");
    if (q.type === "order") return (r || []).map(esc).join(" → ");
    return "";
  }
  function rightText(q, rv) {
    if (q.type === "mcq") return esc(q.options?.[Number(rv.answer)] ?? "");
    if (q.type === "tf") return esc(rv.answer ? t("play_true") : t("play_false"));
    if (q.type === "fill") return esc(rv.answer);
    if (q.type === "match") return (rv.pairs || []).map((p) => `${esc(p[0])} — ${esc(p[1])}`).join("<br>");
    if (q.type === "order") return (rv.items || []).map(esc).join(" → ");
    return "";
  }

  function examResultHtml(st) {
    const g = grade(st.pct || 0);
    const qs = st.questions || [];
    return `
      <div class="sheet plain result">
        <h1 style="font-size:1.6rem">${tt("ext_done_title")}</h1>
        <p class="muted">${esc(st.exam.title)}</p>
        <div class="grade" aria-label="${tt("rep_grade")}: ${g}">${g}</div>
        <div class="score">${tt("ext_done_score", { c: st.correct ?? 0, n: st.total, p: st.pct ?? 0 })}</div>
        ${!st.review && st.exam.show_answers ? `<p class="muted" style="margin-top:8px">${tt("ext_review_later")}</p>` : ""}
        <div class="row" style="justify-content:center;margin-top:20px"><a class="btn" href="#/dars/${esc(st.exam.course_id)}">${tt("hp_back_course")}</a></div>
      </div>
      ${st.review ? `<h2 style="margin:28px 0 12px">${tt("ext_review")}</h2>
        <div class="stack">${qs.map((q, i) => {
          const rv = st.review[i] || {};
          return `<div class="q-card review ${rv.ok ? "ok" : "bad"}">
            <div class="q-head"><span class="q-num">${i + 1}</span><span class="q-type">${tt("t_" + q.type)}</span>
              <span class="pill ${rv.ok ? "active" : "closed"}" style="margin-left:auto">${tt(rv.ok ? "play_right" : "play_wrong")}</span></div>
            <p class="bank-q-text">${esc(q.q)}</p>
            <div class="grid-2 small" style="margin-top:8px">
              <div><b>${tt("ext_your")}</b><br>${respText(q, st.responses?.[i])}</div>
              <div><b>${tt("ext_right")}</b><br>${rightText(q, rv)}</div>
            </div>
            ${rv.explain ? `<p class="small muted" style="margin-top:8px">${esc(rv.explain)}</p>` : ""}
          </div>`;
        }).join("")}</div>` : ""}`;
  }

  async function viewExamTake({ live }, aid) {
    loadingView();
    let st = await rpc("exam_state", { p_attempt: aid });
    if (!live()) return;
    if (st.finished) {
      $("#app").innerHTML = `<div class="page narrow">${examResultHtml(st)}</div>`;
      return;
    }
    const qs = st.questions || [];
    const n = qs.length;
    const resp = { ...(st.responses || {}) };
    const skew = new Date(st.now).getTime() - Date.now();
    const deadline = new Date(st.deadline).getTime();
    const orderState = {};
    let leaves = st.leaves || 0;
    let cur = 0;
    for (let i = 0; i < n; i++) if (resp[i] === undefined) { cur = i; break; }
    let finishing = false;
    let ended = false;
    const has = (i) => resp[i] !== undefined && resp[i] !== null;
    const answeredN = () => Object.keys(resp).filter((k) => has(k)).length;

    $("#app").innerHTML = `
    <div class="page narrow exam">
      <div class="exam-bar">
        <div class="exam-bar-text"><b>${esc(st.exam.title)}</b><span class="small muted" id="eCount"></span></div>
        <div class="exam-timer" id="eTimer" role="timer" aria-label="${esc(st.exam.title)}"></div>
      </div>
      <nav class="exam-nav" id="eNav" aria-label="${tt("ext_nav")}"></nav>
      <div class="notice" id="eLeave" style="margin-top:12px" ${leaves ? "" : "hidden"}>${tt("ext_leave_note", { n: leaves })}</div>
      <div class="sheet plain" id="eQ" style="margin-top:12px"></div>
      <div class="row between" style="margin-top:14px">
        <button type="button" class="btn ghost" id="ePrev">${tt("ext_prev")}</button>
        <span class="small muted" id="eSave" aria-live="polite"></span>
        <button type="button" class="btn ghost" id="eNext">${tt("ext_next")}</button>
      </div>
      <div class="sheet plain stack" id="eFinishBox" style="margin-top:20px">
        <button type="button" class="btn block" id="eFinish">${tt("ext_finish")}</button>
      </div>
    </div>`;

    const drawNav = () => {
      $("#eCount").textContent = t("ext_answered", { a: answeredN(), n });
      $("#eNav").innerHTML = qs.map((_, i) =>
        `<button type="button" data-go="${i}" class="${has(i) ? "done" : ""}" ${i === cur ? 'aria-current="step"' : ""}>${i + 1}</button>`).join("");
      $("#ePrev").disabled = cur === 0;
      $("#eNext").disabled = cur === n - 1;
    };

    const tick = () => {
      const left = deadline - (Date.now() + skew);
      const el = $("#eTimer");
      if (!el) return;
      el.textContent = mmss(left);
      el.classList.toggle("low", left < 60000);
      if (left <= 0 && !ended) finish(true);
    };

    let saveSeq = 0;
    async function save(i, value) {
      if (ended) return;
      const prev = resp[i];
      if (value === null) delete resp[i];
      else resp[i] = value;
      drawNav();
      const my = ++saveSeq;
      $("#eSave").textContent = t("ext_saving");
      try {
        await rpc("exam_answer", { p_attempt: aid, p_index: i, p_response: value });
        if (my === saveSeq && $("#eSave")) $("#eSave").textContent = t(value === null ? "ext_cleared" : "ext_saved");
      } catch (err) {
        if (!live()) return;
        if (prev === undefined) delete resp[i];
        else resp[i] = prev;
        drawNav();
        if (/time_up/.test(err.message || "")) return finish(true);
        $("#eSave").textContent = "";
        toast(errMsg(err));
      }
    }

    function drawQ() {
      const q = qs[cur];
      const r = resp[cur];
      let body = "";
      if (q.type === "mcq") {
        body = `<div class="options">${q.options.map((o, k) => `
          <button type="button" class="opt ${r === k ? "sel" : ""}" data-k="${k}" aria-pressed="${r === k}"><span class="letter">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
      } else if (q.type === "tf") {
        body = `<div class="options tf">
          <button type="button" class="opt ${r === true ? "sel" : ""}" data-v="true" aria-pressed="${r === true}"><span class="letter">A</span><span>${tt("play_true")}</span></button>
          <button type="button" class="opt ${r === false ? "sel" : ""}" data-v="false" aria-pressed="${r === false}"><span class="letter">B</span><span>${tt("play_false")}</span></button></div>`;
      } else if (q.type === "fill") {
        body = `<div class="fill-row" style="margin-top:16px"><input type="text" id="eFill" autocomplete="off" value="${esc(r ?? "")}" aria-label="${tt("play_fill_ph")}" placeholder="${tt("play_fill_ph")}"></div>
          <p class="muted small" style="margin-top:8px">${tt("ext_fill_hint")}</p>`;
      } else if (q.type === "match") {
        body = `<p class="muted small" style="margin-top:10px">${tt("play_match_hint")}</p>
          <div class="match"><div class="match-col" id="mL"></div><div class="match-col" id="mR"></div></div>`;
      } else if (q.type === "order") {
        body = `<p class="muted small" style="margin-top:10px">${tt("play_order_hint")}</p>
          <ol class="order-list" id="ordList"></ol>
          <button type="button" class="btn small ghost" id="ordSave" style="margin-top:10px">${tt("ext_order_save")}</button>`;
      }
      const qText = q.type === "fill" ? esc(q.q).replace("___", `<span class="blank" aria-label="___">&nbsp;</span>`) : esc(q.q);
      $("#eQ").innerHTML = `
        <div class="play-meta"><span>${tt("ext_q_of", { i: cur + 1, n })}</span><span>${tt("t_" + q.type)}</span></div>
        <p class="play-q">${qText}</p>${body}`;
      drawNav();

      if (q.type === "mcq" || q.type === "tf") {
        $$("#eQ .opt").forEach((b) => b.addEventListener("click", () => {
          const v = q.type === "mcq" ? Number(b.dataset.k) : b.dataset.v === "true";
          const same = resp[cur] === v;
          save(cur, same ? null : v);
          drawQ();
        }));
      } else if (q.type === "fill") {
        const inp = $("#eFill");
        const commit = () => {
          const v = inp.value.trim();
          if ((resp[cur] ?? "") === v) return;
          save(cur, v ? v : null);
        };
        inp.addEventListener("change", commit);
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commit();
          }
        });
      } else if (q.type === "match") {
        const left = q.left || [];
        const right = q.right || [];
        const pairOf = left.map((_, k) => (Array.isArray(r) && r[k] != null ? right.indexOf(r[k]) : null)).map((x) => (x === -1 ? null : x));
        let sel = pairOf.findIndex((p) => p === null);
        if (sel === -1) sel = null;
        const draw = () => {
          $("#mL").innerHTML = left.map((x, k) => {
            const p = pairOf[k];
            return `<button type="button" class="chip ${sel === k ? "sel" : ""}" data-l="${k}" ${p !== null ? `data-pair style="--pc:${PAIR_COLORS[k % PAIR_COLORS.length]}"` : ""}>${esc(x)}</button>`;
          }).join("");
          $("#mR").innerHTML = right.map((x, k) => {
            const owner = pairOf.indexOf(k);
            return `<button type="button" class="chip" data-r="${k}" ${owner !== -1 ? `data-pair style="--pc:${PAIR_COLORS[owner % PAIR_COLORS.length]}"` : ""}>${esc(x)}</button>`;
          }).join("");
        };
        draw();
        $("#eQ .match").addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          if (b.dataset.l !== undefined) sel = Number(b.dataset.l);
          else if (b.dataset.r !== undefined) {
            const k = Number(b.dataset.r);
            const owner = pairOf.indexOf(k);
            if (owner !== -1) pairOf[owner] = null;
            if (sel !== null) {
              pairOf[sel] = k;
              sel = pairOf.findIndex((p) => p === null);
              if (sel === -1) sel = null;
            }
            const full = pairOf.every((p) => p !== null);
            if (full) save(cur, pairOf.map((p) => right[p]));
            else if (has(cur)) save(cur, null);
          }
          draw();
        });
      } else if (q.type === "order") {
        if (!orderState[cur]) orderState[cur] = Array.isArray(r) ? r.slice() : shuffle(q.items || []);
        const items = orderState[cur];
        const draw = () => {
          $("#ordList").innerHTML = items.map((x, k) => `
            <li><span class="n">${k + 1}</span><span>${esc(x)}</span>
              <button type="button" class="icon-btn" data-up="${k}" aria-label="${tt("edit_up")}" ${k === 0 ? "disabled" : ""}>↑</button>
              <button type="button" class="icon-btn" data-down="${k}" aria-label="${tt("edit_down")}" ${k === items.length - 1 ? "disabled" : ""}>↓</button>
            </li>`).join("");
        };
        draw();
        $("#ordList").addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          const k = Number(b.dataset.up ?? b.dataset.down);
          const j = b.dataset.up !== undefined ? k - 1 : k + 1;
          if (j < 0 || j >= items.length) return;
          [items[k], items[j]] = [items[j], items[k]];
          draw();
          $(`#ordList [data-${b.dataset.up !== undefined ? "up" : "down"}="${j}"]`)?.focus();
          save(cur, items.slice());
        });
        $("#ordSave").addEventListener("click", () => save(cur, items.slice()));
      }
    }

    function go(i) {
      // to'ldirilgan, lekin saqlanmagan "bo'sh joy" javobini o'tishdan oldin saqlash
      const inp = $("#eFill");
      if (inp && (resp[cur] ?? "") !== inp.value.trim()) save(cur, inp.value.trim() || null);
      cur = Math.min(n - 1, Math.max(0, i));
      drawQ();
      $("#eQ").scrollIntoView({ block: "nearest" });
    }

    async function finish(timeUp) {
      if (ended) return;
      if (!timeUp && !finishing) {
        finishing = true;
        const left = n - answeredN();
        $("#eFinishBox").innerHTML = `
          <p>${tt(left ? "ext_finish_q" : "ext_finish_q_all", { n: left })}</p>
          <div class="row"><button type="button" class="btn" id="eYes">${tt("ext_finish_yes")}</button>
            <button type="button" class="btn ghost" id="eNo">${tt("ext_finish_no")}</button></div>`;
        $("#eYes").focus();
        $("#eYes").addEventListener("click", () => finish("confirm"));
        $("#eNo").addEventListener("click", () => {
          finishing = false;
          $("#eFinishBox").innerHTML = `<button type="button" class="btn block" id="eFinish">${tt("ext_finish")}</button>`;
          $("#eFinish").addEventListener("click", () => finish(false));
        });
        return;
      }
      ended = true;
      const inp = $("#eFill");
      if (inp && !timeUp && (resp[cur] ?? "") !== inp.value.trim()) {
        try {
          await rpc("exam_answer", { p_attempt: aid, p_index: cur, p_response: inp.value.trim() || null });
        } catch {}
      }
      $("#app").innerHTML = `<div class="page narrow"><div class="sheet plain result"><div class="row" style="justify-content:center;gap:12px"><div class="spinner"></div>
        ${timeUp === true ? `<span>${tt("ext_time_up")}</span>` : ""}</div></div></div>`;
      for (let k = 0; k < 4; k++) {
        try {
          st = await rpc("exam_finish", { p_attempt: aid });
          if (st.finished) break;
        } catch {}
        await new Promise((res) => setTimeout(res, 6000));
      }
      if (!live()) return;
      $("#app").innerHTML = `<div class="page narrow">${st.finished ? examResultHtml(st) : errBox(t("e_network"))}</div>`;
    }

    $("#eNav").addEventListener("click", (e) => {
      const b = e.target.closest("[data-go]");
      if (b) go(Number(b.dataset.go));
    });
    $("#ePrev").addEventListener("click", () => go(cur - 1));
    $("#eNext").addEventListener("click", () => go(cur + 1));
    $("#eFinish").addEventListener("click", () => finish(false));

    const onVis = async () => {
      if (ended) return;
      if (document.hidden) {
        try {
          leaves = await rpc("exam_leave", { p_attempt: aid });
        } catch {}
      } else {
        tick();
        const el = $("#eLeave");
        if (el && leaves) {
          el.hidden = false;
          el.textContent = t("ext_leave_note", { n: leaves });
        }
      }
    };
    document.addEventListener("visibilitychange", onVis);
    onCleanup(() => document.removeEventListener("visibilitychange", onVis));
    const timer = setInterval(tick, 1000);
    onCleanup(() => clearInterval(timer));
    drawQ();
    tick();
  }

  return [
    [/^\/dars\/([\w-]{36})\/bank$/, viewBank, true, true],
    [/^\/dars\/([\w-]{36})\/exams$/, viewExams, true, true],
    [/^\/dars\/([\w-]{36})\/exams\/new$/, (r, id) => viewExamForm(r, id, null), true, true],
    [/^\/dars\/([\w-]{36})\/exams\/([\w-]{36})\/edit$/, viewExamForm, true, true],
    [/^\/dars\/([\w-]{36})\/exams\/([\w-]{36})$/, viewExamResults, true, true],
    [/^\/dars\/([\w-]{36})\/exam\/([\w-]{36})$/, viewExamIntro, true],
    [/^\/imtihon\/([\w-]{36})$/, viewExamTake, true],
  ];
}
