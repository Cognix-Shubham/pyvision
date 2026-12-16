-- PyVision Phase 6: Row Level Security (RLS) & Protected Functions

-- Enable RLS on every table
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.questions enable row level security;
alter table public.submissions enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.course_progress enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.user_settings enable row level security;

-- Helper: checks if the current authenticated user has admin role
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- Prevent non-admin users from self-escalating their role in profiles
create or replace function public.prevent_profile_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'Only administrators can change user roles.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_profile_role_escalation on public.profiles;
create trigger trg_prevent_profile_role_escalation
  before update on public.profiles
  for each row execute function public.prevent_profile_role_escalation();

-- 1. Profiles policies: users read/update only their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 2. Public course content policies: readable by everyone; admin-only writes
create policy "Public can view published courses"
  on public.courses for select
  using (is_published = true or public.is_admin());

create policy "Admins manage courses"
  on public.courses for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public can view published modules"
  on public.modules for select
  using (is_published = true or public.is_admin());

create policy "Admins manage modules"
  on public.modules for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public can view published lessons"
  on public.lessons for select
  using (is_published = true or public.is_admin());

create policy "Admins manage lessons"
  on public.lessons for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public can view published questions"
  on public.questions for select
  using (is_published = true or public.is_admin());

create policy "Admins manage questions"
  on public.questions for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public can view achievements catalog"
  on public.achievements for select
  using (true);

create policy "Admins manage achievements catalog"
  on public.achievements for all
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Submissions policies: users read & create only their own
create policy "Users can view own submissions"
  on public.submissions for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Users can insert own submissions"
  on public.submissions for insert
  with check (auth.uid() = user_id);

-- 4. Lesson Progress policies: users read/insert/update only their own
create policy "Users can view own lesson progress"
  on public.lesson_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own lesson progress"
  on public.lesson_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own lesson progress"
  on public.lesson_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. Course Progress policies: users read/insert/update only their own
create policy "Users can view own course progress"
  on public.course_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own course progress"
  on public.course_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own course progress"
  on public.course_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 6. User Settings policies: users read/insert/update only their own
create policy "Users can view own settings"
  on public.user_settings for select
  using (auth.uid() = user_id);

create policy "Users can insert own settings"
  on public.user_settings for insert
  with check (auth.uid() = user_id);

create policy "Users can update own settings"
  on public.user_settings for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 7. User Achievements policies:
--    Users can ONLY select their own earned badges.
--    Direct INSERT/UPDATE/DELETE by users is intentionally omitted so RLS denies tampering.
create policy "Users can view own earned achievements"
  on public.user_achievements for select
  using (auth.uid() = user_id);

-- Security Definer function to verify real eligibility and award an achievement once
create or replace function public.award_user_achievement(p_achievement_slug text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_achievement record;
  v_eligible boolean := false;
  v_completed_lessons integer := 0;
  v_passed_submissions integer := 0;
  v_passed_variables integer := 0;
  v_passed_loops integer := 0;
  v_inserted_id uuid;
begin
  if v_user_id is null then
    raise exception 'Authentication required to award achievements.';
  end if;

  select id, slug, xp_reward
  into v_achievement
  from public.achievements
  where slug = p_achievement_slug;

  if not found then
    return false;
  end if;

  -- Already earned? Do not double-award.
  if exists (
    select 1 from public.user_achievements
    where user_id = v_user_id and achievement_id = v_achievement.id
  ) then
    return false;
  end if;

  select count(*) into v_completed_lessons
  from public.lesson_progress
  where user_id = v_user_id and completed = true;

  select count(distinct s.question_slug) into v_passed_submissions
  from public.submissions s
  where s.user_id = v_user_id and s.passed = true;

  select count(distinct s.question_slug) into v_passed_variables
  from public.submissions s
  join public.questions q on q.slug = s.question_slug
  where s.user_id = v_user_id and s.passed = true and q.topic = 'Variables';

  select count(distinct s.question_slug) into v_passed_loops
  from public.submissions s
  join public.questions q on q.slug = s.question_slug
  where s.user_id = v_user_id and s.passed = true and q.topic = 'Loops';

  if p_achievement_slug = 'first-step' then
    v_eligible := v_completed_lessons >= 1;
  elsif p_achievement_slug = 'variable-explorer' then
    v_eligible := v_passed_variables >= 1 or exists (
      select 1 from public.lesson_progress
      where user_id = v_user_id and completed = true and lesson_slug = 'what-is-a-variable'
    );
  elsif p_achievement_slug = 'logic-builder' then
    v_eligible := v_passed_submissions >= 3;
  elsif p_achievement_slug = 'loop-master' then
    v_eligible := v_passed_loops >= 2 or exists (
      select 1 from public.lesson_progress
      where user_id = v_user_id and completed = true and lesson_slug in ('for-loops-range', 'while-loops')
    );
  elsif p_achievement_slug = 'python-beginner' then
    v_eligible := v_completed_lessons >= 10;
  end if;

  if not v_eligible then
    return false;
  end if;

  insert into public.user_achievements (user_id, achievement_id)
  values (v_user_id, v_achievement.id)
  on conflict (user_id, achievement_id) do nothing
  returning id into v_inserted_id;

  if v_inserted_id is not null and v_achievement.xp_reward > 0 then
    update public.profiles
    set total_xp = total_xp + v_achievement.xp_reward
    where id = v_user_id;
  end if;

  return v_inserted_id is not null;
end;
$$;

revoke all on function public.award_user_achievement(text) from public;
grant execute on function public.award_user_achievement(text) to authenticated;
