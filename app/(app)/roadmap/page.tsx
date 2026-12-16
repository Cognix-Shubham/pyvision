import { RoadmapView, type RoadmapModuleMeta } from "@/components/roadmap/RoadmapView";
import { PYTHON_CURRICULUM_MODULES } from "@/content/curriculum";
import { getLessonBySlug, hasLessonContent } from "@/content/lessons";
import { GUIDED_PROJECTS } from "@/content/projects";
import { ALL_PRACTICE_QUESTIONS } from "@/content/questions";
import {
  getServerCompletedLessonSlugs,
  getServerSolvedQuestionSlugs,
} from "@/lib/progress/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "PyVision Skill Roadmap — Project & Curriculum Map",
  description:
    "Developer-style interactive roadmap covering PyVision's 17 Python modules, debug checkpoints, practice tracks, and 9 guided projects.",
};

export default async function RoadmapPage() {
  const [completedSlugsArr, solvedSlugsArr] = await Promise.all([
    getServerCompletedLessonSlugs(),
    getServerSolvedQuestionSlugs(),
  ]);

  const completedSet = new Set(completedSlugsArr);

  const modulesMeta: RoadmapModuleMeta[] = PYTHON_CURRICULUM_MODULES.map(
    (mod) => {
      const isAvailable =
        mod.status === "available" &&
        mod.lessons.some((l) => hasLessonContent(l.slug));

      const modQuestions = ALL_PRACTICE_QUESTIONS.filter(
        (q) => q.moduleId === mod.id
      );
      const debugCount = modQuestions.filter(
        (q) => q.questionType === "debug"
      ).length;
      const codingCount = modQuestions.length - debugCount;

      let quizCount = 0;
      let completedCount = 0;
      for (const lesson of mod.lessons) {
        if (completedSet.has(lesson.slug)) {
          completedCount += 1;
        }
        if (isAvailable) {
          const content = getLessonBySlug(lesson.slug);
          if (content) {
            quizCount += content.quiz.length;
          }
        }
      }

      return {
        mod,
        isAvailable,
        visualizerCount: mod.lessons.filter((l) => l.visualizerType !== "none")
          .length,
        codingCount,
        debugCount,
        quizCount,
        completedCount,
      };
    }
  );

  const totalDebugCount = ALL_PRACTICE_QUESTIONS.filter(
    (q) => q.questionType === "debug"
  ).length;

  return (
    <RoadmapView
      modulesMeta={modulesMeta}
      projects={GUIDED_PROJECTS}
      totalPracticeCount={ALL_PRACTICE_QUESTIONS.length}
      totalDebugCount={totalDebugCount}
      totalCompletedLessons={completedSet.size}
      totalSolvedPractice={solvedSlugsArr.length}
    />
  );
}
