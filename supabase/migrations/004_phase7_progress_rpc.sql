-- PyVision Phase 7: Atomic Progress, XP, Streak & Badge Evaluation RPCs

-- Track one-time XP grants on lesson_progress so repeated clicks/saves never double-award XP.
alter table public.lesson_progress
  add column if not exists xp_awarded boolean not null default false,
  add column if not exists quiz_bonus_awarded boolean not null default false;

-- Helper: update user's daily streak & add XP cleanly in UTC calendar days.
create or replace function public.apply_user_activity_xp_and_streak(
  p_user_id uuid,
  p_xp_delta integer,
  p_count_for_streak boolean default true
)
returns table (
  total_xp integer,
  current_streak integer,
  longest_streak integer
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today date := (now() at time zone 'UTC')::date;
  v_prev_streak integer := 0;
  v_prev_longest integer := 0;
  v_last_date date;
  v_next_streak integer := 0;
  v_next_longest integer := 0;
  v_next_xp integer := 0;
begin
  select p.current_streak, p.longest_streak, p.last_activity_date, p.total_xp
  into v_prev_streak, v_prev_longest, v_last_date, v_next_xp
  from public.profiles p
  where p.id = p_user_id
  for update;

  if not found then
    raise exception 'User profile not found.';
  end if;

  if p_count_for_streak then
    if v_last_date is null then
      v_next_streak := 1;
    elsif v_last_date = v_today then
      v_next_streak := greatest(v_prev_streak, 1);
    elsif v_last_date = (v_today - 1) then
      v_next_streak := v_prev_streak + 1;
    else
      v_next_streak := 1;
    end if;
    v_next_longest := greatest(v_prev_longest, v_next_streak);
  else
    v_next_streak := v_prev_streak;
    v_next_longest := v_prev_longest;
  end if;

  v_next_xp := greatest(0, v_next_xp + coalesce(p_xp_delta, 0));

  update public.profiles
  set
    total_xp = v_next_xp,
    current_streak = v_next_streak,
    longest_streak = v_next_longest,
    last_activity_date = case
      when p_count_for_streak then v_today
      else public.profiles.last_activity_date
    end
  where id = p_user_id;

  return query select v_next_xp, v_next_streak, v_next_longest;
end;
$$;

revoke all on function public.apply_user_activity_xp_and_streak(uuid, integer, boolean) from public;

-- Record lesson completion & quiz submission, recompute course progress, update streak/XP,
-- and invoke protected award_user_achievement() checks.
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
  v_badge_slug text;
  v_awarded boolean := false;
  v_unlocked_badges text[] := '{}';
  v_badge_xp integer := 0;
  v_award_xp_reward integer := 0;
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

  -- Update XP & daily streak if genuine learning activity occurred
  perform public.apply_user_activity_xp_and_streak(
    v_user_id,
    v_xp_delta,
    coalesce(p_mark_completed, false) or p_quiz_score is not null
  );

  -- Recompute real course progress from lesson_progress rows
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

  -- Evaluate starter badges via the protected award_user_achievement() RPC
  foreach v_badge_slug in array array[
    'first-step',
    'variable-explorer',
    'logic-builder',
    'loop-master',
    'python-beginner'
  ] loop
    v_awarded := public.award_user_achievement(v_badge_slug);
    if v_awarded then
      v_unlocked_badges := array_append(v_unlocked_badges, v_badge_slug);
      select a.xp_reward into v_award_xp_reward
      from public.achievements a
      where a.slug = v_badge_slug;
      v_badge_xp := v_badge_xp + coalesce(v_award_xp_reward, 0);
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

-- Record a practice submission, award XP once per distinct solved question,
-- update streak when passed, and evaluate protected achievement badges.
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
  v_badge_slug text;
  v_awarded boolean := false;
  v_unlocked_badges text[] := '{}';
  v_badge_xp integer := 0;
  v_award_xp_reward integer := 0;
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

    foreach v_badge_slug in array array[
      'first-step',
      'variable-explorer',
      'logic-builder',
      'loop-master',
      'python-beginner'
    ] loop
      v_awarded := public.award_user_achievement(v_badge_slug);
      if v_awarded then
        v_unlocked_badges := array_append(v_unlocked_badges, v_badge_slug);
        select a.xp_reward into v_award_xp_reward
        from public.achievements a
        where a.slug = v_badge_slug;
        v_badge_xp := v_badge_xp + coalesce(v_award_xp_reward, 0);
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
