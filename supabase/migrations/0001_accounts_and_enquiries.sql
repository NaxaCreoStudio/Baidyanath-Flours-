-- Baidyanath Flours account foundation.
-- Apply in the Supabase SQL editor or through the Supabase migration workflow.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 100),
  phone text not null default '' check (char_length(phone) <= 20),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin'))
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null check (char_length(subject) between 1 and 120),
  message text not null check (char_length(message) between 10 and 5000),
  status text not null default 'received' check (status in ('received','in_review','responded','closed')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.enquiries enable row level security;

create policy "Customers read own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);
create policy "Customers insert own profile" on public.profiles
  for insert to authenticated with check (auth.uid() = id);
create policy "Customers update own profile" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Role table is not client-writable. Only service-role/admin maintenance may assign roles.
revoke all on public.user_roles from anon, authenticated;
grant select on public.user_roles to authenticated;
create policy "Users can read their own role" on public.user_roles
  for select to authenticated using (auth.uid() = user_id);

create policy "Customers read own enquiries" on public.enquiries
  for select to authenticated using (auth.uid() = user_id);
create policy "Customers create own enquiries" on public.enquiries
  for insert to authenticated with check (auth.uid() = user_id);
create policy "Admins read all enquiries" on public.enquiries
  for select to authenticated using (
    exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role = 'admin')
  );
create policy "Admins update enquiries" on public.enquiries
  for update to authenticated using (
    exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role = 'admin')
  ) with check (
    exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role = 'admin')
  );

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- IMPORTANT: assign the first admin manually after verifying their auth.users UUID:
-- insert into public.user_roles (user_id, role) values ('YOUR-VERIFIED-USER-UUID', 'admin');
