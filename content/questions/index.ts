import type { PracticeQuestion, PracticeTopic } from "@/lib/evaluator";
import { CONDITIONS_QUESTIONS } from "./conditions";
import { DATA_TYPES_QUESTIONS } from "./dataTypes";
import { DEBUG_ADVANCED_QUESTIONS } from "./debugAdvanced";
import { DEBUG_QUESTIONS_MODULES_1_TO_6 } from "./debugModules1to6";
import { DICTIONARIES_QUESTIONS } from "./dictionaries";
import { FILE_HANDLING_QUESTIONS } from "./fileHandling";
import { FUNCTIONS_QUESTIONS } from "./functions";
import { INPUT_OUTPUT_QUESTIONS } from "./inputOutput";
import { LISTS_EXTRA_QUESTIONS } from "./listsExtra";
import { LOOPS_QUESTIONS } from "./loops";
import { OOP_QUESTIONS } from "./oop";
import { OPERATORS_QUESTIONS } from "./operators";
import { PATTERN_QUESTIONS } from "./patterns";
import { PYTHON_INTRO_QUESTIONS } from "./pythonIntro";
import { RECURSION_QUESTIONS } from "./recursion";
import { STRINGS_AND_LISTS_QUESTIONS } from "./stringsAndLists";
import { STRINGS_EXTRA_QUESTIONS } from "./stringsExtra";
import { TUPLES_AND_SETS_QUESTIONS } from "./tuplesAndSets";
import { VARIABLES_QUESTIONS } from "./variables";

export const ALL_PRACTICE_TOPICS: PracticeTopic[] = [
  "Python Intro",
  "Variables",
  "Data Types",
  "Input/Output",
  "Operators",
  "Conditions",
  "Loops",
  "Strings",
  "Lists",
  "Tuples & Sets",
  "Dictionaries",
  "Functions",
  "Recursion",
  "File Handling",
  "OOP",
];

function inferModuleId(topic: PracticeTopic): number | undefined {
  switch (topic) {
    case "Python Intro":
      return 1;
    case "Variables":
    case "Data Types":
      return 2;
    case "Input/Output":
      return 3;
    case "Operators":
      return 4;
    case "Conditions":
      return 5;
    case "Loops":
      return 6;
    case "Strings":
      return 7;
    case "Lists":
      return 8;
    case "Tuples & Sets":
      return 9;
    case "Dictionaries":
      return 10;
    case "Functions":
      return 11;
    case "Recursion":
      return 13;
    case "File Handling":
      return 15;
    case "OOP":
      return 16;
    default:
      return undefined;
  }
}

const RAW_QUESTIONS: PracticeQuestion[] = [
  ...PYTHON_INTRO_QUESTIONS,
  ...VARIABLES_QUESTIONS,
  ...DATA_TYPES_QUESTIONS,
  ...INPUT_OUTPUT_QUESTIONS,
  ...OPERATORS_QUESTIONS,
  ...CONDITIONS_QUESTIONS,
  ...LOOPS_QUESTIONS,
  ...PATTERN_QUESTIONS,
  ...STRINGS_AND_LISTS_QUESTIONS,
  ...STRINGS_EXTRA_QUESTIONS,
  ...LISTS_EXTRA_QUESTIONS,
  ...TUPLES_AND_SETS_QUESTIONS,
  ...DICTIONARIES_QUESTIONS,
  ...FUNCTIONS_QUESTIONS,
  ...RECURSION_QUESTIONS,
  ...FILE_HANDLING_QUESTIONS,
  ...OOP_QUESTIONS,
  ...DEBUG_QUESTIONS_MODULES_1_TO_6,
  ...DEBUG_ADVANCED_QUESTIONS,
];

export const ALL_PRACTICE_QUESTIONS: PracticeQuestion[] = RAW_QUESTIONS.map(
  (q) => ({
    ...q,
    questionType: q.questionType ?? "coding",
    moduleId: q.moduleId ?? inferModuleId(q.topic),
  })
);

const QUESTIONS_BY_SLUG = new Map<string, PracticeQuestion>(
  ALL_PRACTICE_QUESTIONS.map((q) => [q.slug, q])
);

export interface QuestionNumberMeta {
  moduleId?: number;
  /** 1-based index within the question's module (or global list if no moduleId) */
  numberInModule: number;
  /** Zero-padded string like "01", "02", ... */
  formattedNumber: string;
  moduleTotal: number;
  globalNumber: number;
  prevInModule: { slug: string; title: string; formattedNumber: string } | null;
  nextInModule: { slug: string; title: string; formattedNumber: string } | null;
}

const QUESTION_NUMBER_META = new Map<string, QuestionNumberMeta>();

(() => {
  const byModule = new Map<number, PracticeQuestion[]>();
  const ungrouped: PracticeQuestion[] = [];

  for (const q of ALL_PRACTICE_QUESTIONS) {
    if (typeof q.moduleId === "number") {
      const list = byModule.get(q.moduleId) ?? [];
      list.push(q);
      byModule.set(q.moduleId, list);
    } else {
      ungrouped.push(q);
    }
  }

  const globalIndexMap = new Map<string, number>();
  ALL_PRACTICE_QUESTIONS.forEach((q, idx) => {
    globalIndexMap.set(q.slug, idx + 1);
  });

  const assignGroup = (items: PracticeQuestion[], moduleId?: number) => {
    const total = items.length;
    items.forEach((q, idx) => {
      const num = idx + 1;
      const prev = idx > 0 ? items[idx - 1] : null;
      const next = idx < total - 1 ? items[idx + 1] : null;
      QUESTION_NUMBER_META.set(q.slug, {
        moduleId,
        numberInModule: num,
        formattedNumber: String(num).padStart(2, "0"),
        moduleTotal: total,
        globalNumber: globalIndexMap.get(q.slug) ?? num,
        prevInModule: prev
          ? {
              slug: prev.slug,
              title: prev.title,
              formattedNumber: String(idx).padStart(2, "0"),
            }
          : null,
        nextInModule: next
          ? {
              slug: next.slug,
              title: next.title,
              formattedNumber: String(idx + 2).padStart(2, "0"),
            }
          : null,
      });
    });
  };

  for (const [modId, items] of byModule.entries()) {
    assignGroup(items, modId);
  }
  if (ungrouped.length > 0) {
    assignGroup(ungrouped, undefined);
  }
})();

export function getQuestionNumberMeta(slug: string): QuestionNumberMeta | null {
  return QUESTION_NUMBER_META.get(slug) ?? null;
}

export function getPracticeQuestionBySlug(
  slug: string
): PracticeQuestion | null {
  return QUESTIONS_BY_SLUG.get(slug) ?? null;
}

export function getTopicQuestionCounts(): Record<PracticeTopic, number> {
  const counts: Record<PracticeTopic, number> = {
    "Python Intro": 0,
    Variables: 0,
    "Data Types": 0,
    "Input/Output": 0,
    Operators: 0,
    Conditions: 0,
    Loops: 0,
    Strings: 0,
    Lists: 0,
    "Tuples & Sets": 0,
    Dictionaries: 0,
    Functions: 0,
    Recursion: 0,
    "File Handling": 0,
    OOP: 0,
  };

  for (const question of ALL_PRACTICE_QUESTIONS) {
    counts[question.topic] += 1;
  }

  return counts;
}

export const POPULATED_PRACTICE_TOPICS: PracticeTopic[] =
  ALL_PRACTICE_TOPICS.filter((topic) =>
    ALL_PRACTICE_QUESTIONS.some((q) => q.topic === topic)
  );
