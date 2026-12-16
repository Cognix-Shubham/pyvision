import { MODULE_1_LESSONS } from "./module1";
import { MODULE_2_LESSONS } from "./module2";
import { MODULE_3_LESSONS } from "./module3";
import { MODULE_4_LESSONS } from "./module4";
import { MODULE_5_LESSONS } from "./module5";
import { MODULE_6_LESSONS } from "./module6";
import { MODULE_7_LESSONS } from "./module7";
import { MODULE_8_LESSONS } from "./module8";
import { MODULE_9_LESSONS } from "./module9";
import { MODULE_10_LESSONS } from "./module10";
import { MODULE_11_LESSONS } from "./module11";
import { MODULE_12_LESSONS } from "./module12";
import { MODULE_13_LESSONS } from "./module13";
import { MODULE_14_LESSONS } from "./module14";
import { MODULE_15_LESSONS } from "./module15";
import { MODULE_16_LESSONS } from "./module16";
import { MODULE_17_LESSONS } from "./module17";
import type { LessonContent } from "./types";

export const ALL_LESSONS: LessonContent[] = [
  ...MODULE_1_LESSONS,
  ...MODULE_2_LESSONS,
  ...MODULE_3_LESSONS,
  ...MODULE_4_LESSONS,
  ...MODULE_5_LESSONS,
  ...MODULE_6_LESSONS,
  ...MODULE_7_LESSONS,
  ...MODULE_8_LESSONS,
  ...MODULE_9_LESSONS,
  ...MODULE_10_LESSONS,
  ...MODULE_11_LESSONS,
  ...MODULE_12_LESSONS,
  ...MODULE_13_LESSONS,
  ...MODULE_14_LESSONS,
  ...MODULE_15_LESSONS,
  ...MODULE_16_LESSONS,
  ...MODULE_17_LESSONS,
];

const LESSONS_BY_SLUG = new Map<string, LessonContent>(
  ALL_LESSONS.map((lesson) => [lesson.slug, lesson])
);

export function getLessonBySlug(slug: string): LessonContent | null {
  return LESSONS_BY_SLUG.get(slug) ?? null;
}

export function hasLessonContent(slug: string): boolean {
  return LESSONS_BY_SLUG.has(slug);
}

export function getAdjacentLessons(slug: string): {
  prevLesson: { slug: string; title: string; lessonNumber: string } | null;
  nextLesson: { slug: string; title: string; lessonNumber: string } | null;
} {
  const index = ALL_LESSONS.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { prevLesson: null, nextLesson: null };
  }

  const prev = index > 0 ? ALL_LESSONS[index - 1] : null;
  const next = index < ALL_LESSONS.length - 1 ? ALL_LESSONS[index + 1] : null;

  return {
    prevLesson: prev
      ? { slug: prev.slug, title: prev.title, lessonNumber: prev.lessonNumber }
      : null,
    nextLesson: next
      ? { slug: next.slug, title: next.title, lessonNumber: next.lessonNumber }
      : null,
  };
}

export type {
  LessonContent,
  LessonPracticeExercise,
  LessonQuizQuestion,
} from "./types";
