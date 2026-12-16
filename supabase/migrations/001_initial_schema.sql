-- PyVision Phase 6: Initial Relational Schema
-- Tables: profiles, courses, modules, lessons, questions, submissions,
--         lesson_progress, course_progress, achievements, user_achievements, user_settings

create extension if not exists pgcrypto;

-- Shared updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Profiles (1-to-1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  learning_level text not null default 'beginner' check (learning_level in ('beginner', 'intermediate')),
  total_xp integer not null default 0 check (total_xp >= 0),
  current_streak integer not null default 0 check (current_streak >= 0),
  longest_streak integer not null default 0 check (longest_streak >= 0),
  last_activity_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_role on public.profiles(role);

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- 2. Courses
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  language text not null default 'hinglish',
  level text not null default 'Zero to Intermediate',
  status text not null default 'available' check (status in ('available', 'coming-soon')),
  is_published boolean not null default true,
  sort_order integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_courses_published_sort on public.courses(is_published, sort_order);

create trigger trg_courses_updated_at
  before update on public.courses
  for each row execute function public.set_updated_at();

-- 3. Modules
create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  module_number integer not null check (module_number > 0),
  slug text not null unique,
  title text not null,
  hinglish_tagline text not null default '',
  description text not null default '',
  difficulty text not null default 'Absolute Beginner',
  estimated_hours text not null default '1 hr',
  status text not null default 'available' check (status in ('available', 'coming-soon')),
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (course_id, module_number)
);

create index if not exists idx_modules_course_number on public.modules(course_id, module_number);

create trigger trg_modules_updated_at
  before update on public.modules
  for each row execute function public.set_updated_at();

-- 4. Lessons
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  slug text not null unique,
  lesson_number text not null,
  title text not null,
  hinglish_summary text not null default '',
  duration_minutes integer not null default 10 check (duration_minutes > 0),
  visualizer_type text not null default 'none',
  sort_order integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_lessons_module_sort on public.lessons(module_id, sort_order);

create trigger trg_lessons_updated_at
  before update on public.lessons
  for each row execute function public.set_updated_at();

-- 5. Practice Questions
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  topic text not null,
  difficulty text not null check (difficulty in ('Easy', 'Medium', 'Hard')),
  short_description text not null default '',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_questions_topic_difficulty on public.questions(topic, difficulty);

create trigger trg_questions_updated_at
  before update on public.questions
  for each row execute function public.set_updated_at();

-- 6. Practice Submissions
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_slug text not null references public.questions(slug) on delete cascade,
  code text not null,
  passed boolean not null default false,
  passed_count integer not null default 0 check (passed_count >= 0),
  total_count integer not null default 0 check (total_count >= 0),
  created_at timestamptz not null default now()
);

create index if not exists idx_submissions_user_question on public.submissions(user_id, question_slug, created_at desc);

-- 7. Lesson Progress
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_slug text not null references public.lessons(slug) on delete cascade,
  completed boolean not null default false,
  quiz_score integer check (quiz_score >= 0),
  quiz_total integer check (quiz_total >= 0),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_slug)
);

create index if not exists idx_lesson_progress_user on public.lesson_progress(user_id, completed);

create trigger trg_lesson_progress_updated_at
  before update on public.lesson_progress
  for each row execute function public.set_updated_at();

-- 8. Course Progress
create table if not exists public.course_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_slug text not null references public.courses(slug) on delete cascade,
  completed_lessons integer not null default 0 check (completed_lessons >= 0),
  total_lessons integer not null default 0 check (total_lessons >= 0),
  last_lesson_slug text,
  updated_at timestamptz not null default now(),
  unique (user_id, course_slug)
);

create index if not exists idx_course_progress_user on public.course_progress(user_id, course_slug);

create trigger trg_course_progress_updated_at
  before update on public.course_progress
  for each row execute function public.set_updated_at();

-- 9. Achievements Catalog
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  icon_name text not null default 'award',
  xp_reward integer not null default 25 check (xp_reward >= 0),
  requirement_type text not null,
  requirement_value integer not null default 1 check (requirement_value >= 1),
  created_at timestamptz not null default now()
);

-- 10. User Achievements (insert/update/delete locked down via RLS; awarded only via security definer RPC)
create table if not exists public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  earned_at timestamptz not null default now(),
  unique (user_id, achievement_id)
);

create index if not exists idx_user_achievements_user on public.user_achievements(user_id, earned_at desc);

-- 11. User Settings
create table if not exists public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  preferred_language text not null default 'hinglish' check (preferred_language in ('hinglish', 'english', 'hindi')),
  email_notifications boolean not null default true,
  streak_reminders boolean not null default true,
  theme text not null default 'dark' check (theme in ('dark')),
  updated_at timestamptz not null default now()
);

create trigger trg_user_settings_updated_at
  before update on public.user_settings
  for each row execute function public.set_updated_at();

-- Auto-create profile and default settings when a user signs up in auth.users
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(coalesce(new.email, 'Learner'), '@', 1)),
    coalesce(new.email, '')
  )
  on conflict (id) do nothing;

  insert into public.user_settings (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
