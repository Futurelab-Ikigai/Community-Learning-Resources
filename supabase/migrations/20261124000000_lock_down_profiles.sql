-- The live profiles table was readable by anyone holding the public key:
-- row level security was off or an open policy had been added. Turn RLS back
-- on, drop every existing policy, and recreate only "users see and edit their
-- own profile". Admins keep reading all profiles through get_all_profiles().

alter table public.profiles enable row level security;

do $$
declare
  policy record;
begin
  for policy in select policyname from pg_policies where schemaname = 'public' and tablename = 'profiles' loop
    execute format('drop policy %I on public.profiles', policy.policyname);
  end loop;
end
$$;

revoke all on public.profiles from anon;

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
