-- Run this once in the Supabase SQL Editor (Dashboard → SQL → New query).
-- Required for the Race multiplayer game.

create table if not exists public.races (
  id uuid primary key default gen_random_uuid(),
  host_id uuid not null references auth.users (id) on delete cascade,
  host_name text not null,
  guest_id uuid references auth.users (id) on delete set null,
  guest_name text,
  status text not null default 'waiting'
    check (status in ('waiting', 'active', 'finished', 'cancelled')),
  host_score integer not null default 0 check (host_score >= 0),
  guest_score integer not null default 0 check (guest_score >= 0),
  target integer not null default 20 check (target > 0),
  course_id text not null default 'all',
  winner_id uuid references auth.users (id) on delete set null,
  host_slowed_until timestamptz,
  guest_slowed_until timestamptz,
  host_shield boolean not null default false,
  guest_shield boolean not null default false,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  finished_at timestamptz
);

-- For projects that already created races without powerup columns:
alter table public.races
  add column if not exists host_slowed_until timestamptz,
  add column if not exists guest_slowed_until timestamptz,
  add column if not exists host_shield boolean not null default false,
  add column if not exists guest_shield boolean not null default false;

create index if not exists races_waiting_idx
  on public.races (created_at asc)
  where status = 'waiting';

create index if not exists races_host_name_idx
  on public.races (host_name);

alter table public.races enable row level security;

drop policy if exists "Authenticated users can read races"
  on public.races;
create policy "Authenticated users can read races"
  on public.races
  for select
  to authenticated
  using (true);

drop policy if exists "Users can host a race"
  on public.races;
create policy "Users can host a race"
  on public.races
  for insert
  to authenticated
  with check (auth.uid() = host_id);

drop policy if exists "Participants can update races"
  on public.races;
create policy "Participants can update races"
  on public.races
  for update
  to authenticated
  using (
    auth.uid() = host_id
    or auth.uid() = guest_id
    or (status = 'waiting' and guest_id is null and auth.uid() <> host_id)
  )
  with check (
    auth.uid() = host_id
    or auth.uid() = guest_id
    or (status = 'active' and auth.uid() = guest_id)
  );

-- Realtime so both players see score updates (ignore error if already added).
do $$
begin
  alter publication supabase_realtime add table public.races;
exception
  when duplicate_object then null;
end $$;
