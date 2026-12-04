-- Instructor-led trainings: a logged-in user schedules a training for one
-- course (module) on a date, and learners register for a seat.

create table if not exists public.trainings (
  id uuid primary key default gen_random_uuid(),
  course_code text not null,
  scheduled_at timestamptz not null,
  duration_minutes integer not null default 60 check (duration_minutes between 15 and 600),
  mode text not null default 'in_person' check (mode in ('online', 'in_person', 'hybrid')),
  venue text not null default '',
  facilitator text not null default '',
  seats integer not null default 30 check (seats between 1 and 1000),
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists trainings_scheduled_at_idx on public.trainings (scheduled_at);

create table if not exists public.training_registrations (
  training_id uuid not null references public.trainings(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (training_id, user_id)
);

alter table public.trainings enable row level security;
alter table public.training_registrations enable row level security;

revoke all on public.trainings, public.training_registrations from anon;
grant select, insert, update, delete on public.trainings to authenticated;
grant select, insert, delete on public.training_registrations to authenticated;

drop policy if exists "Signed-in users read trainings" on public.trainings;
drop policy if exists "Signed-in users create trainings" on public.trainings;
drop policy if exists "Creators update their trainings" on public.trainings;
drop policy if exists "Creators delete their trainings" on public.trainings;

create policy "Signed-in users read trainings"
  on public.trainings for select to authenticated
  using (true);

create policy "Signed-in users create trainings"
  on public.trainings for insert to authenticated
  with check (created_by = auth.uid());

create policy "Creators update their trainings"
  on public.trainings for update to authenticated
  using (created_by = auth.uid())
  with check (created_by = auth.uid());

create policy "Creators delete their trainings"
  on public.trainings for delete to authenticated
  using (created_by = auth.uid());

drop policy if exists "Users read own registrations" on public.training_registrations;
drop policy if exists "Users register themselves" on public.training_registrations;
drop policy if exists "Users cancel own registrations" on public.training_registrations;

create policy "Users read own registrations"
  on public.training_registrations for select to authenticated
  using (user_id = auth.uid());

create policy "Users register themselves"
  on public.training_registrations for insert to authenticated
  with check (user_id = auth.uid());

create policy "Users cancel own registrations"
  on public.training_registrations for delete to authenticated
  using (user_id = auth.uid());

-- Seat counts across all learners, without exposing who registered.
create or replace function public.training_seat_counts()
returns table (training_id uuid, booked bigint)
language sql
stable
security definer
set search_path = public
as $$
  select training_id, count(*) from public.training_registrations group by training_id
$$;

revoke all on function public.training_seat_counts() from public, anon;
grant execute on function public.training_seat_counts() to authenticated;
