-- Persist LMS client state for authenticated users.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'learner',
  created_at timestamptz not null default now()
);

alter table public.profiles
  add column if not exists designation text,
  add column if not exists preferred_language text default 'en',
  add column if not exists state_text text,
  add column if not exists district_text text,
  add column if not exists block_text text,
  add column if not exists panchayat_text text,
  add column if not exists learner_state jsonb default '{}'::jsonb,
  add column if not exists updated_at timestamptz;

alter table public.profiles enable row level security;

drop policy if exists "Users read own profile" on public.profiles;
drop policy if exists "Users insert own profile" on public.profiles;
drop policy if exists "Users update own profile" on public.profiles;

create policy "Users read own profile"
  on public.profiles for select to authenticated
  using (id = auth.uid());

create policy "Users insert own profile"
  on public.profiles for insert to authenticated
  with check (id = auth.uid());

create policy "Users update own profile"
  on public.profiles for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_catalog
as $$
begin
  insert into public.profiles (
    id,
    email,
    full_name,
    designation,
    preferred_language,
    state_text,
    district_text,
    block_text,
    panchayat_text
  )
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.raw_user_meta_data->>'role',
    coalesce(new.raw_user_meta_data->>'language', 'en'),
    new.raw_user_meta_data->>'state',
    new.raw_user_meta_data->>'district',
    new.raw_user_meta_data->>'block',
    new.raw_user_meta_data->>'panchayat'
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = coalesce(excluded.full_name, public.profiles.full_name),
    designation = coalesce(excluded.designation, public.profiles.designation),
    preferred_language = coalesce(excluded.preferred_language, public.profiles.preferred_language),
    state_text = coalesce(excluded.state_text, public.profiles.state_text),
    district_text = coalesce(excluded.district_text, public.profiles.district_text),
    block_text = coalesce(excluded.block_text, public.profiles.block_text),
    panchayat_text = coalesce(excluded.panchayat_text, public.profiles.panchayat_text),
    updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
