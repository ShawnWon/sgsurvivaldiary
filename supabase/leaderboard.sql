-- Run this in your Supabase SQL Editor to create the global leaderboard table
-- and allow anonymous read/insert from the frontend using VITE_SUPABASE_ANON_KEY.

create table if not exists public.leaderboard (
  id text primary key,
  player_name text not null check (char_length(player_name) between 1 and 40),
  character_id text not null,
  difficulty text not null check (difficulty in ('easy', 'normal', 'hard')),
  ending_id text not null,
  score integer not null check (score >= 0),
  final_net_worth integer not null,
  achieved_at timestamptz not null default now()
);

create index if not exists leaderboard_score_idx
  on public.leaderboard (score desc, final_net_worth desc);

alter table public.leaderboard enable row level security;

drop policy if exists "Allow public read leaderboard" on public.leaderboard;
create policy "Allow public read leaderboard"
  on public.leaderboard
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public insert leaderboard" on public.leaderboard;
create policy "Allow public insert leaderboard"
  on public.leaderboard
  for insert
  to anon, authenticated
  with check (score >= 0 and char_length(player_name) between 1 and 40);
