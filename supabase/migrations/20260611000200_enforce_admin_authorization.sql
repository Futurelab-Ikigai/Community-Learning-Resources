create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text,
  full_name  text,
  role       text not null default 'learner',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Admins read all profiles" on public.profiles;
drop policy if exists "Users read own profile" on public.profiles;

create policy "Users read own profile"
  on public.profiles for select to authenticated
  using (id = auth.uid());

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_catalog
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

drop function if exists public.get_all_profiles();
create or replace function public.get_all_profiles()
returns setof public.profiles
language sql
stable
security definer
set search_path = public, pg_catalog
as $$
  select * from public.profiles where public.is_admin();
$$;

revoke all on function public.get_all_profiles() from public, anon;
grant execute on function public.get_all_profiles() to authenticated;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer
set search_path = public, pg_catalog as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
