-- =====================================================================
-- Bilim — 3-qism: uyda o'ynash, kartochkalar, XP va haftalik top-10
-- schema-2-kurslar.sql dan keyin Supabase > SQL Editor'da ishga tushiring.
-- Qayta ishga tushirish xavfsiz.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Jadvallar va ustunlar
-- ---------------------------------------------------------------------

-- Urinish turi: darsdagi jonli o'yin yoki uyda mashq
alter table public.players add column if not exists mode text not null default 'live';
do $$ begin
  alter table public.players add constraint players_mode_chk check (mode in ('live', 'home'));
exception when duplicate_object then null;
end $$;

-- Haftaning kartochkalari: [{"id": "k8f2...", "front": "...", "back": "..."}]
-- id — kartochkaning doimiy kaliti: tartib o'zgarsa ham talabaning tarixi saqlanadi
alter table public.course_weeks add column if not exists flashcards jsonb not null default '[]'::jsonb;

-- Talabaning har bir kartochka bo'yicha holati (Leitner qutilari: 0..5)
create table if not exists public.card_progress (
  user_id     uuid not null references auth.users(id) on delete cascade,
  course_id   uuid not null references public.courses(id) on delete cascade,
  week_no     int not null,
  card_id     text not null,
  box         int not null default 0,
  due         date not null default current_date,
  reviews     int not null default 0,
  updated_at  timestamptz not null default now(),
  primary key (user_id, course_id, week_no, card_id)
);

-- Kunlik takrorlash jurnali (XP uchun: bir kartochka kuniga bir marta)
create table if not exists public.card_reviews (
  user_id    uuid not null references auth.users(id) on delete cascade,
  course_id  uuid not null references public.courses(id) on delete cascade,
  week_no    int not null,
  card_id    text not null,
  day        date not null,
  primary key (user_id, course_id, week_no, card_id, day)
);

-- Bu jadvallarga faqat funksiyalar orqali kiriladi
alter table public.card_progress enable row level security;
alter table public.card_reviews  enable row level security;

-- ---------------------------------------------------------------------
-- Yordamchi: bugungi sana va hafta boshi (Toshkent vaqti)
-- ---------------------------------------------------------------------
create or replace function public.tk_today()
returns date language sql stable as $$
  select (now() at time zone 'Asia/Tashkent')::date
$$;

create or replace function public.tk_week_start()
returns timestamptz language sql stable as $$
  select date_trunc('week', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent'
$$;

create or replace function public.is_course_member(p_course uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from course_members where course_id = p_course and user_id = auth.uid())
$$;

create or replace function public.is_course_owner(p_course uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from courses where id = p_course and owner = auth.uid())
$$;

-- ---------------------------------------------------------------------
-- O'yin funksiyalari: uyda o'ynash rejimi bilan
-- ---------------------------------------------------------------------

-- O'quvchi holati: "mode" qo'shildi
create or replace function public.player_state(p_player uuid, p_token uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_player players;
  v_game   games;
begin
  select * into v_player from players where id = p_player and token = p_token;
  if not found then raise exception 'bad_player'; end if;
  select * into v_game from games where id = v_player.game_id;
  update players set last_seen = now() where id = p_player;
  return jsonb_build_object(
    'name', v_player.name,
    'mode', v_player.mode,
    'score', v_player.score,
    'correct', v_player.correct,
    'finished', v_player.finished_at is not null,
    'game', jsonb_build_object('title', v_game.title, 'status', v_game.status, 'lang', v_game.lang,
                               'course_id', v_game.course_id),
    'questions', strip_questions(v_game.questions),
    'answered', coalesce((
      select jsonb_agg(jsonb_build_object('q', a.q_index, 'correct', a.is_correct, 'points', a.points) order by a.q_index)
        from answers a where a.player_id = p_player), '[]'::jsonb)
  );
end $$;

-- Javobni qabul qilish: uyda o'ynashda o'yin yopiq bo'lsa ham mumkin (darsda bir marta o'tkazilgan bo'lsa)
create or replace function public.submit_answer(
  p_player uuid, p_token uuid, p_index int, p_response jsonb, p_time_ms int
) returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_player players;
  v_game   games;
  q        jsonb;
  ok       boolean := false;
  pts      int := 0;
  v_total  int;
  v_time   int := least(greatest(coalesce(p_time_ms, 30000), 0), 600000);
  v_resp   text;
begin
  select * into v_player from players where id = p_player and token = p_token for update;
  if not found then raise exception 'bad_player'; end if;
  select * into v_game from games where id = v_player.game_id;
  if v_player.mode = 'home' then
    if v_game.published_at is null then raise exception 'game_closed'; end if;
  elsif v_game.status <> 'active' then
    raise exception 'game_closed';
  end if;

  v_total := jsonb_array_length(v_game.questions);
  if p_index < 0 or p_index >= v_total then raise exception 'bad_index'; end if;
  if exists (select 1 from answers where player_id = p_player and q_index = p_index) then
    raise exception 'already_answered';
  end if;

  q := v_game.questions -> p_index;
  v_resp := p_response #>> '{}';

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
  ok := coalesce(ok, false);

  if ok then
    pts := 500 + greatest(0, 500 - (v_time * 500 / 30000));
  end if;

  insert into answers (player_id, game_id, q_index, response, is_correct, points, time_ms)
  values (p_player, v_player.game_id, p_index, p_response, ok, pts, v_time);

  update players
     set score = score + pts,
         correct = correct + (case when ok then 1 else 0 end),
         answered = answered + 1,
         last_seen = now(),
         finished_at = case when answered + 1 >= v_total then now() else finished_at end
   where id = p_player
   returning * into v_player;

  return jsonb_build_object(
    'correct', ok, 'points', pts, 'score', v_player.score,
    'finished', v_player.finished_at is not null,
    'reveal', reveal_answer(q));
end $$;

-- O'yin oxiridagi reyting: faqat shu turdagi urinishlar (darsdagi yoki uydagi).
-- Uyda har kim bir necha marta o'ynashi mumkin, shuning uchun har bir talabaning eng yaxshi urinishi olinadi.
create or replace function public.game_leaderboard(p_player uuid, p_token uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  v_player players;
  v_me text;
begin
  select * into v_player from players where id = p_player and token = p_token;
  if not found then raise exception 'bad_player'; end if;
  v_me := coalesce(v_player.user_id::text, v_player.id::text);
  return (
    with best as (
      select distinct on (coalesce(user_id::text, id::text))
             coalesce(user_id::text, id::text) as who, name, score, finished_at
        from players
       where game_id = v_player.game_id and finished_at is not null and mode = v_player.mode
       order by coalesce(user_id::text, id::text), score desc, finished_at)
    select jsonb_build_object(
      'top', coalesce((
        select jsonb_agg(jsonb_build_object('name', name, 'score', score, 'me', who = v_me) order by score desc, finished_at)
          from (select * from best order by score desc, finished_at limit 10) t), '[]'::jsonb),
      'rank', (select count(*) + 1 from best where who <> v_me and score > v_player.score),
      'total', (select count(*) from best))
  );
end $$;

-- "O'yinlarim": faqat darsdagi urinishlar sanaladi
create or replace function public.my_games()
returns table (
  id uuid, title text, description text, lang text, status text, pin text,
  question_count int, attempts int, playing_now int,
  created_at timestamptz, updated_at timestamptz
) language sql stable security definer set search_path = public as $$
  select g.id, g.title, g.description, g.lang, g.status, g.pin,
         jsonb_array_length(g.questions)::int,
         (select count(*) from players p where p.game_id = g.id and p.mode = 'live')::int,
         (select count(*) from players p
           where p.game_id = g.id and p.mode = 'live' and p.finished_at is null
             and p.last_seen > now() - interval '3 minutes')::int,
         g.created_at, g.updated_at
    from games g
   where g.owner = auth.uid() and g.course_id is null
   order by g.updated_at desc
$$;

-- Uyda o'ynashni boshlash: kurs talabasi, darsda kamida bir marta o'tkazilgan o'yin
create or replace function public.home_start(p_game uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_game   games;
  v_member course_members;
  v_player players;
begin
  if auth.uid() is null then raise exception 'login_required'; end if;
  select * into v_game from games where id = p_game;
  if not found or v_game.course_id is null or v_game.published_at is null then
    raise exception 'game_not_found';
  end if;
  select * into v_member from course_members where course_id = v_game.course_id and user_id = auth.uid();
  if not found then raise exception 'not_member'; end if;
  insert into players (game_id, name, user_id, mode)
  values (p_game, left(v_member.full_name, 40), auth.uid(), 'home')
  returning * into v_player;
  return jsonb_build_object('player_id', v_player.id, 'token', v_player.token, 'course_id', v_game.course_id);
end $$;

-- ---------------------------------------------------------------------
-- XP: darsdagi o'yin — to'g'ri javob uchun 10, uyda — 5 (o'yin uchun kuniga bir marta),
-- kartochka takrorlash — 2 (kartochka uchun kuniga bir marta)
-- ---------------------------------------------------------------------
create or replace function public.course_xp(p_course uuid, p_since timestamptz)
returns table (user_id uuid, xp int) language sql stable security definer set search_path = public as $$
  with cg as (select id from games where course_id = p_course),
  live as (
    select p.user_id, p.game_id, max(p.correct) as c
      from players p join cg on cg.id = p.game_id
     where p.user_id is not null and p.mode = 'live' and p.started_at >= p_since
     group by p.user_id, p.game_id),
  home as (
    select p.user_id, p.game_id, (p.started_at at time zone 'Asia/Tashkent')::date as d, max(p.correct) as c
      from players p join cg on cg.id = p.game_id
     where p.user_id is not null and p.mode = 'home' and p.started_at >= p_since
     group by p.user_id, p.game_id, (p.started_at at time zone 'Asia/Tashkent')::date),
  cards as (
    select r.user_id, count(*) as n from card_reviews r
     where r.course_id = p_course and r.day >= (p_since at time zone 'Asia/Tashkent')::date
     group by r.user_id),
  allx as (
    select l.user_id, sum(l.c) * 10 as xp from live l group by l.user_id
    union all select h.user_id, sum(h.c) * 5 from home h group by h.user_id
    union all select c.user_id, c.n * 2 from cards c)
  select a.user_id, sum(a.xp)::int from allx a group by a.user_id
$$;

-- Kursning haftalik top-10 taligi va mening o'rnim
create or replace function public.course_leaderboard(p_course uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  v_since timestamptz := tk_week_start();
begin
  if not (is_course_owner(p_course) or is_course_member(p_course)) then
    raise exception 'not_allowed';
  end if;
  return (
    with wk as (select * from course_xp(p_course, v_since)),
    total as (select * from course_xp(p_course, '-infinity'::timestamptz)),
    ranked as (
      select m.user_id, m.full_name, coalesce(wk.xp, 0) as xp,
             rank() over (order by coalesce(wk.xp, 0) desc) as rnk
        from course_members m left join wk on wk.user_id = m.user_id
       where m.course_id = p_course)
    select jsonb_build_object(
      'top', coalesce((select jsonb_agg(jsonb_build_object('name', r.full_name, 'xp', r.xp, 'me', r.user_id = auth.uid())
                                         order by r.xp desc, r.full_name)
                         from (select * from ranked where xp > 0 order by xp desc, full_name limit 10) r), '[]'::jsonb),
      'my_week_xp', (select xp from ranked where user_id = auth.uid()),
      'my_rank', (select rnk from ranked where user_id = auth.uid() and xp > 0),
      'my_total_xp', coalesce((select xp from total where user_id = auth.uid()), 0)
    ));
end $$;

-- ---------------------------------------------------------------------
-- Kartochkalar
-- ---------------------------------------------------------------------

-- Kartochkaning kaliti: id bo'lmasa, tartib raqami
create or replace function public.card_key(p_card jsonb, p_ord bigint)
returns text language sql immutable as $$
  select coalesce(nullif(p_card->>'id', ''), 'n' || (p_ord - 1)::text)
$$;

-- Hafta ochilganmi: shu haftaning kamida bitta mashg'uloti darsda o'tkazilgan
create or replace function public.week_open(p_course uuid, p_week int)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from games where course_id = p_course and week_no = p_week and published_at is not null)
$$;

-- Haftaning kartochkalari va talabaning ular bo'yicha holati
create or replace function public.cards_for_student(p_course uuid, p_week int)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not is_course_member(p_course) then raise exception 'not_member'; end if;
  if not week_open(p_course, p_week) then return '[]'::jsonb; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'week_no', w.week_no, 'id', card_key(c.card, c.ord), 'front', c.card->>'front', 'back', c.card->>'back',
             'box', coalesce(cp.box, 0), 'due', coalesce(cp.due, tk_today())) order by c.ord)
      from course_weeks w
      cross join lateral jsonb_array_elements(w.flashcards) with ordinality as c(card, ord)
      left join card_progress cp on cp.user_id = auth.uid() and cp.course_id = w.course_id
            and cp.week_no = w.week_no and cp.card_id = card_key(c.card, c.ord)
     where w.course_id = p_course and w.week_no = p_week), '[]'::jsonb);
end $$;

-- Bugun takrorlanadigan kartochkalar (ochilgan haftalardan, eng ko'pi 40 ta)
create or replace function public.cards_due(p_course uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not is_course_member(p_course) then raise exception 'not_member'; end if;
  return coalesce((
    select jsonb_agg(x order by (x->>'box')::int, (x->>'week_no')::int, (x->>'ord')::int)
      from (
        select jsonb_build_object(
                 'week_no', w.week_no, 'id', card_key(c.card, c.ord), 'ord', c.ord,
                 'front', c.card->>'front', 'back', c.card->>'back', 'box', coalesce(cp.box, 0)) as x
          from course_weeks w
          cross join lateral jsonb_array_elements(w.flashcards) with ordinality as c(card, ord)
          left join card_progress cp on cp.user_id = auth.uid() and cp.course_id = w.course_id
                and cp.week_no = w.week_no and cp.card_id = card_key(c.card, c.ord)
         where w.course_id = p_course
           and week_open(w.course_id, w.week_no)
           and coalesce(cp.due, tk_today()) <= tk_today()
         order by coalesce(cp.box, 0), w.week_no, c.ord
         limit 40) s), '[]'::jsonb);
end $$;

-- Kartochka takrorlandi: bildim -> keyingi quti, bilmadim -> boshidan
create or replace function public.card_review(p_course uuid, p_week int, p_card text, p_knew boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_box int;
  v_days int[] := array[1, 2, 4, 8, 16, 32];
begin
  if not is_course_member(p_course) then raise exception 'not_member'; end if;
  if not week_open(p_course, p_week) or not exists (
       select 1 from course_weeks w
        cross join lateral jsonb_array_elements(w.flashcards) with ordinality as c(card, ord)
        where w.course_id = p_course and w.week_no = p_week and card_key(c.card, c.ord) = p_card) then
    raise exception 'bad_index';
  end if;

  select box into v_box from card_progress
   where user_id = auth.uid() and course_id = p_course and week_no = p_week and card_id = p_card;
  v_box := case when p_knew then least(coalesce(v_box, 0) + 1, 5) else 0 end;

  insert into card_progress (user_id, course_id, week_no, card_id, box, due, reviews, updated_at)
  values (auth.uid(), p_course, p_week, p_card, v_box,
          case when p_knew then tk_today() + v_days[v_box] else tk_today() end, 1, now())
  on conflict (user_id, course_id, week_no, card_id) do update
    set box = excluded.box, due = excluded.due, reviews = card_progress.reviews + 1, updated_at = now();

  insert into card_reviews (user_id, course_id, week_no, card_id, day)
  values (auth.uid(), p_course, p_week, p_card, tk_today())
  on conflict do nothing;

  return jsonb_build_object('box', v_box);
end $$;

-- ---------------------------------------------------------------------
-- Talaba uchun kurs sahifasi: uyda o'ynash va kartochkalar bilan
-- ---------------------------------------------------------------------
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
                                 'lectures', w.lectures, 'seminars', w.seminars,
                                 'cards', case when week_open(w.course_id, w.week_no)
                                               then jsonb_array_length(w.flashcards) else 0 end) order by w.week_no)
                         from course_weeks w where w.course_id = p_course), '[]'::jsonb),
    'games', coalesce((select jsonb_agg(jsonb_build_object(
                          'id', g.id, 'title', g.title, 'week_no', g.week_no, 'kind', g.kind,
                          'status', g.status, 'pin', case when g.status = 'active' then g.pin end,
                          'count', jsonb_array_length(g.questions),
                          'best', (select max(p.score) from players p
                                    where p.game_id = g.id and p.user_id = auth.uid() and p.mode = 'live'),
                          'home_best', (select max(p.correct) from players p
                                         where p.game_id = g.id and p.user_id = auth.uid() and p.mode = 'home'
                                           and p.finished_at is not null)
                        ) order by g.week_no, g.kind, g.created_at)
                        from games g where g.course_id = p_course and g.published_at is not null), '[]'::jsonb),
    'due', (select count(*) from jsonb_array_elements(cards_due(p_course)))
  );
end $$;

-- O'qituvchi uchun kurs natijalari: darsdagi urinishlar + XP
create or replace function public.course_results(p_course uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not is_course_owner(p_course) then raise exception 'not_allowed'; end if;
  return jsonb_build_object(
    'games', (select count(*) from games where course_id = p_course and published_at is not null),
    'students', coalesce((
      with cg as (
        select id, jsonb_array_length(questions) as n from games
         where course_id = p_course and published_at is not null
      ), best as (
        select p.user_id, p.game_id, max(p.score) as score,
               max(100.0 * p.correct / nullif(cg.n, 0)) as pct, max(p.last_seen) as last_seen
          from players p join cg on cg.id = p.game_id
         where p.user_id is not null and p.mode = 'live'
         group by p.user_id, p.game_id
      ), lastseen as (
        select p.user_id, max(p.last_seen) as last_seen
          from players p join cg on cg.id = p.game_id
         where p.user_id is not null group by p.user_id
      ), xp as (select * from course_xp(p_course, '-infinity'::timestamptz)),
      t as (
        select m.user_id, m.full_name, m.group_name, m.joined_at,
               count(b.game_id)::int as games_played,
               coalesce(sum(b.score), 0)::int as total_score,
               coalesce(round(avg(b.pct)), 0)::int as avg_pct,
               coalesce(max(x.xp), 0)::int as xp,
               max(ls.last_seen) as last_active
          from course_members m
          left join best b on b.user_id = m.user_id
          left join xp x on x.user_id = m.user_id
          left join lastseen ls on ls.user_id = m.user_id
         where m.course_id = p_course
         group by m.user_id, m.full_name, m.group_name, m.joined_at
      )
      select jsonb_agg(row_to_json(t) order by t.xp desc, t.total_score desc, t.full_name) from t), '[]'::jsonb)
  );
end $$;

-- ---------------------------------------------------------------------
-- Ruxsatlar
-- ---------------------------------------------------------------------
revoke all on function public.course_xp(uuid, timestamptz) from public, anon, authenticated;
revoke all on function public.is_course_member(uuid) from public, anon;
revoke all on function public.is_course_owner(uuid) from public, anon;
revoke all on function public.home_start(uuid) from public, anon;
revoke all on function public.course_leaderboard(uuid) from public, anon;
revoke all on function public.cards_for_student(uuid, int) from public, anon;
revoke all on function public.cards_due(uuid) from public, anon;
revoke all on function public.card_review(uuid, int, text, boolean) from public, anon;
revoke all on function public.week_open(uuid, int) from public, anon, authenticated;
grant execute on function public.is_course_member(uuid) to authenticated;
grant execute on function public.is_course_owner(uuid) to authenticated;
grant execute on function public.home_start(uuid) to authenticated;
grant execute on function public.course_leaderboard(uuid) to authenticated;
grant execute on function public.cards_for_student(uuid, int) to authenticated;
grant execute on function public.cards_due(uuid) to authenticated;
grant execute on function public.card_review(uuid, int, text, boolean) to authenticated;
