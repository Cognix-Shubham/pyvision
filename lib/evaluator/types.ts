export type PracticeDifficulty = "Easy" | "Medium" | "Hard";

export type PracticeQuestionType = "coding" | "debug";

export type PracticeTopic =
  | "Python Intro"
  | "Variables"
  | "Data Types"
  | "Input/Output"
  | "Operators"
  | "Conditions"
  | "Loops"
  | "Strings"
  | "Lists"
  | "Tuples & Sets"
  | "Dictionaries"
  | "Functions"
  | "Recursion"
  | "File Handling"
  | "OOP";

export interface PracticeTestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden: boolean;
  label?: string;
  timeoutMs?: number;
}

export interface PracticeQuestion {
  slug: string;
  title: string;
  topic: PracticeTopic;
  questionType?: PracticeQuestionType;
  moduleId?: number;
  difficulty: PracticeDifficulty;
  shortDescription: string;
  problemStatement: string;
  inputDescription: string;
  outputDescription: string;
  constraints: string[];
  starterCode: string;
  testCases: PracticeTestCase[];
  /** Progressive 4-level hints */
  hints: [string, string, string, string];
  /** Hidden until student requests */
  solutionCode: string;
  solutionExplanation: string;
}

export interface TestCaseEvaluationResult {
  testId: string;
  label: string;
  isHidden: boolean;
  passed: boolean;
  inputPreview: string;
  expectedOutput: string;
  actualOutput: string;
  stderr: string;
  timedOut: boolean;
  durationMs: number;
  failureHint: string | null;
}

export interface PracticeEvaluationSummary {
  allPassed: boolean;
  passedCount: number;
  totalCount: number;
  emptySubmission: boolean;
  results: TestCaseEvaluationResult[];
  summaryMessage: string;
}
