-- Run this once in the Supabase SQL Editor (Dashboard → SQL → New query).

create table if not exists public.leaderboard (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  points integer not null default 0 check (points >= 0),
  updated_at timestamptz not null default now()
);

create index if not exists leaderboard_points_idx
  on public.leaderboard (points desc);

alter table public.leaderboard enable row level security;

drop policy if exists "Authenticated users can read leaderboard"
  on public.leaderboard;
create policy "Authenticated users can read leaderboard"
  on public.leaderboard
  for select
  to authenticated
  using (true);

drop policy if exists "Users can insert their own leaderboard row"
  on public.leaderboard;
create policy "Users can insert their own leaderboard row"
  on public.leaderboard
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own leaderboard row"
  on public.leaderboard;
create policy "Users can update their own leaderboard row"
  on public.leaderboard
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
