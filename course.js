// =====================================================================
// Bilim — "Alohida dars" bo'limi: kurslar, haftalik mavzular, talabalar
// =====================================================================
import { addStrings } from "./i18n.js?v=20261216g";

addStrings({
  uz: {
    nav_dars: "Alohida dars",
    nav_my_courses: "Mening kurslarim",
    c_lead: "Fanlaringiz bo'yicha kurslar: haftalik mavzular, har bir ma'ruza va seminar uchun AI o'yin, talabalar natijalari.",
    c_new: "Kurs yaratish",
    c_empty_t: "Hali kurs yo'q",
    c_empty_d: "Fan nomini yozing yoki o'quv dasturini yuklang: AI uni haftalik mavzularga ajratadi.",
    c_weeks_n: "{n} hafta",
    c_students_n: "{n} ta talaba",
    c_games_n: "{n} ta o'yin",
    c_code: "Kurs kodi",
    c_open: "Ochish",
    c_delete_confirm: "\"{title}\" kursi o'chiriladi. Uning o'yinlari \"O'yinlarim\" ro'yxatiga o'tadi. Davom etasizmi?",

    cn_title: "Yangi kurs",
    cn_step1: "Kurs haqida",
    cn_name: "Fan (kurs) nomi",
    cn_faculty: "Fakultet / yo'nalish",
    cn_semester: "Semestr",
    cn_sem_n: "{n}-semestr",
    cn_weeks: "Haftalar soni",
    cn_lpw: "Haftasiga ma'ruza",
    cn_spw: "Haftasiga seminar",
    cn_lang: "Kurs tili (AI shu tilda yozadi)",
    cn_step2: "O'quv dasturi (sillabus)",
    cn_src_none: "Dasturim yo'q",
    cn_none_hint: "AI fan nomidan odatiy mavzular ketma-ketligini tuzadi. Keyin har bir haftani o'zgartirishingiz mumkin.",
    cn_text_ph: "O'quv dasturi matnini shu yerga joylang...",
    cn_split: "Haftalik mavzularni ajratish",
    cn_split_wait: "AI o'quv dasturini haftalarga ajratyapti. Odatda 10–40 soniya oladi.",
    cn_empty_weeks: "Bo'sh haftalar bilan yaratish",
    cn_step3: "Haftalik mavzular",
    cn_step3_hint: "Har bir mavzuni tekshiring va kerak bo'lsa o'zgartiring.",
    cn_week: "{n}-hafta",
    cn_topic: "Mavzu",
    cn_save: "Kursni saqlash",
    cn_need_name: "Fan nomini yozing.",

    cp_students: "Talabalar ({n})",
    cp_show_code: "Kodni ekranda ko'rsatish",
    cp_delete: "Kursni o'chirish",
    cp_week_topic: "Haftaning mavzusi",
    cp_material: "Ma'ruza matni (ixtiyoriy)",
    cp_material_hint: "Matn bo'lsa, AI savollarni aynan shu matndan tuzadi.",
    cp_material_file: "Fayldan olish",
    cp_save_week: "Haftani saqlash",
    cp_activities: "Mashg'ulotlar",
    cp_prepare: "AI bilan tayyorlash",
    cp_prepare_all: "Haftani to'liq AI bilan tayyorlash",
    cp_manual: "Qo'lda tuzish",
    cp_questions: "Savollar ({n})",
    cp_start: "Boshlash (PIN)",
    cp_screen: "Ekranda ochish",
    cp_results: "Natijalar",
    cp_reopen: "Qayta ochish",
    cp_not_ready: "Tayyorlanmagan",
    cp_preparing: "Tayyorlanmoqda...",
    cp_kind_lecture: "Ma'ruza",
    cp_kind_seminar: "Seminar",
    cp_no_items: "Bu haftada ma'ruza yoki seminar yo'q.",
    cp_week_desc: "{n}-hafta, {kind}",

    cs_empty: "Hali talaba qo'shilmagan. Kurs kodini ko'rsating yoki kurs o'yinini o'tkazing: tizimga kirgan talabalar avtomatik qo'shiladi.",
    cs_group: "Guruh",
    cs_played: "O'yinlar",
    cs_avg: "O'rtacha",
    cs_total: "Jami ball",
    cs_last: "Oxirgi faollik",
    cs_remove: "Chiqarish",
    cs_remove_confirm: "{name} kursdan chiqariladi. Davom etasizmi?",

    cc_join: "{url} saytiga kiring yoki QR-kodni skanerlang",
    cc_new_code: "Yangi kod yaratish",
    cc_new_confirm: "Eski kod va QR ishlamay qoladi. Yangi kod yaratilsinmi?",

    st_join_title: "Kursga qo'shilish",
    st_code_ph: "Masalan: K7M2QX",
    st_name: "Ism va familiya",
    st_group: "Guruh (ixtiyoriy)",
    st_join: "Qo'shilish",
    st_empty: "Hali kursingiz yo'q. O'qituvchi bergan kurs kodini kiriting.",
    st_you: "Siz: {name}",
    st_play: "O'ynash",
    st_best: "Eng yaxshi natija: {n} ball",
    st_open_live: "Darsda ochiq",
    st_finished: "Yakunlangan",
    st_nothing: "Bu haftada hali ochilgan mashg'ulot yo'q.",
    st_login_needed: "Kursga qo'shilish uchun talaba sifatida ro'yxatdan o'ting yoki kiring.",
    st_signup: "Talaba sifatida ro'yxatdan o'tish",
    st_login: "Kirish",
    st_home_play: "Uyda mashq qilish",
    st_home_best: "Uyda eng yaxshisi: {c}/{n}",
    cf_title: "Kartochkalar",
    cf_hint: "Talabalar kartochkalarni uyda takrorlaydi: bilganlari keyinroq, bilmaganlari ertasi kuni yana chiqadi. Kartochkalar shu haftaning birinchi mashg'uloti darsda boshlangandan keyin talabalarga ochiladi.",
    cf_add: "Kartochka qo'shish",
    cf_save: "Kartochkalarni saqlash",
    cf_front: "Atama yoki savol",
    cf_back: "Javob yoki ta'rif",
    cf_empty: "Hali kartochka yo'q. AI mavzu va ma'ruza matnidan tayyorlab beradi yoki o'zingiz qo'shing.",
    cf_replace_confirm: "Hozirgi kartochkalar AI tayyorlagan yangilari bilan almashtiriladi. Davom etasizmi?",
    cf_delete: "{n}-kartochkani o'chirish",
    cf_count: "{n} ta kartochka",
    cards_title_week: "{n}-hafta kartochkalari",
    cards_title_due: "Bugun takrorlash",
    cards_study: "Kartochkalarni o'rganish",
    cards_due_btn: "Bugun takrorlash ({n})",
    cards_due_none: "Bugun takrorlanadigan kartochka yo'q",
    cards_none_due: "Bugun takrorlash kerak bo'lgan kartochka qolmadi. Ertaga yana kiring.",
    cards_none_week: "Bu haftada kartochka yo'q.",
    cards_q: "Savol",
    cards_a: "Javob",
    cards_flip: "Javobni ko'rish",
    cards_knew: "Bildim",
    cards_didnt: "Bilmadim",
    cards_level: "Daraja: {n} / 5",
    cards_keys: "Klaviatura: probel — javob, 1 — bilmadim, 2 — bildim",
    cards_done_t: "Takrorlash tugadi",
    cards_done_d: "Bildingiz: {k}. Yana takrorlanadi: {m}.",
    cards_again: "Yana bir bor",
    xp_title: "Haftalik reyting",
    xp_week: "XP shu hafta",
    xp_rank: "o'rin",
    xp_total: "jami XP",
    xp_empty: "Bu hafta hali hech kim XP to'plamagan.",
    xp_rules: "XP: darsdagi o'yinda har bir to'g'ri javob — 10, uyda mashqda — 5 (har bir o'yin uchun kuniga bir marta), har bir kartochka takrori — 2 (kuniga bir marta). Reyting har dushanba yangilanadi.",
  },
  ru: {
    nav_dars: "Отдельный урок",
    nav_my_courses: "Мои курсы",
    c_lead: "Курсы по вашим предметам: темы по неделям, ИИ-игра для каждой лекции и семинара, результаты студентов.",
    c_new: "Создать курс",
    c_empty_t: "Пока нет курсов",
    c_empty_d: "Напишите название предмета или загрузите учебную программу: ИИ разделит её на темы по неделям.",
    c_weeks_n: "недель: {n}",
    c_students_n: "студентов: {n}",
    c_games_n: "игр: {n}",
    c_code: "Код курса",
    c_open: "Открыть",
    c_delete_confirm: "Курс «{title}» будет удалён. Его игры перейдут в «Мои игры». Продолжить?",

    cn_title: "Новый курс",
    cn_step1: "О курсе",
    cn_name: "Название предмета (курса)",
    cn_faculty: "Факультет / направление",
    cn_semester: "Семестр",
    cn_sem_n: "{n}-й семестр",
    cn_weeks: "Количество недель",
    cn_lpw: "Лекций в неделю",
    cn_spw: "Семинаров в неделю",
    cn_lang: "Язык курса (на нём пишет ИИ)",
    cn_step2: "Учебная программа (силлабус)",
    cn_src_none: "Нет программы",
    cn_none_hint: "ИИ составит типовую последовательность тем по названию предмета. Потом каждую неделю можно изменить.",
    cn_text_ph: "Вставьте сюда текст учебной программы...",
    cn_split: "Разделить на темы по неделям",
    cn_split_wait: "ИИ делит программу на недели. Обычно 10–40 секунд.",
    cn_empty_weeks: "Создать с пустыми неделями",
    cn_step3: "Темы по неделям",
    cn_step3_hint: "Проверьте каждую тему и при необходимости измените.",
    cn_week: "Неделя {n}",
    cn_topic: "Тема",
    cn_save: "Сохранить курс",
    cn_need_name: "Напишите название предмета.",

    cp_students: "Студенты ({n})",
    cp_show_code: "Показать код на экране",
    cp_delete: "Удалить курс",
    cp_week_topic: "Тема недели",
    cp_material: "Текст лекции (необязательно)",
    cp_material_hint: "Если есть текст, ИИ составит вопросы именно по нему.",
    cp_material_file: "Взять из файла",
    cp_save_week: "Сохранить неделю",
    cp_activities: "Занятия",
    cp_prepare: "Подготовить с ИИ",
    cp_prepare_all: "Подготовить всю неделю с ИИ",
    cp_manual: "Составить вручную",
    cp_questions: "Вопросы ({n})",
    cp_start: "Начать (PIN)",
    cp_screen: "Открыть на экране",
    cp_results: "Результаты",
    cp_reopen: "Открыть снова",
    cp_not_ready: "Не подготовлено",
    cp_preparing: "Готовим...",
    cp_kind_lecture: "Лекция",
    cp_kind_seminar: "Семинар",
    cp_no_items: "На этой неделе нет лекций и семинаров.",
    cp_week_desc: "Неделя {n}, {kind}",

    cs_empty: "Пока нет студентов. Покажите код курса или проведите игру курса: вошедшие в систему студенты добавятся автоматически.",
    cs_group: "Группа",
    cs_played: "Игры",
    cs_avg: "Средний",
    cs_total: "Всего баллов",
    cs_last: "Последняя активность",
    cs_remove: "Исключить",
    cs_remove_confirm: "{name} будет исключён(а) из курса. Продолжить?",

    cc_join: "Зайдите на {url} или отсканируйте QR-код",
    cc_new_code: "Создать новый код",
    cc_new_confirm: "Старый код и QR перестанут работать. Создать новый код?",

    st_join_title: "Записаться на курс",
    st_code_ph: "Например: K7M2QX",
    st_name: "Имя и фамилия",
    st_group: "Группа (необязательно)",
    st_join: "Записаться",
    st_empty: "У вас пока нет курсов. Введите код курса от преподавателя.",
    st_you: "Вы: {name}",
    st_play: "Играть",
    st_best: "Лучший результат: {n} баллов",
    st_open_live: "Открыто на занятии",
    st_finished: "Завершено",
    st_nothing: "На этой неделе пока нет открытых занятий.",
    st_login_needed: "Чтобы записаться на курс, зарегистрируйтесь или войдите как студент.",
    st_signup: "Регистрация студента",
    st_login: "Войти",
    st_home_play: "Тренироваться дома",
    st_home_best: "Лучшее дома: {c}/{n}",
    cf_title: "Карточки",
    cf_hint: "Студенты повторяют карточки дома: знакомые появляются реже, незнакомые — снова на следующий день. Карточки открываются студентам после того, как на занятии запущена первая игра этой недели.",
    cf_add: "Добавить карточку",
    cf_save: "Сохранить карточки",
    cf_front: "Термин или вопрос",
    cf_back: "Ответ или определение",
    cf_empty: "Карточек пока нет. ИИ подготовит их по теме и тексту лекции, или добавьте сами.",
    cf_replace_confirm: "Текущие карточки будут заменены новыми от ИИ. Продолжить?",
    cf_delete: "Удалить карточку {n}",
    cf_count: "Карточек: {n}",
    cards_title_week: "Карточки {n}-й недели",
    cards_title_due: "Повторить сегодня",
    cards_study: "Учить карточки",
    cards_due_btn: "Повторить сегодня ({n})",
    cards_due_none: "На сегодня повторять нечего",
    cards_none_due: "На сегодня карточек для повторения не осталось. Загляните завтра.",
    cards_none_week: "На этой неделе карточек нет.",
    cards_q: "Вопрос",
    cards_a: "Ответ",
    cards_flip: "Показать ответ",
    cards_knew: "Знаю",
    cards_didnt: "Не знаю",
    cards_level: "Уровень: {n} / 5",
    cards_keys: "Клавиатура: пробел — ответ, 1 — не знаю, 2 — знаю",
    cards_done_t: "Повторение окончено",
    cards_done_d: "Знали: {k}. Повторим ещё: {m}.",
    cards_again: "Ещё раз",
    xp_title: "Рейтинг недели",
    xp_week: "XP за неделю",
    xp_rank: "место",
    xp_total: "всего XP",
    xp_empty: "На этой неделе ещё никто не набрал XP.",
    xp_rules: "XP: в игре на занятии каждый верный ответ — 10, на домашней тренировке — 5 (за каждую игру раз в день), каждое повторение карточки — 2 (раз в день). Рейтинг обновляется каждый понедельник.",
  },
});

export function courseRoutes(ctx) {
  const { sb, t, tt, esc, $, $$, rpc, toast, errBox, errMsg, loadingView, aiGenerate, readFileText,
    qrSvg, pinCells, every, getLang, fmtDate, baseUrl, loadScript, TYPES, MAX_MATERIAL, savePlayer } = ctx;

  const kindLabel = (k) => t(k === "seminar" ? "cp_kind_seminar" : "cp_kind_lecture");
  const courseJoinUrl = (code) => `${baseUrl()}#/dars/join/${code}`;
  const qCount = (g) => (Array.isArray(g.questions) ? g.questions.length : g.count || 0);
  const newCardId = () => {
    try {
      return crypto.randomUUID().replace(/-/g, "").slice(0, 10);
    } catch {
      return Math.random().toString(36).slice(2, 12);
    }
  };
  const cleanCards = (list) => (list || [])
    .map((c) => ({ id: c.id || newCardId(), front: String(c.front || "").trim().slice(0, 200), back: String(c.back || "").trim().slice(0, 600) }))
    .filter((c) => c.front && c.back);

  // Haftalik reyting ro'yxati (o'qituvchi va talaba uchun)
  function leaderboardHtml(lb) {
    const top = lb?.top || [];
    return `<h2>${tt("xp_title")}</h2>
      ${top.length ? `<ol class="top-list">${top.map((r, k) => `<li class="${r.me ? "me" : ""}"><span>${k + 1}. ${esc(r.name)}</span><b>${esc(r.xp)} XP</b></li>`).join("")}</ol>`
        : `<p class="muted">${tt("xp_empty")}</p>`}
      <p class="muted small">${tt("xp_rules")}</p>`;
  }

  function weekItems(course, w) {
    const pad = (arr, n) => {
      const a = Array.isArray(arr) ? arr.slice(0, n) : [];
      while (a.length < n) a.push(w.topic || "");
      return a;
    };
    return [
      ...pad(w.lectures, course.lectures_per_week).map((title, i) => ({ kind: "lecture", i, title })),
      ...pad(w.seminars, course.seminars_per_week).map((title, i) => ({ kind: "seminar", i, title })),
    ];
  }

  // -------------------------------------------------------------------
  // Kurslar ro'yxati (o'qituvchi) / Mening kurslarim (talaba)
  // -------------------------------------------------------------------
  async function viewCourses({ live }) {
    if (ctx.isStudent()) return viewStudentCourses({ live });
    loadingView();
    let list = await rpc("my_courses");
    if (!live()) return;
    const draw = () => {
      $("#app").innerHTML = `
      <div class="page">
        <div class="dash-head">
          <div>
            <h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${tt("nav_dars")}</h1>
            <p class="muted" style="margin-top:8px;max-width:60ch">${tt("c_lead")}</p>
          </div>
          <a class="btn" href="#/dars/new">${tt("c_new")}</a>
        </div>
        ${list.length ? `<ul class="game-list">${list.map((c) => `
          <li class="game-row">
            <div>
              <h3><a href="#/dars/${esc(c.id)}">${esc(c.title || "—")}</a></h3>
              <div class="game-meta">
                ${c.faculty ? `<span>${esc(c.faculty)}</span>` : ""}
                <span>${tt("c_weeks_n", { n: c.weeks })}</span>
                <span>${tt("c_students_n", { n: c.students })}</span>
                <span>${tt("c_games_n", { n: c.games })}</span>
                <span>${tt("c_code")}: <b>${esc(c.join_code)}</b></span>
                <span>${esc(fmtDate(c.created_at))}</span>
              </div>
            </div>
            <div class="game-actions">
              <a class="btn small" href="#/dars/${esc(c.id)}">${tt("c_open")}</a>
              <button type="button" class="btn small danger" data-del="${esc(c.id)}">${tt("btn_delete")}</button>
            </div>
          </li>`).join("")}</ul>`
        : `<div class="empty"><h2>${tt("c_empty_t")}</h2><p class="muted">${tt("c_empty_d")}</p>
            <a class="btn" href="#/dars/new" style="margin-top:16px">${tt("c_new")}</a></div>`}
      </div>`;
      $$("[data-del]").forEach((b) =>
        b.addEventListener("click", async () => {
          const c = list.find((x) => x.id === b.dataset.del);
          if (!confirm(t("c_delete_confirm", { title: c?.title || "" }))) return;
          const { error } = await sb.from("courses").delete().eq("id", b.dataset.del);
          if (error) return toast(errMsg(error));
          list = list.filter((x) => x.id !== b.dataset.del);
          draw();
        })
      );
    };
    draw();
  }

  async function viewStudentCourses({ live }) {
    loadingView();
    const list = await rpc("student_courses");
    if (!live()) return;
    const me = ctx.session()?.user?.user_metadata?.full_name || "";
    $("#app").innerHTML = `
    <div class="page narrow">
      <h1 style="font-size:clamp(1.8rem,4vw,2.4rem)">${tt("nav_my_courses")}</h1>
      ${list.length ? `<ul class="game-list" style="margin-top:20px">${list.map((c) => `
        <li class="game-row">
          <div>
            <h3><a href="#/dars/${esc(c.id)}">${esc(c.title)}</a></h3>
            <div class="game-meta">${c.faculty ? `<span>${esc(c.faculty)}</span>` : ""}<span>${tt("c_weeks_n", { n: c.weeks })}</span></div>
          </div>
          <div class="game-actions"><a class="btn small" href="#/dars/${esc(c.id)}">${tt("c_open")}</a></div>
        </li>`).join("")}</ul>` : `<p class="muted" style="margin-top:12px">${tt("st_empty")}</p>`}
      <form class="sheet stack" id="joinCourse" style="margin-top:24px" novalidate>
        <h2>${tt("st_join_title")}</h2>
        <div class="grid-2">
          <div class="field"><label for="jCode">${tt("c_code")}</label>
            <input id="jCode" type="text" maxlength="6" autocomplete="off" placeholder="${tt("st_code_ph")}" style="text-transform:uppercase;letter-spacing:.15em;font-weight:700"></div>
          <div class="field"><label for="jName">${tt("st_name")}</label><input id="jName" type="text" maxlength="80" value="${esc(me)}"></div>
          <div class="field"><label for="jGroup">${tt("st_group")}</label><input id="jGroup" type="text" maxlength="40"></div>
        </div>
        <div id="jMsg"></div>
        <div><button class="btn" type="submit">${tt("st_join")}</button></div>
      </form>
    </div>`;
    $("#joinCourse").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const r = await rpc("join_course", { p_code: $("#jCode").value, p_name: $("#jName").value, p_group: $("#jGroup").value });
        location.hash = `#/dars/${r.course_id}`;
      } catch (err) {
        $("#jMsg").innerHTML = errBox(err);
      }
    });
  }

  // -------------------------------------------------------------------
  // Yangi kurs: ma'lumot, sillabus, haftalik mavzular
  // -------------------------------------------------------------------
  let newState = null;

  function viewCourseNew() {
    const st = newState || {
      title: "", faculty: "", semester: 1, weeks: 15, lpw: 1, spw: 1, lang: getLang(),
      src: "none", text: "", fileText: "", fileName: "", plan: null,
    };
    newState = st;

    const collect = () => {
      if (!$("#cTitle")) return;
      st.title = $("#cTitle").value;
      st.faculty = $("#cFaculty").value;
      st.semester = Number($("#cSem").value);
      st.weeks = Number($("#cWeeks").value);
      st.lpw = Number($("#cLpw").value);
      st.spw = Number($("#cSpw").value);
      st.lang = $("#cLang").value;
      if ($("#cText")) st.text = $("#cText").value;
      if (st.plan) {
        $$("[data-w]").forEach((el) => {
          const w = st.plan[Number(el.dataset.w)];
          const f = el.dataset.f;
          const k = Number(el.dataset.k);
          if (f === "topic") w.topic = el.value;
          if (f === "lec") w.lectures[k] = el.value;
          if (f === "sem") w.seminars[k] = el.value;
        });
      }
    };
    ctx.setSaveHook(collect);

    const opts = (from, to, cur, label) =>
      Array.from({ length: to - from + 1 }, (_, i) => from + i)
        .map((n) => `<option value="${n}" ${n === cur ? "selected" : ""}>${label ? esc(label(n)) : n}</option>`).join("");

    const planHtml = () => !st.plan ? "" : `
      <div class="sheet stack" style="margin-top:20px">
        <div><h2>${tt("cn_step3")}</h2><p class="muted small" style="margin-top:4px">${tt("cn_step3_hint")}</p></div>
        ${st.plan.map((w, wi) => `
          <div class="q-card">
            <div class="q-head"><span class="q-num">${wi + 1}</span><span class="q-type">${tt("cn_week", { n: wi + 1 })}</span></div>
            <div class="stack">
              <div class="field"><label for="pt${wi}">${tt("cn_topic")}</label>
                <input id="pt${wi}" type="text" data-w="${wi}" data-f="topic" value="${esc(w.topic)}"></div>
              ${w.lectures.map((x, k) => `<div class="field"><label for="pl${wi}_${k}">${tt("cp_kind_lecture")} ${w.lectures.length > 1 ? k + 1 : ""}</label>
                <input id="pl${wi}_${k}" type="text" data-w="${wi}" data-f="lec" data-k="${k}" value="${esc(x)}"></div>`).join("")}
              ${w.seminars.map((x, k) => `<div class="field"><label for="ps${wi}_${k}">${tt("cp_kind_seminar")} ${w.seminars.length > 1 ? k + 1 : ""}</label>
                <input id="ps${wi}_${k}" type="text" data-w="${wi}" data-f="sem" data-k="${k}" value="${esc(x)}"></div>`).join("")}
            </div>
          </div>`).join("")}
        <div id="saveMsg"></div>
        <div class="editor-bar"><button type="button" class="btn big" id="saveCourse">${tt("cn_save")}</button></div>
      </div>`;

    const draw = () => {
      $("#app").innerHTML = `
      <div class="page narrow">
        <div class="row between" style="margin-bottom:12px"><a href="#/dars">${tt("nav_dars")}</a></div>
        <h1 style="font-size:clamp(1.8rem,4vw,2.4rem);margin-bottom:20px">${tt("cn_title")}</h1>
        <form class="sheet stack" id="cForm" novalidate>
          <h2>${tt("cn_step1")}</h2>
          <div class="field"><label for="cTitle">${tt("cn_name")}</label><input id="cTitle" type="text" maxlength="200" value="${esc(st.title)}"></div>
          <div class="grid-2">
            <div class="field"><label for="cFaculty">${tt("cn_faculty")}</label><input id="cFaculty" type="text" maxlength="200" value="${esc(st.faculty)}"></div>
            <div class="field"><label for="cSem">${tt("cn_semester")}</label><select id="cSem">${opts(1, 8, st.semester, (n) => t("cn_sem_n", { n }))}</select></div>
            <div class="field"><label for="cWeeks">${tt("cn_weeks")}</label><select id="cWeeks">${opts(1, 20, st.weeks)}</select></div>
            <div class="field"><label for="cLpw">${tt("cn_lpw")}</label><select id="cLpw">${opts(0, 3, st.lpw)}</select></div>
            <div class="field"><label for="cSpw">${tt("cn_spw")}</label><select id="cSpw">${opts(0, 3, st.spw)}</select></div>
            <div class="field"><label for="cLang">${tt("cn_lang")}</label>
              <select id="cLang"><option value="uz" ${st.lang === "uz" ? "selected" : ""}>${tt("lang_uz")}</option><option value="ru" ${st.lang === "ru" ? "selected" : ""}>${tt("lang_ru")}</option></select></div>
          </div>
          <h2 style="margin-top:12px">${tt("cn_step2")}</h2>
          <div class="seg" role="group" id="cSrc">
            ${["none", "file", "text"].map((s) => `<button type="button" data-src="${s}" aria-pressed="${st.src === s}">${tt(s === "none" ? "cn_src_none" : "src_" + s)}</button>`).join("")}
          </div>
          <div id="cSrcBox"></div>
          <div id="cMsg" aria-live="polite"></div>
          <div class="row">
            <button class="btn big" type="submit" id="splitBtn">${tt("cn_split")}</button>
            <button class="btn ghost" type="button" id="emptyBtn">${tt("cn_empty_weeks")}</button>
          </div>
        </form>
        <div id="planBox">${planHtml()}</div>
      </div>`;
      drawSrc();
      bind();
    };

    const drawSrc = () => {
      const box = $("#cSrcBox");
      if (st.src === "none") {
        box.innerHTML = `<p class="muted small">${tt("cn_none_hint")}</p>`;
      } else if (st.src === "text") {
        box.innerHTML = `<textarea id="cText" rows="8" aria-label="${tt("cn_step2")}" placeholder="${tt("cn_text_ph")}">${esc(st.text)}</textarea>`;
      } else {
        box.innerHTML = `<label class="dropzone">
            <span class="muted">${tt("src_file_hint")}</span>
            <span class="btn ghost small">${tt("src_file_pick")}</span>
            <input type="file" id="cFile" class="sr-only" accept=".pdf,.docx,.txt,.md">
          </label>
          <div id="cFileMsg" style="margin-top:10px">${st.fileName ? `<div class="notice ok">${tt("src_file_ok", { name: st.fileName, n: st.fileText.length })}</div>` : ""}</div>`;
        $("#cFile").addEventListener("change", async (e) => {
          const f = e.target.files[0];
          if (!f) return;
          $("#cFileMsg").innerHTML = `<div class="row"><div class="spinner"></div><span>${tt("src_file_read")}</span></div>`;
          try {
            st.fileText = (await readFileText(f)).replace(/\n{3,}/g, "\n\n").trim();
            st.fileName = f.name;
            $("#cFileMsg").innerHTML = `<div class="notice ok">${tt("src_file_ok", { name: f.name, n: st.fileText.length })}</div>`;
          } catch {
            $("#cFileMsg").innerHTML = errBox(t("src_file_err"));
          }
        });
      }
    };

    const bind = () => {
      $("#cSrc").addEventListener("click", (e) => {
        const b = e.target.closest("[data-src]");
        if (!b) return;
        collect();
        st.src = b.dataset.src;
        $$("#cSrc button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        drawSrc();
      });
      $("#cForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        collect();
        if (!st.title.trim()) return ($("#cMsg").innerHTML = errBox(t("cn_need_name")));
        const syllabus = st.src === "text" ? st.text.trim() : st.src === "file" ? st.fileText : "";
        $("#splitBtn").disabled = true;
        $("#cMsg").innerHTML = `<div class="gen-wait"><div class="spinner"></div><span>${tt("cn_split_wait")}</span></div>`;
        try {
          const r = await aiGenerate({ mode: "syllabus", title: st.title, weeks: st.weeks, lectures: st.lpw, seminars: st.spw, lang: st.lang, syllabus });
          st.plan = r.weeks.map((w) => ({ topic: w.topic, lectures: w.lectures, seminars: w.seminars }));
          st.syllabus = syllabus;
          $("#cMsg").innerHTML = "";
          $("#planBox").innerHTML = planHtml();
          bindPlan();
          $("#planBox").scrollIntoView({ behavior: "smooth" });
        } catch (err) {
          $("#cMsg").innerHTML = errBox(err);
        }
        $("#splitBtn").disabled = false;
      });
      $("#emptyBtn").addEventListener("click", () => {
        collect();
        if (!st.title.trim()) return ($("#cMsg").innerHTML = errBox(t("cn_need_name")));
        st.plan = Array.from({ length: st.weeks }, () => ({
          topic: "", lectures: Array(st.lpw).fill(""), seminars: Array(st.spw).fill(""),
        }));
        $("#planBox").innerHTML = planHtml();
        bindPlan();
      });
      bindPlan();
    };

    const bindPlan = () => {
      $("#saveCourse")?.addEventListener("click", async () => {
        collect();
        $("#saveCourse").disabled = true;
        try {
          const { data: c, error } = await sb.from("courses").insert({
            title: st.title.trim(), faculty: st.faculty.trim(), semester: st.semester, weeks: st.weeks,
            lectures_per_week: st.lpw, seminars_per_week: st.spw, lang: st.lang,
            syllabus: (st.syllabus || "").slice(0, MAX_MATERIAL),
          }).select("id").single();
          if (error) throw error;
          const rows = st.plan.map((w, i) => ({
            course_id: c.id, week_no: i + 1, topic: (w.topic || "").trim(),
            lectures: w.lectures.map((x) => (x || "").trim()), seminars: w.seminars.map((x) => (x || "").trim()),
          }));
          const { error: e2 } = await sb.from("course_weeks").insert(rows);
          if (e2) throw e2;
          newState = null;
          location.hash = `#/dars/${c.id}`;
        } catch (err) {
          $("#saveMsg").innerHTML = errBox(err);
          $("#saveCourse").disabled = false;
        }
      });
    };

    draw();
  }

  // -------------------------------------------------------------------
  // Kurs sahifasi: haftalar va mashg'ulotlar
  // -------------------------------------------------------------------
  async function viewCourse({ live }, id) {
    if (ctx.isStudent()) return viewCourseStudent({ live }, id);
    loadingView();
    const [cRes, wRes, gRes, mRes, lb] = await Promise.all([
      sb.from("courses").select("*").eq("id", id).maybeSingle(),
      sb.from("course_weeks").select("*").eq("course_id", id).order("week_no"),
      sb.from("games").select("id,title,week_no,kind,status,pin,questions,settings,created_at").eq("course_id", id),
      sb.from("course_members").select("user_id", { count: "exact", head: true }).eq("course_id", id),
      rpc("course_leaderboard", { p_course: id }).catch(() => null),
    ]);
    if (!live()) return;
    if (cRes.error) throw cRes.error;
    if (!cRes.data) return viewCourseStudent({ live }, id);
    const course = cRes.data;
    const weeks = wRes.data || [];
    let games = gRes.data || [];
    const members = mRes.count || 0;
    const key = `bilim_week_${id}`;
    let wk = 1;
    try {
      wk = Math.min(Math.max(Number(sessionStorage.getItem(key)) || 1, 1), course.weeks);
    } catch {}
    const busy = new Set();
    let cards = [];
    let cardsWk = 0;
    let cardsBusy = false;

    const weekRow = (n) => weeks.find((w) => w.week_no === n) || { week_no: n, topic: "", lectures: [], seminars: [], material: "", flashcards: [] };
    const gameFor = (n, item) => games.find((g) => g.week_no === n && g.kind === item.kind && Number(g.settings?.item ?? 0) === item.i);
    const weekReady = (n) => games.some((g) => g.week_no === n && qCount(g) > 0);

    const cardHtml = (n, item) => {
      const g = gameFor(n, item);
      const k = `${item.kind}-${item.i}`;
      let actions = "";
      let state = "";
      if (busy.has(k)) {
        state = `<span class="row small muted"><span class="spinner" style="width:16px;height:16px;border-width:2px"></span>${tt("cp_preparing")}</span>`;
      } else if (!g) {
        state = `<span class="pill draft">${tt("cp_not_ready")}</span>`;
        actions = `<button type="button" class="btn small" data-prep="${k}">${tt("cp_prepare")}</button>
          <button type="button" class="btn small ghost" data-manual="${k}">${tt("cp_manual")}</button>`;
      } else {
        state = `<span class="pill ${esc(g.status)}">${tt("st_" + g.status)}</span>${g.status === "active" && g.pin ? ` <span class="small">PIN <b>${esc(g.pin)}</b></span>` : ""}`;
        actions = `<a class="btn small ghost" href="#/edit/${esc(g.id)}">${tt("cp_questions", { n: qCount(g) })}</a>
          ${g.status === "draft" ? `<button type="button" class="btn small" data-start="${esc(g.id)}" ${qCount(g) ? "" : "disabled"}>${tt("cp_start")}</button>` : ""}
          ${g.status === "active" ? `<a class="btn small" href="#/screen/${esc(g.id)}">${tt("cp_screen")}</a>` : ""}
          ${g.status === "closed" ? `<button type="button" class="btn small ghost" data-start="${esc(g.id)}">${tt("cp_reopen")}</button>` : ""}
          ${g.status !== "draft" ? `<a class="btn small ghost" href="#/game/${esc(g.id)}">${tt("cp_results")}</a>` : ""}`;
      }
      return `<div class="act-card">
        <div class="act-kind">${esc(kindLabel(item.kind))}</div>
        <h3>${esc(item.title || "—")}</h3>
        <div class="row" style="margin-top:6px">${state}</div>
        <div class="game-actions" style="justify-content:flex-start;margin-top:10px">${actions}</div>
      </div>`;
    };

    const drawCards = () => {
      const box = $("#cardsBox");
      if (!box) return;
      box.innerHTML = `
        <div class="row">
          <button type="button" class="btn small" id="cfAi" ${cardsBusy ? "disabled" : ""}>${tt("cp_prepare")}</button>
          <button type="button" class="btn small ghost" id="cfAdd" ${cardsBusy ? "disabled" : ""}>${tt("cf_add")}</button>
          <button type="button" class="btn small ghost" id="cfSave" ${cardsBusy ? "disabled" : ""}>${tt("cf_save")}</button>
          <span id="cfMsg" class="small muted">${cardsBusy ? `<span class="row"><span class="spinner" style="width:16px;height:16px;border-width:2px"></span>${tt("cp_preparing")}</span>` : cards.length ? tt("cf_count", { n: cards.length }) : ""}</span>
        </div>
        ${cards.length ? `<div class="card-edits">${cards.map((c, k) => `
          <div class="card-edit" data-k="${k}">
            <span class="n">${k + 1}</span>
            <input type="text" data-f="front" maxlength="200" value="${esc(c.front)}" aria-label="${tt("cf_front")} ${k + 1}" placeholder="${tt("cf_front")}">
            <textarea data-f="back" rows="${Math.min(5, Math.max(2, Math.ceil(c.back.length / 48)))}" maxlength="600" aria-label="${tt("cf_back")} ${k + 1}" placeholder="${tt("cf_back")}">${esc(c.back)}</textarea>
            <button type="button" class="icon-btn" data-cdel="${k}" aria-label="${tt("cf_delete", { n: k + 1 })}">×</button>
          </div>`).join("")}</div>` : `<p class="muted small">${tt("cf_empty")}</p>`}`;
    };

    const drawWeek = () => {
      const w = weekRow(wk);
      const items = weekItems(course, w);
      if (cardsWk !== wk) {
        cards = cleanCards(w.flashcards);
        cardsWk = wk;
      }
      $("#weekTabs").innerHTML = Array.from({ length: course.weeks }, (_, i) => i + 1).map((n) =>
        `<button type="button" data-wk="${n}" aria-pressed="${n === wk}" class="${weekReady(n) ? "has" : ""}">${n}</button>`).join("");
      $("#weekBox").innerHTML = `
        <div class="sheet stack">
          <div class="row between">
            <h2>${tt("cn_week", { n: wk })}</h2>
            ${items.length ? `<button type="button" class="btn small" id="prepAll">${tt("cp_prepare_all")}</button>` : ""}
          </div>
          <div class="field"><label for="wTopic">${tt("cp_week_topic")}</label>
            <input id="wTopic" type="text" maxlength="200" value="${esc(w.topic)}"></div>
          <details ${w.material ? "open" : ""}>
            <summary style="cursor:pointer;font-weight:600">${tt("cp_material")}</summary>
            <div class="stack" style="margin-top:10px">
              <p class="muted small">${tt("cp_material_hint")}</p>
              <textarea id="wMat" rows="6">${esc(w.material || "")}</textarea>
              <label class="btn small ghost" style="align-self:flex-start;width:max-content">${tt("cp_material_file")}
                <input type="file" id="wFile" class="sr-only" accept=".pdf,.docx,.txt,.md"></label>
            </div>
          </details>
          <div class="row"><button type="button" class="btn small ghost" id="saveWeek">${tt("cp_save_week")}</button><span id="wMsg" class="small muted"></span></div>
          <h3 style="margin-top:8px">${tt("cp_activities")}</h3>
          ${items.length ? `<div class="act-grid">${items.map((it) => cardHtml(wk, it)).join("")}</div>` : `<p class="muted">${tt("cp_no_items")}</p>`}
          <div id="actMsg"></div>
          <h3 style="margin-top:8px">${tt("cf_title")}</h3>
          <p class="muted small">${tt("cf_hint")}</p>
          <div id="cardsBox" class="stack"></div>
        </div>`;
      drawCards();
      bindWeek();
    };

    async function saveWeek(silent) {
      const w = weekRow(wk);
      if (cardsWk === wk) cards = cleanCards(cards);
      const payload = { course_id: id, week_no: wk, topic: $("#wTopic").value.trim(), material: $("#wMat").value.slice(0, MAX_MATERIAL),
        lectures: w.lectures || [], seminars: w.seminars || [], flashcards: cardsWk === wk ? cards : (w.flashcards || []) };
      const { data, error } = await sb.from("course_weeks").upsert(payload, { onConflict: "course_id,week_no" }).select("*").single();
      if (error) throw error;
      const idx = weeks.findIndex((x) => x.week_no === wk);
      if (idx >= 0) weeks[idx] = data;
      else weeks.push(data);
      if (!silent) $("#wMsg").textContent = t("saved");
    }

    async function prepare(item) {
      const k = `${item.kind}-${item.i}`;
      if (busy.has(k) || gameFor(wk, item)) return;
      const n = wk;
      const w = weekRow(n);
      busy.add(k);
      drawWeek();
      try {
        const material = (w.material || "").trim();
        const topic = [course.title, w.topic, item.title].filter(Boolean).join(". ");
        const settings = { topic, material, level: t("lvl_uni"), types: TYPES, count: 10, item: item.i };
        const r = await aiGenerate({ topic, material, count: 10, types: TYPES, lang: course.lang, level: t("lvl_uni") });
        const { data, error } = await sb.from("games").insert({
          title: item.title || w.topic || r.title, description: t("cp_week_desc", { n, kind: kindLabel(item.kind) }),
          lang: course.lang, questions: r.questions, settings, course_id: id, week_no: n, kind: item.kind,
        }).select("id,title,week_no,kind,status,pin,questions,settings,created_at").single();
        if (error) throw error;
        games.push(data);
      } catch (err) {
        busy.delete(k);
        if (live() && wk === n) {
          drawWeek();
          $("#actMsg").innerHTML = errBox(err);
        }
        throw err;
      }
      busy.delete(k);
      if (live() && wk === n) drawWeek();
    }

    async function prepareCards() {
      if (cardsBusy) return;
      if (cards.length && !confirm(t("cf_replace_confirm"))) return;
      const n = wk;
      const w = weekRow(n);
      cardsBusy = true;
      drawCards();
      try {
        await saveWeek(true);
        const topic = [course.title, w.topic, ...(w.lectures || []), ...(w.seminars || [])].filter(Boolean).join(". ");
        const r = await aiGenerate({ mode: "cards", topic, material: (w.material || "").trim(), lang: course.lang, count: 12 });
        if (wk !== n) return;
        cards = cleanCards(r.cards);
        await saveWeek(true);
        cardsBusy = false;
        if (live() && wk === n) {
          drawCards();
          $("#cfMsg").textContent = `${t("saved")}: ${t("cf_count", { n: cards.length })}`;
        }
      } catch (err) {
        cardsBusy = false;
        if (live() && wk === n) {
          drawCards();
          $("#cfMsg").innerHTML = errBox(err);
        }
      } finally {
        cardsBusy = false;
      }
    }

    function bindWeek() {
      const cbox = $("#cardsBox");
      cbox.addEventListener("input", (e) => {
        const row = e.target.closest("[data-k]");
        if (!row || !e.target.dataset.f) return;
        const c = cards[Number(row.dataset.k)];
        if (c) c[e.target.dataset.f] = e.target.value;
      });
      cbox.addEventListener("click", async (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.id === "cfAi") return prepareCards();
        if (b.id === "cfAdd") {
          cards.push({ id: newCardId(), front: "", back: "" });
          drawCards();
          $$("#cardsBox .card-edit input").pop()?.focus();
          return;
        }
        if (b.dataset.cdel !== undefined) {
          cards.splice(Number(b.dataset.cdel), 1);
          drawCards();
          return;
        }
        if (b.id === "cfSave") {
          b.disabled = true;
          try {
            await saveWeek(true);
            drawCards();
            $("#cfMsg").textContent = `${t("saved")}: ${t("cf_count", { n: cards.length })}`;
          } catch (err) {
            $("#cfMsg").innerHTML = errBox(err);
            b.disabled = false;
          }
        }
      });
      $("#saveWeek").addEventListener("click", async () => {
        try {
          await saveWeek(false);
          drawWeekTabsOnly();
        } catch (err) {
          $("#actMsg").innerHTML = errBox(err);
        }
      });
      $("#wFile").addEventListener("change", async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        $("#wMsg").textContent = t("src_file_read");
        try {
          $("#wMat").value = (await readFileText(f)).replace(/\n{3,}/g, "\n\n").trim().slice(0, MAX_MATERIAL);
          $("#wMsg").textContent = t("src_file_ok", { name: f.name, n: $("#wMat").value.length });
        } catch {
          $("#wMsg").textContent = t("src_file_err");
        }
      });
      const items = weekItems(course, weekRow(wk));
      $$("[data-prep]").forEach((b) =>
        b.addEventListener("click", async () => {
          try {
            await saveWeek(true);
            await prepare(items.find((it) => `${it.kind}-${it.i}` === b.dataset.prep));
          } catch {}
        })
      );
      $$("[data-manual]").forEach((b) =>
        b.addEventListener("click", async () => {
          const it = items.find((x) => `${x.kind}-${x.i}` === b.dataset.manual);
          const w = weekRow(wk);
          const { data, error } = await sb.from("games").insert({
            title: it.title || w.topic || "", description: t("cp_week_desc", { n: wk, kind: kindLabel(it.kind) }),
            lang: course.lang, questions: [], settings: { topic: [course.title, w.topic, it.title].filter(Boolean).join(". "), material: w.material || "", item: it.i, types: TYPES },
            course_id: id, week_no: wk, kind: it.kind,
          }).select("id").single();
          if (error) return toast(errMsg(error));
          location.hash = `#/edit/${data.id}`;
        })
      );
      $$("[data-start]").forEach((b) =>
        b.addEventListener("click", async () => {
          b.disabled = true;
          try {
            await rpc("publish_game", { p_game: b.dataset.start });
            location.hash = `#/screen/${b.dataset.start}`;
          } catch (err) {
            toast(errMsg(err));
            b.disabled = false;
          }
        })
      );
      $("#prepAll")?.addEventListener("click", async () => {
        const btn = $("#prepAll");
        btn.disabled = true;
        try {
          await saveWeek(true);
          for (const it of items) {
            if (!live()) return;
            if (!gameFor(wk, it)) await prepare(it);
          }
        } catch {}
        if ($("#prepAll")) $("#prepAll").disabled = false;
      });
    }

    const drawWeekTabsOnly = () => {
      $$("#weekTabs [data-wk]").forEach((b) => b.classList.toggle("has", weekReady(Number(b.dataset.wk))));
    };

    $("#app").innerHTML = `
    <div class="page">
      <div class="row between" style="margin-bottom:12px"><a href="#/dars">${tt("nav_dars")}</a></div>
      <div class="dash-head">
        <div>
          <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem)">${esc(course.title)}</h1>
          <div class="game-meta" style="margin-top:6px">
            ${course.faculty ? `<span>${esc(course.faculty)}</span>` : ""}
            ${course.semester ? `<span>${tt("cn_sem_n", { n: course.semester })}</span>` : ""}
            <span>${tt("c_weeks_n", { n: course.weeks })}</span>
            <span>${tt("c_code")}: <b>${esc(course.join_code)}</b></span>
          </div>
        </div>
        <div class="game-actions">
          <a class="btn small ghost" href="#/dars/${esc(id)}/students">${tt("cp_students", { n: members })}</a>
          <a class="btn small ghost" href="#/dars/${esc(id)}/bank">${tt("bk_title")}</a>
          <a class="btn small ghost" href="#/dars/${esc(id)}/exams">${tt("ex_title")}</a>
          <a class="btn small ghost" href="#/dars/${esc(id)}/davomat">${tt("nav_att")}</a>
          <a class="btn small ghost" href="#/dars/${esc(id)}/jurnal">${tt("nav_journal")}</a>
          <a class="btn small ghost" href="#/dars/${esc(id)}/hisobot">${tt("nav_report")}</a>
          <a class="btn small ghost" href="#/dars/${esc(id)}/code">${tt("cp_show_code")}</a>
        </div>
      </div>
      <div class="week-tabs" id="weekTabs" role="group" aria-label="${tt("cn_weeks")}"></div>
      <div id="weekBox"></div>
      <div class="sheet plain stack" id="lbBox">${leaderboardHtml(lb)}</div>
    </div>`;
    $("#weekTabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-wk]");
      if (!b) return;
      wk = Number(b.dataset.wk);
      try {
        sessionStorage.setItem(key, String(wk));
      } catch {}
      drawWeek();
    });
    drawWeek();
  }

  // Talaba uchun kurs sahifasi
  async function viewCourseStudent({ live }, id) {
    loadingView();
    const [data, lb0, ex0, sum0, act0] = await Promise.all([
      rpc("course_for_student", { p_course: id }),
      rpc("course_leaderboard", { p_course: id }).catch(() => null),
      rpc("exams_for_student", { p_course: id }).catch(() => []),
      rpc("my_course_summary", { p_course: id }).catch(() => null),
      rpc("attendance_active", { p_course: id }).catch(() => null),
    ]);
    let exams = ex0 || [];
    let summary = sum0;
    let active = act0;
    let ciMsg = "";
    if (!live()) return;
    const { course, me, weeks, games } = data;
    let lb = lb0;
    let due = Number(data.due) || 0;
    const key = `bilim_week_${id}`;
    let wk = 1;
    try {
      wk = Math.min(Math.max(Number(sessionStorage.getItem(key)) || 1, 1), course.weeks);
    } catch {}
    const weekGames = (n) => games.filter((g) => g.week_no === n);

    const drawWeek = () => {
      const w = weeks.find((x) => x.week_no === wk) || { topic: "" };
      const list = weekGames(wk);
      $("#weekTabs").innerHTML = Array.from({ length: course.weeks }, (_, i) => i + 1).map((n) =>
        `<button type="button" data-wk="${n}" aria-pressed="${n === wk}" class="${weekGames(n).some((g) => g.status === "active") ? "has" : ""}">${n}</button>`).join("");
      $("#weekBox").innerHTML = `
        <div class="sheet stack">
          <h2>${tt("cn_week", { n: wk })}${w.topic ? `: ${esc(w.topic)}` : ""}</h2>
          ${list.length ? `<div class="act-grid">${list.map((g) => `
            <div class="act-card">
              <div class="act-kind">${esc(kindLabel(g.kind))}</div>
              <h3>${esc(g.title)}</h3>
              <div class="row small" style="margin-top:6px">
                <span class="pill ${g.status === "active" ? "active" : "closed"}">${tt(g.status === "active" ? "st_open_live" : "st_finished")}</span>
                <span class="muted">${tt("q_count", { n: g.count })}</span>
              </div>
              ${g.best != null ? `<p class="small" style="margin-top:6px">${tt("st_best", { n: g.best })}</p>` : ""}
              ${g.home_best != null ? `<p class="small">${tt("st_home_best", { c: g.home_best, n: g.count })}</p>` : ""}
              <div class="game-actions" style="justify-content:flex-start;margin-top:10px">
                ${g.status === "active" && g.pin ? `<a class="btn small" href="#/join/${esc(g.pin)}">${tt("st_play")}</a>`
                  : `<button type="button" class="btn small ghost" data-home="${esc(g.id)}">${tt("st_home_play")}</button>`}
              </div>
            </div>`).join("")}
            ${w.cards ? `<div class="act-card cards-card">
              <div class="act-kind">${tt("cf_title")}</div>
              <h3>${tt("cf_count", { n: w.cards })}</h3>
              <div class="game-actions" style="justify-content:flex-start;margin-top:10px">
                <a class="btn small" href="#/dars/${esc(id)}/cards/${wk}">${tt("cards_study")}</a>
              </div>
            </div>` : ""}</div>` : `<p class="muted">${tt("st_nothing")}</p>`}
          <div id="homeMsg"></div>
        </div>`;
    };

    const drawXp = () => {
      $("#xpPanel").innerHTML = `
        <div class="xp-stat"><b>${esc(lb?.my_week_xp ?? 0)}</b><span>${tt("xp_week")}</span></div>
        <div class="xp-stat"><b>${esc(lb?.my_rank ?? "—")}</b><span>${tt("xp_rank")}</span></div>
        <div class="xp-stat"><b>${esc(lb?.my_total_xp ?? 0)}</b><span>${tt("xp_total")}</span></div>
        ${due ? `<a class="btn" href="#/dars/${esc(id)}/cards/due">${tt("cards_due_btn", { n: due })}</a>`
          : `<button type="button" class="btn ghost" disabled>${tt("cards_due_none")}</button>`}`;
      $("#lbBox").innerHTML = leaderboardHtml(lb);
    };

    const gradeOf = (p) => (p >= 86 ? 5 : p >= 71 ? 4 : p >= 55 ? 3 : 2);
    const pct = (v) => (v == null ? "—" : `${v}%`);
    const drawMe = () => {
      const box = $("#meBox");
      const r = summary?.me;
      if (!r) {
        box.hidden = true;
        return;
      }
      box.hidden = false;
      const a = r.att || {};
      box.innerHTML = `<h2>${tt("me_title")}</h2>
        <div class="me-stats">
          <div class="xp-stat"><b>${esc(pct(r.att_pct))}</b><span>${tt("me_att")}${a.total ? `, ${tt("me_att_n", { p: a.present, n: a.total - (a.excused || 0) })}` : ""}</span></div>
          <div class="xp-stat"><b>${esc(pct(r.games_pct))}</b><span>${tt("me_games")}</span></div>
          <div class="xp-stat"><b>${esc(pct(r.exams_pct))}</b><span>${tt("me_exams")}</span></div>
          <div class="xp-stat"><b>${r.final == null ? "—" : esc(r.final)}</b><span>${tt("me_final")}${r.final == null ? "" : `, ${tt("me_grade", { g: gradeOf(r.final) })}`}</span></div>
        </div>`;
    };
    const drawCheckin = () => {
      const box = $("#ciBox");
      if (!active || active.marked) {
        box.hidden = !ciMsg;
        box.innerHTML = ciMsg;
        return;
      }
      box.hidden = false;
      box.innerHTML = `<form class="ci-form" id="ciForm" novalidate>
          <div class="field"><label for="ciCode">${tt("ci_title")}</label>
            <input id="ciCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="4" pattern="[0-9]*" placeholder="0000">
            <span class="hint">${tt("ci_hint")}</span></div>
          <button type="submit" class="btn">${tt("ci_btn")}</button>
        </form>${ciMsg}`;
      $("#ciForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const code = $("#ciCode").value.replace(/\D/g, "");
        if (code.length !== 4) return $("#ciCode").focus();
        const btn = $("#ciForm button");
        btn.disabled = true;
        try {
          const r = await rpc("attendance_checkin", { p_course: id, p_code: code });
          if (r?.error) {
            ciMsg = errBox(t("e_" + r.error));
            drawCheckin();
            $("#ciCode")?.focus();
            return;
          }
          ciMsg = `<div class="notice ok">${tt("ci_done")}</div>`;
          active = { ...active, marked: true };
          drawCheckin();
          summary = await rpc("my_course_summary", { p_course: id }).catch(() => summary);
          if (live()) drawMe();
        } catch (err) {
          ciMsg = errBox(err);
          drawCheckin();
        }
      });
    };
    const drawExams = () => {
      const box = $("#exBox");
      if (!exams.length) {
        box.hidden = true;
        return;
      }
      box.hidden = false;
      box.innerHTML = `<h2>${tt("exs_title")}</h2>
        <div class="stack" style="margin-top:10px">${exams.map((e) => `
          <div class="exam-row">
            <div>
              <div class="row">${e.open ? `<span class="pill active">${tt("exs_open")}</span>` : `<span class="pill closed">${tt("exs_closed")}</span>`}
                <h3 style="font-size:1.05rem">${esc(e.title)}</h3></div>
              <div class="game-meta" style="margin-top:4px">
                <span>${tt("ex_meta", { q: e.q_count, m: e.time_limit })}</span>
                ${e.closes_at && e.open ? `<span>${tt("ex_closes", { d: fmtDate(e.closes_at) })}</span>` : ""}
                ${e.best_pct != null ? `<span><b>${tt("exs_best", { p: e.best_pct, g: gradeOf(e.best_pct) })}</b></span>` : ""}
              </div>
            </div>
            <a class="btn small ${e.open && (e.active || e.used < e.attempts) ? "" : "ghost"}" href="#/dars/${esc(id)}/exam/${esc(e.id)}">${tt(e.active ? "exs_continue" : "exs_go")}</a>
          </div>`).join("")}</div>`;
    };

    $("#app").innerHTML = `
    <div class="page">
      <div class="row between" style="margin-bottom:12px"><a href="#/dars">${tt("nav_my_courses")}</a></div>
      <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem)">${esc(course.title)}</h1>
      <p class="muted" style="margin-top:6px">${tt("st_you", { name: me.full_name + (me.group_name ? `, ${me.group_name}` : "") })}</p>
      <div class="sheet stack ci-box" id="ciBox" style="margin-top:16px" hidden></div>
      <div class="xp-panel" id="xpPanel"></div>
      <div class="sheet plain" id="meBox" style="margin-top:18px" hidden></div>
      <div class="sheet plain" id="exBox" style="margin-top:18px" hidden></div>
      <div class="week-tabs" id="weekTabs" role="group" aria-label="${tt("cn_weeks")}"></div>
      <div id="weekBox"></div>
      <div class="sheet plain stack" id="lbBox"></div>
    </div>`;
    $("#weekBox").addEventListener("click", async (e) => {
      const b = e.target.closest("[data-home]");
      if (!b) return;
      b.disabled = true;
      try {
        const r = await rpc("home_start", { p_game: b.dataset.home });
        savePlayer({ home: true, game_id: b.dataset.home, course_id: id, name: me.full_name, player_id: r.player_id, token: r.token, finished: false });
        location.hash = "#/play";
      } catch (err) {
        b.disabled = false;
        $("#homeMsg").innerHTML = errBox(err);
      }
    });
    $("#weekTabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-wk]");
      if (!b) return;
      wk = Number(b.dataset.wk);
      try {
        sessionStorage.setItem(key, String(wk));
      } catch {}
      drawWeek();
    });
    drawWeek();
    drawXp();
    drawExams();
    drawMe();
    drawCheckin();
    every(15000, async () => {
      try {
        const [fresh, freshEx, freshAct] = await Promise.all([
          rpc("course_for_student", { p_course: id }),
          rpc("exams_for_student", { p_course: id }).catch(() => null),
          rpc("attendance_active", { p_course: id }).catch(() => active),
        ]);
        if (!live() || !$("#weekBox")) return;
        const wasOpen = !!(active && !active.marked);
        const nowOpen = !!(freshAct && !freshAct.marked);
        if (wasOpen !== nowOpen || (freshAct?.session_id !== active?.session_id)) {
          active = freshAct;
          if (!document.activeElement?.closest?.("#ciBox")) {
            if (nowOpen) ciMsg = "";
            drawCheckin();
          }
        }
        if (freshEx && JSON.stringify(freshEx) !== JSON.stringify(exams)) {
          exams = freshEx;
          drawExams();
        }
        games.splice(0, games.length, ...fresh.games);
        weeks.splice(0, weeks.length, ...fresh.weeks);
        if (Number(fresh.due) !== due) {
          due = Number(fresh.due) || 0;
          drawXp();
        }
        if (!document.activeElement?.closest?.("#weekBox")) drawWeek();
      } catch {}
    });
  }

  // -------------------------------------------------------------------
  // Kurs talabalari va natijalari (o'qituvchi)
  // -------------------------------------------------------------------
  async function viewCourseStudents({ live }, id) {
    loadingView();
    const [{ data: course, error }, res] = await Promise.all([
      sb.from("courses").select("id,title").eq("id", id).single(),
      rpc("course_results", { p_course: id }),
    ]);
    if (error) throw error;
    if (!live()) return;
    let rows = res.students || [];
    const total = res.games || 0;
    const draw = () => {
      $("#app").innerHTML = `
      <div class="page">
        <div class="row between no-print" style="margin-bottom:12px">
          <a href="#/dars/${esc(id)}">${esc(course.title)}</a>
          <button type="button" class="btn small" id="xls" ${rows.length ? "" : "disabled"}>${tt("rep_export")}</button>
        </div>
        <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem)">${tt("cp_students", { n: rows.length })}</h1>
        <div class="sheet plain" style="margin-top:16px">
          ${rows.length ? `<div class="table-wrap"><table>
            <thead><tr><th>#</th><th>${tt("col_name")}</th><th>${tt("cs_group")}</th><th class="num">${tt("cs_played")}</th><th class="num">${tt("cs_avg")}</th><th class="num">${tt("cs_total")}</th><th class="num">XP</th><th>${tt("cs_last")}</th><th></th></tr></thead>
            <tbody>${rows.map((r, k) => `<tr>
              <td class="rank ${k < 3 && r.total_score > 0 ? "top" : ""}">${k + 1}</td>
              <td>${esc(r.full_name)}</td>
              <td>${esc(r.group_name)}</td>
              <td class="num">${r.games_played}/${total}</td>
              <td class="num">${r.avg_pct}%</td>
              <td class="num"><b>${r.total_score}</b></td>
              <td class="num">${r.xp ?? 0}</td>
              <td class="small">${r.last_active ? esc(fmtDate(r.last_active)) : "—"}</td>
              <td><button type="button" class="btn small danger" data-rm="${esc(r.user_id)}">${tt("cs_remove")}</button></td>
            </tr>`).join("")}</tbody></table></div>` : `<p class="muted">${tt("cs_empty")}</p>`}
        </div>
      </div>`;
      $$("[data-rm]").forEach((b) =>
        b.addEventListener("click", async () => {
          const r = rows.find((x) => x.user_id === b.dataset.rm);
          if (!confirm(t("cs_remove_confirm", { name: r?.full_name || "" }))) return;
          const { error: e } = await sb.from("course_members").delete().eq("course_id", id).eq("user_id", b.dataset.rm);
          if (e) return toast(errMsg(e));
          rows = rows.filter((x) => x.user_id !== b.dataset.rm);
          draw();
        })
      );
      $("#xls")?.addEventListener("click", async () => {
        try {
          await loadScript("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js");
          const X = window.XLSX;
          const wb = X.utils.book_new();
          const aoa = [["#", t("col_name"), t("cs_group"), t("cs_played"), t("cs_avg") + " %", t("cs_total"), "XP"],
            ...rows.map((r, k) => [k + 1, r.full_name, r.group_name, `${r.games_played}/${total}`, r.avg_pct, r.total_score, r.xp ?? 0])];
          const ws = X.utils.aoa_to_sheet(aoa);
          ws["!cols"] = [{ wch: 4 }, { wch: 30 }, { wch: 12 }, { wch: 9 }, { wch: 10 }, { wch: 10 }, { wch: 8 }];
          X.utils.book_append_sheet(wb, ws, t("cs_played").slice(0, 31));
          const safe = (course.title || "kurs").replace(/[^\p{L}\p{N} _-]+/gu, "").trim().slice(0, 60) || "kurs";
          X.writeFile(wb, `${safe}.xlsx`);
        } catch (e) {
          toast(errMsg(e));
        }
      });
    };
    draw();
  }

  // -------------------------------------------------------------------
  // Kurs kodi katta ekranda
  // -------------------------------------------------------------------
  async function viewCourseCode({ live }, id) {
    loadingView();
    const { data: course, error } = await sb.from("courses").select("id,title,join_code").eq("id", id).single();
    if (error) throw error;
    if (!live()) return;
    const draw = () => {
      const shortUrl = (location.host + location.pathname).replace(/\/$/, "");
      $("#app").innerHTML = `
      <div class="screen" style="grid-template-columns:1fr">
        <div>
          <h1>${esc(course.title)}</h1>
          <p class="join-line">${tt("cc_join", { url: shortUrl })}</p>
          <p class="muted" style="margin-top:1vw">${tt("c_code")}</p>
          <div class="big-pin" aria-label="${esc(course.join_code)}">${pinCells(course.join_code)}</div>
          <div class="qr">${qrSvg(courseJoinUrl(course.join_code))}</div>
        </div>
      </div>
      <div class="screen-tools no-print">
        <button type="button" class="btn small ghost" id="newCode">${tt("cc_new_code")}</button>
        <a class="btn small ghost" href="#/dars/${esc(id)}">${tt("btn_back")}</a>
      </div>`;
      $("#newCode").addEventListener("click", async () => {
        if (!confirm(t("cc_new_confirm"))) return;
        try {
          course.join_code = await rpc("new_join_code", { p_course: id });
          draw();
        } catch (e) {
          toast(errMsg(e));
        }
      });
    };
    draw();
  }

  // -------------------------------------------------------------------
  // Kursga havola orqali qo'shilish
  // -------------------------------------------------------------------
  async function viewCourseJoin({ live }, code) {
    loadingView();
    const info = await rpc("course_by_code", { p_code: code });
    if (!live()) return;
    if (!info) {
      $("#app").innerHTML = `<div class="page narrow"><div class="sheet stack">${errBox(t("e_course_not_found"))}
        <a class="btn ghost" href="#/">${tt("play_home")}</a></div></div>`;
      return;
    }
    const s = ctx.session();
    const head = `<p class="muted small">${tt("c_code")}: ${esc(code.toUpperCase())}</p>
      <h1 style="font-size:clamp(1.6rem,5vw,2.2rem)">${esc(info.title)}</h1>
      ${info.faculty ? `<p class="muted">${esc(info.faculty)}</p>` : ""}`;
    if (!s) {
      $("#app").innerHTML = `<div class="page narrow"><div class="sheet stack">
        ${head}
        <p>${tt("st_login_needed")}</p>
        <div class="row"><button class="btn" id="goSignup">${tt("st_signup")}</button><button class="btn ghost" id="goLogin">${tt("st_login")}</button></div>
      </div></div>`;
      const go = (role) => {
        try {
          sessionStorage.setItem("bilim_after_login", `/dars/join/${code}`);
          if (role) sessionStorage.setItem("bilim_signup_role", role);
          else sessionStorage.removeItem("bilim_signup_role");
        } catch {}
        location.hash = "#/login";
      };
      $("#goSignup").addEventListener("click", () => go("student"));
      $("#goLogin").addEventListener("click", () => go(null));
      return;
    }
    $("#app").innerHTML = `<div class="page narrow"><form class="sheet stack" id="jf" novalidate>
      ${head}
      <div class="field"><label for="jName">${tt("st_name")}</label><input id="jName" type="text" maxlength="80" value="${esc(s.user?.user_metadata?.full_name || "")}"></div>
      <div class="field"><label for="jGroup">${tt("st_group")}</label><input id="jGroup" type="text" maxlength="40"></div>
      <div id="jMsg"></div>
      <button class="btn big block" type="submit">${tt("st_join")}</button>
    </form></div>`;
    $("#jf").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const r = await rpc("join_course", { p_code: code, p_name: $("#jName").value, p_group: $("#jGroup").value });
        location.hash = `#/dars/${r.course_id}`;
      } catch (err) {
        $("#jMsg").innerHTML = errBox(err);
      }
    });
  }

  // -------------------------------------------------------------------
  // Kartochkalarni takrorlash (talaba)
  // -------------------------------------------------------------------
  async function viewCards({ live }, id, which) {
    loadingView();
    const isDue = which === "due";
    const list = await rpc(isDue ? "cards_due" : "cards_for_student", isDue ? { p_course: id } : { p_course: id, p_week: Number(which) });
    if (!live()) return;
    const title = isDue ? t("cards_title_due") : t("cards_title_week", { n: which });
    const back = `<a href="#/dars/${esc(id)}">${tt("hp_back_course")}</a>`;
    let queue = (list || []).map((c) => ({ ...c, requeued: false }));
    let pos = 0;
    let knew = 0;
    let missed = 0;
    let flipped = false;
    let sending = false;
    const total = () => queue.length;

    const shell = (inner) => {
      $("#app").innerHTML = `<div class="page cards-page">
        <div class="row between" style="margin-bottom:12px">${back}</div>
        <h1 style="font-size:clamp(1.5rem,3.5vw,2.2rem)">${esc(title)}</h1>
        ${inner}</div>`;
    };

    if (!queue.length) {
      shell(`<div class="sheet stack" style="margin-top:16px"><p>${tt(isDue ? "cards_none_due" : "cards_none_week")}</p>
        <a class="btn ghost" style="align-self:flex-start" href="#/dars/${esc(id)}">${tt("hp_back_course")}</a></div>`);
      return;
    }

    const showDone = () => {
      document.removeEventListener("keydown", onKey);
      shell(`<div class="sheet plain result" style="margin-top:16px">
        <h2>${tt("cards_done_t")}</h2>
        <p class="score" style="margin-top:8px">${tt("cards_done_d", { k: knew, m: missed })}</p>
        <div class="row" style="justify-content:center;margin-top:20px">
          <button type="button" class="btn" id="cAgain">${tt("cards_again")}</button>
          <a class="btn ghost" href="#/dars/${esc(id)}">${tt("hp_back_course")}</a>
        </div></div>`);
      $("#cAgain").addEventListener("click", () => viewCards({ live }, id, which));
    };

    const draw = () => {
      const c = queue[pos];
      flipped = false;
      shell(`
        <div class="play-head" style="margin-top:14px">
          <div class="play-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total()}" aria-valuenow="${pos}"><i style="width:${(pos / total()) * 100}%"></i></div>
          <span class="play-score">${pos + 1} / ${total()}</span>
        </div>
        <div class="flash-wrap">
          <button type="button" class="flash" id="flash" aria-live="polite">
            <span class="flash-face flash-front">
              <span class="flash-label">${tt("cards_q")}</span>
              <span class="flash-text">${esc(c.front)}</span>
            </span>
            <span class="flash-face flash-back" aria-hidden="true">
              <span class="flash-label">${tt("cards_a")}</span>
              <span class="flash-text">${esc(c.back)}</span>
            </span>
          </button>
        </div>
        <div class="row between small muted" style="margin-top:10px">
          <span class="lvl" aria-label="${tt("cards_level", { n: c.box })}">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= c.box ? "on" : ""}"></i>`).join("")}</span>
          <span class="hide-mobile">${tt("cards_keys")}</span>
        </div>
        <div class="flash-actions" id="fActs">
          <button type="button" class="btn big block" id="fFlip">${tt("cards_flip")}</button>
        </div>
        <div id="fMsg"></div>`);
      $("#flash").addEventListener("click", flip);
      $("#fFlip").addEventListener("click", flip);
      $("#fFlip").focus();
    };

    function flip() {
      if (flipped) return;
      flipped = true;
      $("#flash").classList.add("flipped");
      $(".flash-front").setAttribute("aria-hidden", "true");
      $(".flash-back").removeAttribute("aria-hidden");
      $("#fActs").innerHTML = `
        <button type="button" class="btn big no" id="fNo">${tt("cards_didnt")}</button>
        <button type="button" class="btn big yes" id="fYes">${tt("cards_knew")}</button>`;
      $("#fNo").addEventListener("click", () => answer(false));
      $("#fYes").addEventListener("click", () => answer(true));
      $("#fYes").focus();
    }

    async function answer(ok) {
      if (!flipped || sending) return;
      sending = true;
      const c = queue[pos];
      $$("#fActs button").forEach((b) => (b.disabled = true));
      try {
        const r = await rpc("card_review", { p_course: id, p_week: c.week_no, p_card: c.id, p_knew: ok });
        c.box = r.box;
      } catch (err) {
        sending = false;
        if (!live()) return;
        $$("#fActs button").forEach((b) => (b.disabled = false));
        $("#fMsg").innerHTML = errBox(err);
        return;
      }
      sending = false;
      if (!live()) return;
      if (ok) {
        if (!c.requeued) knew++;
      } else {
        if (!c.requeued) missed++;
        if (!c.requeued) queue.push({ ...c, requeued: true });
      }
      pos++;
      if (pos >= total()) showDone();
      else draw();
    }

    function onKey(e) {
      if (!$("#flash")) return document.removeEventListener("keydown", onKey);
      if (e.target.closest("input, textarea")) return;
      if (e.key === " " && !flipped) {
        e.preventDefault();
        flip();
      } else if (flipped && e.key === "1") answer(false);
      else if (flipped && e.key === "2") answer(true);
    }
    document.addEventListener("keydown", onKey);
    ctx.onCleanup?.(() => document.removeEventListener("keydown", onKey));
    draw();
  }

  return [
    [/^\/dars$/, viewCourses, true],
    [/^\/dars\/new$/, (r) => { if (ctx.isStudent()) { location.hash = "#/dars"; return; } return viewCourseNew(r); }, true],
    [/^\/dars\/join\/([A-Za-z0-9]{6})$/, viewCourseJoin],
    [/^\/dars\/([\w-]{36})\/students$/, viewCourseStudents, true, true],
    [/^\/dars\/([\w-]{36})\/code$/, viewCourseCode, true, true],
    [/^\/dars\/([\w-]{36})\/cards\/(due|\d{1,2})$/, viewCards, true],
    [/^\/dars\/([\w-]{36})$/, viewCourse, true],
  ];
}
