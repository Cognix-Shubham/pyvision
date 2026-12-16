-- PyVision Extended Achievements & Protected RPC Evaluation (12 Badges Total)

insert into public.achievements (slug, title, description, icon_name, xp_reward, requirement_type, requirement_value)
values
  ('first-step', 'First Step', 'Complete your very first Python lesson.', 'sparkles', 25, 'lessons_completed', 1),
  ('variable-explorer', 'Variable Explorer', 'Complete the Variables lesson or solve a Variables practice problem.', 'box', 35, 'variables_mastery', 1),
  ('logic-builder', 'Logic Builder', 'Pass 3 distinct Python practice problems.', 'lightbulb', 50, 'practice_passed', 3),
  ('bug-hunter', 'Bug Hunter', 'Spot and fix broken Python code in Debug & Fix challenges.', 'bug', 45, 'debug_mastery', 3),
  ('string-whisperer', 'String Whisperer', 'Master string indexing, slicing, split/join, and text methods.', 'type', 55, 'strings_mastery', 2),
  ('loop-master', 'Loop Master', 'Complete a Loops lesson or pass 2 Loops practice problems.', 'repeat', 60, 'loops_mastery', 2),
  ('list-architect', 'List Architect', 'Build, slice, sort, and iterate through dynamic Python lists.', 'layers', 65, 'lists_mastery', 2),
  ('code-sprinter', 'Code Sprinter', 'Solve 10 distinct coding or debugging challenges cleanly.', 'flame', 75, 'practice_passed', 10),
  ('streak-keeper', 'Streak Keeper', 'Build daily coding momentum across consecutive learning days.', 'zap', 80, 'longest_streak', 3),
  ('python-beginner', 'Python Beginner', 'Complete 10 lessons across the core Python curriculum.', 'award', 100, 'lessons_completed', 10),
  ('algorithm-adept', 'Algorithm Adept', 'Prove multi-topic mastery by solving 25 Python problems.', 'terminal', 120, 'practice_passed', 25),
  ('core-python-graduate', 'Core Python Graduate', 'Master Python fundamentals from basics through Strings & Lists.', 'trophy', 200, 'lessons_completed', 40)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  icon_name = excluded.icon_name,
  xp_reward = excluded.xp_reward,
  requirement_type = excluded.requirement_type,
  requirement_value = excluded.requirement_value;

-- Security Definer function updated for all 12 badges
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
  v_passed_strings integer := 0;
  v_passed_lists integer := 0;
  v_passed_debug integer := 0;
  v_longest_streak integer := 0;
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

  select count(distinct s.question_slug) into v_passed_strings
  from public.submissions s
  join public.questions q on q.slug = s.question_slug
  where s.user_id = v_user_id and s.passed = true and q.topic = 'Strings';

  select count(distinct s.question_slug) into v_passed_lists
  from public.submissions s
  join public.questions q on q.slug = s.question_slug
  where s.user_id = v_user_id and s.passed = true and q.topic = 'Lists';

  select count(distinct s.question_slug) into v_passed_debug
  from public.submissions s
  where s.user_id = v_user_id and s.passed = true and s.question_slug like 'debug-%';

  select coalesce(p.longest_streak, 0) into v_longest_streak
  from public.profiles p
  where p.id = v_user_id;

  if p_achievement_slug = 'first-step' then
    v_eligible := v_completed_lessons >= 1;
  elsif p_achievement_slug = 'variable-explorer' then
    v_eligible := v_passed_variables >= 1 or exists (
      select 1 from public.lesson_progress
      where user_id = v_user_id and completed = true and lesson_slug = 'what-is-a-variable'
    );
  elsif p_achievement_slug = 'logic-builder' then
    v_eligible := v_passed_submissions >= 3;
  elsif p_achievement_slug = 'bug-hunter' then
    v_eligible := v_passed_debug >= 3;
  elsif p_achievement_slug = 'string-whisperer' then
    v_eligible := v_passed_strings >= 2 or exists (
      select 1 from public.lesson_progress
      where user_id = v_user_id and completed = true and lesson_slug = 'string-indexing-slicing'
    );
  elsif p_achievement_slug = 'loop-master' then
    v_eligible := v_passed_loops >= 2 or exists (
      select 1 from public.lesson_progress
      where user_id = v_user_id and completed = true and lesson_slug in ('for-loops-range', 'while-loops')
    );
  elsif p_achievement_slug = 'list-architect' then
    v_eligible := v_passed_lists >= 2 or exists (
      select 1 from public.lesson_progress
      where user_id = v_user_id and completed = true and lesson_slug = 'creating-and-indexing-lists'
    );
  elsif p_achievement_slug = 'code-sprinter' then
    v_eligible := v_passed_submissions >= 10;
  elsif p_achievement_slug = 'streak-keeper' then
    v_eligible := v_longest_streak >= 3;
  elsif p_achievement_slug = 'python-beginner' then
    v_eligible := v_completed_lessons >= 10;
  elsif p_achievement_slug = 'algorithm-adept' then
    v_eligible := v_passed_submissions >= 25;
  elsif p_achievement_slug = 'core-python-graduate' then
    v_eligible := v_completed_lessons >= 40;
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

-- Update record_lesson_activity to iterate dynamically over public.achievements
create or replace function public.record_lesson_activity(
  p_lesson_slug text,
  p_mark_completed boolean default false,
  p_quiz_score integer default null,
  p_quiz_total integer default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_existing record;
  v_has_lesson boolean := false;
  v_was_completed boolean := false;
  v_had_lesson_xp boolean := false;
  v_had_quiz_bonus boolean := false;
  v_next_completed boolean := false;
  v_grant_lesson_xp boolean := false;
  v_is_perfect_quiz boolean := false;
  v_grant_quiz_bonus boolean := false;
  v_xp_delta integer := 0;
  v_next_quiz_score integer := null;
  v_next_quiz_total integer := null;
  v_completed_lessons integer := 0;
  v_total_lessons integer := 0;
  v_badge record;
  v_awarded boolean := false;
  v_unlocked_badges text[] := '{}';
  v_badge_xp integer := 0;
  v_profile_after record;
begin
  if v_user_id is null then
    raise exception 'Authentication required to record lesson progress.';
  end if;

  select exists (
    select 1 from public.lessons where slug = p_lesson_slug
  ) into v_has_lesson;

  if not v_has_lesson then
    return jsonb_build_object(
      'ok', false,
      'error', 'lesson_not_seeded',
      'message', 'Course lessons are not seeded in Supabase yet. Run "npm run seed:supabase" first.'
    );
  end if;

  select lp.completed, lp.xp_awarded, lp.quiz_bonus_awarded, lp.quiz_score, lp.quiz_total, lp.completed_at
  into v_existing
  from public.lesson_progress lp
  where lp.user_id = v_user_id and lp.lesson_slug = p_lesson_slug
  for update;

  if found then
    v_was_completed := v_existing.completed;
    v_had_lesson_xp := v_existing.xp_awarded;
    v_had_quiz_bonus := v_existing.quiz_bonus_awarded;
  end if;

  v_next_completed := v_was_completed or coalesce(p_mark_completed, false);
  v_grant_lesson_xp := v_next_completed and not v_had_lesson_xp;

  if p_quiz_total is not null and p_quiz_total > 0 and p_quiz_score is not null then
    v_next_quiz_total := p_quiz_total;
    if v_existing.quiz_score is not null and v_existing.quiz_total = p_quiz_total then
      v_next_quiz_score := greatest(v_existing.quiz_score, least(p_quiz_score, p_quiz_total));
    else
      v_next_quiz_score := greatest(0, least(p_quiz_score, p_quiz_total));
    end if;
    v_is_perfect_quiz := v_next_quiz_score >= p_quiz_total;
  else
    v_next_quiz_score := v_existing.quiz_score;
    v_next_quiz_total := v_existing.quiz_total;
  end if;

  v_grant_quiz_bonus := v_is_perfect_quiz and not v_had_quiz_bonus;
  v_xp_delta := (case when v_grant_lesson_xp then 25 else 0 end)
              + (case when v_grant_quiz_bonus then 10 else 0 end);

  insert into public.lesson_progress (
    user_id,
    lesson_slug,
    completed,
    quiz_score,
    quiz_total,
    completed_at,
    xp_awarded,
    quiz_bonus_awarded
  )
  values (
    v_user_id,
    p_lesson_slug,
    v_next_completed,
    v_next_quiz_score,
    v_next_quiz_total,
    case when v_next_completed then coalesce(v_existing.completed_at, now()) else null end,
    v_had_lesson_xp or v_grant_lesson_xp,
    v_had_quiz_bonus or v_grant_quiz_bonus
  )
  on conflict (user_id, lesson_slug) do update set
    completed = excluded.completed,
    quiz_score = excluded.quiz_score,
    quiz_total = excluded.quiz_total,
    completed_at = coalesce(public.lesson_progress.completed_at, excluded.completed_at),
    xp_awarded = public.lesson_progress.xp_awarded or excluded.xp_awarded,
    quiz_bonus_awarded = public.lesson_progress.quiz_bonus_awarded or excluded.quiz_bonus_awarded;

  perform public.apply_user_activity_xp_and_streak(
    v_user_id,
    v_xp_delta,
    coalesce(p_mark_completed, false) or p_quiz_score is not null
  );

  select count(*) into v_completed_lessons
  from public.lesson_progress
  where user_id = v_user_id and completed = true;

  select count(*) into v_total_lessons
  from public.lessons
  where is_published = true;

  if exists (select 1 from public.courses where slug = 'python-core') then
    insert into public.course_progress (
      user_id,
      course_slug,
      completed_lessons,
      total_lessons,
      last_lesson_slug
    )
    values (
      v_user_id,
      'python-core',
      v_completed_lessons,
      v_total_lessons,
      p_lesson_slug
    )
    on conflict (user_id, course_slug) do update set
      completed_lessons = excluded.completed_lessons,
      total_lessons = excluded.total_lessons,
      last_lesson_slug = excluded.last_lesson_slug;
  end if;

  for v_badge in
    select slug, xp_reward from public.achievements
  loop
    v_awarded := public.award_user_achievement(v_badge.slug);
    if v_awarded then
      v_unlocked_badges := array_append(v_unlocked_badges, v_badge.slug);
      v_badge_xp := v_badge_xp + coalesce(v_badge.xp_reward, 0);
    end if;
  end loop;

  select p.total_xp, p.current_streak, p.longest_streak
  into v_profile_after
  from public.profiles p
  where p.id = v_user_id;

  return jsonb_build_object(
    'ok', true,
    'completed', v_next_completed,
    'newly_completed', v_next_completed and not v_was_completed,
    'quiz_score', v_next_quiz_score,
    'quiz_total', v_next_quiz_total,
    'xp_gained', v_xp_delta,
    'badge_xp_gained', v_badge_xp,
    'total_xp', coalesce(v_profile_after.total_xp, 0),
    'current_streak', coalesce(v_profile_after.current_streak, 0),
    'longest_streak', coalesce(v_profile_after.longest_streak, 0),
    'completed_lessons', v_completed_lessons,
    'unlocked_badges', to_jsonb(v_unlocked_badges)
  );
end;
$$;

revoke all on function public.record_lesson_activity(text, boolean, integer, integer) from public;
grant execute on function public.record_lesson_activity(text, boolean, integer, integer) to authenticated;

-- Update record_practice_submission to iterate dynamically over public.achievements
create or replace function public.record_practice_submission(
  p_question_slug text,
  p_code text,
  p_passed boolean,
  p_passed_count integer,
  p_total_count integer
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_difficulty text;
  v_already_solved boolean := false;
  v_xp_delta integer := 0;
  v_badge record;
  v_awarded boolean := false;
  v_unlocked_badges text[] := '{}';
  v_badge_xp integer := 0;
  v_profile_after record;
begin
  if v_user_id is null then
    raise exception 'Authentication required to record practice submissions.';
  end if;

  select q.difficulty into v_difficulty
  from public.questions q
  where q.slug = p_question_slug;

  if not found then
    return jsonb_build_object(
      'ok', false,
      'error', 'question_not_seeded',
      'message', 'Practice questions are not seeded in Supabase yet. Run "npm run seed:supabase" first.'
    );
  end if;

  select exists (
    select 1
    from public.submissions s
    where s.user_id = v_user_id
      and s.question_slug = p_question_slug
      and s.passed = true
  ) into v_already_solved;

  insert into public.submissions (
    user_id,
    question_slug,
    code,
    passed,
    passed_count,
    total_count
  )
  values (
    v_user_id,
    p_question_slug,
    coalesce(p_code, ''),
    coalesce(p_passed, false),
    greatest(0, coalesce(p_passed_count, 0)),
    greatest(0, coalesce(p_total_count, 0))
  );

  if coalesce(p_passed, false) then
    if not v_already_solved then
      v_xp_delta := case v_difficulty
        when 'Hard' then 60
        when 'Medium' then 45
        else 30
      end;
    end if;

    perform public.apply_user_activity_xp_and_streak(v_user_id, v_xp_delta, true);

    for v_badge in
      select slug, xp_reward from public.achievements
    loop
      v_awarded := public.award_user_achievement(v_badge.slug);
      if v_awarded then
        v_unlocked_badges := array_append(v_unlocked_badges, v_badge.slug);
        v_badge_xp := v_badge_xp + coalesce(v_badge.xp_reward, 0);
      end if;
    end loop;
  end if;

  select p.total_xp, p.current_streak, p.longest_streak
  into v_profile_after
  from public.profiles p
  where p.id = v_user_id;

  return jsonb_build_object(
    'ok', true,
    'passed', coalesce(p_passed, false),
    'already_solved', v_already_solved,
    'xp_gained', v_xp_delta,
    'badge_xp_gained', v_badge_xp,
    'total_xp', coalesce(v_profile_after.total_xp, 0),
    'current_streak', coalesce(v_profile_after.current_streak, 0),
    'longest_streak', coalesce(v_profile_after.longest_streak, 0),
    'unlocked_badges', to_jsonb(v_unlocked_badges)
  );
end;
$$;

revoke all on function public.record_practice_submission(text, text, boolean, integer, integer) from public;
grant execute on function public.record_practice_submission(text, text, boolean, integer, integer) to authenticated;
