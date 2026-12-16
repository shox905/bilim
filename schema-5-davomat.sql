-- =====================================================================
-- Bilim — 5-qism: davomat, jurnal va hisobot
-- schema-4-imtihon.sql dan keyin Supabase > SQL Editor'da ishga tushiring.
-- Qayta ishga tushirish xavfsiz.
-- =====================================================================

-- Yakuniy reyting og'irliklari (jami 100 bo'lishi shart emas: hisobda nisbat olinadi)
alter table public.courses add column if not exists grading jsonb not null
  default '{"attendance": 10, "games": 40, "exams": 50}'::jsonb;

-- ---------------------------------------------------------------------
-- Mashg'ulotlar va davomat
-- ---------------------------------------------------------------------
create table if not exists public.course_sessions (
  id            uuid primary key default gen_random_uuid(),
  course_id     uuid not null references public.courses(id) on delete cascade,
  held_on       date not null,
  week_no       int,
  kind          text not null default 'lecture' check (kind in ('lecture', 'seminar', 'other')),
  topic         text not null default '',
  check_code    text,
  code_expires  timestamptz,
  created_at    timestamptz not null default now()
);
create index if not exists course_sessions_course_idx on public.course_sessions(course_id, held_on);

create table if not exists public.attendance (
  session_id  uuid not null references public.course_sessions(id) on delete cascade,
  user_id     uuid not null references auth.users(id) on delete cascade,
  status      text not null check (status in ('present', 'late', 'absent', 'excused')),
  source      text not null default 'teacher' check (source in ('teacher', 'code', 'game')),
  updated_at  timestamptz not null default now(),
  primary key (session_id, user_id)
);

-- Kodni taxmin qilib topishga urinishlarni cheklash
create table if not exists public.attendance_tries (
  user_id    uuid not null references auth.users(id) on delete cascade,
  course_id  uuid not null references public.courses(id) on delete cascade,
  tries      int not null default 0,
  first_at   timestamptz not null default now(),
  primary key (user_id, course_id)
);

alter table public.course_sessions enable row level security;
alter table public.attendance enable row level security;
alter table public.attendance_tries enable row level security;

-- Faqat kurs egasi (o'qituvchi) to'g'ridan-to'g'ri o'qiydi va yozadi; talabalar — funksiyalar orqali
drop policy if exists sessions_owner_all on public.course_sessions;
create policy sessions_owner_all on public.course_sessions for all
  using (exists (select 1 from public.courses c where c.id = course_id and c.owner = auth.uid()))
  with check (exists (select 1 from public.courses c where c.id = course_id and c.owner = auth.uid()));

drop policy if exists attendance_owner_all on public.attendance;
create policy attendance_owner_all on public.attendance for all
  using (exists (select 1 from public.course_sessions s join public.courses c on c.id = s.course_id
                  where s.id = session_id and c.owner = auth.uid()))
  with check (exists (select 1 from public.course_sessions s join public.courses c on c.id = s.course_id
                       where s.id = session_id and c.owner = auth.uid())
              and exists (select 1 from public.course_sessions s join public.course_members m on m.course_id = s.course_id
                           where s.id = session_id and m.user_id = attendance.user_id));

-- O'qituvchi: 4 xonali kodni ekranga chiqarish (n daqiqa amal qiladi)
create or replace function public.attendance_start_code(p_session uuid, p_minutes int default 5)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_code text := lpad((floor(random() * 10000))::int::text, 4, '0');
  v_exp  timestamptz := now() + make_interval(mins => least(greatest(coalesce(p_minutes, 5), 1), 30));
begin
  update course_sessions s set check_code = v_code, code_expires = v_exp
   where s.id = p_session and exists (select 1 from courses c where c.id = s.course_id and c.owner = auth.uid());
  if not found then raise exception 'not_allowed'; end if;
  return jsonb_build_object('code', v_code, 'expires_at', v_exp, 'now', now());
end $$;

-- Talaba: hozir kod bilan belgilash ochiqmi (kodning o'zi qaytarilmaydi)
create or replace function public.attendance_active(p_course uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  s course_sessions;
begin
  if not is_course_member(p_course) then raise exception 'not_member'; end if;
  select * into s from course_sessions
   where course_id = p_course and check_code is not null and code_expires > now()
   order by code_expires desc limit 1;
  if not found then return null; end if;
  return jsonb_build_object('session_id', s.id, 'expires_at', s.code_expires, 'now', now(),
    'marked', exists (select 1 from attendance a where a.session_id = s.id and a.user_id = auth.uid()
                        and a.status in ('present', 'late')));
end $$;

-- Talaba: ekrandagi kodni kiritib o'zini "keldi" deb belgilaydi.
-- Noto'g'ri kod xato (exception) emas, javob sifatida qaytadi — aks holda urinishlar hisobi ham bekor bo'lib ketadi.
create or replace function public.attendance_checkin(p_course uuid, p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  s course_sessions;
  t attendance_tries;
  v_status text;
begin
  if not is_course_member(p_course) then raise exception 'not_member'; end if;
  select * into t from attendance_tries where user_id = auth.uid() and course_id = p_course for update;
  if found and t.first_at > now() - interval '10 minutes' and t.tries >= 5 then
    return jsonb_build_object('error', 'too_many_tries');
  end if;
  select * into s from course_sessions
   where course_id = p_course and check_code = trim(coalesce(p_code, '')) and code_expires > now()
   order by code_expires desc limit 1;
  if not found then
    insert into attendance_tries (user_id, course_id, tries, first_at) values (auth.uid(), p_course, 1, now())
    on conflict (user_id, course_id) do update
      set tries = case when attendance_tries.first_at > now() - interval '10 minutes' then attendance_tries.tries + 1 else 1 end,
          first_at = case when attendance_tries.first_at > now() - interval '10 minutes' then attendance_tries.first_at else now() end;
    return jsonb_build_object('error', 'bad_code');
  end if;
  insert into attendance (session_id, user_id, status, source)
  values (s.id, auth.uid(), 'present', 'code')
  on conflict (session_id, user_id) do update
    set status = case when attendance.status in ('present', 'late') then attendance.status else 'present' end,
        source = case when attendance.status in ('present', 'late') then attendance.source else 'code' end,
        updated_at = now()
  returning status into v_status;
  delete from attendance_tries where user_id = auth.uid() and course_id = p_course;
  return jsonb_build_object('status', v_status, 'held_on', s.held_on, 'topic', s.topic);
end $$;

-- O'qituvchi: shu kuni kurs o'yinida (darsda) qatnashganlarni "keldi" deb belgilash.
-- O'qituvchi qo'ygan belgilarga tegmaydi.
create or replace function public.attendance_from_games(p_session uuid)
returns int language plpgsql security definer set search_path = public as $$
declare
  s course_sessions;
  n int;
begin
  select * into s from course_sessions cs
   where cs.id = p_session and exists (select 1 from courses c where c.id = cs.course_id and c.owner = auth.uid());
  if not found then raise exception 'not_allowed'; end if;
  insert into attendance (session_id, user_id, status, source)
  select distinct s.id, p.user_id, 'present', 'game'
    from players p
    join games g on g.id = p.game_id
    join course_members m on m.course_id = s.course_id and m.user_id = p.user_id
   where g.course_id = s.course_id and p.mode = 'live' and p.user_id is not null
     and (p.started_at at time zone 'Asia/Tashkent')::date = s.held_on
  on conflict (session_id, user_id) do nothing;
  get diagnostics n = row_count;
  return n;
end $$;

-- ---------------------------------------------------------------------
-- Jurnal: har bir talaba bo'yicha davomat, o'yinlar, imtihonlar, XP va yakuniy reyting
-- ---------------------------------------------------------------------
create or replace function public.journal_rows(p_course uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  with c as (select grading from courses where id = p_course),
  g as (select id, greatest(jsonb_array_length(questions), 1) as n from games
         where course_id = p_course and published_at is not null),
  gbest as (
    select p.user_id, p.game_id, max(round(100.0 * p.correct / g.n))::int as pct
      from players p join g on g.id = p.game_id
     where p.mode = 'live' and p.user_id is not null
     group by p.user_id, p.game_id),
  ex as (select id from exams where course_id = p_course and status <> 'draft'),
  ebest as (
    select a.user_id, a.exam_id, max(a.pct) as pct
      from exam_attempts a join ex on ex.id = a.exam_id
     where a.finished_at is not null
     group by a.user_id, a.exam_id),
  ses as (select id from course_sessions where course_id = p_course),
  xp as (select * from course_xp(p_course, '-infinity'::timestamptz)),
  base as (
    select m.user_id, m.full_name, m.group_name,
      (select count(*) from ses) as s_total,
      (select count(*) from attendance a join ses on ses.id = a.session_id
        where a.user_id = m.user_id and a.status in ('present', 'late')) as s_present,
      (select count(*) from attendance a join ses on ses.id = a.session_id
        where a.user_id = m.user_id and a.status = 'late') as s_late,
      (select count(*) from attendance a join ses on ses.id = a.session_id
        where a.user_id = m.user_id and a.status = 'excused') as s_excused,
      (select coalesce(jsonb_object_agg(gb.game_id, gb.pct), '{}'::jsonb) from gbest gb where gb.user_id = m.user_id) as games,
      (select coalesce(jsonb_object_agg(eb.exam_id, eb.pct), '{}'::jsonb) from ebest eb where eb.user_id = m.user_id) as exams,
      (select case when count(*) = 0 then null
                   else round(coalesce((select sum(gb.pct) from gbest gb where gb.user_id = m.user_id), 0)::numeric / count(*))::int end
         from g) as games_pct,
      (select case when count(*) = 0 then null
                   else round(coalesce((select sum(eb.pct) from ebest eb where eb.user_id = m.user_id), 0)::numeric / count(*))::int end
         from ex) as exams_pct,
      coalesce((select xp.xp from xp where xp.user_id = m.user_id), 0) as xp
    from course_members m where m.course_id = p_course),
  scored as (
    select b.*,
      case when b.s_total - b.s_excused > 0 then round(100.0 * b.s_present / (b.s_total - b.s_excused))::int end as att_pct
    from base b)
  select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', s.user_id, 'full_name', s.full_name, 'group_name', s.group_name,
      'att', jsonb_build_object('total', s.s_total, 'present', s.s_present, 'late', s.s_late, 'excused', s.s_excused),
      'att_pct', s.att_pct, 'games', s.games, 'games_pct', s.games_pct, 'exams', s.exams, 'exams_pct', s.exams_pct,
      'xp', s.xp,
      'final', (
        select case when den > 0 then round(num / den)::int end
          from (select
                  coalesce(case when s.att_pct is not null then (c.grading->>'attendance')::numeric * s.att_pct end, 0)
                + coalesce(case when s.games_pct is not null then (c.grading->>'games')::numeric * s.games_pct end, 0)
                + coalesce(case when s.exams_pct is not null then (c.grading->>'exams')::numeric * s.exams_pct end, 0) as num,
                  case when s.att_pct is not null then coalesce((c.grading->>'attendance')::numeric, 0) else 0 end
                + case when s.games_pct is not null then coalesce((c.grading->>'games')::numeric, 0) else 0 end
                + case when s.exams_pct is not null then coalesce((c.grading->>'exams')::numeric, 0) else 0 end as den
                  from c) w)
    ) order by s.full_name), '[]'::jsonb)
  from scored s
$$;

-- O'qituvchi: kurs jurnali
create or replace function public.course_journal(p_course uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r record;
begin
  if not is_course_owner(p_course) then raise exception 'not_allowed'; end if;
  for r in select id from exams where course_id = p_course and status <> 'draft' loop
    perform exam_finalize_expired(r.id, null);
  end loop;
  return jsonb_build_object(
    'grading', (select grading from courses where id = p_course),
    'sessions', (select count(*) from course_sessions where course_id = p_course),
    'games', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'title', title, 'week_no', week_no, 'kind', kind)
                                        order by week_no, kind, created_at)
                         from games where course_id = p_course and published_at is not null), '[]'::jsonb),
    'exams', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'title', title) order by created_at)
                         from exams where course_id = p_course and status <> 'draft'), '[]'::jsonb),
    'rows', journal_rows(p_course)
  );
end $$;

-- Talaba: o'z ko'rsatkichlari (jurnaldagi o'z qatori)
create or replace function public.my_course_summary(p_course uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not is_course_member(p_course) then raise exception 'not_member'; end if;
  return jsonb_build_object(
    'grading', (select grading from courses where id = p_course),
    'games_n', (select count(*) from games where course_id = p_course and published_at is not null),
    'exams_n', (select count(*) from exams where course_id = p_course and status <> 'draft'),
    'me', (select x from jsonb_array_elements(journal_rows(p_course)) x where x->>'user_id' = auth.uid()::text)
  );
end $$;

-- ---------------------------------------------------------------------
-- Ruxsatlar
-- ---------------------------------------------------------------------
grant select, insert, update, delete on public.course_sessions to authenticated;
grant select, insert, update, delete on public.attendance to authenticated;
revoke all on public.course_sessions, public.attendance, public.attendance_tries from anon;

revoke all on function public.journal_rows(uuid) from public, anon, authenticated;
revoke all on function public.attendance_start_code(uuid, int) from public, anon;
revoke all on function public.attendance_active(uuid) from public, anon;
revoke all on function public.attendance_checkin(uuid, text) from public, anon;
revoke all on function public.attendance_from_games(uuid) from public, anon;
revoke all on function public.course_journal(uuid) from public, anon;
revoke all on function public.my_course_summary(uuid) from public, anon;
grant execute on function public.attendance_start_code(uuid, int) to authenticated;
grant execute on function public.attendance_active(uuid) to authenticated;
grant execute on function public.attendance_checkin(uuid, text) to authenticated;
grant execute on function public.attendance_from_games(uuid) to authenticated;
grant execute on function public.course_journal(uuid) to authenticated;
grant execute on function public.my_course_summary(uuid) to authenticated;
