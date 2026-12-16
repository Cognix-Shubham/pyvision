import type { DifficultyLevel } from "@/content/curriculum";
import type { ExecutionTrace, VisualizerConfig } from "@/lib/visualizers/types";

export interface LessonQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonPracticeExercise {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Challenge";
  prompt: string;
  starterCode: string;
  hint: string;
  expectedOutputExample: string;
  sampleSolution: string;
}

export interface LessonContent {
  slug: string;
  moduleId: number;
  moduleTitle: string;
  lessonNumber: string;
  title: string;
  difficulty: DifficultyLevel;
  durationMinutes: number;
  objectives: string[];
  /** Section B: Simple Hinglish explanation + real-life example */
  explanation: {
    whatItMeans: string;
    whyItIsNeeded: string;
    howItWorks: string;
    realLifeExampleTitle: string;
    realLifeExample: string;
    keyRule: string;
  };
  /** Section C: Interactive Visualizer via Registry */
  visualizer: VisualizerConfig;
  /** Section D: Highlighted code example */
  codeExample: {
    filename: string;
    code: string;
    caption: string;
  };
  /** Section E: Step-by-step trace matching codeExample */
  executionTrace: ExecutionTrace;
  /** Optional stdin lines used when codeExample calls input() */
  traceStdin?: string;
  /** Section F: Try It Yourself starter code & stdin */
  tryItYourself: {
    prompt: string;
    starterCode: string;
    starterStdin?: string;
  };
  /** Section G: Quick MCQ quiz */
  quiz: LessonQuizQuestion[];
  /** Section H: 3-5 exercises of increasing difficulty */
  practiceExercises: LessonPracticeExercise[];
  /** Section I: Key takeaways summary */
  summary: string[];
}
