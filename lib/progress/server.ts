import {
  COURSES_CATALOG,
  PYTHON_CURRICULUM_MODULES,
  getPythonCurriculumSummary,
} from "@/content/curriculum";
import { ALL_LESSONS, getLessonBySlug } from "@/content/lessons";
import { ALL_PRACTICE_QUESTIONS, getPracticeQuestionBySlug } from "@/content/questions";
import { createSupabaseServerClient, getServerAuthContext } from "@/lib/supabase/server";
import {
  buildAchievementStatuses,
  buildRealRecommendations,
  computeContinueLearningTarget,
  computeEffectiveStreak,
  computeModuleProgressList,
  computePracticeStatsSummary,
} from "./computations";
import { STARTER_BADGE_CATALOG } from "./constants";
import type {
  AchievementsSnapshot,
  DashboardSnapshot,
  LessonProgressRecord,
  RecentActivityItem,
} from "./types";

interface ProfileRow {
  full_name: string;
  email: string;
  learning_level: string;
  total_xp: number;
  current_streak: number;
  longest_streak: number;
  last_activity_date: string | null;
}

interface LessonProgressRow {
  lesson_slug: string;
  completed: boolean;
  quiz_score: number | null;
  quiz_total: number | null;
  completed_at: string | null;
  updated_at: string;
}

interface SubmissionRow {
  id: string;
  question_slug: string;
  passed: boolean;
  passed_count: number;
  total_count: number;
  created_at: string;
}

interface UserAchievementRow {
  earned_at: string;
  achievement:
    | {
        slug: string;
        title: string;
        xp_reward: number;
      }
    | Array<{
        slug: string;
        title: string;
        xp_reward: number;
      }>
    | null;
}

function buildEmptyDashboardSnapshot(isDemoMode: boolean): DashboardSnapshot {
  const curriculumSummary = getPythonCurriculumSummary();
  const mainCourse = COURSES_CATALOG[0];
  const emptyCompleted = new Set<string>();
  const emptyPassed = new Set<string>();
  const earnedMap = new Map<string, string>();
  const achievements = buildAchievementStatuses({
    earnedMap,
    completedLessonSlugs: emptyCompleted,
    passedQuestionSlugs: emptyPassed,
  });
  const continueLearning = computeContinueLearningTarget(emptyCompleted, null);
  const practiceStats = computePracticeStatsSummary(emptyPassed);

  return {
    isDemoMode,
    hasStarted: false,
    fullName: "Demo Learner",
    email: null,
    learningLevel: "beginner",
    currentCourseTitle: mainCourse?.title ?? "Python Core — Visual Zero to Intermediate",
    currentCourseSubtitle:
      mainCourse?.subtitle ?? "Interactive Visual Python Curriculum",
    totalXp: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastActivityDate: null,
    completedLessonsCount: 0,
    totalAvailableLessons: ALL_LESSONS.length,
    totalCurriculumLessons: curriculumSummary.totalLessons,
    overallProgressPct: 0,
    availableProgressPct: 0,
    solvedPracticeCount: 0,
    totalPracticeCount: ALL_PRACTICE_QUESTIONS.length,
    practiceByDifficulty: practiceStats.byDifficulty,
    practiceByTopic: practiceStats.byTopic,
    moduleProgress: computeModuleProgressList(
      emptyCompleted,
      PYTHON_CURRICULUM_MODULES
    ),
    achievements,
    earnedBadgesCount: 0,
    recentActivity: [],
    continueLearning,
    recommendations: buildRealRecommendations({
      continueTarget: continueLearning,
      completedLessonSlugs: emptyCompleted,
      passedQuestionSlugs: emptyPassed,
      achievements,
    }),
  };
}

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  const { isDemoMode, user } = await getServerAuthContext();
  if (isDemoMode || !user) {
    return buildEmptyDashboardSnapshot(isDemoMode);
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return buildEmptyDashboardSnapshot(true);
  }

  const [
    profileRes,
    lessonRes,
    courseRes,
    submissionsRes,
    achievementsRes,
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select(
        "full_name, email, learning_level, total_xp, current_streak, longest_streak, last_activity_date"
      )
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("lesson_progress")
      .select(
        "lesson_slug, completed, quiz_score, quiz_total, completed_at, updated_at"
      )
      .eq("user_id", user.id),
    supabase
      .from("course_progress")
      .select("last_lesson_slug")
      .eq("user_id", user.id)
      .eq("course_slug", "python-core")
      .maybeSingle(),
    supabase
      .from("submissions")
      .select(
        "id, question_slug, passed, passed_count, total_count, created_at"
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("user_achievements")
      .select("earned_at, achievement:achievements(slug, title, xp_reward)")
      .eq("user_id", user.id)
      .order("earned_at", { ascending: false }),
  ]);

  const profile = profileRes.data as ProfileRow | null;
  const lessonRows = (lessonRes.data ?? []) as LessonProgressRow[];
  const submissionRows = (submissionsRes.data ?? []) as SubmissionRow[];
  const achievementRows = (achievementsRes.data ?? []) as UserAchievementRow[];
  const lastLessonSlug =
    (courseRes.data as { last_lesson_slug?: string | null } | null)
      ?.last_lesson_slug ?? null;

  const completedLessonSlugs = new Set(
    lessonRows.filter((r) => r.completed).map((r) => r.lesson_slug)
  );
  const passedQuestionSlugs = new Set(
    submissionRows.filter((s) => s.passed).map((s) => s.question_slug)
  );

  const earnedMap = new Map<string, string>();
  const badgeActivities: RecentActivityItem[] = [];

  for (const row of achievementRows) {
    const meta = Array.isArray(row.achievement)
      ? row.achievement[0]
      : row.achievement;
    if (!meta) continue;
    earnedMap.set(meta.slug, row.earned_at);
    badgeActivities.push({
      id: `badge-${meta.slug}`,
      kind: "badge_earned",
      title: `Earned Badge: ${meta.title}`,
      subtitle: `+${meta.xp_reward} XP awarded via protected achievement function`,
      timestamp: row.earned_at,
      href: "/achievements",
      badgeText: `+${meta.xp_reward} XP`,
      badgeVariant: "primary",
    });
  }

  const lessonActivities: RecentActivityItem[] = [];
  for (const row of lessonRows) {
    const lessonMeta = getLessonBySlug(row.lesson_slug);
    const label = lessonMeta
      ? `${lessonMeta.lessonNumber} ${lessonMeta.title}`
      : row.lesson_slug;

    if (row.completed) {
      lessonActivities.push({
        id: `lesson-${row.lesson_slug}`,
        kind: "lesson_completed",
        title: `Completed Lesson: ${label}`,
        subtitle:
          row.quiz_score !== null && row.quiz_total !== null
            ? `Quiz score: ${row.quiz_score}/${row.quiz_total}`
            : "Lesson marked complete",
        timestamp: row.completed_at ?? row.updated_at,
        href: `/learn/python/${row.lesson_slug}`,
        badgeText: "Completed",
        badgeVariant: "success",
      });
    } else if (row.quiz_score !== null && row.quiz_total !== null) {
      lessonActivities.push({
        id: `quiz-${row.lesson_slug}`,
        kind: "quiz_saved",
        title: `Quiz Saved: ${label}`,
        subtitle: `Score: ${row.quiz_score}/${row.quiz_total}`,
        timestamp: row.updated_at,
        href: `/learn/python/${row.lesson_slug}#section-quiz`,
        badgeText: `${row.quiz_score}/${row.quiz_total}`,
        badgeVariant: "outline",
      });
    }
  }

  const practiceActivities: RecentActivityItem[] = submissionRows
    .slice(0, 12)
    .map((sub) => {
      const q = getPracticeQuestionBySlug(sub.question_slug);
      return {
        id: `sub-${sub.id}`,
        kind: sub.passed ? "practice_passed" : "practice_attempted",
        title: sub.passed
          ? `Solved Practice: ${q?.title ?? sub.question_slug}`
          : `Tried Practice: ${q?.title ?? sub.question_slug}`,
        subtitle: `${sub.passed_count}/${sub.total_count} test cases passed`,
        timestamp: sub.created_at,
        href: `/practice/${sub.question_slug}`,
        badgeText: sub.passed ? "Passed" : "Attempted",
        badgeVariant: sub.passed ? "success" : "warning",
      };
    });

  const recentActivity = [
    ...badgeActivities,
    ...lessonActivities,
    ...practiceActivities,
  ]
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice(0, 8);

  const curriculumSummary = getPythonCurriculumSummary();
  const totalAvailableLessons = ALL_LESSONS.length;
  const totalCurriculumLessons = curriculumSummary.totalLessons;
  const completedLessonsCount = completedLessonSlugs.size;

  const overallProgressPct =
    totalCurriculumLessons > 0
      ? Math.round((completedLessonsCount / totalCurriculumLessons) * 100)
      : 0;
  const availableProgressPct =
    totalAvailableLessons > 0
      ? Math.round((completedLessonsCount / totalAvailableLessons) * 100)
      : 0;

  const { currentStreak, longestStreak } = computeEffectiveStreak(
    profile?.current_streak ?? 0,
    profile?.longest_streak ?? 0,
    profile?.last_activity_date ?? null
  );

  const achievements = buildAchievementStatuses({
    earnedMap,
    completedLessonSlugs,
    passedQuestionSlugs,
    longestStreak,
  });

  const continueLearning = computeContinueLearningTarget(
    completedLessonSlugs,
    lastLessonSlug
  );
  const practiceStats = computePracticeStatsSummary(passedQuestionSlugs);
  const mainCourse = COURSES_CATALOG[0];

  const hasStarted =
    completedLessonsCount > 0 ||
    submissionRows.length > 0 ||
    lessonRows.length > 0 ||
    (profile?.total_xp ?? 0) > 0;

  return {
    isDemoMode: false,
    hasStarted,
    fullName:
      profile?.full_name ||
      (user.user_metadata?.full_name as string | undefined) ||
      user.email ||
      "Learner",
    email: user.email ?? profile?.email ?? null,
    learningLevel: profile?.learning_level ?? "beginner",
    currentCourseTitle:
      mainCourse?.title ?? "Python Core — Visual Zero to Intermediate",
    currentCourseSubtitle:
      mainCourse?.subtitle ?? "Interactive Visual Python Curriculum",
    totalXp: profile?.total_xp ?? 0,
    currentStreak,
    longestStreak,
    lastActivityDate: profile?.last_activity_date ?? null,
    completedLessonsCount,
    totalAvailableLessons,
    totalCurriculumLessons,
    overallProgressPct,
    availableProgressPct,
    solvedPracticeCount: practiceStats.solvedCount,
    totalPracticeCount: practiceStats.totalCount,
    practiceByDifficulty: practiceStats.byDifficulty,
    practiceByTopic: practiceStats.byTopic,
    moduleProgress: computeModuleProgressList(
      completedLessonSlugs,
      PYTHON_CURRICULUM_MODULES
    ),
    achievements,
    earnedBadgesCount: achievements.filter((a) => a.earned).length,
    recentActivity,
    continueLearning,
    recommendations: buildRealRecommendations({
      continueTarget: continueLearning,
      completedLessonSlugs,
      passedQuestionSlugs,
      achievements,
    }),
  };
}

export async function getAchievementsSnapshot(): Promise<AchievementsSnapshot> {
  const { isDemoMode, user } = await getServerAuthContext();
  if (isDemoMode || !user) {
    const achievements = buildAchievementStatuses({
      earnedMap: new Map(),
      completedLessonSlugs: new Set(),
      passedQuestionSlugs: new Set(),
    });
    return {
      isDemoMode,
      totalXp: 0,
      earnedCount: 0,
      totalCount: STARTER_BADGE_CATALOG.length,
      earnedBadgeXp: 0,
      achievements,
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    const achievements = buildAchievementStatuses({
      earnedMap: new Map(),
      completedLessonSlugs: new Set(),
      passedQuestionSlugs: new Set(),
    });
    return {
      isDemoMode: true,
      totalXp: 0,
      earnedCount: 0,
      totalCount: STARTER_BADGE_CATALOG.length,
      earnedBadgeXp: 0,
      achievements,
    };
  }

  const [profileRes, lessonRes, submissionsRes, achievementsRes] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("total_xp, longest_streak")
        .eq("id", user.id)
        .maybeSingle(),
      supabase
        .from("lesson_progress")
        .select("lesson_slug")
        .eq("user_id", user.id)
        .eq("completed", true),
      supabase
        .from("submissions")
        .select("question_slug")
        .eq("user_id", user.id)
        .eq("passed", true),
      supabase
        .from("user_achievements")
        .select("earned_at, achievement:achievements(slug, xp_reward)")
        .eq("user_id", user.id),
    ]);

  const completedLessonSlugs = new Set(
    (lessonRes.data ?? []).map((r) => r.lesson_slug as string)
  );
  const passedQuestionSlugs = new Set(
    (submissionsRes.data ?? []).map((s) => s.question_slug as string)
  );
  const earnedMap = new Map<string, string>();
  let earnedBadgeXp = 0;

  for (const row of (achievementsRes.data ?? []) as UserAchievementRow[]) {
    const meta = Array.isArray(row.achievement)
      ? row.achievement[0]
      : row.achievement;
    if (!meta) continue;
    earnedMap.set(meta.slug, row.earned_at);
    earnedBadgeXp += meta.xp_reward ?? 0;
  }

  const profileData = profileRes.data as
    | { total_xp?: number; longest_streak?: number }
    | null;

  const achievements = buildAchievementStatuses({
    earnedMap,
    completedLessonSlugs,
    passedQuestionSlugs,
    longestStreak: profileData?.longest_streak ?? 0,
  });

  return {
    isDemoMode: false,
    totalXp: profileData?.total_xp ?? 0,
    earnedCount: achievements.filter((a) => a.earned).length,
    totalCount: achievements.length,
    earnedBadgeXp,
    achievements,
  };
}

export async function getServerCompletedLessonSlugs(): Promise<string[]> {
  const { isDemoMode, user } = await getServerAuthContext();
  if (isDemoMode || !user) return [];

  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("lesson_progress")
    .select("lesson_slug")
    .eq("user_id", user.id)
    .eq("completed", true);

  return (data ?? []).map((row) => row.lesson_slug as string);
}

export async function getServerSolvedQuestionSlugs(): Promise<string[]> {
  const { isDemoMode, user } = await getServerAuthContext();
  if (isDemoMode || !user) return [];

  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("submissions")
    .select("question_slug")
    .eq("user_id", user.id)
    .eq("passed", true);

  return Array.from(
    new Set((data ?? []).map((row) => row.question_slug as string))
  );
}

export async function getServerLessonProgress(
  lessonSlug: string
): Promise<LessonProgressRecord | null> {
  const { isDemoMode, user } = await getServerAuthContext();
  if (isDemoMode || !user) return null;

  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data } = await supabase
    .from("lesson_progress")
    .select(
      "lesson_slug, completed, quiz_score, quiz_total, completed_at, updated_at"
    )
    .eq("user_id", user.id)
    .eq("lesson_slug", lessonSlug)
    .maybeSingle();

  if (!data) return null;
  return {
    lessonSlug: data.lesson_slug,
    completed: Boolean(data.completed),
    quizScore: data.quiz_score ?? null,
    quizTotal: data.quiz_total ?? null,
    completedAt: data.completed_at ?? null,
    updatedAt: data.updated_at,
  };
}
