-- TalentBridge – Supabase PostgreSQL Schema & Row Level Security (RLS)
-- Compatible with Supabase Auth (auth.users). No passwords are stored in application tables.
-- Run this SQL in the Supabase SQL Editor when enabling Hosted Supabase Mode.

create extension if not exists "pgcrypto";

-- 1. User Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null,
  role text not null default 'job_seeker' check (role in ('job_seeker', 'employer', 'mentor', 'admin')),
  country text not null default '',
  professional_field text not null default '',
  education_level text not null default '',
  years_experience integer not null default 0,
  headline text not null default '',
  bio text not null default '',
  languages text[] not null default '{}',
  portfolio_links jsonb not null default '[]'::jsonb,
  credential_checklist jsonb not null default '{}'::jsonb,
  readiness_checklist jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Skills
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  category text not null default 'technical' check (category in ('technical', 'professional', 'language')),
  proficiency text not null default 'Intermediate',
  created_at timestamptz not null default now()
);

-- 3. Education & Credentials (Self-declared; separate from external official verification)
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  degree text not null,
  institution text not null,
  country text not null default '',
  field_of_study text not null default '',
  graduation_year text not null default '',
  credential_type text not null default 'degree' check (credential_type in ('degree', 'certification', 'bridging_course')),
  requires_recognition boolean not null default false,
  recognition_status text not null default 'not_started' check (recognition_status in ('not_started', 'in_progress', 'completed')),
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- 4. Work Experience
create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  organization text not null,
  country text not null default '',
  start_date text not null,
  end_date text not null default 'Present',
  description text not null default '',
  created_at timestamptz not null default now()
);

-- 5. Job Opportunities
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  created_by uuid references public.profiles(id) on delete set null,
  title text not null,
  organization text not null,
  country text not null,
  location text not null,
  work_mode text not null check (work_mode in ('Remote', 'Onsite', 'Hybrid')),
  job_type text not null check (job_type in ('Full-time', 'Part-time', 'Contract')),
  field text not null,
  experience_level text not null check (experience_level in ('Entry', 'Mid', 'Senior')),
  required_skills text[] not null default '{}',
  description text not null,
  deadline text not null,
  is_demo_listing boolean not null default true,
  created_at timestamptz not null default now()
);

-- 6. Job Applications
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'Submitted' check (status in ('Submitted', 'Under review', 'Shortlisted', 'Interview', 'Rejected', 'Accepted')),
  cover_note text not null default '',
  match_percentage integer not null default 0,
  submitted_at timestamptz not null default now(),
  unique(job_id, user_id)
);

-- 7. Saved Jobs
create table if not exists public.saved_jobs (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  saved_at timestamptz not null default now(),
  unique(job_id, user_id)
);

-- 8. Mentors
create table if not exists public.mentors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role_title text not null,
  organization text not null,
  professional_area text not null,
  years_experience integer not null default 5,
  country text not null,
  languages text[] not null default '{}',
  bio text not null,
  skills text[] not null default '{}',
  availability text not null default 'Available',
  is_demo_mentor boolean not null default true,
  created_at timestamptz not null default now()
);

-- 9. Mentorship Requests
create table if not exists public.mentorship_requests (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null references public.mentors(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  topic text not null,
  message text not null,
  status text not null default 'Pending' check (status in ('Pending', 'Scheduled', 'Completed', 'Declined')),
  created_at timestamptz not null default now()
);

-- 10. Learning Resources
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null,
  reading_time text not null,
  content text not null,
  key_takeaways text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- Helper: Check if current authenticated user is an admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Enable Row Level Security on all tables
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.education enable row level security;
alter table public.experience enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.saved_jobs enable row level security;
alter table public.mentors enable row level security;
alter table public.mentorship_requests enable row level security;
alter table public.resources enable row level security;

-- Profiles RLS
create policy "Users can view own profile or admins view all"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id and role in ('job_seeker', 'employer', 'mentor'));

create policy "Users can update own profile without escalating role"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (
    public.is_admin()
    or (auth.uid() = id and role = (select p.role from public.profiles p where p.id = auth.uid()))
  );

-- Skills, Education, Experience RLS (Strictly owner-scoped)
create policy "Owner manages skills" on public.skills
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner manages education" on public.education
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner manages experience" on public.experience
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Jobs RLS (Public read, Employer/Admin create/manage)
create policy "Anyone can view jobs" on public.jobs
  for select using (true);

create policy "Employers and admins can insert jobs" on public.jobs
  for insert with check (
    public.is_admin()
    or exists (select 1 from public.profiles where id = auth.uid() and role = 'employer')
  );

create policy "Creator or admin can update or delete jobs" on public.jobs
  for update using (auth.uid() = created_by or public.is_admin());

create policy "Creator or admin can delete jobs" on public.jobs
  for delete using (auth.uid() = created_by or public.is_admin());

-- Applications RLS
create policy "Users view own applications or admin views all" on public.applications
  for select using (auth.uid() = user_id or public.is_admin());

create policy "Users submit own applications" on public.applications
  for insert with check (auth.uid() = user_id);

create policy "Admin updates application status" on public.applications
  for update using (public.is_admin());

-- Saved Jobs RLS
create policy "Owner manages saved jobs" on public.saved_jobs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Mentors RLS
create policy "Anyone can view mentors" on public.mentors
  for select using (true);

create policy "Admins manage mentors" on public.mentors
  for all using (public.is_admin()) with check (public.is_admin());

-- Mentorship Requests RLS
create policy "Users view own mentorship requests or admin views all" on public.mentorship_requests
  for select using (auth.uid() = user_id or public.is_admin());

create policy "Users create own mentorship requests" on public.mentorship_requests
  for insert with check (auth.uid() = user_id);

create policy "Admin updates mentorship request status" on public.mentorship_requests
  for update using (public.is_admin());

-- Resources RLS
create policy "Anyone can view resources" on public.resources
  for select using (true);

create policy "Admins manage resources" on public.resources
  for all using (public.is_admin()) with check (public.is_admin());
