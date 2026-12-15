-- =====================================================================
-- Bilim — Supabase ma'lumotlar bazasi sxemasi
-- Supabase > SQL Editor'da bir marta to'liq ishga tushiring.
-- Qayta ishga tushirish xavfsiz (mavjud jadvallar o'chirilmaydi).
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Jadvallar
-- ---------------------------------------------------------------------

-- O'qituvchining o'yinlari
create table if not exists public.games (
  id            uuid primary key default gen_random_uuid(),
  owner         uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title         text not null default '',
  description   text not null default '',
  lang          text not null default 'uz',
  status        text not null default 'draft' check (status in ('draft', 'active', 'closed')),
  pin           text unique,
  questions     jsonb not null default '[]'::jsonb,
  settings      jsonb not null default '{}'::jsonb,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  published_at  timestamptz
);
create index if not exists games_owner_idx on public.games(owner);

-- O'yinga qo'shilgan o'quvchi (har bir urinish alohida qator)
create table if not exists public.players (
  id           uuid primary key default gen_random_uuid(),
  game_id      uuid not null references public.games(id) on delete cascade,
  name         text not null check (char_length(name) between 1 and 40),
  token        uuid not null default gen_random_uuid(),
  score        int not null default 0,
  correct      int not null default 0,
  answered     int not null default 0,
  started_at   timestamptz not null default now(),
  finished_at  timestamptz,
  last_seen    timestamptz not null default now()
);
create index if not exists players_game_idx on public.players(game_id);

-- O'quvchi javoblari
create table if not exists public.answers (
  id          bigint generated always as identity primary key,
  player_id   uuid not null references public.players(id) on delete cascade,
  game_id     uuid not null references public.games(id) on delete cascade,
  q_index     int not null,
  response    jsonb,
  is_correct  boolean not null,
  points      int not null default 0,
  time_ms     int,
  created_at  timestamptz not null default now(),
  unique (player_id, q_index)
);
create index if not exists answers_game_idx on public.answers(game_id);

-- ---------------------------------------------------------------------
-- Xavfsizlik (Row Level Security)
-- O'qituvchi faqat o'z o'yinlarini ko'radi. O'quvchilar jadvallarga
-- to'g'ridan-to'g'ri kira olmaydi, faqat pastdagi funksiyalar orqali.
-- ---------------------------------------------------------------------

alter table public.games   enable row level security;
alter table public.players enable row level security;
alter table public.answers enable row level security;

drop policy if exists games_owner_all on public.games;
create policy games_owner_all on public.games
  for all to authenticated
  using (owner = auth.uid())
  with check (owner = auth.uid());

drop policy if exists players_owner_select on public.players;
create policy players_owner_select on public.players
  for select to authenticated
  using (exists (select 1 from public.games g where g.id = game_id and g.owner = auth.uid()));

drop policy if exists players_owner_delete on public.players;
create policy players_owner_delete on public.players
  for delete to authenticated
  using (exists (select 1 from public.games g where g.id = game_id and g.owner = auth.uid()));

drop policy if exists answers_owner_select on public.answers;
create policy answers_owner_select on public.answers
  for select to authenticated
  using (exists (select 1 from public.games g where g.id = game_id and g.owner = auth.uid()));

-- ---------------------------------------------------------------------
-- Yordamchi funksiyalar
-- ---------------------------------------------------------------------

-- Javobni solishtirish uchun matnni bir xil ko'rinishga keltiradi:
-- kichik harf, turli apostroflar (ʻ ’ ` ...) bitta ' ga, ortiqcha bo'shliq va oxirgi tinish belgilari olib tashlanadi.
create or replace function public.norm_text(t text)
returns text language sql immutable as $$
  select regexp_replace(
           regexp_replace(
             translate(lower(trim(coalesce(t, ''))), 'ʻʼ’‘`´ё', repeat(chr(39), 6) || 'е'),
             '\s+', ' ', 'g'),
           '[.!?,;:]+$', '')
$$;

-- Savollardan to'g'ri javoblarni olib tashlab, o'quvchiga beriladigan ko'rinishni qaytaradi.
create or replace function public.strip_questions(q jsonb)
returns jsonb language sql immutable as $$
  select coalesce(jsonb_agg(
    case e->>'type'
      when 'mcq' then jsonb_build_object('type', 'mcq', 'q', e->'q', 'options', e->'options')
      when 'tf' then jsonb_build_object('type', 'tf', 'q', e->'q')
      when 'fill' then jsonb_build_object('type', 'fill', 'q', e->'q')
      when 'match' then jsonb_build_object(
        'type', 'match', 'q', e->'q',
        'left',  (select jsonb_agg(p->0 order by o) from jsonb_array_elements(e->'pairs') with ordinality as x(p, o)),
        'right', (select jsonb_agg(p->1 order by p->>1) from jsonb_array_elements(e->'pairs') as y(p)))
      when 'order' then jsonb_build_object(
        'type', 'order', 'q', e->'q',
        'items', (select jsonb_agg(i order by i #>> '{}') from jsonb_array_elements(e->'items') as z(i)))
      else jsonb_build_object('type', e->>'type', 'q', e->'q')
    end order by ord), '[]'::jsonb)
  from jsonb_array_elements(q) with ordinality as t(e, ord)
$$;

-- To'g'ri javobni (o'quvchi javob bergandan keyin ko'rsatish uchun) qaytaradi.
create or replace function public.reveal_answer(e jsonb)
returns jsonb language sql immutable as $$
  select case e->>'type'
    when 'mcq'   then jsonb_build_object('answer', e->'answer', 'explain', e->'explain')
    when 'tf'    then jsonb_build_object('answer', e->'answer', 'explain', e->'explain')
    when 'fill'  then jsonb_build_object('answer', e->'answer', 'explain', e->'explain')
    when 'match' then jsonb_build_object('pairs', e->'pairs', 'explain', e->'explain')
    when 'order' then jsonb_build_object('items', e->'items', 'explain', e->'explain')
    else jsonb_build_object('explain', e->'explain')
  end
$$;

-- ---------------------------------------------------------------------
-- O'qituvchi funksiyalari (faqat tizimga kirganlar uchun)
-- ---------------------------------------------------------------------

-- O'yinni nashr qiladi va 6 xonali PIN beradi.
create or replace function public.publish_game(p_game uuid)
returns text language plpgsql security definer set search_path = public as $$
declare
  v_owner uuid;
  v_pin   text;
begin
  select owner, pin into v_owner, v_pin from games where id = p_game;
  if v_owner is null or v_owner <> auth.uid() then
    raise exception 'not_allowed';
  end if;
  if jsonb_array_length((select questions from games where id = p_game)) = 0 then
    raise exception 'no_questions';
  end if;
  if v_pin is null then
    loop
      v_pin := (100000 + floor(random() * 900000))::int::text;
      exit when not exists (select 1 from games where pin = v_pin);
    end loop;
  end if;
  update games
     set status = 'active', pin = v_pin,
         published_at = coalesce(published_at, now()), updated_at = now()
   where id = p_game;
  return v_pin;
end $$;

-- O'qituvchining o'yinlari ro'yxati: urinishlar soni va hozir o'ynayotganlar bilan.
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
   where g.owner = auth.uid()
   order by g.updated_at desc
$$;

-- ---------------------------------------------------------------------
-- O'quvchi funksiyalari (akkauntsiz, PIN va maxfiy token orqali)
-- ---------------------------------------------------------------------

-- PIN bo'yicha faol o'yin haqida qisqa ma'lumot.
create or replace function public.game_by_pin(p_pin text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
           'title', g.title, 'description', g.description, 'lang', g.lang,
           'count', jsonb_array_length(g.questions))
    from games g
   where g.pin = trim(p_pin) and g.status = 'active'
$$;

-- O'yinga qo'shilish: yangi urinish yaratadi, player_id va token qaytaradi.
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
  insert into players (game_id, name) values (v_game.id, v_name) returning * into v_player;
  return jsonb_build_object('player_id', v_player.id, 'token', v_player.token);
end $$;

-- O'quvchining holati: savollar (javobsiz), berilgan javoblar, ball.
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
    'score', v_player.score,
    'correct', v_player.correct,
    'finished', v_player.finished_at is not null,
    'game', jsonb_build_object('title', v_game.title, 'status', v_game.status, 'lang', v_game.lang),
    'questions', strip_questions(v_game.questions),
    'answered', coalesce((
      select jsonb_agg(jsonb_build_object('q', a.q_index, 'correct', a.is_correct, 'points', a.points) order by a.q_index)
        from answers a where a.player_id = p_player), '[]'::jsonb)
  );
end $$;

-- Javobni qabul qiladi, server tomonida tekshiradi va ball qo'yadi.
-- Ball: to'g'ri javob uchun 500 + tezlik uchun 0..500 (30 soniyada kamayib boradi).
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
  if v_game.status <> 'active' then raise exception 'game_closed'; end if;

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

-- O'yin oxiridagi reyting: eng yaxshi 10 ta va o'quvchining o'rni.
create or replace function public.game_leaderboard(p_player uuid, p_token uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  v_player players;
begin
  select * into v_player from players where id = p_player and token = p_token;
  if not found then raise exception 'bad_player'; end if;
  return jsonb_build_object(
    'top', coalesce((
      select jsonb_agg(jsonb_build_object('name', name, 'score', score, 'me', id = p_player) order by score desc, finished_at)
        from (select id, name, score, finished_at from players
               where game_id = v_player.game_id and finished_at is not null
               order by score desc, finished_at limit 10) t), '[]'::jsonb),
    'rank', (select count(*) + 1 from players
              where game_id = v_player.game_id and finished_at is not null and score > v_player.score),
    'total', (select count(*) from players where game_id = v_player.game_id and finished_at is not null)
  );
end $$;

-- ---------------------------------------------------------------------
-- Ruxsatlar
-- ---------------------------------------------------------------------

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.games to authenticated;
grant select, delete on public.players to authenticated;
grant select on public.answers to authenticated;

revoke all on function public.publish_game(uuid) from public, anon;
revoke all on function public.my_games() from public, anon;
grant execute on function public.publish_game(uuid) to authenticated;
grant execute on function public.my_games() to authenticated;

grant execute on function public.game_by_pin(text) to anon, authenticated;
grant execute on function public.join_game(text, text) to anon, authenticated;
grant execute on function public.player_state(uuid, uuid) to anon, authenticated;
grant execute on function public.submit_answer(uuid, uuid, int, jsonb, int) to anon, authenticated;
grant execute on function public.game_leaderboard(uuid, uuid) to anon, authenticated;
