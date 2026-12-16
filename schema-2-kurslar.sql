-- =====================================================================
-- Bilim — 2-qism: "Alohida dars" (kurslar, haftalik mavzular, talabalar)
-- schema.sql dan keyin Supabase > SQL Editor'da bir marta ishga tushiring.
-- Qayta ishga tushirish xavfsiz.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Jadvallar
-- ---------------------------------------------------------------------

-- Kurs (fan): o'qituvchiga tegishli
create table if not exists public.courses (
  id                 uuid primary key default gen_random_uuid(),
  owner              uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title              text not null default '',
  faculty            text not null default '',
  semester           int,
  weeks              int not null default 15 check (weeks between 1 and 30),
  lectures_per_week  int not null default 1 check (lectures_per_week between 0 and 4),
  seminars_per_week  int not null default 1 check (seminars_per_week between 0 and 4),
  lang               text not null default 'uz',
  join_code          text unique,
  syllabus           text not null default '',
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create index if not exists courses_owner_idx on public.courses(owner);

-- Kursning haftalari: mavzu, ma'ruza va seminar mavzulari, ma'ruza matni
create table if not exists public.course_weeks (
  id         uuid primary key default gen_random_uuid(),
  course_id  uuid not null references public.courses(id) on delete cascade,
  week_no    int not null,
  topic      text not null default '',
  lectures   jsonb not null default '[]'::jsonb,
  seminars   jsonb not null default '[]'::jsonb,
  material   text not null default '',
  unique (course_id, week_no)
);

-- Kursga qo'shilgan talabalar
create table if not exists public.course_members (
  course_id   uuid not null references public.courses(id) on delete cascade,
  user_id     uuid not null references auth.users(id) on delete cascade,
  full_name   text not null check (char_length(full_name) between 1 and 80),
  group_name  text not null default '',
  joined_at   timestamptz not null default now(),
  primary key (course_id, user_id)
);
create index if not exists course_members_user_idx on public.course_members(user_id);

-- O'yinni kurs haftasiga bog'lash va o'yinchini talaba akkauntiga bog'lash
alter table public.games add column if not exists course_id uuid;
alter table public.games add column if not exists week_no int;
alter table public.games add column if not exists kind text;
do $$ begin
  alter table public.games add constraint games_course_fk
    foreign key (course_id) references public.courses(id) on delete set null;
exception when duplicate_object then null;
end $$;
create index if not exists games_course_idx on public.games(course_id);

alter table public.players add column if not exists user_id uuid;
do $$ begin
  alter table public.players add constraint players_user_fk
    foreign key (user_id) references auth.users(id) on delete set null;
exception when duplicate_object then null;
end $$;
create index if not exists players_user_idx on public.players(user_id);

-- ---------------------------------------------------------------------
-- Kurs kodi (talabalar shu kod bilan qo'shiladi)
-- ---------------------------------------------------------------------
create or replace function public.gen_join_code()
returns text language plpgsql as $$
declare
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code text;
begin
  loop
    code := '';
    for i in 1..6 loop
      code := code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from public.courses where join_code = code);
  end loop;
  return code;
end $$;

create or replace function public.courses_set_code()
returns trigger language plpgsql as $$
begin
  if new.join_code is null then
    new.join_code := public.gen_join_code();
  end if;
  return new;
end $$;

drop trigger if exists courses_set_code on public.courses;
create trigger courses_set_code before insert on public.courses
  for each row execute function public.courses_set_code();

-- ---------------------------------------------------------------------
-- Xavfsizlik
-- ---------------------------------------------------------------------
alter table public.courses        enable row level security;
alter table public.course_weeks   enable row level security;
alter table public.course_members enable row level security;

drop policy if exists courses_owner_all on public.courses;
create policy courses_owner_all on public.courses
  for all to authenticated
  using (owner = auth.uid())
  with check (owner = auth.uid());

drop policy if exists course_weeks_owner_all on public.course_weeks;
create policy course_weeks_owner_all on public.course_weeks
  for all to authenticated
  using (exists (select 1 from public.courses c where c.id = course_id and c.owner = auth.uid()))
  with check (exists (select 1 from public.courses c where c.id = course_id and c.owner = auth.uid()));

drop policy if exists course_members_owner_select on public.course_members;
create policy course_members_owner_select on public.course_members
  for select to authenticated
  using (exists (select 1 from public.courses c where c.id = course_id and c.owner = auth.uid()));

drop policy if exists course_members_owner_delete on public.course_members;
create policy course_members_owner_delete on public.course_members
  for delete to authenticated
  using (exists (select 1 from public.courses c where c.id = course_id and c.owner = auth.uid()));

drop policy if exists course_members_self_select on public.course_members;
create policy course_members_self_select on public.course_members
  for select to authenticated
  using (user_id = auth.uid());

-- O'qituvchi o'z kursidagi o'yinlarda o'ynagan talabalarni ko'radi (mavjud qoidalar yetarli).

-- ---------------------------------------------------------------------
-- O'yinga qo'shilish: endi tizimga kirgan talaba akkaunti ham yoziladi
-- ---------------------------------------------------------------------
create or replace function public.join_game(p_pin text, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_game games;
  v_name text := left(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'), 40);
  v_player players;
begin
  if v_name = '' then raise exception 'name_required'; end if;
  select * into v_game from games where pin = trim(p_pin) and status = 'active';
  if not found then raise exception 'game_not_found'; end if;
  insert into players (game_id, name, user_id) values (v_game.id, v_name, auth.uid()) returning * into v_player;
  -- Kurs o'yinida qatnashgan talaba kursga avtomatik qo'shiladi
  if v_game.course_id is not null and auth.uid() is not null
     and not exists (select 1 from courses c where c.id = v_game.course_id and c.owner = auth.uid()) then
    insert into course_members (course_id, user_id, full_name)
    values (v_game.course_id, auth.uid(), v_name)
    on conflict (course_id, user_id) do nothing;
  end if;
  return jsonb_build_object('player_id', v_player.id, 'token', v_player.token);
end $$;

-- O'qituvchining "O'yinlarim" ro'yxati: kurs o'yinlari kurs ichida turadi
create or replace function public.my_games()
returns table (
  id uuid, title text, description text, lang text, status text, pin text,
  question_count int, attempts int, playing_now int,
  created_at timestamptz, updated_at timestamptz
) language sql stable security definer set search_path = public as $$
  select g.id, g.title, g.description, g.lang, g.status, g.pin,
         jsonb_array_length(g.questions)::int,
         (select count(*) from players p where p.game_id = g.id)::int,
         (select count(*) from players p
           where p.game_id = g.id and p.finished_at is null
             and p.last_seen > now() - interval '3 minutes')::int,
         g.created_at, g.updated_at
    from games g
   where g.owner = auth.uid() and g.course_id is null
   order by g.updated_at desc
$$;

-- ---------------------------------------------------------------------
-- Kurs funksiyalari
-- ---------------------------------------------------------------------

-- O'qituvchining kurslari: haftalar, o'yinlar va talabalar soni bilan
create or replace function public.my_courses()
returns table (
  id uuid, title text, faculty text, semester int, weeks int, lang text, join_code text,
  students int, games int, ready_weeks int, created_at timestamptz
) language sql stable security definer set search_path = public as $$
  select c.id, c.title, c.faculty, c.semester, c.weeks, c.lang, c.join_code,
         (select count(*) from course_members m where m.course_id = c.id)::int,
         (select count(*) from games g where g.course_id = c.id)::int,
         (select count(distinct g.week_no) from games g where g.course_id = c.id)::int,
         c.created_at
    from courses c
   where c.owner = auth.uid()
   order by c.created_at desc
$$;

-- Talaba kurs kodi bilan qo'shiladi
create or replace function public.join_course(p_code text, p_name text, p_group text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_course courses;
  v_name text := left(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'), 80);
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  if v_name = '' then raise exception 'name_required'; end if;
  select * into v_course from courses where join_code = upper(trim(p_code));
  if not found then raise exception 'course_not_found'; end if;
  insert into course_members (course_id, user_id, full_name, group_name)
  values (v_course.id, auth.uid(), v_name, left(trim(coalesce(p_group, '')), 40))
  on conflict (course_id, user_id) do update
    set full_name = excluded.full_name, group_name = excluded.group_name;
  return jsonb_build_object('course_id', v_course.id, 'title', v_course.title);
end $$;

-- Kod bo'yicha kurs nomi (qo'shilishdan oldin ko'rsatish uchun)
create or replace function public.course_by_code(p_code text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('title', c.title, 'faculty', c.faculty, 'weeks', c.weeks)
    from courses c where c.join_code = upper(trim(p_code))
$$;

-- Talabaning kurslari
create or replace function public.student_courses()
returns table (id uuid, title text, faculty text, weeks int, full_name text, joined_at timestamptz)
language sql stable security definer set search_path = public as $$
  select c.id, c.title, c.faculty, c.weeks, m.full_name, m.joined_at
    from course_members m join courses c on c.id = m.course_id
   where m.user_id = auth.uid()
   order by m.joined_at desc
$$;

-- Talaba uchun kurs sahifasi: haftalar, o'yinlar (javobsiz) va o'z natijalari
create or replace function public.course_for_student(p_course uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  v_course courses;
  v_member course_members;
begin
  select * into v_member from course_members where course_id = p_course and user_id = auth.uid();
  if not found then raise exception 'not_member'; end if;
  select * into v_course from courses where id = p_course;
  return jsonb_build_object(
    'course', jsonb_build_object('id', v_course.id, 'title', v_course.title, 'faculty', v_course.faculty,
                                 'weeks', v_course.weeks, 'lang', v_course.lang),
    'me', jsonb_build_object('full_name', v_member.full_name, 'group_name', v_member.group_name),
    'weeks', coalesce((select jsonb_agg(jsonb_build_object('week_no', w.week_no, 'topic', w.topic,
                                 'lectures', w.lectures, 'seminars', w.seminars) order by w.week_no)
                         from course_weeks w where w.course_id = p_course), '[]'::jsonb),
    'games', coalesce((select jsonb_agg(jsonb_build_object(
                          'id', g.id, 'title', g.title, 'week_no', g.week_no, 'kind', g.kind,
                          'status', g.status, 'pin', case when g.status = 'active' then g.pin end,
                          'count', jsonb_array_length(g.questions),
                          'best', (select max(p.score) from players p where p.game_id = g.id and p.user_id = auth.uid()),
                          'best_correct', (select max(p.correct) from players p where p.game_id = g.id and p.user_id = auth.uid())
                        ) order by g.week_no, g.kind, g.created_at)
                        from games g where g.course_id = p_course and g.status <> 'draft'), '[]'::jsonb)
  );
end $$;

-- O'qituvchi uchun kurs natijalari: har bir talaba bo'yicha (har o'yindagi eng yaxshi urinish)
create or replace function public.course_results(p_course uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from courses where id = p_course and owner = auth.uid()) then
    raise exception 'not_allowed';
  end if;
  return jsonb_build_object(
    'games', (select count(*) from games where course_id = p_course and status <> 'draft'),
    'students', coalesce((
      with cg as (
        select id, jsonb_array_length(questions) as n from games
         where course_id = p_course and status <> 'draft'
      ), best as (
        select p.user_id, p.game_id, max(p.score) as score,
               max(100.0 * p.correct / nullif(cg.n, 0)) as pct, max(p.last_seen) as last_seen
          from players p join cg on cg.id = p.game_id
         where p.user_id is not null
         group by p.user_id, p.game_id
      ), t as (
        select m.user_id, m.full_name, m.group_name, m.joined_at,
               count(b.game_id)::int as games_played,
               coalesce(sum(b.score), 0)::int as total_score,
               coalesce(round(avg(b.pct)), 0)::int as avg_pct,
               max(b.last_seen) as last_active
          from course_members m left join best b on b.user_id = m.user_id
         where m.course_id = p_course
         group by m.user_id, m.full_name, m.group_name, m.joined_at
      )
      select jsonb_agg(row_to_json(t) order by t.total_score desc, t.full_name) from t), '[]'::jsonb)
  );
end $$;

-- Yangi kurs kodi (eskisi ishlamay qoladi)
create or replace function public.new_join_code(p_course uuid)
returns text language plpgsql security definer set search_path = public as $$
declare v_code text;
begin
  if not exists (select 1 from courses where id = p_course and owner = auth.uid()) then
    raise exception 'not_allowed';
  end if;
  v_code := gen_join_code();
  update courses set join_code = v_code, updated_at = now() where id = p_course;
  return v_code;
end $$;

-- ---------------------------------------------------------------------
-- Ruxsatlar
-- ---------------------------------------------------------------------
grant select, insert, update, delete on public.courses to authenticated;
grant select, insert, update, delete on public.course_weeks to authenticated;
grant select, delete on public.course_members to authenticated;

revoke all on function public.my_courses() from public, anon;
revoke all on function public.join_course(text, text, text) from public, anon;
revoke all on function public.student_courses() from public, anon;
revoke all on function public.course_for_student(uuid) from public, anon;
revoke all on function public.course_results(uuid) from public, anon;
revoke all on function public.new_join_code(uuid) from public, anon;
grant execute on function public.my_courses() to authenticated;
grant execute on function public.join_course(text, text, text) to authenticated;
grant execute on function public.student_courses() to authenticated;
grant execute on function public.course_for_student(uuid) to authenticated;
grant execute on function public.course_results(uuid) to authenticated;
grant execute on function public.new_join_code(uuid) to authenticated;
grant execute on function public.course_by_code(text) to anon, authenticated;
