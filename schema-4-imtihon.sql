-- =====================================================================
-- Bilim — 4-qism: savollar banki va imtihon
-- schema-3-uyda.sql dan keyin Supabase > SQL Editor'da ishga tushiring.
-- Qayta ishga tushirish xavfsiz.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Umumiy: savolni tekshirish va savol to'g'ri tuzilganini aniqlash
-- ---------------------------------------------------------------------

-- Javob to'g'rimi (o'yindagi submit_answer bilan bir xil qoidalar)
create or replace function public.check_answer(q jsonb, p_response jsonb)
returns boolean language plpgsql immutable as $$
declare
  ok     boolean := false;
  v_resp text := p_response #>> '{}';
begin
  if p_response is null or jsonb_typeof(p_response) = 'null' then return false; end if;
  begin
    case q->>'type'
      when 'mcq' then
        ok := v_resp ~ '^\d+$' and v_resp::int = (q->>'answer')::int;
      when 'tf' then
        ok := v_resp in ('true', 'false') and v_resp::boolean = (q->>'answer')::boolean;
      when 'fill' then
        ok := norm_text(v_resp) <> '' and (
              norm_text(v_resp) = norm_text(q->>'answer')
              or exists (select 1 from jsonb_array_elements_text(coalesce(q->'accept', '[]'::jsonb)) a
                          where norm_text(a) = norm_text(v_resp)));
      when 'match' then
        ok := jsonb_typeof(p_response) = 'array' and p_response = (
              select jsonb_agg(p->1 order by o)
                from jsonb_array_elements(q->'pairs') with ordinality as x(p, o));
      when 'order' then
        ok := jsonb_typeof(p_response) = 'array' and p_response = q->'items';
      else
        ok := false;
    end case;
  exception when others then
    ok := false;
  end;
  return coalesce(ok, false);
end $$;

-- Savol to'liq tuzilganmi (imtihonga faqat shunday savollar tushadi)
create or replace function public.q_valid(q jsonb)
returns boolean language plpgsql immutable as $$
begin
  return coalesce(case q->>'type'
    when 'mcq' then jsonb_typeof(q->'options') = 'array' and jsonb_array_length(q->'options') = 4
                    and (q->>'answer') ~ '^[0-3]$' and coalesce(q->>'q', '') <> ''
    when 'tf' then jsonb_typeof(q->'answer') = 'boolean' and coalesce(q->>'q', '') <> ''
    when 'fill' then position('___' in coalesce(q->>'q', '')) > 0 and coalesce(q->>'answer', '') <> ''
    when 'match' then jsonb_typeof(q->'pairs') = 'array' and jsonb_array_length(q->'pairs') >= 3
    when 'order' then jsonb_typeof(q->'items') = 'array' and jsonb_array_length(q->'items') >= 3
    else false end, false);
exception when others then
  return false;
end $$;

-- ---------------------------------------------------------------------
-- Savollar banki
-- ---------------------------------------------------------------------
create table if not exists public.bank_questions (
  id           uuid primary key default gen_random_uuid(),
  course_id    uuid not null references public.courses(id) on delete cascade,
  week_no      int,
  q            jsonb not null,
  qtype        text generated always as (q->>'type') stored,
  qhash        text not null,
  source_game  uuid references public.games(id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (course_id, qhash)
);
create index if not exists bank_questions_course_idx on public.bank_questions(course_id, week_no);

-- Bir xil savol bankka ikki marta tushmasligi uchun kalit
create or replace function public.bank_q_hash()
returns trigger language plpgsql as $$
begin
  new.qhash := md5(coalesce(new.q->>'type', '') || '|' || norm_text(coalesce(new.q->>'q', '')) || '|' ||
                   case when new.q->>'type' = 'match' then coalesce((new.q->'pairs')::text, '')
                        when new.q->>'type' = 'order' then coalesce((new.q->'items')::text, '')
                        else '' end);
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists bank_q_hash_trg on public.bank_questions;
create trigger bank_q_hash_trg before insert or update of q on public.bank_questions
  for each row execute function public.bank_q_hash();

alter table public.bank_questions enable row level security;
drop policy if exists bank_owner_all on public.bank_questions;
create policy bank_owner_all on public.bank_questions for all
  using (exists (select 1 from public.courses c where c.id = course_id and c.owner = auth.uid()))
  with check (exists (select 1 from public.courses c where c.id = course_id and c.owner = auth.uid()));

-- Kurs o'yinlaridagi savollarni bankka yig'ish (borlari takrorlanmaydi)
create or replace function public.bank_import_games(p_course uuid)
returns int language plpgsql security definer set search_path = public as $$
declare
  n int;
begin
  if not exists (select 1 from courses where id = p_course and owner = auth.uid()) then
    raise exception 'not_allowed';
  end if;
  insert into bank_questions (course_id, week_no, q, source_game)
  select g.course_id, g.week_no, e.q, g.id
    from games g
    cross join lateral jsonb_array_elements(g.questions) with ordinality as e(q, ord)
   where g.course_id = p_course and q_valid(e.q)
   order by g.week_no, g.created_at, e.ord
  on conflict (course_id, qhash) do nothing;
  get diagnostics n = row_count;
  return n;
end $$;

-- ---------------------------------------------------------------------
-- Imtihonlar
-- ---------------------------------------------------------------------
create table if not exists public.exams (
  id            uuid primary key default gen_random_uuid(),
  course_id     uuid not null references public.courses(id) on delete cascade,
  owner         uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title         text not null default '',
  weeks         int[] not null default '{}',
  types         text[] not null default array['mcq', 'tf', 'fill', 'match', 'order'],
  q_count       int not null default 20 check (q_count between 1 and 100),
  time_limit    int not null default 30 check (time_limit between 1 and 300),
  attempts      int not null default 1 check (attempts between 1 and 5),
  closes_at     timestamptz,
  show_answers  boolean not null default false,
  status        text not null default 'draft' check (status in ('draft', 'open', 'closed')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists exams_course_idx on public.exams(course_id);

alter table public.exams enable row level security;
drop policy if exists exams_owner_all on public.exams;
create policy exams_owner_all on public.exams for all
  using (owner = auth.uid())
  with check (owner = auth.uid() and exists (select 1 from public.courses c where c.id = course_id and c.owner = auth.uid()));

-- Talabaning urinishi: unga tushgan savollar (javoblari bilan, faqat serverda), javoblari va natijasi
create table if not exists public.exam_attempts (
  id           uuid primary key default gen_random_uuid(),
  exam_id      uuid not null references public.exams(id) on delete cascade,
  user_id      uuid not null references auth.users(id) on delete cascade,
  full_name    text not null default '',
  group_name   text not null default '',
  questions    jsonb not null,
  responses    jsonb not null default '{}'::jsonb,
  started_at   timestamptz not null default now(),
  deadline     timestamptz not null,
  finished_at  timestamptz,
  total        int not null,
  correct      int,
  pct          int,
  results      jsonb,
  leaves       int not null default 0
);
create index if not exists exam_attempts_exam_idx on public.exam_attempts(exam_id, user_id);

alter table public.exam_attempts enable row level security;
-- O'qituvchi o'z imtihonidagi urinishlarni ko'radi va bekor qila oladi; talabalar faqat funksiyalar orqali
drop policy if exists attempts_owner_select on public.exam_attempts;
create policy attempts_owner_select on public.exam_attempts for select
  using (exists (select 1 from public.exams e where e.id = exam_id and e.owner = auth.uid()));
drop policy if exists attempts_owner_delete on public.exam_attempts;
create policy attempts_owner_delete on public.exam_attempts for delete
  using (exists (select 1 from public.exams e where e.id = exam_id and e.owner = auth.uid()));

-- Imtihon hozir ochiqmi
create or replace function public.exam_is_open(e public.exams)
returns boolean language sql stable as $$
  select e.status = 'open' and (e.closes_at is null or now() < e.closes_at)
$$;

-- Urinishni baholash (vaqt tugaganda yoki talaba yakunlaganda)
create or replace function public.exam_finalize(p_attempt uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  update exam_attempts a
     set results = s.res,
         correct = s.c,
         pct = case when a.total > 0 then round(100.0 * s.c / a.total)::int else 0 end,
         finished_at = least(now(), a.deadline)
    from (
      select jsonb_agg(check_answer(x.q, a2.responses -> (x.ord - 1)::text) order by x.ord) as res,
             count(*) filter (where check_answer(x.q, a2.responses -> (x.ord - 1)::text))::int as c
        from exam_attempts a2
        cross join lateral jsonb_array_elements(a2.questions) with ordinality as x(q, ord)
       where a2.id = p_attempt
    ) s
   where a.id = p_attempt and a.finished_at is null;
end $$;

-- Vaqti o'tib ketgan, yakunlanmagan urinishlarni baholash
create or replace function public.exam_finalize_expired(p_exam uuid, p_user uuid)
returns void language plpgsql security definer set search_path = public as $$
declare
  r record;
begin
  for r in select id from exam_attempts
            where exam_id = p_exam and finished_at is null and now() > deadline + interval '20 seconds'
              and (p_user is null or user_id = p_user) loop
    perform exam_finalize(r.id);
  end loop;
end $$;

-- Talabaga ko'rinadigan imtihonlar ro'yxati
create or replace function public.exams_for_student(p_course uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r record;
begin
  if not is_course_member(p_course) then raise exception 'not_member'; end if;
  for r in select id from exams where course_id = p_course and status <> 'draft' loop
    perform exam_finalize_expired(r.id, auth.uid());
  end loop;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'id', e.id, 'title', e.title, 'q_count', e.q_count, 'time_limit', e.time_limit,
             'attempts', e.attempts, 'closes_at', e.closes_at, 'open', exam_is_open(e),
             'used', (select count(*) from exam_attempts a where a.exam_id = e.id and a.user_id = auth.uid()),
             'best_pct', (select max(a.pct) from exam_attempts a
                           where a.exam_id = e.id and a.user_id = auth.uid() and a.finished_at is not null),
             'active', (select a.id from exam_attempts a
                         where a.exam_id = e.id and a.user_id = auth.uid() and a.finished_at is null limit 1),
             'last', (select a.id from exam_attempts a
                       where a.exam_id = e.id and a.user_id = auth.uid() and a.finished_at is not null
                       order by a.finished_at desc limit 1)
           ) order by e.created_at desc)
      from exams e where e.course_id = p_course and e.status <> 'draft'), '[]'::jsonb);
end $$;

-- Imtihonni boshlash (yoki boshlangan urinishni davom ettirish)
create or replace function public.exam_start(p_exam uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_exam   exams;
  v_member course_members;
  v_id     uuid;
  v_qs     jsonb;
  v_used   int;
begin
  select * into v_exam from exams where id = p_exam;
  if not found or v_exam.status = 'draft' then raise exception 'exam_not_found'; end if;
  select * into v_member from course_members where course_id = v_exam.course_id and user_id = auth.uid();
  if not found then raise exception 'not_member'; end if;

  perform exam_finalize_expired(p_exam, auth.uid());
  select id into v_id from exam_attempts where exam_id = p_exam and user_id = auth.uid() and finished_at is null limit 1;
  if v_id is not null then return v_id; end if;

  if not exam_is_open(v_exam) then raise exception 'exam_closed'; end if;
  select count(*) into v_used from exam_attempts where exam_id = p_exam and user_id = auth.uid();
  if v_used >= v_exam.attempts then raise exception 'no_attempts'; end if;

  select jsonb_agg(b.q || jsonb_build_object('bid', b.id) order by random()) into v_qs
    from (select * from bank_questions
           where course_id = v_exam.course_id
             and (cardinality(v_exam.weeks) = 0 or week_no = any(v_exam.weeks))
             and qtype = any(v_exam.types)
             and q_valid(q)
           order by random()
           limit v_exam.q_count) b;
  if v_qs is null then raise exception 'exam_empty'; end if;

  insert into exam_attempts (exam_id, user_id, full_name, group_name, questions, total, deadline)
  values (p_exam, auth.uid(), v_member.full_name, v_member.group_name, v_qs, jsonb_array_length(v_qs),
          least(now() + make_interval(mins => v_exam.time_limit), coalesce(v_exam.closes_at, 'infinity'::timestamptz)))
  returning id into v_id;
  return v_id;
end $$;

-- Urinish holati: savollar (javobsiz), saqlangan javoblar, vaqt; tugagan bo'lsa — natija
create or replace function public.exam_state(p_attempt uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  a      exam_attempts;
  v_exam exams;
  v_review boolean;
begin
  select * into a from exam_attempts where id = p_attempt and user_id = auth.uid();
  if not found then raise exception 'not_allowed'; end if;
  if a.finished_at is null and now() > a.deadline + interval '20 seconds' then
    perform exam_finalize(a.id);
    select * into a from exam_attempts where id = p_attempt;
  end if;
  select * into v_exam from exams where id = a.exam_id;
  v_review := a.finished_at is not null and v_exam.show_answers and not exam_is_open(v_exam);
  return jsonb_build_object(
    'exam', jsonb_build_object('id', v_exam.id, 'title', v_exam.title, 'course_id', v_exam.course_id,
                               'time_limit', v_exam.time_limit, 'show_answers', v_exam.show_answers,
                               'open', exam_is_open(v_exam)),
    'now', now(),
    'started_at', a.started_at,
    'deadline', a.deadline,
    'finished', a.finished_at is not null,
    'total', a.total,
    'leaves', a.leaves,
    'questions', case when a.finished_at is null or v_review then strip_questions(a.questions) end,
    'responses', a.responses,
    'correct', a.correct,
    'pct', a.pct,
    'review', case when v_review then (
       select jsonb_agg(reveal_answer(x.q) || jsonb_build_object('ok', a.results -> (x.ord - 1)::int) order by x.ord)
         from jsonb_array_elements(a.questions) with ordinality as x(q, ord)) end
  );
end $$;

-- Javobni saqlash (imtihon davomida o'zgartirish mumkin; natija yakunda hisoblanadi)
create or replace function public.exam_answer(p_attempt uuid, p_index int, p_response jsonb)
returns int language plpgsql security definer set search_path = public as $$
declare
  a exam_attempts;
begin
  select * into a from exam_attempts where id = p_attempt and user_id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  if a.finished_at is not null or now() > a.deadline + interval '20 seconds' then raise exception 'time_up'; end if;
  if p_index < 0 or p_index >= a.total then raise exception 'bad_index'; end if;
  update exam_attempts
     set responses = case when p_response is null or jsonb_typeof(p_response) = 'null'
                          then responses - p_index::text
                          else responses || jsonb_build_object(p_index::text, p_response) end
   where id = p_attempt
   returning * into a;
  return (select count(*) from jsonb_object_keys(a.responses));
end $$;

-- Talaba imtihon oynasidan chiqdi (boshqa ilova yoki tabga o'tdi)
create or replace function public.exam_leave(p_attempt uuid)
returns int language plpgsql security definer set search_path = public as $$
declare
  n int;
begin
  update exam_attempts set leaves = leaves + 1
   where id = p_attempt and user_id = auth.uid() and finished_at is null
   returning leaves into n;
  return coalesce(n, 0);
end $$;

-- Imtihonni yakunlash
create or replace function public.exam_finish(p_attempt uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from exam_attempts where id = p_attempt and user_id = auth.uid()) then
    raise exception 'not_allowed';
  end if;
  perform exam_finalize(p_attempt);
  return exam_state(p_attempt);
end $$;

-- O'qituvchi: imtihon natijalari va savollar bo'yicha tahlil
create or replace function public.exam_results(p_exam uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_exam exams;
begin
  select * into v_exam from exams where id = p_exam and owner = auth.uid();
  if not found then raise exception 'not_allowed'; end if;
  perform exam_finalize_expired(p_exam, null);
  return jsonb_build_object(
    'now', now(),
    'attempts', coalesce((
      select jsonb_agg(jsonb_build_object(
               'id', a.id, 'user_id', a.user_id, 'full_name', a.full_name, 'group_name', a.group_name,
               'started_at', a.started_at, 'finished_at', a.finished_at, 'deadline', a.deadline,
               'total', a.total, 'correct', a.correct, 'pct', a.pct, 'leaves', a.leaves,
               'answered', (select count(*) from jsonb_object_keys(a.responses)))
             order by a.pct desc nulls last, a.full_name, a.started_at)
        from exam_attempts a where a.exam_id = p_exam), '[]'::jsonb),
    'questions', coalesce((
      select jsonb_agg(s order by (s->>'pct')::int, s->>'q')
        from (
          select jsonb_build_object(
                   'bid', x.q->>'bid', 'q', x.q->>'q', 'type', x.q->>'type',
                   'shown', count(*),
                   'right', count(*) filter (where (a.results -> (x.ord - 1)::int)::boolean),
                   'pct', round(100.0 * count(*) filter (where (a.results -> (x.ord - 1)::int)::boolean) / count(*))::int) as s
            from exam_attempts a
            cross join lateral jsonb_array_elements(a.questions) with ordinality as x(q, ord)
           where a.exam_id = p_exam and a.finished_at is not null and a.results is not null
           group by x.q->>'bid', x.q->>'q', x.q->>'type') t), '[]'::jsonb)
  );
end $$;

-- ---------------------------------------------------------------------
-- Ruxsatlar
-- ---------------------------------------------------------------------
grant select, insert, update, delete on public.bank_questions to authenticated;
grant select, insert, update, delete on public.exams to authenticated;
grant select, delete on public.exam_attempts to authenticated;

revoke all on function public.exam_finalize(uuid) from public, anon, authenticated;
revoke all on function public.exam_finalize_expired(uuid, uuid) from public, anon, authenticated;
revoke all on function public.bank_import_games(uuid) from public, anon;
revoke all on function public.exams_for_student(uuid) from public, anon;
revoke all on function public.exam_start(uuid) from public, anon;
revoke all on function public.exam_state(uuid) from public, anon;
revoke all on function public.exam_answer(uuid, int, jsonb) from public, anon;
revoke all on function public.exam_leave(uuid) from public, anon;
revoke all on function public.exam_finish(uuid) from public, anon;
revoke all on function public.exam_results(uuid) from public, anon;
grant execute on function public.bank_import_games(uuid) to authenticated;
grant execute on function public.exams_for_student(uuid) to authenticated;
grant execute on function public.exam_start(uuid) to authenticated;
grant execute on function public.exam_state(uuid) to authenticated;
grant execute on function public.exam_answer(uuid, int, jsonb) to authenticated;
grant execute on function public.exam_leave(uuid) to authenticated;
grant execute on function public.exam_finish(uuid) to authenticated;
grant execute on function public.exam_results(uuid) to authenticated;
