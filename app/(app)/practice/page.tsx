import Link from "next/link";
import { BookOpen, Code2 } from "lucide-react";
import { PracticeLibraryClient } from "@/components/practice/PracticeLibraryClient";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  ALL_PRACTICE_QUESTIONS,
  ALL_PRACTICE_TOPICS,
  POPULATED_PRACTICE_TOPICS,
  getTopicQuestionCounts,
} from "@/content/questions";
import type { PracticeQuestionType } from "@/lib/evaluator";
import { getServerSolvedQuestionSlugs } from "@/lib/progress/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Practice Library",
  description:
    "Solve beginner Python coding challenges and Module 1–8 debugging problems with real Pyodide test-case evaluation.",
};

export default async function PracticePage({
  searchParams,
}: {
  searchParams?: Promise<{ module?: string; type?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const parsedMod = Number(params.module);
  const initialModule: number | "All" =
    Number.isInteger(parsedMod) &&
    ALL_PRACTICE_QUESTIONS.some((q) => q.moduleId === parsedMod)
      ? parsedMod
      : "All";
  const initialType: "All" | PracticeQuestionType =
    params.type === "debug" || params.type === "coding" ? params.type : "All";

  const topicCounts = getTopicQuestionCounts();
  const solvedSlugs = await getServerSolvedQuestionSlugs();
  const debugCount = ALL_PRACTICE_QUESTIONS.filter(
    (q) => q.questionType === "debug"
  ).length;
  const codingCount = ALL_PRACTICE_QUESTIONS.length - debugCount;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">Practice Library</Badge>
            <Badge variant="success">{codingCount} Coding Problems</Badge>
            <Badge variant="warning">{debugCount} Debug Challenges</Badge>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Python Coding &amp; Debugging Practice
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            Every problem (including Debug challenges across Modules 1–17)
            includes sample and hidden test cases evaluated in real
            Python (Pyodide) right in your browser.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/learn/python" className={buttonVariants("outline", "sm")}>
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Learn Roadmap
          </Link>
          <Link href="/playground" className={buttonVariants("ghost", "sm")}>
            <Code2 className="h-4 w-4" aria-hidden="true" />
            Open Playground
          </Link>
        </div>
      </div>

      <PracticeLibraryClient
        questions={ALL_PRACTICE_QUESTIONS}
        allTopics={ALL_PRACTICE_TOPICS}
        populatedTopics={POPULATED_PRACTICE_TOPICS}
        topicCounts={topicCounts}
        solvedSlugs={solvedSlugs}
        initialModule={initialModule}
        initialType={initialType}
      />
    </div>
  );
}
