-- Run this in your Supabase SQL Editor to create the global leaderboard table
-- (prefixed with sg_survival_ so it safely shares an existing Supabase project)
-- and allow anonymous read/insert from the frontend using VITE_SUPABASE_ANON_KEY.

create table if not exists public.sg_survival_leaderboard (
  id text primary key,
  player_name text not null check (char_length(player_name) between 1 and 40),
  character_id text not null,
  difficulty text not null check (difficulty in ('easy', 'normal', 'hard')),
  ending_id text not null,
  score integer not null check (score >= 0),
  final_net_worth integer not null,
  achieved_at timestamptz not null default now()
);

create index if not exists sg_survival_leaderboard_score_idx
  on public.sg_survival_leaderboard (score desc, final_net_worth desc);

alter table public.sg_survival_leaderboard enable row level security;

drop policy if exists "Allow public read sg_survival_leaderboard" on public.sg_survival_leaderboard;
create policy "Allow public read sg_survival_leaderboard"
  on public.sg_survival_leaderboard
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public insert sg_survival_leaderboard" on public.sg_survival_leaderboard;
create policy "Allow public insert sg_survival_leaderboard"
  on public.sg_survival_leaderboard
  for insert
  to anon, authenticated
  with check (score >= 0 and char_length(player_name) between 1 and 40);

-- Optional seed data for Top 10 Survivors
insert into public.sg_survival_leaderboard (id, player_name, character_id, difficulty, ending_id, score, final_net_worth, achieved_at)
values
  ('seed_01', 'Wei Jie', 'malaysian', 'hard', 'permanent_home', 9420, 14850, '2026-12-01T14:20:00Z'),
  ('seed_02', 'Clarissa', 'filipino_service', 'hard', 'comfortable_expat', 8760, 12400, '2026-12-02T11:05:00Z'),
  ('seed_03', 'Arjun', 'indian_it', 'normal', 'comfortable_expat', 8190, 13600, '2026-12-02T18:45:00Z'),
  ('seed_04', 'Kyaw Min', 'myanmar_exile', 'hard', 'stable_worker', 7640, 8920, '2026-12-03T09:15:00Z'),
  ('seed_05', 'Lucas', 'european_expat', 'normal', 'successful_entrepreneur', 7310, 11950, '2026-12-04T16:30:00Z'),
  ('seed_06', 'Jia Yi', 'intl_student', 'normal', 'successful_entrepreneur', 6890, 9480, '2026-12-05T13:10:00Z'),
  ('seed_07', 'Jason', 'local_grad', 'normal', 'stable_worker', 6120, 8340, '2026-12-05T20:00:00Z'),
  ('seed_08', 'Siti', 'malaysian', 'normal', 'stable_worker', 5480, 6750, '2026-12-06T08:40:00Z'),
  ('seed_09', 'Aung', 'myanmar_exile', 'easy', 'barely_surviving', 4350, 4120, '2026-12-06T21:15:00Z'),
  ('seed_10', 'Marco', 'filipino_service', 'easy', 'barely_surviving', 3890, 3250, '2026-12-07T10:50:00Z')
on conflict (id) do nothing;
