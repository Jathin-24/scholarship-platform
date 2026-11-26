-- Earn Money Scholarship initial schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now()
);
create table if not exists public.scholarships (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  provider text not null,
  summary text,
  description text,
  scholarship_type text,
  provider_type text check (provider_type in ('Government','Private') or provider_type is null),
  states text[] not null default '{}',
  education_levels text[] not null default '{}',
  courses text[] not null default '{}',
  college_categories text[] not null default '{}',
  income_limit numeric,
  minimum_percentage numeric,
  eligible_categories text[] not null default '{}',
  amount text,
  application_start date,
  deadline date,
  documents text[] not null default '{}',
  instructions text,
  application_url text,
  source_url text not null,
  last_verified_at date,
  verification_status text not null default 'unverified' check (verification_status in ('unverified','source_checked','verified')),
  is_published boolean not null default false,
  is_public_preview boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint public_preview_must_be_published check (not is_public_preview or is_published)
);
alter table public.scholarships add column if not exists provider_type text;
create table if not exists public.saved_scholarships (
  user_id uuid not null references auth.users(id) on delete cascade,
  scholarship_id uuid not null references public.scholarships(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id, scholarship_id)
);
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,email,role) values(new.id,new.email,'student') on conflict(id) do nothing; return new; end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role='admin'); $$;
-- Enforce exactly one administrator account at a time.
create unique index if not exists profiles_single_admin_idx on public.profiles(role) where role = 'admin';
alter table public.profiles enable row level security;
alter table public.scholarships enable row level security;
alter table public.saved_scholarships enable row level security;
drop policy if exists "profiles read own" on public.profiles;
create policy "profiles read own" on public.profiles for select to authenticated using (id=auth.uid() or public.is_admin());
drop policy if exists "scholarships visible published" on public.scholarships;
drop policy if exists "authenticated read published scholarships" on public.scholarships;
create policy "authenticated read published scholarships" on public.scholarships for select to authenticated using (is_published);
-- Anonymous visitors receive a deliberately limited preview projection, never full scholarship records.
create or replace view public.scholarship_previews with (security_barrier = true) as
select id, title, provider, summary, scholarship_type, provider_type, amount, deadline,
       education_levels, verification_status, created_at
from public.scholarships
where is_published = true and is_public_preview = true;
revoke select on public.scholarships from anon;
grant select on public.scholarships to authenticated;
grant select on public.scholarship_previews to anon, authenticated;
drop policy if exists "admin manage scholarships" on public.scholarships;
create policy "admin manage scholarships" on public.scholarships for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "users manage own saved" on public.saved_scholarships;
create policy "users manage own saved" on public.saved_scholarships for all to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid());
create index if not exists scholarships_published_created_idx on public.scholarships(is_published, created_at desc);
create index if not exists scholarships_deadline_idx on public.scholarships(deadline);
