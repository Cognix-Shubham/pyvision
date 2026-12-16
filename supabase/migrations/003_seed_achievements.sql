-- PyVision Phase 6: Starter Achievements Metadata
insert into public.achievements (slug, title, description, icon_name, xp_reward, requirement_type, requirement_value)
values
  ('first-step', 'First Step', 'Complete your very first Python lesson.', 'sparkles', 25, 'lessons_completed', 1),
  ('variable-explorer', 'Variable Explorer', 'Complete the Variables lesson or solve a Variables practice problem.', 'box', 35, 'variables_mastery', 1),
  ('logic-builder', 'Logic Builder', 'Pass 3 distinct Python practice problems.', 'lightbulb', 50, 'practice_passed', 3),
  ('loop-master', 'Loop Master', 'Complete a Loops lesson or pass 2 Loops practice problems.', 'repeat', 60, 'loops_mastery', 2),
  ('python-beginner', 'Python Beginner', 'Complete 10 lessons across the core Python curriculum.', 'award', 100, 'lessons_completed', 10)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  icon_name = excluded.icon_name,
  xp_reward = excluded.xp_reward,
  requirement_type = excluded.requirement_type,
  requirement_value = excluded.requirement_value;
