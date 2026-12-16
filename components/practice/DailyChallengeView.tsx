import Link from "next/link";
import {
  ArrowRight,
  Bug,
  Calendar,
  CheckCircle2,
  Code2,
  Flame,
  Play,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import type { PracticeQuestion } from "@/lib/evaluator";
import { cn } from "@/lib/utils";

const DIFFICULTY_XP: Record<PracticeQuestion["difficulty"], number> = {
  Easy: 30,
  Medium: 45,
  Hard: 60,
};

const DIFFICULTY_VARIANT: Record<
  PracticeQuestion["difficulty"],
  "success" | "warning" | "error"
> = {
  Easy: "success",
  Medium: "warning",
  Hard: "error",
};

export interface ScheduledChallengeItem {
  dateLabel: string;
  offsetLabel: string;
  question: PracticeQuestion;
  isSolved: boolean;
}

export function DailyChallengeView({
  todayDateLabel,
  todayQuestion,
  isTodaySolved,
  upcomingQueue,
  totalSolvedCount,
  totalQuestionsCount,
}: {
  todayDateLabel: string;
  todayQuestion: PracticeQuestion;
  isTodaySolved: boolean;
  upcomingQueue: ScheduledChallengeItem[];
  totalSolvedCount: number;
  totalQuestionsCount: number;
}) {
  const isDebug = todayQuestion.questionType === "debug";
  const xpReward = DIFFICULTY_XP[todayQuestion.difficulty];
  const sampleTests = todayQuestion.testCases.filter((t) => !t.isHidden);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" className="font-mono text-[11px]">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              daily // {todayDateLabel}
            </Badge>
            {isTodaySolved ? (
              <Badge variant="success">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                Solved Today
              </Badge>
            ) : (
              <Badge variant="warning">
                <Flame className="h-3 w-3" aria-hidden="true" />
                Active Challenge
              </Badge>
            )}
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Daily Python Challenge
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            One curated coding or debug problem picked automatically each day
            from PyVision&apos;s {totalQuestionsCount}-question bank to keep your
            problem-solving streak sharp.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/practice" className={buttonVariants("outline", "sm")}>
            <Code2 className="h-4 w-4" aria-hidden="true" />
            All Problems ({totalSolvedCount}/{totalQuestionsCount})
          </Link>
          <Link
            href={`/practice/${todayQuestion.slug}`}
            className={buttonVariants("primary", "sm")}
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            {isTodaySolved ? "Review Solution" : "Solve Today's Challenge"}
          </Link>
        </div>
      </div>

      {/* Featured Today's Challenge Card */}
      <Card className="group/daily relative overflow-hidden border-accent-primary/45 bg-gradient-to-br from-card via-background-secondary/80 to-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-primary/75 hover:shadow-[0_22px_50px_-16px_rgba(139,92,246,0.45)]">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-100 bg-gradient-to-r from-accent-secondary via-accent-primary to-success"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-primary/35 blur-3xl opacity-60 transition-opacity duration-300 group-hover/daily:opacity-90"
        />

        <CardHeader className="relative pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={DIFFICULTY_VARIANT[todayQuestion.difficulty]}>
                {todayQuestion.difficulty}
              </Badge>
              <Badge variant="outline" className="font-mono text-[11px]">
                {todayQuestion.topic}
              </Badge>
              {typeof todayQuestion.moduleId === "number" ? (
                <Badge variant="secondary" className="font-mono text-[11px]">
                  Module {todayQuestion.moduleId}
                </Badge>
              ) : null}
              {isDebug ? (
                <Badge variant="warning" className="text-[11px]">
                  <Bug className="h-3 w-3" aria-hidden="true" />
                  Debug &amp; Fix
                </Badge>
              ) : null}
            </div>

            <Badge variant="success" className="font-mono">
              <Zap className="h-3 w-3" aria-hidden="true" />
              +{xpReward} XP
            </Badge>
          </div>

          <CardTitle className="mt-3 text-xl transition-colors group-hover/daily:text-accent-primary sm:text-2xl">
            {todayQuestion.title}
          </CardTitle>
          <CardDescription className="mt-1 text-sm text-text-secondary">
            {todayQuestion.problemStatement}
          </CardDescription>
        </CardHeader>

        <CardContent className="relative space-y-5">
          {/* Input / Output Preview */}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-background/70 p-3.5 text-xs">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-secondary">
                {"// input format"}
              </p>
              <p className="mt-1 text-text-secondary">
                {todayQuestion.inputDescription}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-3.5 text-xs">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-success">
                {"// expected output"}
              </p>
              <p className="mt-1 text-text-secondary">
                {todayQuestion.outputDescription}
              </p>
            </div>
          </div>

          {sampleTests.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {sampleTests.slice(0, 2).map((tc) => (
                <div
                  key={tc.id}
                  className="rounded-xl border border-border bg-background-secondary/80 p-3 font-mono text-xs"
                >
                  <p className="text-[10px] font-semibold uppercase text-text-secondary">
                    {tc.label}
                  </p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[10px] text-text-secondary">
                        Input:
                      </span>
                      <pre className="mt-0.5 whitespace-pre-wrap rounded bg-background px-2 py-1 text-text-primary">
                        {tc.input || "(none)"}
                      </pre>
                    </div>
                    <div>
                      <span className="text-[10px] text-text-secondary">
                        Output:
                      </span>
                      <pre className="mt-0.5 whitespace-pre-wrap rounded bg-background px-2 py-1 text-success">
                        {tc.expectedOutput}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
            <div className="flex items-center gap-2 font-mono text-xs text-text-secondary">
              <Terminal className="h-4 w-4 text-accent-primary" aria-hidden="true" />
              <span>{todayQuestion.testCases.length} automated Pyodide test cases</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/ai-tutor"
                className={buttonVariants("outline", "sm")}
              >
                <Sparkles className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                Ask AI Tutor
              </Link>
              <Link
                href={`/practice/${todayQuestion.slug}`}
                className={buttonVariants("primary", "md")}
              >
                {isTodaySolved ? "Revisit in Runner" : "Launch Code Runner"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Rotation Queue */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">
            Upcoming Rotation Queue
          </h2>
          <span className="font-mono text-xs text-text-secondary">
            next 4 scheduled challenges
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {upcomingQueue.map((item) => (
            <Link
              key={`${item.offsetLabel}-${item.question.slug}`}
              href={`/practice/${item.question.slug}`}
              className="group/upq relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card/85 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-secondary/60 hover:bg-card hover:shadow-[0_14px_34px_-14px_rgba(59,130,246,0.38)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-secondary to-accent-primary transition-transform duration-300 ease-out group-hover/upq:scale-x-100"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-accent-secondary">
                    {item.offsetLabel} · {item.dateLabel}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Badge
                      variant={DIFFICULTY_VARIANT[item.question.difficulty]}
                      className="text-[10px]"
                    >
                      {item.question.difficulty}
                    </Badge>
                    {item.isSolved ? (
                      <Badge variant="success" className="text-[10px]">
                        Solved
                      </Badge>
                    ) : null}
                  </div>
                </div>
                <p
                  className={cn(
                    "text-sm font-semibold text-text-primary transition-colors group-hover/upq:text-accent-secondary"
                  )}
                >
                  {item.question.title}
                </p>
                <p className="text-xs text-text-secondary">
                  {item.question.shortDescription}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[11px] text-text-secondary">
                <span>{item.question.topic}</span>
                <span className="inline-flex items-center gap-1 text-accent-secondary group-hover/upq:translate-x-1 transition-transform">
                  Preview
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
