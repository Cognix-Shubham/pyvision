export type ProjectDifficulty = "Beginner" | "Easy" | "Intermediate" | "Hard";

export interface ProjectStep {
  stepNumber: number;
  title: string;
  instruction: string;
  whyItMatters: string;
  codeSnippet?: string;
}

export interface ProjectPartExplanation {
  partTitle: string;
  codeSnippet: string;
  whyWritten: string;
}

export interface GuidedProject {
  slug:
    | "calculator"
    | "number-guessing-game"
    | "simple-quiz"
    | "to-do-list"
    | "student-grade-calculator"
    | "temperature-unit-converter"
    | "tip-bill-splitter"
    | "atm-bank-simulator"
    | "password-strength-analyzer";
  title: string;
  difficulty: ProjectDifficulty;
  estimatedMinutes: number;
  conceptsUsed: string[];
  description: string;
  objectives: string[];
  steps: ProjectStep[];
  starterCode: string;
  sampleStdin: string;
  expectedOutput: string;
  finalSolution: string;
  whyEachPart: ProjectPartExplanation[];
}
