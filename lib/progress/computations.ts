import {
  PYTHON_CURRICULUM_MODULES,
  type CurriculumModule,
} from "@/content/curriculum";
import { ALL_LESSONS } from "@/content/lessons";
import { ALL_PRACTICE_QUESTIONS, POPULATED_PRACTICE_TOPICS } from "@/content/questions";
import type { PracticeDifficulty, PracticeQuestion } from "@/lib/evaluator";
import { STARTER_BADGE_CATALOG } from "./constants";
import type {
  AchievementStatusItem,
  ContinueLearningTarget,
  ModuleProgressItem,
  RecommendedNextItem,
} from "./types";

const AVAILABLE_LESSON_SLUG_SET = new Set(ALL_LESSONS.map((l) => l.slug));

/**
 * Computes active daily streak based on UTC calendar days.
 * If the user's last recorded activity is older than yesterday UTC,
 * their active current streak is honestly 0 while longest_streak stays preserved.
 */
export function computeEffectiveStreak(
  storedCurrentStreak: number,
  storedLongestStreak: number,
  lastActivityDate: string | null,
  nowDate: Date = new Date()
): { currentStreak: number; longestStreak: number } {
  const longest = Math.max(0, storedLongestStreak || 0);
  if (!lastActivityDate || storedCurrentStreak <= 0) {
    return { currentStreak: 0, longestStreak: longest };
  }

  const todayUtc = nowDate.toISOString().slice(0, 10);
  const yesterday = new Date(nowDate.getTime() - 86_400_000);
  const yesterdayUtc = yesterday.toISOString().slice(0, 10);

  if (lastActivityDate === todayUtc || lastActivityDate === yesterdayUtc) {
    return {
      currentStreak: storedCurrentStreak,
      longestStreak: Math.max(longest, storedCurrentStreak),
    };
  }

  return { currentStreak: 0, longestStreak: longest };
}

export function computeModuleProgressList(
  completedLessonSlugs: Set<string>,
  modules: CurriculumModule[] = PYTHON_CURRICULUM_MODULES
): ModuleProgressItem[] {
  return modules.map((mod) => {
    const available = mod.lessons.filter((l) =>
      AVAILABLE_LESSON_SLUG_SET.has(l.slug)
    );
    const completed = available.filter((l) =>
      completedLessonSlugs.has(l.slug)
    );
    const nextUncompleted = available.find(
      (l) => !completedLessonSlugs.has(l.slug)
    );

    const denominator =
      available.length > 0 ? available.length : mod.lessons.length;
    const percentage =
      denominator > 0 ? Math.round((completed.length / denominator) * 100) : 0;

    return {
      moduleId: mod.id,
      slug: mod.slug,
      title: mod.title,
      status: mod.status,
      completedLessons: completed.length,
      availableLessons: available.length,
      totalLessons: mod.lessons.length,
      percentage,
      nextLessonSlug: nextUncompleted?.slug ?? null,
      nextLessonTitle: nextUncompleted?.title ?? null,
    };
  });
}

export function computeContinueLearningTarget(
  completedLessonSlugs: Set<string>,
  lastLessonSlug: string | null
): ContinueLearningTarget {
  const orderedLessons = ALL_LESSONS;
  const firstLesson = orderedLessons[0];
  const hasStarted = completedLessonSlugs.size > 0 || Boolean(lastLessonSlug);

  if (!hasStarted || !firstLesson) {
    return {
      hasStarted: false,
      lessonSlug: firstLesson.slug,
      lessonNumber: firstLesson.lessonNumber,
      lessonTitle: firstLesson.title,
      moduleNumber: firstLesson.moduleId,
      moduleTitle: firstLesson.moduleTitle,
      isAllCoreCompleted: false,
      href: `/learn/python/${firstLesson.slug}`,
      ctaLabel: "Start Lesson 1.1",
    };
  }

  // If last visited lesson is not yet completed, resume that lesson directly.
  if (lastLessonSlug && !completedLessonSlugs.has(lastLessonSlug)) {
    const lastLesson = orderedLessons.find((l) => l.slug === lastLessonSlug);
    if (lastLesson) {
      return {
        hasStarted: true,
        lessonSlug: lastLesson.slug,
        lessonNumber: lastLesson.lessonNumber,
        lessonTitle: lastLesson.title,
        moduleNumber: lastLesson.moduleId,
        moduleTitle: lastLesson.moduleTitle,
        isAllCoreCompleted: false,
        href: `/learn/python/${lastLesson.slug}`,
        ctaLabel: `Resume Lesson ${lastLesson.lessonNumber}`,
      };
    }
  }

  // Otherwise find the first uncompleted lesson after lastLessonSlug (or overall).
  const startIndex = lastLessonSlug
    ? Math.max(
        0,
        orderedLessons.findIndex((l) => l.slug === lastLessonSlug) + 1
      )
    : 0;

  const nextAfterLast = orderedLessons
    .slice(startIndex)
    .find((l) => !completedLessonSlugs.has(l.slug));
  const nextOverall =
    nextAfterLast ?? orderedLessons.find((l) => !completedLessonSlugs.has(l.slug));

  if (nextOverall) {
    return {
      hasStarted: true,
      lessonSlug: nextOverall.slug,
      lessonNumber: nextOverall.lessonNumber,
      lessonTitle: nextOverall.title,
      moduleNumber: nextOverall.moduleId,
      moduleTitle: nextOverall.moduleTitle,
      isAllCoreCompleted: false,
      href: `/learn/python/${nextOverall.slug}`,
      ctaLabel: `Continue Lesson ${nextOverall.lessonNumber}`,
    };
  }

  const lastCore = orderedLessons[orderedLessons.length - 1];
  return {
    hasStarted: true,
    lessonSlug: lastCore.slug,
    lessonNumber: lastCore.lessonNumber,
    lessonTitle: `All ${orderedLessons.length} Core Lessons Completed`,
    moduleNumber: lastCore.moduleId,
    moduleTitle: `Modules 1–${lastCore.moduleId} Complete`,
    isAllCoreCompleted: true,
    href: "/practice",
    ctaLabel: "Practice Coding Problems",
  };
}

export function computePracticeStatsSummary(
  passedQuestionSlugs: Set<string>,
  questions: PracticeQuestion[] = ALL_PRACTICE_QUESTIONS
) {
  const byDifficulty: Record<
    PracticeDifficulty,
    { solved: number; total: number }
  > = {
    Easy: { solved: 0, total: 0 },
    Medium: { solved: 0, total: 0 },
    Hard: { solved: 0, total: 0 },
  };

  for (const q of questions) {
    byDifficulty[q.difficulty].total += 1;
    if (passedQuestionSlugs.has(q.slug)) {
      byDifficulty[q.difficulty].solved += 1;
    }
  }

  const byTopic = POPULATED_PRACTICE_TOPICS.map((topic) => {
    const topicQs = questions.filter((q) => q.topic === topic);
    const solved = topicQs.filter((q) => passedQuestionSlugs.has(q.slug)).length;
    return {
      topic,
      solved,
      total: topicQs.length,
    };
  });

  return {
    solvedCount: questions.filter((q) => passedQuestionSlugs.has(q.slug)).length,
    totalCount: questions.length,
    byDifficulty,
    byTopic,
  };
}

export function buildAchievementStatuses(params: {
  earnedMap: Map<string, string>;
  completedLessonSlugs: Set<string>;
  passedQuestionSlugs: Set<string>;
  longestStreak?: number;
}): AchievementStatusItem[] {
  const {
    earnedMap,
    completedLessonSlugs,
    passedQuestionSlugs,
    longestStreak = 0,
  } = params;

  const completedCount = completedLessonSlugs.size;
  const passedCount = passedQuestionSlugs.size;
  const variablesPassedCount = ALL_PRACTICE_QUESTIONS.filter(
    (q) => q.topic === "Variables" && passedQuestionSlugs.has(q.slug)
  ).length;
  const debugPassedCount = ALL_PRACTICE_QUESTIONS.filter(
    (q) => q.questionType === "debug" && passedQuestionSlugs.has(q.slug)
  ).length;
  const stringsPassedCount = ALL_PRACTICE_QUESTIONS.filter(
    (q) => q.topic === "Strings" && passedQuestionSlugs.has(q.slug)
  ).length;
  const loopsPassedCount = ALL_PRACTICE_QUESTIONS.filter(
    (q) => q.topic === "Loops" && passedQuestionSlugs.has(q.slug)
  ).length;
  const listsPassedCount = ALL_PRACTICE_QUESTIONS.filter(
    (q) => q.topic === "Lists" && passedQuestionSlugs.has(q.slug)
  ).length;

  return STARTER_BADGE_CATALOG.map((badge) => {
    const earnedAt = earnedMap.get(badge.slug) ?? null;
    const earned = earnedAt !== null;

    let progressCurrent = 0;
    let progressTarget = badge.requirementValue;
    let progressLabel = "";

    switch (badge.slug) {
      case "first-step": {
        progressCurrent = Math.min(1, completedCount);
        progressTarget = 1;
        progressLabel = earned
          ? "1 / 1 lesson completed"
          : `${progressCurrent} / 1 lesson completed`;
        break;
      }
      case "variable-explorer": {
        const done =
          earned ||
          variablesPassedCount >= 1 ||
          completedLessonSlugs.has("what-is-a-variable");
        progressCurrent = done ? 1 : 0;
        progressTarget = 1;
        progressLabel = done
          ? "Requirement met (Variables)"
          : "0 / 1 Variables lesson or problem";
        break;
      }
      case "logic-builder": {
        progressCurrent = Math.min(3, passedCount);
        progressTarget = 3;
        progressLabel = `${progressCurrent} / 3 distinct practice problems solved`;
        break;
      }
      case "bug-hunter": {
        progressCurrent = earned ? 3 : Math.min(3, debugPassedCount);
        progressTarget = 3;
        progressLabel = `${progressCurrent} / 3 debug challenges fixed`;
        break;
      }
      case "string-whisperer": {
        const hasStringsLesson = completedLessonSlugs.has(
          "string-indexing-slicing"
        );
        if (earned || hasStringsLesson || stringsPassedCount >= 2) {
          progressCurrent = 2;
        } else {
          progressCurrent = Math.min(2, stringsPassedCount);
        }
        progressTarget = 2;
        progressLabel = hasStringsLesson
          ? "Strings lesson 7.1 completed"
          : `${progressCurrent} / 2 Strings problems (or Lesson 7.1)`;
        break;
      }
      case "loop-master": {
        const hasLoopLesson =
          completedLessonSlugs.has("for-loops-range") ||
          completedLessonSlugs.has("while-loops");
        if (earned || hasLoopLesson || loopsPassedCount >= 2) {
          progressCurrent = 2;
        } else {
          progressCurrent = Math.min(2, loopsPassedCount);
        }
        progressTarget = 2;
        progressLabel = hasLoopLesson
          ? "Loops lesson completed"
          : `${progressCurrent} / 2 Loops problems (or 1 Loops lesson)`;
        break;
      }
      case "list-architect": {
        const hasListsLesson = completedLessonSlugs.has(
          "creating-and-indexing-lists"
        );
        if (earned || hasListsLesson || listsPassedCount >= 2) {
          progressCurrent = 2;
        } else {
          progressCurrent = Math.min(2, listsPassedCount);
        }
        progressTarget = 2;
        progressLabel = hasListsLesson
          ? "Lists lesson 8.1 completed"
          : `${progressCurrent} / 2 Lists problems (or Lesson 8.1)`;
        break;
      }
      case "code-sprinter": {
        progressCurrent = Math.min(10, passedCount);
        progressTarget = 10;
        progressLabel = `${progressCurrent} / 10 practice problems solved`;
        break;
      }
      case "streak-keeper": {
        progressCurrent = earned ? 3 : Math.min(3, longestStreak);
        progressTarget = 3;
        progressLabel = `${progressCurrent} / 3 day longest streak`;
        break;
      }
      case "python-beginner": {
        progressCurrent = Math.min(10, completedCount);
        progressTarget = 10;
        progressLabel = `${progressCurrent} / 10 lessons completed`;
        break;
      }
      case "algorithm-adept": {
        progressCurrent = Math.min(25, passedCount);
        progressTarget = 25;
        progressLabel = `${progressCurrent} / 25 practice problems solved`;
        break;
      }
      case "core-python-graduate": {
        progressCurrent = Math.min(40, completedCount);
        progressTarget = 40;
        progressLabel = `${progressCurrent} / 40 lessons completed`;
        break;
      }
    }

    return {
      ...badge,
      earned,
      earnedAt,
      progressCurrent,
      progressTarget,
      progressLabel,
    };
  });
}

export function buildRealRecommendations(params: {
  continueTarget: ContinueLearningTarget;
  completedLessonSlugs: Set<string>;
  passedQuestionSlugs: Set<string>;
  achievements: AchievementStatusItem[];
}): RecommendedNextItem[] {
  const {
    continueTarget,
    completedLessonSlugs,
    passedQuestionSlugs,
    achievements,
  } = params;

  const items: RecommendedNextItem[] = [];

  if (!continueTarget.isAllCoreCompleted) {
    items.push({
      id: "next-lesson",
      category: "Next Lesson",
      title: `${continueTarget.lessonNumber} ${continueTarget.lessonTitle}`,
      description: `Module ${continueTarget.moduleNumber}: ${continueTarget.moduleTitle}. Earn +25 XP on completion.`,
      href: continueTarget.href,
      ctaLabel: continueTarget.ctaLabel,
    });
  }

  // Recommend the first unsolved Easy/Medium practice problem matching current stage
  const unsolvedQuestion =
    ALL_PRACTICE_QUESTIONS.find((q) => !passedQuestionSlugs.has(q.slug)) ?? null;

  if (unsolvedQuestion) {
    items.push({
      id: "next-practice",
      category: `${unsolvedQuestion.topic} · ${unsolvedQuestion.difficulty}`,
      title: unsolvedQuestion.title,
      description: unsolvedQuestion.shortDescription,
      href: `/practice/${unsolvedQuestion.slug}`,
      ctaLabel: "Solve Problem",
    });
  }

  // Recommend the closest locked badge if any remain
  const nextBadge = achievements.find((a) => !a.earned);
  if (nextBadge) {
    items.push({
      id: `badge-${nextBadge.slug}`,
      category: `Badge Target (+${nextBadge.xpReward} XP)`,
      title: nextBadge.title,
      description: `${nextBadge.requirementText} (${nextBadge.progressLabel})`,
      href: nextBadge.actionHref,
      ctaLabel: nextBadge.actionLabel,
    });
  }

  if (items.length < 3 && completedLessonSlugs.size === 0) {
    items.push({
      id: "try-playground",
      category: "Hands-On Sandbox",
      title: "Try the In-Browser Python Playground",
      description:
        "Experiment freely with print(), variables, and loops using real Python inside your browser.",
      href: "/playground",
      ctaLabel: "Open Playground",
    });
  }

  return items.slice(0, 3);
}
