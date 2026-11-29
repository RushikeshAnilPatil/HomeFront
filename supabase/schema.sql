-- VeerSetu Supabase Schema & Row-Level Security (RLS)
-- Optional: VeerSetu runs out-of-the-box with local JSON/SQLite-style fallback when Supabase env vars are omitted.

create extension if not exists "pgcrypto";

create table if not exists public.veteran_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  rank_group text not null check (rank_group in ('nco', 'jco', 'officer')),
  age_at_exit integer not null check (age_at_exit between 25 and 75),
  years_of_service integer not null check (years_of_service between 1 and 45),
  service_function text not null,
  certifications text[] default '{}',
  interests text[] default '{}',
  preferred_language text not null default 'en' check (preferred_language in ('en', 'hi', 'mr')),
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

-- Data minimisation: Notice there are NO columns for service_number, unit_name, posting, or deployment_location.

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
