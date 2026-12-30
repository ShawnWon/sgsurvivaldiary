-- Run this in your Supabase SQL Editor to create the game session tracking table
-- and a secure SECURITY DEFINER upsert RPC (prefixed with sg_survival_ so it safely
-- shares an existing Supabase project).
-- Tracks each run from Day 1 start through its latest status (day, stats, ending)
-- without exposing any public SELECT/UPDATE access to other players' sessions.

create table if not exists public.sg_survival_sessions (
  session_id text primary key check (char_length(session_id) between 8 and 80),
  player_name text not null check (char_length(player_name) between 1 and 40),
  character_id text not null,
  difficulty text not null check (difficulty in ('easy', 'normal', 'hard')),
  lang text not null default 'en',
  day integer not null default 1 check (day >= 1 and day <= 40),
  phase text not null default 'playing' check (phase in ('playing', 'ended')),
  ending_id text,
  early_reason text,
  is_victory boolean,
  cash integer not null default 0,
  bank_savings integer not null default 0,
  debt integer not null default 0,
  net_worth integer not null default 0,
  housing_id text not null,
  current_location text not null,
  active_job_id text,
  health integer not null default 100,
  stress integer not null default 0,
  happiness integer not null default 50,
  skills integer not null default 0,
  reputation integer not null default 0,
  achievements_count integer not null default 0,
  started_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Idempotent migration in case table was created before early_reason was added
alter table public.sg_survival_sessions
  add column if not exists early_reason text;

create index if not exists sg_survival_sessions_updated_idx
  on public.sg_survival_sessions (updated_at desc);

create index if not exists sg_survival_sessions_started_idx
  on public.sg_survival_sessions (started_at desc);

-- Keep RLS enabled with NO anon/authenticated table policies so players cannot
-- SELECT all sessions or bulk-overwrite other rows; all writes go through the RPC below.
alter table public.sg_survival_sessions enable row level security;

drop policy if exists "Allow public insert sg_survival_sessions" on public.sg_survival_sessions;
drop policy if exists "Allow public update sg_survival_sessions" on public.sg_survival_sessions;

create or replace function public.upsert_sg_survival_session(
  p_session_id text,
  p_player_name text,
  p_character_id text,
  p_difficulty text,
  p_lang text,
  p_day integer,
  p_phase text,
  p_ending_id text,
  p_early_reason text,
  p_is_victory boolean,
  p_cash integer,
  p_bank_savings integer,
  p_debt integer,
  p_net_worth integer,
  p_housing_id text,
  p_current_location text,
  p_active_job_id text,
  p_health integer,
  p_stress integer,
  p_happiness integer,
  p_skills integer,
  p_reputation integer,
  p_achievements_count integer
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := left(coalesce(nullif(btrim(p_player_name), ''), 'Survivor'), 40);
  v_day integer := greatest(1, least(40, coalesce(p_day, 1)));
begin
  if p_session_id is null or char_length(p_session_id) < 8 or char_length(p_session_id) > 80 then
    raise exception 'invalid session_id';
  end if;
  if p_difficulty not in ('easy', 'normal', 'hard') then
    raise exception 'invalid difficulty';
  end if;
  if p_phase not in ('playing', 'ended') then
    raise exception 'invalid phase';
  end if;

  insert into public.sg_survival_sessions (
    session_id,
    player_name,
    character_id,
    difficulty,
    lang,
    day,
    phase,
    ending_id,
    early_reason,
    is_victory,
    cash,
    bank_savings,
    debt,
    net_worth,
    housing_id,
    current_location,
    active_job_id,
    health,
    stress,
    happiness,
    skills,
    reputation,
    achievements_count,
    started_at,
    updated_at
  ) values (
    p_session_id,
    v_name,
    p_character_id,
    p_difficulty,
    coalesce(nullif(p_lang, ''), 'en'),
    v_day,
    p_phase,
    p_ending_id,
    p_early_reason,
    p_is_victory,
    coalesce(p_cash, 0),
    coalesce(p_bank_savings, 0),
    coalesce(p_debt, 0),
    coalesce(p_net_worth, 0),
    p_housing_id,
    p_current_location,
    p_active_job_id,
    coalesce(p_health, 0),
    coalesce(p_stress, 0),
    coalesce(p_happiness, 0),
    coalesce(p_skills, 0),
    coalesce(p_reputation, 0),
    greatest(0, coalesce(p_achievements_count, 0)),
    now(),
    now()
  )
  on conflict (session_id) do update set
    player_name = excluded.player_name,
    character_id = excluded.character_id,
    difficulty = excluded.difficulty,
    lang = excluded.lang,
    day = excluded.day,
    phase = excluded.phase,
    ending_id = excluded.ending_id,
    early_reason = excluded.early_reason,
    is_victory = excluded.is_victory,
    cash = excluded.cash,
    bank_savings = excluded.bank_savings,
    debt = excluded.debt,
    net_worth = excluded.net_worth,
    housing_id = excluded.housing_id,
    current_location = excluded.current_location,
    active_job_id = excluded.active_job_id,
    health = excluded.health,
    stress = excluded.stress,
    happiness = excluded.happiness,
    skills = excluded.skills,
    reputation = excluded.reputation,
    achievements_count = excluded.achievements_count,
    updated_at = now();
end;
$$;

revoke all on function public.upsert_sg_survival_session(
  text, text, text, text, text, integer, text, text, text, boolean,
  integer, integer, integer, integer, text, text, text,
  integer, integer, integer, integer, integer, integer
) from public;

grant execute on function public.upsert_sg_survival_session(
  text, text, text, text, text, integer, text, text, text, boolean,
  integer, integer, integer, integer, text, text, text,
  integer, integer, integer, integer, integer, integer
) to anon, authenticated;
