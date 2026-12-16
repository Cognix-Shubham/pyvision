"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Bug,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Loader2,
  Lock,
  Play,
  RefreshCw,
  RotateCcw,
  Square,
  XCircle,
} from "lucide-react";
import { AiAssistantPanel } from "@/components/ai/AiAssistantPanel";
import { CodeBlock } from "@/components/lesson/CodeBlock";
import { PythonEditor } from "@/components/playground";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import type { QuestionNumberMeta } from "@/content/questions";
import {
  evaluatePracticeSubmission,
  type PracticeDifficulty,
  type PracticeEvaluationSummary,
  type PracticeQuestion,
  type TestCaseEvaluationResult,
} from "@/lib/evaluator";
import {
  fetchClientQuestionSolvedStatus,
  savePracticeSubmissionAndSyncBadges,
} from "@/lib/progress";
import { PyodideWorkerClient } from "@/lib/pyodide";
import { useAuth } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export interface PracticeProblemClientProps {
  question: PracticeQuestion;
  numberMeta?: QuestionNumberMeta | null;
}

const DIFFICULTY_BADGE: Record<PracticeDifficulty, BadgeVariant> = {
  Easy: "success",
  Medium: "warning",
  Hard: "error",
};

const HINT_LEVEL_LABELS = [
  "Level 1 · Conceptual Clue",
  "Level 2 · Logical Direction",
  "Level 3 · Specific Guidance",
  "Level 4 · Step-by-Step Approach",
];

export function PracticeProblemClient({
  question,
  numberMeta = null,
}: PracticeProblemClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { isDemoMode, user, refreshSession } = useAuth();

  const [code, setCode] = React.useState(question.starterCode);
  const [revealedHints, setRevealedHints] = React.useState(0);
  const [showSolution, setShowSolution] = React.useState(false);
  const [solvedSlug, setSolvedSlug] = React.useState<string | null>(null);
  const isAlreadySolved =
    !isDemoMode && Boolean(user) && solvedSlug === question.slug;

  const [runtimeState, setRuntimeState] = React.useState<
    "loading" | "ready" | "init_error"
  >("loading");
  const [initError, setInitError] = React.useState<string | null>(null);

  const [isEvaluating, setIsEvaluating] = React.useState(false);
  const [evalProgress, setEvalProgress] = React.useState<{
    completed: number;
    total: number;
  } | null>(null);
  const [liveResults, setLiveResults] = React.useState<
    TestCaseEvaluationResult[]
  >([]);
  const [summary, setSummary] =
    React.useState<PracticeEvaluationSummary | null>(null);

  const clientRef = React.useRef<PyodideWorkerClient | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    if (isDemoMode || !user) {
      return;
    }

    fetchClientQuestionSolvedStatus(question.slug).then((solved) => {
      if (!cancelled && solved) {
        setSolvedSlug(question.slug);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isDemoMode, question.slug, user]);

  React.useEffect(() => {
    const client = new PyodideWorkerClient({
      onRuntimeStateChange: (state, errMsg) => {
        setRuntimeState(state);
        setInitError(errMsg ?? null);
      },
    });
    clientRef.current = client;

    client.init().catch(() => {
      // Handled via onRuntimeStateChange
    });

    return () => {
      client.dispose();
      clientRef.current = null;
    };
  }, []);

  const handleRunTests = React.useCallback(async () => {
    const client = clientRef.current;
    if (!client || isEvaluating || runtimeState === "init_error") return;

    setIsEvaluating(true);
    setSummary(null);
    setLiveResults([]);
    setEvalProgress({ completed: 0, total: question.testCases.length });

    try {
      const result = await evaluatePracticeSubmission({
        client,
        question,
        code,
        onProgress: (completed, total, latest) => {
          setEvalProgress({ completed, total });
          setLiveResults((prev) => [...prev, latest]);
        },
      });
      setSummary(result);
      setLiveResults(result.results);

      if (!isDemoMode && user) {
        const persisted = await savePracticeSubmissionAndSyncBadges({
          questionSlug: question.slug,
          code,
          passed: result.allPassed,
          passedCount: result.passedCount,
          totalCount: result.totalCount,
        });

        if (persisted.persisted) {
          if (result.allPassed) {
            setSolvedSlug(question.slug);
            toast({
              title: persisted.xpGained > 0 ? "Problem Solved!" : "Solution Verified",
              description:
                persisted.xpGained > 0
                  ? `Earned +${persisted.xpGained} XP · Streak: ${persisted.currentStreak ?? 1} day(s)`
                  : "Submission recorded (XP already awarded for this problem).",
              variant: "success",
            });
          } else {
            toast({
              title: "Attempt Recorded",
              description: `${result.passedCount}/${result.totalCount} test cases passed.`,
              variant: "info",
            });
          }

          for (const badge of persisted.unlockedBadges) {
            toast({
              title: `Badge Unlocked: ${badge.title}!`,
              description: `${badge.description} (+${badge.xpReward} XP)`,
              variant: "success",
            });
          }

          await refreshSession();
          router.refresh();
        } else if (persisted.reason === "error" || persisted.reason === "not_seeded") {
          toast({
            title: "Submission Not Saved",
            description: persisted.message,
            variant: "warning",
          });
        }
      }
    } finally {
      setIsEvaluating(false);
      setEvalProgress(null);
    }
  }, [code, isDemoMode, isEvaluating, question, refreshSession, router, runtimeState, toast, user]);

  const handleStop = () => {
    clientRef.current?.stopAndRestart("Evaluation stopped by user.");
    setIsEvaluating(false);
    setEvalProgress(null);
  };

  const handleResetCode = () => {
    if (isEvaluating) {
      handleStop();
    }
    setCode(question.starterCode);
    setSummary(null);
    setLiveResults([]);
  };

  const handleRetryInit = () => {
    setInitError(null);
    setRuntimeState("loading");
    clientRef.current?.retryInit().catch(() => {
      // Handled via callback
    });
  };

  const visibleSamples = question.testCases.filter((tc) => !tc.isHidden);
  const hiddenCount = question.testCases.length - visibleSamples.length;
  const displayResults = summary ? summary.results : liveResults;

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Title */}
      <div className="flex flex-col justify-between gap-3 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={
                question.moduleId
                  ? `/practice?module=${question.moduleId}`
                  : "/practice"
              }
              className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {question.moduleId
                ? `Back to Module ${question.moduleId}`
                : "Back to Practice Library"}
            </Link>
            {numberMeta?.prevInModule ? (
              <Link
                href={`/practice/${numberMeta.prevInModule.slug}`}
                className="font-mono text-xs text-text-secondary hover:text-accent-primary"
              >
                ← #{numberMeta.prevInModule.formattedNumber}
              </Link>
            ) : null}
            {numberMeta?.nextInModule ? (
              <Link
                href={`/practice/${numberMeta.nextInModule.slug}`}
                className="font-mono text-xs text-text-secondary hover:text-accent-primary"
              >
                #{numberMeta.nextInModule.formattedNumber} →
              </Link>
            ) : null}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {numberMeta ? (
              <Badge variant="primary" className="font-mono">
                {question.moduleId
                  ? `M${String(question.moduleId).padStart(2, "0")} · #${numberMeta.formattedNumber} / ${numberMeta.moduleTotal}`
                  : `#${numberMeta.formattedNumber}`}
              </Badge>
            ) : null}
            <Badge variant="secondary">{question.topic}</Badge>
            {question.questionType === "debug" ? (
              <Badge variant="warning">
                <Bug className="h-3 w-3" aria-hidden="true" />
                Debug &amp; Fix
              </Badge>
            ) : null}
            {question.moduleId ? (
              <Badge variant="outline">Module {question.moduleId}</Badge>
            ) : null}
            <Badge variant={DIFFICULTY_BADGE[question.difficulty]}>
              {question.difficulty}
            </Badge>
            <Badge variant="outline">
              {visibleSamples.length} sample + {hiddenCount} hidden tests
            </Badge>
            {isAlreadySolved ? (
              <Badge variant="success">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                Solved
              </Badge>
            ) : null}
          </div>

          <h1 className="mt-2.5 flex flex-wrap items-center gap-2.5 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {numberMeta ? (
              <span className="rounded-lg border border-accent-primary/35 bg-accent-primary/15 px-2.5 py-0.5 font-mono text-lg font-bold text-accent-primary sm:text-xl">
                {numberMeta.formattedNumber}
              </span>
            ) : null}
            <span>{question.title}</span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {runtimeState === "loading" ? (
            <Badge variant="secondary">
              <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
              Loading Python...
            </Badge>
          ) : runtimeState === "init_error" ? (
            <Badge variant="error">
              <AlertCircle className="h-3 w-3" aria-hidden="true" />
              Runtime Error
            </Badge>
          ) : isEvaluating && evalProgress ? (
            <Badge variant="primary">
              <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
              Running Test {Math.min(evalProgress.completed + 1, evalProgress.total)} /{" "}
              {evalProgress.total}
            </Badge>
          ) : (
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Python Ready
            </Badge>
          )}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Problem Description, Examples, Hints, Solution */}
        <div className="space-y-5 lg:col-span-5">
          <Card className="group/pc relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent-primary/55 hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.35)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent-primary/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/pc:opacity-70"
            />
            <CardHeader className="relative">
              <CardTitle className="text-base transition-colors group-hover/pc:text-accent-primary">
                Problem Statement
              </CardTitle>
            </CardHeader>
            <CardContent className="relative space-y-4 text-sm leading-relaxed text-text-secondary">
              <p className="whitespace-pre-line text-text-primary">
                {question.problemStatement}
              </p>

              <div className="space-y-3 border-t border-border pt-3">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-accent-secondary">
                    Input Format
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed">
                    {question.inputDescription}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-accent-secondary">
                    Expected Output
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed">
                    {question.outputDescription}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-accent-secondary">
                    Constraints
                  </h3>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-xs">
                    {question.constraints.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Example Test Cases */}
          <Card className="group/ex relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent-secondary/55 hover:shadow-[0_14px_34px_-12px_rgba(59,130,246,0.35)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent-secondary/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/ex:opacity-70"
            />
            <CardHeader className="relative pb-2">
              <CardTitle className="text-base transition-colors group-hover/ex:text-accent-secondary">
                Example Test Cases
              </CardTitle>
              <CardDescription>
                Evaluation also runs {hiddenCount} additional hidden test cases.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative space-y-3">
              {visibleSamples.map((sample, idx) => (
                <div
                  key={sample.id}
                  className="rounded-xl border border-border bg-background-secondary/70 p-3 text-xs transition-all duration-200 hover:translate-x-1 hover:border-accent-secondary/50 hover:bg-card"
                >
                  <p className="font-semibold text-text-primary">
                    Example {idx + 1}
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-text-secondary">
                        Input (stdin)
                      </span>
                      <pre className="mt-1 rounded-lg bg-background p-2 font-mono text-text-primary">
                        {sample.input || "(empty)"}
                      </pre>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-text-secondary">
                        Expected Output
                      </span>
                      <pre className="mt-1 rounded-lg bg-background p-2 font-mono text-success">
                        {sample.expectedOutput}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Progressive 4-Level Hints */}
          <Card className="group/hints relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-warning/55 hover:shadow-[0_14px_34px_-12px_rgba(245,158,11,0.32)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-warning/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/hints:opacity-70"
            />
            <CardHeader className="relative pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Lightbulb
                    className="h-4 w-4 text-warning transition-transform duration-300 group-hover/hints:scale-110 group-hover/hints:-rotate-6"
                    aria-hidden="true"
                  />
                  Progressive Hints ({revealedHints}/4)
                </CardTitle>
                {revealedHints < question.hints.length ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setRevealedHints((prev) =>
                        Math.min(question.hints.length, prev + 1)
                      )
                    }
                  >
                    Reveal Hint {revealedHints + 1}
                  </Button>
                ) : null}
              </div>
              <CardDescription>
                Reveal hints one step at a time when stuck — try solving it
                yourself before checking the solution.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-2.5">
              {revealedHints === 0 ? (
                <p className="rounded-lg border border-dashed border-border p-3 text-xs text-text-secondary">
                  No hints revealed yet. Click &ldquo;Reveal Hint 1&rdquo; if you need a clue.
                </p>
              ) : (
                question.hints.slice(0, revealedHints).map((hint, idx) => (
                  <div
                    key={HINT_LEVEL_LABELS[idx]}
                    className="rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs leading-relaxed transition-all duration-200 hover:translate-x-1 hover:border-warning/60"
                  >
                    <p className="font-semibold text-warning">
                      {HINT_LEVEL_LABELS[idx]}
                    </p>
                    <p className="mt-1 text-text-primary">{hint}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Hidden Solution Explanation */}
          <Card className="group/sol relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-success/55 hover:shadow-[0_14px_34px_-12px_rgba(34,197,94,0.32)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-success/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/sol:opacity-70"
            />
            <CardHeader className="relative pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-base">
                  Solution &amp; Explanation
                </CardTitle>
                <Button
                  variant={showSolution ? "ghost" : "outline"}
                  size="sm"
                  onClick={() => setShowSolution((prev) => !prev)}
                >
                  {showSolution ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      Hide Solution
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Show Solution
                    </>
                  )}
                </Button>
              </div>
              {!showSolution ? (
                <CardDescription>
                  Hidden until you explicitly ask to view it.
                </CardDescription>
              ) : null}
            </CardHeader>

            {showSolution ? (
              <CardContent className="space-y-3">
                <CodeBlock
                  code={question.solutionCode}
                  filename={`${question.slug}.py`}
                />
                <div className="rounded-lg border border-border bg-background-secondary/80 p-3 text-xs leading-relaxed text-text-secondary">
                  <strong className="text-text-primary">Explanation: </strong>
                  {question.solutionExplanation}
                </div>
              </CardContent>
            ) : null}
          </Card>
        </div>

        {/* Right Column: Monaco Editor + Test Runner Results */}
        <div className="space-y-4 lg:col-span-7">
          {runtimeState === "init_error" ? (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-xl border border-error/40 bg-error/10 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="text-xs">
                <p className="font-semibold text-text-primary">
                  Failed to load Pyodide worker
                </p>
                <p className="mt-0.5 text-text-secondary">
                  {initError || "Check your connection and retry."}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={handleRetryInit}>
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry
              </Button>
            </div>
          ) : null}

          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-2 p-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleRunTests}
                  disabled={isEvaluating || runtimeState !== "ready"}
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  {isEvaluating ? "Running Tests..." : "Run & Evaluate All Tests"}
                </Button>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleStop}
                  disabled={!isEvaluating}
                >
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  Stop
                </Button>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetCode}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Starter Code
              </Button>
            </CardContent>
          </Card>

          {question.questionType === "debug" ? (
            <div className="flex items-center gap-2 rounded-xl border border-warning/35 bg-warning/10 px-4 py-2.5 text-xs text-text-primary">
              <Bug className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
              <span>
                <strong>Buggy Starter Code:</strong> Read the problem, spot the
                bug below, and fix it so all test cases pass.
              </span>
            </div>
          ) : null}

          <PythonEditor
            value={code}
            onChange={setCode}
            onRunShortcut={handleRunTests}
            height="320px"
          />

          {/* Summary Banner */}
          {summary ? (
            <div
              role="status"
              className={cn(
                "flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center",
                summary.allPassed
                  ? "border-success/50 bg-success/10"
                  : "border-error/40 bg-error/10"
              )}
            >
              <div className="flex items-start gap-2.5">
                {summary.allPassed ? (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-success"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-error"
                    aria-hidden="true"
                  />
                )}
                <div>
                    <p className="text-sm font-semibold text-text-primary">
                    {summary.allPassed
                      ? "Passed! All test cases succeeded."
                      : `${summary.passedCount} / ${summary.totalCount} Tests Passed`}
                  </p>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    {summary.summaryMessage}
                  </p>
                  {isDemoMode || !user ? (
                    <p className="mt-1 text-[11px] text-warning">
                      {isDemoMode
                        ? "Demo Mode: submissions are not saved to a database."
                        : "Guest mode: log in to save submissions and earn XP & badges."}
                    </p>
                  ) : null}
                </div>
              </div>

              {summary.allPassed ? (
                <Link
                  href="/practice"
                  className={buttonVariants("outline", "sm")}
                >
                  More Problems
                </Link>
              ) : (
                <Button variant="outline" size="sm" onClick={handleRunTests}>
                  Retry Evaluation
                </Button>
              )}
            </div>
          ) : null}

          {/* Per-Test Results */}
          <Card className="group/res relative overflow-hidden transition-all duration-300 hover:border-border-strong">
            <CardHeader className="border-b border-border py-3">
              <CardTitle className="text-sm font-semibold">
                Test Case Results ({displayResults.length}/{question.testCases.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              {displayResults.length === 0 ? (
                <p className="text-xs text-text-secondary">
                  Click &ldquo;Run &amp; Evaluate All Tests&rdquo; (or press{" "}
                  <kbd className="rounded border border-border-strong bg-background-secondary px-1 py-0.5 font-mono text-[11px]">
                    Ctrl/Cmd + Enter
                  </kbd>
                  ) to run your code against all visible and hidden test cases.
                </p>
              ) : (
                displayResults.map((res) => (
                  <div
                    key={res.testId}
                    className={cn(
                      "rounded-xl border p-3.5 text-xs transition-all duration-200 hover:translate-x-1",
                      res.passed
                        ? "border-success/35 bg-success/5 hover:border-success/65 hover:bg-success/10"
                        : "border-error/40 bg-error/5 hover:border-error/70 hover:bg-error/10"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {res.passed ? (
                          <CheckCircle2
                            className="h-4 w-4 text-success"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="h-4 w-4 text-error"
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-semibold text-text-primary">
                          {res.label}
                        </span>
                        {res.isHidden ? (
                          <Badge variant="outline" className="text-[10px]">
                            <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                            Hidden
                          </Badge>
                        ) : null}
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge variant={res.passed ? "success" : "error"}>
                          {res.passed ? "Passed" : "Failed"}
                        </Badge>
                        <span className="font-mono text-[11px] text-text-secondary">
                          {res.durationMs}ms
                        </span>
                      </div>
                    </div>

                    {!res.passed ? (
                      <div className="mt-3 space-y-2.5 border-t border-border/60 pt-2.5">
                        {!res.isHidden ? (
                          <div>
                            <span className="text-[11px] uppercase tracking-wider text-text-secondary">
                              Input (stdin)
                            </span>
                            <pre className="mt-1 rounded-lg bg-background p-2 font-mono text-text-primary">
                              {res.inputPreview}
                            </pre>
                          </div>
                        ) : null}

                        <div className="grid gap-2 sm:grid-cols-2">
                          <div>
                            <span className="text-[11px] uppercase tracking-wider text-text-secondary">
                              Expected Output
                            </span>
                            <pre className="mt-1 whitespace-pre-wrap rounded-lg bg-background p-2 font-mono text-success">
                              {res.expectedOutput || "(empty)"}
                            </pre>
                          </div>
                          <div>
                            <span className="text-[11px] uppercase tracking-wider text-text-secondary">
                              Actual Output
                            </span>
                            <pre className="mt-1 whitespace-pre-wrap rounded-lg bg-background p-2 font-mono text-error">
                              {res.actualOutput || "(no output)"}
                            </pre>
                          </div>
                        </div>

                        {res.stderr ? (
                          <div>
                            <span className="text-[11px] uppercase tracking-wider text-error">
                              Python Error / Timeout
                            </span>
                            <pre className="mt-1 whitespace-pre-wrap rounded-lg bg-background p-2 font-mono text-error">
                              {res.stderr}
                            </pre>
                          </div>
                        ) : null}

                        {res.failureHint ? (
                          <div className="rounded-lg border border-warning/30 bg-warning/10 p-2.5 text-text-primary">
                            <strong className="text-warning">Hint: </strong>
                            {res.failureHint}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <AiAssistantPanel
            code={code}
            errorMessage={
              displayResults.find((item) => item.stderr)?.stderr ?? ""
            }
            contextTitle={`Practice: ${question.title}`}
          />
        </div>
      </div>
    </div>
  );
}
