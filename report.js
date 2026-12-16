// =====================================================================
// Bilim — davomat, jurnal va hisobot (kurslar bo'limi ichida)
// =====================================================================
import { addStrings } from "./i18n.js?v=20261216g";

addStrings({
  uz: {
    nav_att: "Davomat",
    nav_journal: "Jurnal",
    nav_report: "Hisobot",

    at_title: "Davomat",
    at_lead: "Har bir mashg'ulot uchun davomatni belgilang: o'zingiz, ekrandagi kod orqali talabalarning o'zi yoki darsdagi o'yin qatnashchilari bo'yicha.",
    at_new: "Mashg'ulot qo'shish",
    at_date: "Sana",
    at_week: "Hafta",
    at_kind: "Mashg'ulot",
    at_kind_other: "Boshqa",
    at_topic: "Mavzu",
    at_sessions: "Mashg'ulotlar",
    at_none: "Hali mashg'ulot qo'shilmagan.",
    at_open: "Ochish",
    at_present_n: "{p} / {n}",
    at_del_confirm: "Mashg'ulot va uning davomati o'chiriladi. Davom etasizmi?",
    at_matrix: "Davomat jurnali",
    at_matrix_hint: "+ keldi, K kechikdi, − kelmadi, S sababli, bo'sh — belgilanmagan.",
    at_no_students: "Kursda hali talaba yo'q.",
    st_present: "Keldi",
    st_late: "Kechikdi",
    st_absent: "Kelmadi",
    st_excused: "Sababli",
    st_unmarked: "Belgilanmagan",
    at_all_present: "Belgilanmaganlarni \"Keldi\" qilish",
    at_all_absent: "Belgilanmaganlarni \"Kelmadi\" qilish",
    at_code_start: "Kod bilan belgilash (5 daqiqa)",
    at_code_hint: "Talabalar kurs sahifasida shu kodni kiritib, o'zini \"Keldi\" deb belgilaydi.",
    at_code_left: "Kod {t} amal qiladi",
    at_code_stop: "Kodni to'xtatish",
    at_code_big: "Katta ekranda",
    at_code_close: "Yopish",
    at_code_screen: "Kurs sahifasida \"Davomat kodi\" maydoniga kiriting",
    at_by_code: "Kod orqali belgilaganlar: {n}",
    at_from_games: "O'yin qatnashchilarini belgilash",
    at_from_games_done: "Shu kuni darsdagi o'yinda qatnashgan {n} talaba \"Keldi\" deb belgilandi.",
    at_from_games_none: "Shu kuni darsdagi o'yinda qatnashgan yangi talaba topilmadi.",
    at_src_code: "kod",
    at_src_game: "o'yin",

    jr_title: "Jurnal",
    jr_lead: "Yakuniy reyting 100 ballik: davomat, darsdagi o'yinlar va imtihonlar natijasi og'irliklar bo'yicha qo'shiladi. Bo'limda hali baho bo'lmasa, u hisobga olinmaydi.",
    jr_weights: "Og'irliklar",
    jr_w_att: "Davomat",
    jr_w_games: "Darsdagi o'yinlar",
    jr_w_exams: "Imtihonlar",
    jr_w_sum: "Jami: {n}",
    jr_w_save: "Og'irliklarni saqlash",
    jr_w_err: "Kamida bitta og'irlik 0 dan katta bo'lsin.",
    jr_detail: "Har bir o'yin va imtihonni ko'rsatish",
    jr_sort: "Tartib",
    jr_sort_name: "Ism bo'yicha",
    jr_sort_final: "Reyting bo'yicha",
    jr_att: "Davomat",
    jr_games: "O'yinlar",
    jr_exams: "Imtihonlar",
    jr_final: "Reyting",
    jr_empty: "Kursda hali talaba yo'q.",

    rp_title: "Hisobot",
    rp_made: "Tuzilgan sana: {d}",
    rp_print: "Chop etish",
    rp_students: "Talabalar",
    rp_sessions: "Mashg'ulotlar",
    rp_att: "O'rtacha davomat",
    rp_games: "O'yinlar o'rtachasi",
    rp_exams: "Imtihonlar o'rtachasi",
    rp_final: "O'rtacha reyting",
    rp_grades: "Baholar taqsimoti",
    rp_grades_hint: "Joriy reyting bo'yicha: 86 va undan yuqori — 5, 71–85 — 4, 55–70 — 3, 55 dan past — 2.",
    rp_weeks: "Haftalar bo'yicha",
    rp_weeks_hint: "Davomat — shu hafta mashg'ulotlarida qatnashganlar ulushi. O'yinlar — shu hafta o'yinlaridagi o'rtacha natija (qatnashmaganlar 0 hisoblanadi).",
    rp_no_week_data: "Haftalar bo'yicha hali ma'lumot yo'q.",
    rp_risk: "E'tibor talab qiladigan talabalar",
    rp_risk_hint: "Davomati 75% dan yoki reytingi 55 dan past bo'lganlar.",
    rp_risk_none: "Hozircha bunday talaba yo'q.",
    rp_r_att: "davomat {p}%",
    rp_r_final: "reyting {p}",
    rp_top: "Eng yuqori reyting",
    rp_count: "{n} kishi",

    me_title: "Mening ko'rsatkichlarim",
    me_att: "Davomat",
    me_games: "Darsdagi o'yinlar",
    me_exams: "Imtihonlar",
    me_final: "Joriy reyting",
    me_grade: "baho {g}",
    me_att_n: "{p} / {n} mashg'ulot",
    ci_title: "Davomat kodi",
    ci_hint: "O'qituvchi ekranda ko'rsatgan 4 xonali kodni kiriting.",
    ci_btn: "Belgilash",
    ci_done: "Siz bugungi mashg'ulotda \"Keldi\" deb belgilandingiz.",
    e_bad_code: "Kod noto'g'ri yoki muddati tugagan.",
    e_too_many_tries: "Juda ko'p noto'g'ri urinish. 10 daqiqadan keyin qayta urinib ko'ring.",
  },
  ru: {
    nav_att: "Посещаемость",
    nav_journal: "Журнал",
    nav_report: "Отчёт",

    at_title: "Посещаемость",
    at_lead: "Отмечайте посещаемость каждого занятия: сами, по коду на экране (студенты отмечаются сами) или по участникам игры на занятии.",
    at_new: "Добавить занятие",
    at_date: "Дата",
    at_week: "Неделя",
    at_kind: "Занятие",
    at_kind_other: "Другое",
    at_topic: "Тема",
    at_sessions: "Занятия",
    at_none: "Занятий пока нет.",
    at_open: "Открыть",
    at_present_n: "{p} / {n}",
    at_del_confirm: "Занятие и его посещаемость будут удалены. Продолжить?",
    at_matrix: "Журнал посещаемости",
    at_matrix_hint: "+ был, О опоздал, − отсутствовал, У уважительная, пусто — не отмечен.",
    at_no_students: "В курсе пока нет студентов.",
    st_present: "Был",
    st_late: "Опоздал",
    st_absent: "Отсутствовал",
    st_excused: "Уважительная",
    st_unmarked: "Не отмечен",
    at_all_present: "Неотмеченных — «Был»",
    at_all_absent: "Неотмеченных — «Отсутствовал»",
    at_code_start: "Отметка по коду (5 минут)",
    at_code_hint: "Студенты вводят этот код на странице курса и отмечаются как присутствующие.",
    at_code_left: "Код действует ещё {t}",
    at_code_stop: "Остановить код",
    at_code_big: "На большом экране",
    at_code_close: "Закрыть",
    at_code_screen: "Введите на странице курса в поле «Код посещаемости»",
    at_by_code: "Отметились по коду: {n}",
    at_from_games: "Отметить участников игры",
    at_from_games_done: "Отмечено как присутствующие: {n} (участвовали в игре на занятии в этот день).",
    at_from_games_none: "Новых участников игры на занятии в этот день не найдено.",
    at_src_code: "код",
    at_src_game: "игра",

    jr_title: "Журнал",
    jr_lead: "Итоговый рейтинг по 100-балльной шкале: посещаемость, игры на занятиях и экзамены складываются по весам. Раздел без оценок пока не учитывается.",
    jr_weights: "Веса",
    jr_w_att: "Посещаемость",
    jr_w_games: "Игры на занятиях",
    jr_w_exams: "Экзамены",
    jr_w_sum: "Всего: {n}",
    jr_w_save: "Сохранить веса",
    jr_w_err: "Хотя бы один вес должен быть больше 0.",
    jr_detail: "Показать каждую игру и экзамен",
    jr_sort: "Порядок",
    jr_sort_name: "По имени",
    jr_sort_final: "По рейтингу",
    jr_att: "Посещ.",
    jr_games: "Игры",
    jr_exams: "Экзамены",
    jr_final: "Рейтинг",
    jr_empty: "В курсе пока нет студентов.",

    rp_title: "Отчёт",
    rp_made: "Дата составления: {d}",
    rp_print: "Печать",
    rp_students: "Студентов",
    rp_sessions: "Занятий",
    rp_att: "Средняя посещаемость",
    rp_games: "Среднее по играм",
    rp_exams: "Среднее по экзаменам",
    rp_final: "Средний рейтинг",
    rp_grades: "Распределение оценок",
    rp_grades_hint: "По текущему рейтингу: 86 и выше — 5, 71–85 — 4, 55–70 — 3, ниже 55 — 2.",
    rp_weeks: "По неделям",
    rp_weeks_hint: "Посещаемость — доля присутствовавших на занятиях недели. Игры — средний результат игр недели (не участвовавшим ставится 0).",
    rp_no_week_data: "Данных по неделям пока нет.",
    rp_risk: "Студенты, требующие внимания",
    rp_risk_hint: "Посещаемость ниже 75% или рейтинг ниже 55.",
    rp_risk_none: "Пока таких студентов нет.",
    rp_r_att: "посещаемость {p}%",
    rp_r_final: "рейтинг {p}",
    rp_top: "Лучший рейтинг",
    rp_count: "{n} чел.",

    me_title: "Мои показатели",
    me_att: "Посещаемость",
    me_games: "Игры на занятиях",
    me_exams: "Экзамены",
    me_final: "Текущий рейтинг",
    me_grade: "оценка {g}",
    me_att_n: "{p} из {n} занятий",
    ci_title: "Код посещаемости",
    ci_hint: "Введите 4-значный код, который преподаватель показывает на экране.",
    ci_btn: "Отметиться",
    ci_done: "Вы отмечены на сегодняшнем занятии.",
    e_bad_code: "Неверный или просроченный код.",
    e_too_many_tries: "Слишком много неверных попыток. Попробуйте через 10 минут.",
  },
});

export function reportRoutes(ctx) {
  const { sb, t, tt, esc, $, $$, rpc, toast, errBox, errMsg, loadingView, every, onCleanup, loadScript, grade, fmtDate } = ctx;

  const p2 = (n) => String(n).padStart(2, "0");
  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  };
  const dShort = (iso) => {
    const [y, m, d] = String(iso).split("-");
    return `${d}.${m}`;
  };
  const dLong = (iso) => {
    const [y, m, d] = String(iso).split("-");
    return `${d}.${m}.${y}`;
  };
  const mmss = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return `${p2(Math.floor(s / 60))}:${p2(s % 60)}`;
  };
  const kindName = (k) => t(k === "seminar" ? "cp_kind_seminar" : k === "other" ? "at_kind_other" : "cp_kind_lecture");
  const pctTxt = (v) => (v == null ? "—" : `${v}%`);
  const STATUSES = ["present", "late", "absent", "excused"];
  const MARK = { present: "+", late: "K", absent: "−", excused: "S" };
  const MARK_RU = { present: "+", late: "О", absent: "−", excused: "У" };
  const mark = (st) => (st ? (ctx.getLang() === "ru" ? MARK_RU : MARK)[st] : "");
  const back = (id, title) => `<div class="row between no-print" style="margin-bottom:12px"><a href="#/dars/${esc(id)}">${esc(title)}</a></div>`;
  const safeName = (s, d) => (s || d).replace(/[^\p{L}\p{N} _-]+/gu, "").trim().slice(0, 60) || d;

  async function loadCourse(id) {
    const { data, error } = await sb.from("courses").select("id,title,weeks,lang,grading,faculty,semester").eq("id", id).single();
    if (error) throw error;
    return data;
  }
  async function loadMembers(id) {
    const { data, error } = await sb.from("course_members").select("user_id,full_name,group_name").eq("course_id", id).order("full_name");
    if (error) throw error;
    return data || [];
  }
  async function loadSessions(id) {
    const { data, error } = await sb.from("course_sessions").select("id,held_on,week_no,kind,topic,check_code,code_expires,created_at")
      .eq("course_id", id).order("held_on").order("created_at");
    if (error) throw error;
    return data || [];
  }
  async function loadAttendance(ids) {
    if (!ids.length) return [];
    const out = [];
    for (let i = 0; i < ids.length; i += 60) {
      const { data, error } = await sb.from("attendance").select("session_id,user_id,status,source").in("session_id", ids.slice(i, i + 60));
      if (error) throw error;
      out.push(...(data || []));
    }
    return out;
  }
  async function xlsx() {
    await loadScript("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js");
    return window.XLSX;
  }

  // Davomat matritsasi (Excel uchun ham)
  function attMatrix(members, sessions, att) {
    const by = new Map(att.map((a) => [`${a.session_id}|${a.user_id}`, a.status]));
    return members.map((m) => {
      const cells = sessions.map((s) => by.get(`${s.id}|${m.user_id}`) || "");
      const counted = cells.filter((c) => c !== "excused").length;
      const pres = cells.filter((c) => c === "present" || c === "late").length;
      return { m, cells, pct: counted ? Math.round((100 * pres) / counted) : null };
    });
  }

  // ===================================================================
  // Davomat: mashg'ulotlar ro'yxati va jurnal
  // ===================================================================
  async function viewAttendance({ live }, id) {
    loadingView();
    const [course, members, sessions0, wRes] = await Promise.all([
      loadCourse(id), loadMembers(id), loadSessions(id),
      sb.from("course_weeks").select("week_no,topic,lectures,seminars").eq("course_id", id),
    ]);
    let sessions = sessions0;
    const att = await loadAttendance(sessions.map((s) => s.id));
    if (!live()) return;
    const weeks = wRes.data || [];
    const lastWeek = sessions.length ? sessions[sessions.length - 1].week_no || 1 : 1;
    const topicFor = (w, kind) => {
      const row = weeks.find((x) => x.week_no === Number(w)) || {};
      const first = (kind === "seminar" ? row.seminars : row.lectures)?.[0];
      return first || row.topic || "";
    };

    const draw = () => {
      const mx = attMatrix(members, sessions, att);
      const presentIn = (sid) => att.filter((a) => a.session_id === sid && (a.status === "present" || a.status === "late")).length;
      $("#app").innerHTML = `
      <div class="page">
        ${back(id, course.title)}
        <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem)">${tt("at_title")}</h1>
        <p class="muted" style="margin-top:6px;max-width:70ch">${tt("at_lead")}</p>
        <form class="sheet stack" id="sForm" style="margin-top:16px">
          <h2 style="font-size:1.15rem">${tt("at_new")}</h2>
          <div class="sess-form">
            <div class="field"><label for="sDate">${tt("at_date")}</label><input id="sDate" type="date" value="${today()}" required></div>
            <div class="field"><label for="sWeek">${tt("at_week")}</label><select id="sWeek">${Array.from({ length: course.weeks }, (_, i) => i + 1)
              .map((n) => `<option value="${n}" ${n === lastWeek ? "selected" : ""}>${n}</option>`).join("")}</select></div>
            <div class="field"><label for="sKind">${tt("at_kind")}</label><select id="sKind">
              <option value="lecture">${tt("cp_kind_lecture")}</option><option value="seminar">${tt("cp_kind_seminar")}</option>
              <option value="other">${tt("at_kind_other")}</option></select></div>
            <div class="field"><label for="sTopic">${tt("at_topic")}</label><input id="sTopic" type="text" maxlength="200" value="${esc(topicFor(lastWeek, "lecture"))}"></div>
          </div>
          <div class="row"><button type="submit" class="btn">${tt("at_new")}</button></div>
          <div id="sMsg"></div>
        </form>

        <h2 style="margin:28px 0 12px">${tt("at_sessions")}</h2>
        <div class="sheet plain">
          ${sessions.length ? `<div class="table-wrap"><table>
            <thead><tr><th>${tt("at_date")}</th><th class="num">${tt("at_week")}</th><th>${tt("at_kind")}</th><th>${tt("at_topic")}</th>
              <th class="num">${tt("st_present")}</th><th class="no-print"></th></tr></thead>
            <tbody>${sessions.slice().reverse().map((s) => `<tr>
              <td>${esc(dLong(s.held_on))}</td><td class="num">${s.week_no ?? "—"}</td><td>${esc(kindName(s.kind))}</td><td>${esc(s.topic)}</td>
              <td class="num">${tt("at_present_n", { p: presentIn(s.id), n: members.length })}</td>
              <td class="no-print"><div class="game-actions" style="justify-content:flex-end">
                <a class="btn small" href="#/dars/${esc(id)}/davomat/${esc(s.id)}">${tt("at_open")}</a>
                <button type="button" class="icon-btn danger" data-del="${esc(s.id)}" aria-label="${tt("btn_delete")}">✕</button></div></td>
            </tr>`).join("")}</tbody></table></div>` : `<p class="muted">${tt("at_none")}</p>`}
        </div>

        ${sessions.length && members.length ? `
        <div class="row between" style="margin:28px 0 6px">
          <h2>${tt("at_matrix")}</h2>
          <button type="button" class="btn small no-print" id="xls">${tt("rep_export")}</button>
        </div>
        <p class="muted small">${tt("at_matrix_hint")}</p>
        <div class="sheet plain" style="margin-top:10px">
          <div class="table-wrap"><table class="att-matrix">
            <thead><tr><th>${tt("col_name")}</th>${sessions.map((s) => `<th class="c" title="${esc(kindName(s.kind))}: ${esc(s.topic)}">${esc(dShort(s.held_on))}</th>`).join("")}<th class="num">%</th></tr></thead>
            <tbody>${mx.map((r) => `<tr><td>${esc(r.m.full_name)}</td>${r.cells.map((c) => `<td class="c st-${c || "none"}">${esc(mark(c))}</td>`).join("")}
              <td class="num"><b>${pctTxt(r.pct)}</b></td></tr>`).join("")}</tbody>
          </table></div>
        </div>` : ""}
      </div>`;

      $("#sWeek").addEventListener("change", () => ($("#sTopic").value = topicFor($("#sWeek").value, $("#sKind").value)));
      $("#sKind").addEventListener("change", () => ($("#sTopic").value = topicFor($("#sWeek").value, $("#sKind").value)));
      $("#sForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = $("#sForm button[type=submit]");
        btn.disabled = true;
        const { data, error } = await sb.from("course_sessions").insert({
          course_id: id, held_on: $("#sDate").value || today(), week_no: Number($("#sWeek").value) || null,
          kind: $("#sKind").value, topic: $("#sTopic").value.trim(),
        }).select("id").single();
        if (error) {
          btn.disabled = false;
          $("#sMsg").innerHTML = errBox(error);
          return;
        }
        location.hash = `#/dars/${id}/davomat/${data.id}`;
      });
      $$("[data-del]").forEach((b) => b.addEventListener("click", async () => {
        if (!confirm(t("at_del_confirm"))) return;
        const { error } = await sb.from("course_sessions").delete().eq("id", b.dataset.del);
        if (error) return toast(errMsg(error));
        sessions = sessions.filter((s) => s.id !== b.dataset.del);
        draw();
      }));
      $("#xls")?.addEventListener("click", async () => {
        try {
          const X = await xlsx();
          const aoa = [[t("col_name"), t("cs_group"), ...sessions.map((s) => `${dLong(s.held_on)} ${kindName(s.kind)}`), "%"],
            ...mx.map((r) => [r.m.full_name, r.m.group_name, ...r.cells.map(mark), r.pct ?? ""])];
          const ws = X.utils.aoa_to_sheet(aoa);
          ws["!cols"] = [{ wch: 30 }, { wch: 10 }, ...sessions.map(() => ({ wch: 8 })), { wch: 6 }];
          const wb = X.utils.book_new();
          X.utils.book_append_sheet(wb, ws, t("at_title").slice(0, 31));
          X.writeFile(wb, `${safeName(course.title, "kurs")} - ${t("at_title")}.xlsx`);
        } catch (e) {
          toast(errMsg(e));
        }
      });
    };
    draw();
  }

  // ===================================================================
  // Davomat: bitta mashg'ulot
  // ===================================================================
  async function viewSession({ live }, id, sid) {
    loadingView();
    const [course, members, sRes] = await Promise.all([
      loadCourse(id), loadMembers(id),
      sb.from("course_sessions").select("*").eq("id", sid).single(),
    ]);
    if (sRes.error) throw sRes.error;
    let s = sRes.data;
    let att = await loadAttendance([sid]);
    if (!live()) return;
    let skew = 0;
    let gameMsg = "";
    const stOf = (uid) => att.find((a) => a.user_id === uid);
    const codeActive = () => s.check_code && s.code_expires && new Date(s.code_expires).getTime() > Date.now() + skew;

    const counts = () => {
      const c = { present: 0, late: 0, absent: 0, excused: 0, none: 0 };
      members.forEach((m) => c[stOf(m.user_id)?.status || "none"]++);
      return c;
    };

    const drawCode = () => {
      const box = $("#codeBox");
      if (!box) return;
      if (codeActive()) {
        const left = new Date(s.code_expires).getTime() - (Date.now() + skew);
        const byCode = att.filter((a) => a.source === "code").length;
        box.innerHTML = `
          <div class="code-live">
            <div class="code-digits" aria-label="${esc(s.check_code.split("").join(" "))}">${esc(s.check_code)}</div>
            <div style="display:grid;gap:6px;justify-items:start">
              <b id="codeLeft">${tt("at_code_left", { t: mmss(left) })}</b>
              <span class="small muted">${tt("at_code_hint")}</span>
              <span>${tt("at_by_code", { n: byCode })}</span>
              <div class="row"><button type="button" class="btn small" id="codeBig">${tt("at_code_big")}</button>
                <button type="button" class="btn small ghost" id="codeStop">${tt("at_code_stop")}</button></div>
            </div>
          </div>`;
      } else {
        box.innerHTML = `
          <div class="row">
            <button type="button" class="btn" id="codeStart">${tt("at_code_start")}</button>
            <button type="button" class="btn ghost" id="fromGames">${tt("at_from_games")}</button>
          </div>
          <p class="small muted">${tt("at_code_hint")}</p>
          ${gameMsg}`;
      }
    };

    const drawRoster = () => {
      const c = counts();
      $("#sCounts").innerHTML = ["present", "late", "absent", "excused", "none"].map((k) =>
        `<span class="att-count st-${k}"><b>${c[k]}</b> ${tt(k === "none" ? "st_unmarked" : "st_" + k)}</span>`).join("");
      $("#roster").innerHTML = members.length ? `<div class="table-wrap"><table>
        <thead><tr><th>#</th><th>${tt("col_name")}</th><th>${tt("cs_group")}</th><th>${tt("at_kind")}</th></tr></thead>
        <tbody>${members.map((m, k) => {
          const a = stOf(m.user_id);
          return `<tr><td class="rank">${k + 1}</td>
            <td>${esc(m.full_name)}${a?.source === "code" ? ` <span class="src-tag">${tt("at_src_code")}</span>` : a?.source === "game" ? ` <span class="src-tag">${tt("at_src_game")}</span>` : ""}</td>
            <td>${esc(m.group_name)}</td>
            <td><div class="seg" role="group" aria-label="${esc(m.full_name)}">${STATUSES.map((st) =>
              `<button type="button" class="seg-${st}" data-u="${esc(m.user_id)}" data-st="${st}" aria-pressed="${a?.status === st}">${tt("st_" + st)}</button>`).join("")}</div></td>
          </tr>`;
        }).join("")}</tbody></table></div>` : `<p class="muted">${tt("at_no_students")}</p>`;
    };

    async function setStatus(rows) {
      if (!rows.length) return;
      const payload = rows.map((r) => ({ session_id: sid, user_id: r.user_id, status: r.status, source: "teacher", updated_at: new Date().toISOString() }));
      const prev = att.slice();
      rows.forEach((r) => {
        const i = att.findIndex((a) => a.user_id === r.user_id);
        const row = { session_id: sid, user_id: r.user_id, status: r.status, source: "teacher" };
        if (i >= 0) att[i] = row;
        else att.push(row);
      });
      drawRoster();
      const { error } = await sb.from("attendance").upsert(payload, { onConflict: "session_id,user_id" });
      if (error) {
        att = prev;
        drawRoster();
        toast(errMsg(error));
      }
    }

    $("#app").innerHTML = `
    <div class="page">
      <div class="row between no-print" style="margin-bottom:12px"><a href="#/dars/${esc(id)}/davomat">${tt("at_title")}</a></div>
      <p class="muted">${esc(course.title)}</p>
      <h1 style="font-size:clamp(1.5rem,3.5vw,2.2rem)">${esc(dLong(s.held_on))}, ${esc(kindName(s.kind).toLowerCase())}</h1>
      <p class="muted" style="margin-top:4px">${s.week_no ? esc(t("cn_week", { n: s.week_no })) + (s.topic ? ": " : "") : ""}${esc(s.topic)}</p>
      <div class="sheet stack" id="codeBox" style="margin-top:16px"></div>
      <div class="sheet plain stack" style="margin-top:16px">
        <div class="att-counts" id="sCounts"></div>
        <div class="row">
          <button type="button" class="btn small ghost" id="allP">${tt("at_all_present")}</button>
          <button type="button" class="btn small ghost" id="allA">${tt("at_all_absent")}</button>
        </div>
        <div id="roster"></div>
      </div>
      <div class="code-screen" id="codeScreen" hidden></div>
    </div>`;
    drawCode();
    drawRoster();

    const refresh = async () => {
      try {
        const [rows, sr] = await Promise.all([loadAttendance([sid]), sb.from("course_sessions").select("*").eq("id", sid).single()]);
        if (!live() || !$("#roster")) return;
        if (sr.data) s = sr.data;
        if (JSON.stringify(rows) !== JSON.stringify(att)) {
          att = rows;
          if (!document.activeElement?.closest?.("#roster")) drawRoster();
        }
        drawCode();
        drawScreen();
      } catch {}
    };
    const drawScreen = () => {
      const sc = $("#codeScreen");
      if (!sc || sc.hidden) return;
      if (!codeActive()) {
        sc.hidden = true;
        return;
      }
      const left = new Date(s.code_expires).getTime() - (Date.now() + skew);
      sc.innerHTML = `<div class="code-screen-inner">
        <p class="code-screen-title">${tt("ci_title")}</p>
        <div class="code-digits huge">${esc(s.check_code)}</div>
        <p>${tt("at_code_screen")}</p>
        <p><b>${tt("at_code_left", { t: mmss(left) })}</b>, ${tt("at_by_code", { n: att.filter((a) => a.source === "code").length })}</p>
        <button type="button" class="btn ghost" id="codeScreenClose">${tt("at_code_close")}</button></div>`;
      $("#codeScreenClose").addEventListener("click", () => {
        sc.hidden = true;
      });
    };
    every(4000, () => {
      if (codeActive()) refresh();
    });
    const timer = setInterval(() => {
      if (!codeActive()) {
        if ($("#codeLeft")) drawCode();
        return;
      }
      const left = new Date(s.code_expires).getTime() - (Date.now() + skew);
      if ($("#codeLeft")) $("#codeLeft").textContent = t("at_code_left", { t: mmss(left) });
      const sc = $("#codeScreen");
      if (sc && !sc.hidden) drawScreen();
    }, 1000);
    onCleanup(() => clearInterval(timer));

    const onClick = async (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.st) {
        const cur = stOf(b.dataset.u)?.status;
        if (cur === b.dataset.st) return;
        return setStatus([{ user_id: b.dataset.u, status: b.dataset.st }]);
      }
      if (b.id === "allP" || b.id === "allA") {
        const st = b.id === "allP" ? "present" : "absent";
        return setStatus(members.filter((m) => !stOf(m.user_id)).map((m) => ({ user_id: m.user_id, status: st })));
      }
      if (b.id === "codeStart") {
        b.disabled = true;
        try {
          const r = await rpc("attendance_start_code", { p_session: sid, p_minutes: 5 });
          skew = new Date(r.now).getTime() - Date.now();
          s = { ...s, check_code: r.code, code_expires: r.expires_at };
          gameMsg = "";
          drawCode();
        } catch (err) {
          b.disabled = false;
          toast(errMsg(err));
        }
        return;
      }
      if (b.id === "codeStop") {
        const { error } = await sb.from("course_sessions").update({ check_code: null, code_expires: null }).eq("id", sid);
        if (error) return toast(errMsg(error));
        s = { ...s, check_code: null, code_expires: null };
        $("#codeScreen").hidden = true;
        return drawCode();
      }
      if (b.id === "codeBig") {
        $("#codeScreen").hidden = false;
        drawScreen();
        $("#codeScreenClose")?.focus();
        return;
      }
      if (b.id === "fromGames") {
        b.disabled = true;
        try {
          const n = await rpc("attendance_from_games", { p_session: sid });
          gameMsg = `<div class="notice ${n ? "ok" : ""}">${tt(n ? "at_from_games_done" : "at_from_games_none", { n })}</div>`;
          att = await loadAttendance([sid]);
          if (!live()) return;
          drawRoster();
        } catch (err) {
          gameMsg = errBox(err);
        }
        drawCode();
      }
    };
    $("#app").addEventListener("click", onClick);
    const onKey = (e) => {
      if (e.key === "Escape" && $("#codeScreen") && !$("#codeScreen").hidden) $("#codeScreen").hidden = true;
    };
    document.addEventListener("keydown", onKey);
    onCleanup(() => {
      $("#app").removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    });
  }

  // ===================================================================
  // Jurnal
  // ===================================================================
  async function viewJournal({ live }, id) {
    loadingView();
    const [course, j0] = await Promise.all([loadCourse(id), rpc("course_journal", { p_course: id })]);
    if (!live()) return;
    let j = j0;
    let detail = false;
    let sort = "name";
    try {
      detail = sessionStorage.getItem("bilim_jr_detail") === "1";
      sort = sessionStorage.getItem("bilim_jr_sort") || "name";
    } catch {}
    const gLabel = (g) => `${g.week_no ?? "—"}/${t(g.kind === "seminar" ? "cp_kind_seminar" : "cp_kind_lecture").charAt(0)}`;

    const rowsSorted = () => {
      const r = (j.rows || []).slice();
      if (sort === "final") r.sort((a, b) => (b.final ?? -1) - (a.final ?? -1) || a.full_name.localeCompare(b.full_name));
      return r;
    };

    const draw = () => {
      const w = j.grading || {};
      const rows = rowsSorted();
      const cell = (v) => `<td class="num">${v == null ? "—" : v}</td>`;
      $("#app").innerHTML = `
      <div class="page wide">
        ${back(id, course.title)}
        <div class="dash-head">
          <div>
            <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem)">${tt("jr_title")}</h1>
            <p class="muted" style="margin-top:6px;max-width:75ch">${tt("jr_lead")}</p>
          </div>
          <div class="game-actions no-print">
            <a class="btn small ghost" href="#/dars/${esc(id)}/hisobot">${tt("nav_report")}</a>
            <button type="button" class="btn small" id="xls" ${rows.length ? "" : "disabled"}>${tt("rep_export")}</button>
          </div>
        </div>
        <form class="sheet stack no-print" id="wForm" style="margin-top:16px">
          <h2 style="font-size:1.1rem">${tt("jr_weights")}</h2>
          <div class="grid-3">
            <div class="field"><label for="wAtt">${tt("jr_w_att")}</label><input id="wAtt" type="number" min="0" max="100" value="${Number(w.attendance ?? 10)}"></div>
            <div class="field"><label for="wGames">${tt("jr_w_games")}</label><input id="wGames" type="number" min="0" max="100" value="${Number(w.games ?? 40)}"></div>
            <div class="field"><label for="wExams">${tt("jr_w_exams")}</label><input id="wExams" type="number" min="0" max="100" value="${Number(w.exams ?? 50)}"></div>
          </div>
          <div class="row"><button type="submit" class="btn small">${tt("jr_w_save")}</button><span class="small muted" id="wSum"></span></div>
          <div id="wMsg"></div>
        </form>
        <div class="row between no-print" style="margin:20px 0 10px">
          <label class="check"><input type="checkbox" id="jDetail" ${detail ? "checked" : ""}>${tt("jr_detail")}</label>
          <label class="row small" for="jSort">${tt("jr_sort")}
            <select id="jSort" style="width:auto;min-height:36px;padding:4px 10px">
              <option value="name" ${sort === "name" ? "selected" : ""}>${tt("jr_sort_name")}</option>
              <option value="final" ${sort === "final" ? "selected" : ""}>${tt("jr_sort_final")}</option></select></label>
        </div>
        <div class="sheet plain">
          ${rows.length ? `<div class="table-wrap"><table class="journal">
            <thead><tr><th>#</th><th>${tt("col_name")}</th><th>${tt("cs_group")}</th>
              <th class="num">${tt("jr_att")}</th>
              <th class="num">${tt("jr_games")}</th>
              ${detail ? j.games.map((g) => `<th class="num sub" title="${esc(g.title)}">${esc(gLabel(g))}</th>`).join("") : ""}
              <th class="num">${tt("jr_exams")}</th>
              ${detail ? j.exams.map((e) => `<th class="num sub" title="${esc(e.title)}">${esc(e.title.slice(0, 14))}</th>`).join("") : ""}
              <th class="num">XP</th><th class="num">${tt("jr_final")}</th><th class="num">${tt("rep_grade")}</th></tr></thead>
            <tbody>${rows.map((r, k) => `<tr>
              <td class="rank">${k + 1}</td><td>${esc(r.full_name)}</td><td>${esc(r.group_name)}</td>
              <td class="num">${pctTxt(r.att_pct)}</td>
              <td class="num">${pctTxt(r.games_pct)}</td>
              ${detail ? j.games.map((g) => cell(r.games?.[g.id])).join("") : ""}
              <td class="num">${pctTxt(r.exams_pct)}</td>
              ${detail ? j.exams.map((e) => cell(r.exams?.[e.id])).join("") : ""}
              <td class="num">${r.xp}</td>
              <td class="num"><b>${r.final ?? "—"}</b></td>
              <td class="num"><b class="g g${r.final == null ? "" : grade(r.final)}">${r.final == null ? "—" : grade(r.final)}</b></td>
            </tr>`).join("")}</tbody></table></div>` : `<p class="muted">${tt("jr_empty")}</p>`}
        </div>
      </div>`;

      const sumW = () => {
        const n = ["#wAtt", "#wGames", "#wExams"].reduce((s2, x) => s2 + (Number($(x).value) || 0), 0);
        $("#wSum").textContent = t("jr_w_sum", { n });
        return n;
      };
      sumW();
      $("#wForm").addEventListener("input", sumW);
      $("#wForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const clamp = (v) => Math.min(100, Math.max(0, Math.round(Number(v)) || 0));
        const grading = { attendance: clamp($("#wAtt").value), games: clamp($("#wGames").value), exams: clamp($("#wExams").value) };
        if (!grading.attendance && !grading.games && !grading.exams) {
          $("#wMsg").innerHTML = `<div class="notice err">${tt("jr_w_err")}</div>`;
          return;
        }
        const { error } = await sb.from("courses").update({ grading }).eq("id", id);
        if (error) {
          $("#wMsg").innerHTML = errBox(error);
          return;
        }
        j = await rpc("course_journal", { p_course: id });
        if (!live()) return;
        draw();
        toast(t("saved"));
      });
      $("#jDetail").addEventListener("change", (e) => {
        detail = e.target.checked;
        try {
          sessionStorage.setItem("bilim_jr_detail", detail ? "1" : "0");
        } catch {}
        draw();
      });
      $("#jSort").addEventListener("change", (e) => {
        sort = e.target.value;
        try {
          sessionStorage.setItem("bilim_jr_sort", sort);
        } catch {}
        draw();
      });
      $("#xls")?.addEventListener("click", async () => {
        try {
          const X = await xlsx();
          const head = ["#", t("col_name"), t("cs_group"), `${t("jr_att")} %`, `${t("jr_games")} %`,
            ...j.games.map((g) => `${gLabel(g)} ${g.title}`.slice(0, 40)), `${t("jr_exams")} %`, ...j.exams.map((e2) => e2.title), "XP", t("jr_final"), t("rep_grade")];
          const aoa = [head, ...rowsSorted().map((r, k) => [k + 1, r.full_name, r.group_name, r.att_pct ?? "", r.games_pct ?? "",
            ...j.games.map((g) => r.games?.[g.id] ?? ""), r.exams_pct ?? "", ...j.exams.map((e2) => r.exams?.[e2.id] ?? ""),
            r.xp, r.final ?? "", r.final == null ? "" : grade(r.final)])];
          const ws = X.utils.aoa_to_sheet(aoa);
          ws["!cols"] = head.map((h, i) => ({ wch: i === 1 ? 30 : i === 0 ? 4 : 10 }));
          const wb = X.utils.book_new();
          X.utils.book_append_sheet(wb, ws, t("jr_title").slice(0, 31));
          X.writeFile(wb, `${safeName(course.title, "kurs")} - ${t("jr_title")}.xlsx`);
        } catch (e2) {
          toast(errMsg(e2));
        }
      });
    };
    draw();
  }

  // ===================================================================
  // Hisobot
  // ===================================================================
  async function viewReport({ live }, id) {
    loadingView();
    const [course, j, members, sessions, wRes] = await Promise.all([
      loadCourse(id), rpc("course_journal", { p_course: id }), loadMembers(id), loadSessions(id),
      sb.from("course_weeks").select("week_no,topic").eq("course_id", id),
    ]);
    const att = await loadAttendance(sessions.map((s) => s.id));
    if (!live()) return;
    const rows = j.rows || [];
    const avg = (arr) => {
      const v = arr.filter((x) => x != null);
      return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
    };
    const kpi = {
      students: rows.length, sessions: sessions.length,
      att: avg(rows.map((r) => r.att_pct)), games: avg(rows.map((r) => r.games_pct)),
      exams: avg(rows.map((r) => r.exams_pct)), final: avg(rows.map((r) => r.final)),
    };
    const graded = rows.filter((r) => r.final != null);
    const dist = [5, 4, 3, 2].map((g) => ({ g, n: graded.filter((r) => grade(r.final) === g).length }));
    const maxDist = Math.max(1, ...dist.map((d) => d.n));

    // Haftalar bo'yicha
    const weekRows = [];
    for (let w = 1; w <= course.weeks; w++) {
      const ses = sessions.filter((s) => s.week_no === w);
      let attPct = null;
      if (ses.length && members.length) {
        const ids = new Set(ses.map((s) => s.id));
        const mine = att.filter((a) => ids.has(a.session_id));
        const exc = mine.filter((a) => a.status === "excused").length;
        const pres = mine.filter((a) => a.status === "present" || a.status === "late").length;
        const den = ses.length * members.length - exc;
        attPct = den > 0 ? Math.round((100 * pres) / den) : null;
      }
      const gs = j.games.filter((g) => g.week_no === w);
      const gPct = gs.length && rows.length ? avg(gs.map((g) => Math.round(rows.reduce((s2, r) => s2 + (r.games?.[g.id] || 0), 0) / rows.length))) : null;
      if (attPct != null || gPct != null) {
        weekRows.push({ w, topic: (wRes.data || []).find((x) => x.week_no === w)?.topic || "", attPct, gPct });
      }
    }
    const risk = rows.filter((r) => (r.att_pct != null && r.att_pct < 75) || (r.final != null && r.final < 55))
      .sort((a, b) => (a.final ?? 101) - (b.final ?? 101));
    const top = graded.slice().sort((a, b) => b.final - a.final).slice(0, 5);
    const bar = (v, cls) => `<div class="rbar ${cls}" role="img" aria-label="${v == null ? "—" : v + "%"}"><i style="width:${v ?? 0}%"></i><span>${pctTxt(v)}</span></div>`;

    $("#app").innerHTML = `
    <div class="page report">
      ${back(id, course.title)}
      <div class="dash-head">
        <div>
          <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem)">${tt("rp_title")}: ${esc(course.title)}</h1>
          <p class="muted" style="margin-top:6px">${[course.faculty, course.semester ? t("cn_sem_n", { n: course.semester }) : ""].filter(Boolean).map(esc).join(", ")}${course.faculty || course.semester ? ". " : ""}${tt("rp_made", { d: fmtDate(new Date().toISOString()) })}</p>
        </div>
        <div class="game-actions no-print">
          <a class="btn small ghost" href="#/dars/${esc(id)}/jurnal">${tt("nav_journal")}</a>
          <button type="button" class="btn small ghost" id="prt">${tt("rp_print")}</button>
          <button type="button" class="btn small" id="xls">${tt("rep_export")}</button>
        </div>
      </div>
      <div class="kpis">
        ${[["rp_students", kpi.students], ["rp_sessions", kpi.sessions], ["rp_att", pctTxt(kpi.att)], ["rp_games", pctTxt(kpi.games)],
          ["rp_exams", pctTxt(kpi.exams)], ["rp_final", kpi.final ?? "—"]].map(([k, v]) => `<div class="kpi"><b>${esc(v)}</b><span>${tt(k)}</span></div>`).join("")}
      </div>
      <div class="report-grid">
        <section class="sheet plain stack">
          <h2>${tt("rp_grades")}</h2>
          <div class="dist">${dist.map((d) => `<div class="dist-row"><span class="g g${d.g}">${d.g}</span>
            <div class="dist-bar"><i style="width:${(d.n / maxDist) * 100}%" class="g${d.g}"></i></div>
            <span class="small">${tt("rp_count", { n: d.n })}${graded.length ? `, ${Math.round((100 * d.n) / graded.length)}%` : ""}</span></div>`).join("")}</div>
          <p class="small muted">${tt("rp_grades_hint")}</p>
        </section>
        <section class="sheet plain stack">
          <h2>${tt("rp_top")}</h2>
          ${top.length ? `<ol class="top-list">${top.map((r) => `<li><span>${esc(r.full_name)}</span><b>${r.final}</b></li>`).join("")}</ol>` : `<p class="muted">—</p>`}
        </section>
      </div>
      <section class="sheet plain stack" style="margin-top:16px">
        <h2>${tt("rp_weeks")}</h2>
        <p class="small muted">${tt("rp_weeks_hint")}</p>
        ${weekRows.length ? `<div class="wk-table">
          <div class="wk-head"><span>${tt("at_week")}</span><span>${tt("jr_att")}</span><span>${tt("jr_games")}</span></div>
          ${weekRows.map((r) => `<div class="wk-row"><span><b>${r.w}</b> <span class="small muted">${esc(r.topic)}</span></span>${bar(r.attPct, "att")}${bar(r.gPct, "gm")}</div>`).join("")}
        </div>` : `<p class="muted">${tt("rp_no_week_data")}</p>`}
      </section>
      <section class="sheet plain stack" style="margin-top:16px">
        <h2>${tt("rp_risk")}</h2>
        <p class="small muted">${tt("rp_risk_hint")}</p>
        ${risk.length ? `<div class="table-wrap"><table>
          <thead><tr><th>${tt("col_name")}</th><th>${tt("cs_group")}</th><th class="num">${tt("jr_att")}</th><th class="num">${tt("jr_final")}</th><th></th></tr></thead>
          <tbody>${risk.map((r) => `<tr><td>${esc(r.full_name)}</td><td>${esc(r.group_name)}</td><td class="num">${pctTxt(r.att_pct)}</td>
            <td class="num"><b>${r.final ?? "—"}</b></td>
            <td class="small">${[r.att_pct != null && r.att_pct < 75 ? t("rp_r_att", { p: r.att_pct }) : "", r.final != null && r.final < 55 ? t("rp_r_final", { p: r.final }) : ""].filter(Boolean).map(esc).join(", ")}</td></tr>`).join("")}</tbody>
        </table></div>` : `<p class="muted">${tt("rp_risk_none")}</p>`}
      </section>
    </div>`;

    $("#prt").addEventListener("click", () => window.print());
    $("#xls").addEventListener("click", async () => {
      try {
        const X = await xlsx();
        const wb = X.utils.book_new();
        const s1 = X.utils.aoa_to_sheet([
          [t("rp_title"), course.title], [t("rp_made", { d: fmtDate(new Date().toISOString()) })], [],
          [t("rp_students"), kpi.students], [t("rp_sessions"), kpi.sessions], [t("rp_att"), kpi.att ?? ""], [t("rp_games"), kpi.games ?? ""],
          [t("rp_exams"), kpi.exams ?? ""], [t("rp_final"), kpi.final ?? ""], [],
          [t("rp_grades")], ...dist.map((d) => [d.g, d.n]), [],
          [t("rp_weeks")], [t("at_week"), t("at_topic"), `${t("jr_att")} %`, `${t("jr_games")} %`],
          ...weekRows.map((r) => [r.w, r.topic, r.attPct ?? "", r.gPct ?? ""]),
        ]);
        s1["!cols"] = [{ wch: 26 }, { wch: 40 }, { wch: 12 }, { wch: 12 }];
        X.utils.book_append_sheet(wb, s1, t("rp_title").slice(0, 31));
        const s2 = X.utils.aoa_to_sheet([["#", t("col_name"), t("cs_group"), `${t("jr_att")} %`, `${t("jr_games")} %`, `${t("jr_exams")} %`, "XP", t("jr_final"), t("rep_grade")],
          ...rows.map((r, k) => [k + 1, r.full_name, r.group_name, r.att_pct ?? "", r.games_pct ?? "", r.exams_pct ?? "", r.xp, r.final ?? "", r.final == null ? "" : grade(r.final)])]);
        s2["!cols"] = [{ wch: 4 }, { wch: 30 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 6 }, { wch: 8 }, { wch: 6 }];
        X.utils.book_append_sheet(wb, s2, t("jr_title").slice(0, 31));
        if (sessions.length) {
          const mx = attMatrix(members, sessions, att);
          const s3 = X.utils.aoa_to_sheet([[t("col_name"), ...sessions.map((s) => `${dLong(s.held_on)} ${kindName(s.kind)}`), "%"],
            ...mx.map((r) => [r.m.full_name, ...r.cells.map(mark), r.pct ?? ""])]);
          X.utils.book_append_sheet(wb, s3, t("at_title").slice(0, 31));
        }
        X.writeFile(wb, `${safeName(course.title, "kurs")} - ${t("rp_title")}.xlsx`);
      } catch (e) {
        toast(errMsg(e));
      }
    });
  }

  return [
    [/^\/dars\/([\w-]{36})\/davomat$/, viewAttendance, true, true],
    [/^\/dars\/([\w-]{36})\/davomat\/([\w-]{36})$/, viewSession, true, true],
    [/^\/dars\/([\w-]{36})\/jurnal$/, viewJournal, true, true],
    [/^\/dars\/([\w-]{36})\/hisobot$/, viewReport, true, true],
  ];
}
