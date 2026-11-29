-- VeerSeva Supabase Schema & Row-Level Security (RLS)
-- Run this once in your Supabase Project -> SQL Editor.
-- Note: Data minimisation is enforced by schema — NO columns for service_number, unit_name, posting, or deployment_location.

create extension if not exists "pgcrypto";

-- 1. Signed-in Users (Mobile OTP / Google OAuth)
create table if not exists public.hf_users (
  id text primary key,
  display_name text not null,
  provider text not null check (provider in ('mobile_otp', 'google')),
  identifier text not null,
  signed_in_at timestamptz not null default now()
);

-- 2. Structured Veteran Profiles (Supabase Auth RLS-protected)
create table if not exists public.veteran_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  rank_group text not null check (rank_group in ('nco', 'jco', 'officer')),
  age_at_exit integer not null check (age_at_exit between 25 and 75),
  years_of_service integer not null check (years_of_service between 1 and 45),
  service_function text not null,
  certifications text[] default '{}',
  interests text[] default '{}',
  preferred_language text not null default 'en' check (preferred_language in ('en', 'hi', 'mr', 'ta', 'te', 'kn', 'bn', 'pa')),
  visibility text not null default 'private' check (visibility in ('private', 'mentors', 'employers')),
  family_view_enabled boolean not null default false,
  include_lower_level_opt_in boolean not null default false,
  saved_course_ids text[] default '{}',
  completed_course_ids text[] default '{}',
  completed_pathway_step_ids text[] default '{}',
  seva_hours_logged integer not null default 0,
  knowledge_audit jsonb,
  draft_bio text,
  translated_skills jsonb,
  onboarding_complete boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.veteran_profiles enable row level security;

create policy "Veterans read own profile"
  on public.veteran_profiles for select
  using (auth.uid() = id);

create policy "Veterans insert own profile"
  on public.veteran_profiles for insert
  with check (auth.uid() = id);

create policy "Veterans update own profile"
  on public.veteran_profiles for update
  using (auth.uid() = id);

create policy "Veterans delete own profile"
  on public.veteran_profiles for delete
  using (auth.uid() = id);

-- 3. App State Tables (used by /api/state backend)
create table if not exists public.hf_profiles (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.hf_mentors (
  id text primary key,
  data jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.hf_community_posts (
  id text primary key,
  data jsonb not null,
  salutes integer not null default 1,
  created_at timestamptz not null default now()
);

create table if not exists public.hf_mentor_requests (
  id text primary key,
  data jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.hf_outdated_reports (
  id text primary key,
  data jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.hf_employer_pledges (
  id text primary key,
  data jsonb not null,
  created_at timestamptz not null default now()
);

-- Enable RLS on app tables (service_role bypasses RLS on server; public read for directory/community)
alter table public.hf_users enable row level security;
alter table public.hf_profiles enable row level security;
alter table public.hf_mentors enable row level security;
alter table public.hf_community_posts enable row level security;
alter table public.hf_mentor_requests enable row level security;
alter table public.hf_outdated_reports enable row level security;
alter table public.hf_employer_pledges enable row level security;

create policy "Public read mentors" on public.hf_mentors for select using (true);
create policy "Public read community posts" on public.hf_community_posts for select using (true);
create policy "Public read employer pledges" on public.hf_employer_pledges for select using (true);

-- Explicit role grants so service_role & anon/authenticated can access tables via PostgREST
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant select on public.hf_mentors, public.hf_community_posts, public.hf_employer_pledges to anon, authenticated;

-- Anonymised aggregate view enforcing k-anonymity (cohort >= 10)
create or replace view public.partner_cohort_aggregates as
select
  rank_group,
  count(*) as cohort_size,
  sum(coalesce(array_length(completed_course_ids, 1), 0)) as courses_completed,
  sum(seva_hours_logged) as total_seva_hours
from public.veteran_profiles
group by rank_group
having count(*) >= 10;
