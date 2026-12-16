"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Eye,
  Lightbulb,
  ListChecks,
  Loader2,
  LogIn,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { PythonPlayground } from "@/components/playground";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import { StepTraceViewer, VisualizerHost } from "@/components/visualizers";
import type { LessonContent } from "@/content/lessons/types";
import {
  fetchClientLessonProgress,
  saveLessonProgressAndSyncBadges,
} from "@/lib/progress";
import { useAuth } from "@/lib/supabase";
import { CodeBlock } from "./CodeBlock";
import { LessonPracticeList } from "./LessonPracticeList";
import { LessonQuiz } from "./LessonQuiz";

export interface LessonNavLink {
  slug: string;
  title: string;
  lessonNumber: string;
}

export interface LessonTemplateProps {
  lesson: LessonContent;
  prevLesson: LessonNavLink | null;
  nextLesson: LessonNavLink | null;
}

export function LessonTemplate({
  lesson,
  prevLesson,
  nextLesson,
}: LessonTemplateProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { isDemoMode, user, refreshSession } = useAuth();

  const [editorResetKey, setEditorResetKey] = React.useState(0);
  const [editorStarterCode, setEditorStarterCode] = React.useState(
    lesson.tryItYourself.starterCode
  );
  const tryItRef = React.useRef<HTMLElement | null>(null);

  const [completedRecordSlug, setCompletedRecordSlug] = React.useState<{
    slug: string;
    completed: boolean;
    quizScore: number | null;
    quizTotal: number | null;
  } | null>(null);
  const [isSavingLesson, setIsSavingLesson] = React.useState(false);
  const [isSavingQuiz, setIsSavingQuiz] = React.useState(false);

  const isCompleted =
    !isDemoMode &&
    Boolean(user) &&
    completedRecordSlug?.slug === lesson.slug &&
    completedRecordSlug.completed;
  const savedQuizScore =
    !isDemoMode && user && completedRecordSlug?.slug === lesson.slug
      ? completedRecordSlug.quizScore
      : null;
  const savedQuizTotal =
    !isDemoMode && user && completedRecordSlug?.slug === lesson.slug
      ? completedRecordSlug.quizTotal
      : null;

  React.useEffect(() => {
    let cancelled = false;
    if (isDemoMode || !user) {
      return;
    }

    fetchClientLessonProgress(lesson.slug).then((record) => {
      if (cancelled || !record) return;
      setCompletedRecordSlug({
        slug: lesson.slug,
        completed: record.completed,
        quizScore: record.quizScore,
        quizTotal: record.quizTotal,
      });
    });

    return () => {
      cancelled = true;
    };
  }, [isDemoMode, lesson.slug, user]);

  const notifyProgressOutcome = React.useCallback(
    (result: Awaited<ReturnType<typeof saveLessonProgressAndSyncBadges>>, actionLabel: string) => {
      if (!result.persisted) {
        if (result.reason === "error" || result.reason === "not_seeded") {
          toast({
            title: "Progress Could Not Be Saved",
            description: result.message,
            variant: "warning",
          });
        }
        return;
      }

      if (result.newlyCompleted || result.xpGained > 0) {
        toast({
          title: actionLabel,
          description:
            result.xpGained > 0
              ? `Earned +${result.xpGained} XP · Streak: ${result.currentStreak ?? 1} day(s)`
              : "Progress saved to your learning profile.",
          variant: "success",
        });
      } else {
        toast({
          title: actionLabel,
          description: "Saved to your learning profile.",
          variant: "info",
        });
      }

      for (const badge of result.unlockedBadges) {
        toast({
          title: `Badge Unlocked: ${badge.title}!`,
          description: `${badge.description} (+${badge.xpReward} XP)`,
          variant: "success",
        });
      }
    },
    [toast]
  );

  const handleMarkLessonComplete = async () => {
    if (isDemoMode || !user || isSavingLesson) return;
    setIsSavingLesson(true);
    try {
      const result = await saveLessonProgressAndSyncBadges({
        lessonSlug: lesson.slug,
        markCompleted: true,
        quizScore: savedQuizScore,
        quizTotal: savedQuizTotal,
      });

      if (result.persisted && result.completed) {
        setCompletedRecordSlug((prev) => ({
          slug: lesson.slug,
          completed: true,
          quizScore: prev?.slug === lesson.slug ? prev.quizScore : savedQuizScore,
          quizTotal: prev?.slug === lesson.slug ? prev.quizTotal : savedQuizTotal,
        }));
        await refreshSession();
        router.refresh();
      }
      notifyProgressOutcome(
        result,
        result.newlyCompleted ? "Lesson Completed!" : "Lesson Progress Updated"
      );
    } finally {
      setIsSavingLesson(false);
    }
  };

  const handleQuizCompleted = React.useCallback(
    async (score: number, total: number) => {
      if (isDemoMode || !user) return;
      setIsSavingQuiz(true);
      try {
        const result = await saveLessonProgressAndSyncBadges({
          lessonSlug: lesson.slug,
          markCompleted: false,
          quizScore: score,
          quizTotal: total,
        });

        if (result.persisted) {
          setCompletedRecordSlug((prev) => {
            const prevScore = prev?.slug === lesson.slug ? prev.quizScore : null;
            const prevCompleted = prev?.slug === lesson.slug ? prev.completed : false;
            return {
              slug: lesson.slug,
              completed: Boolean(result.completed || prevCompleted),
              quizScore: prevScore !== null ? Math.max(prevScore, score) : score,
              quizTotal: total,
            };
          });
          await refreshSession();
          router.refresh();
        }

        notifyProgressOutcome(
          result,
          score === total ? "Perfect Quiz Score!" : `Quiz Saved (${score}/${total})`
        );
      } finally {
        setIsSavingQuiz(false);
      }
    },
    [isDemoMode, lesson.slug, notifyProgressOutcome, refreshSession, router, user]
  );

  const handleLoadInEditor = (starterCode: string) => {
    setEditorStarterCode(starterCode);
    setEditorResetKey((prev) => prev + 1);
    tryItRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <article className="space-y-10 pb-8">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-secondary">
        <div className="flex items-center gap-2">
          <Link href="/learn/python" className="hover:text-text-primary">
            Learn Python
          </Link>
          <span>/</span>
          <span>
            Module {lesson.moduleId}: {lesson.moduleTitle}
          </span>
        </div>
        <Link href="/learn/python" className="text-accent-secondary hover:underline">
          All Modules
        </Link>
      </div>

      {/* Section A: Intro */}
      <section aria-labelledby="section-intro" className="border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">
            Module {lesson.moduleId} · Lesson {lesson.lessonNumber}
          </Badge>
          <Badge variant="outline">{lesson.difficulty}</Badge>
          <Badge variant="secondary">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {lesson.durationMinutes} min
          </Badge>
          {isCompleted ? (
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Completed
            </Badge>
          ) : null}
        </div>

        <h1
          id="section-intro"
          className="mt-4 text-2xl font-semibold tracking-tight text-text-primary sm:text-4xl"
        >
          {lesson.title}
        </h1>

        <Card className="mt-6">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent-secondary">
              <Compass className="h-4 w-4" aria-hidden="true" />
              A. Learning Objectives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-2 sm:grid-cols-2">
              {lesson.objectives.map((objective) => (
                <li
                  key={objective}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Section B: Simple Hinglish Explanation + Real-Life Example */}
      <section aria-labelledby="section-explanation" className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-accent-primary" aria-hidden="true" />
          <h2
            id="section-explanation"
            className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
          >
            B. Simple English Explanation
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "1. What It Means",
              body: lesson.explanation.whatItMeans,
              cardHover:
                "hover:border-accent-secondary/60 hover:shadow-[0_14px_34px_-12px_rgba(59,130,246,0.35)]",
              topBar: "bg-gradient-to-r from-accent-secondary to-accent-primary",
              glow: "from-accent-secondary/12 via-transparent to-transparent",
              badge:
                "border-accent-secondary/30 bg-accent-secondary/10 text-accent-secondary group-hover/b:bg-accent-secondary group-hover/b:text-white",
            },
            {
              step: "02",
              title: "2. Why It Is Needed",
              body: lesson.explanation.whyItIsNeeded,
              cardHover:
                "hover:border-accent-primary/60 hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.35)]",
              topBar: "bg-gradient-to-r from-accent-primary to-accent-secondary",
              glow: "from-accent-primary/12 via-transparent to-transparent",
              badge:
                "border-accent-primary/30 bg-accent-primary/10 text-accent-primary group-hover/b:bg-accent-primary group-hover/b:text-white",
            },
            {
              step: "03",
              title: "3. How It Works Internally",
              body: lesson.explanation.howItWorks,
              cardHover:
                "hover:border-success/55 hover:shadow-[0_14px_34px_-12px_rgba(34,197,94,0.3)]",
              topBar: "bg-gradient-to-r from-accent-secondary via-success to-accent-primary",
              glow: "from-success/12 via-transparent to-transparent",
              badge:
                "border-success/30 bg-success/10 text-success group-hover/b:bg-success group-hover/b:text-white",
            },
          ].map((item) => (
            <Card
              key={item.step}
              className={`group/b relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 ${item.cardHover}`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/b:scale-x-100 ${item.topBar}`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover/b:opacity-100 ${item.glow}`}
              />
              <CardHeader className="relative pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-sm text-accent-secondary transition-colors duration-200 group-hover/b:text-text-primary">
                    {item.title}
                  </CardTitle>
                  <span
                    className={`rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-semibold transition-colors duration-200 ${item.badge}`}
                  >
                    {item.step}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="relative text-sm leading-relaxed text-text-secondary transition-colors duration-200 group-hover/b:text-text-primary/90">
                {item.body}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          <Card className="group/ex relative overflow-hidden border-accent-primary/30 bg-accent-primary/5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-warning/60 hover:bg-accent-primary/10 hover:shadow-[0_14px_34px_-12px_rgba(245,158,11,0.32)] md:col-span-7">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-warning via-accent-primary to-accent-secondary transition-transform duration-300 ease-out group-hover/ex:scale-x-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-warning/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/ex:opacity-100"
            />
            <CardHeader className="relative pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Lightbulb
                  className="h-4 w-4 shrink-0 text-warning transition-transform duration-300 group-hover/ex:scale-110 group-hover/ex:-rotate-6"
                  aria-hidden="true"
                />
                Real-Life Example: {lesson.explanation.realLifeExampleTitle}
              </CardTitle>
            </CardHeader>
            <CardContent className="relative text-sm leading-relaxed text-text-primary">
              {lesson.explanation.realLifeExample}
            </CardContent>
          </Card>

          <Card className="group/rule relative overflow-hidden border-success/30 bg-success/5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-success/65 hover:bg-success/10 hover:shadow-[0_14px_34px_-12px_rgba(34,197,94,0.32)] md:col-span-5">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-success to-accent-secondary transition-transform duration-300 ease-out group-hover/rule:scale-x-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-success/12 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/rule:opacity-100"
            />
            <CardHeader className="relative pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles
                  className="h-4 w-4 shrink-0 text-success transition-transform duration-300 group-hover/rule:scale-110 group-hover/rule:rotate-12"
                  aria-hidden="true"
                />
                Key Rule to Remember
              </CardTitle>
            </CardHeader>
            <CardContent className="relative text-sm leading-relaxed text-text-primary">
              {lesson.explanation.keyRule}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Section C: Visual Explanation */}
      <section aria-labelledby="section-visual" className="space-y-4">
        <div className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
          <h2
            id="section-visual"
            className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
          >
            C. Interactive Visual Explanation
          </h2>
        </div>

        <VisualizerHost
          config={lesson.visualizer}
          fallbackTrace={lesson.executionTrace}
        />
      </section>

      {/* Section D: Code Example */}
      <section aria-labelledby="section-code" className="space-y-4">
        <div className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-accent-primary" aria-hidden="true" />
          <h2
            id="section-code"
            className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
          >
            D. Code Example
          </h2>
        </div>

        <CodeBlock
          code={lesson.codeExample.code}
          filename={lesson.codeExample.filename}
          caption={lesson.codeExample.caption}
        />
      </section>

      {/* Section E: Step-by-Step Execution */}
      <section aria-labelledby="section-trace" className="space-y-4">
        <div className="flex items-center gap-2">
          <PlayCircle className="h-5 w-5 text-success" aria-hidden="true" />
          <h2
            id="section-trace"
            className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
          >
            E. Step-by-Step Execution
          </h2>
        </div>

        <StepTraceViewer
          trace={lesson.executionTrace}
          title={`Tracing ${lesson.codeExample.filename}`}
          subtitle="Watch how variables and printed output change step by step on each line."
        />
      </section>

      {/* Section F: Try It Yourself */}
      <section
        ref={tryItRef}
        aria-labelledby="section-try-it"
        className="space-y-4 scroll-mt-20"
      >
        <div>
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-accent-secondary" aria-hidden="true" />
            <h2
              id="section-try-it"
              className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
            >
              F. Try It Yourself
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-text-secondary">
            {lesson.tryItYourself.prompt}
          </p>
        </div>

        <PythonPlayground
          key={`${lesson.slug}-${editorResetKey}`}
          initialCode={editorStarterCode}
          initialStdin={lesson.tryItYourself.starterStdin ?? ""}
          showSamples={false}
          editorHeight="260px"
        />
      </section>

      {/* Section G: Quick Quiz */}
      <section aria-labelledby="section-quiz" className="space-y-4">
        <div className="flex items-center gap-2">
          <ListChecks className="h-5 w-5 text-accent-primary" aria-hidden="true" />
          <h2
            id="section-quiz"
            className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
          >
            G. Quick Quiz (Check Your Understanding)
          </h2>
        </div>

        <LessonQuiz
          questions={lesson.quiz}
          savedScore={savedQuizScore}
          savedTotal={savedQuizTotal}
          isPersisting={isSavingQuiz}
          onQuizCompleted={handleQuizCompleted}
        />
      </section>

      {/* Section H: Practice Exercises */}
      <section aria-labelledby="section-practice" className="space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-warning" aria-hidden="true" />
            <h2
              id="section-practice"
              className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
            >
              H. Practice Exercises ({lesson.practiceExercises.length})
            </h2>
          </div>
          <p className="mt-1 text-sm text-text-secondary">
            Start with Easy and work up to Challenge by building the logic
            yourself.
          </p>
        </div>

        <LessonPracticeList
          exercises={lesson.practiceExercises}
          onLoadInEditor={handleLoadInEditor}
        />
      </section>

      {/* Section I: Summary */}
      <section aria-labelledby="section-summary" className="space-y-4">
        <h2
          id="section-summary"
          className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
        >
          I. Lesson Summary
        </h2>

        <Card className="border-border-strong bg-background-secondary/70">
          <CardContent className="p-5">
            <ul className="space-y-2.5">
              {lesson.summary.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-text-primary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Lesson Completion Bar */}
      <section aria-label="Lesson completion" className="rounded-xl border border-border-strong bg-card p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Award
                className={
                  isCompleted
                    ? "h-5 w-5 text-success"
                    : "h-5 w-5 text-accent-primary"
                }
                aria-hidden="true"
              />
              <h2 className="text-base font-semibold text-text-primary">
                {isCompleted
                  ? "Lesson Completed"
                  : "Finish This Lesson & Track Progress"}
              </h2>
            </div>
            <p className="text-xs text-text-secondary">
              {isDemoMode
                ? "Demo Mode: lesson completions, XP, streaks, and badges are not saved without Supabase configured."
                : !user
                  ? "Log in or sign up to save lesson progress, build your daily streak, and earn XP & badges."
                  : isCompleted
                    ? "Your completion, quiz result, XP, and badge eligibility are recorded."
                    : "Mark this lesson complete to earn +25 XP, extend your daily streak, and check badge unlocks."}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {!isDemoMode && user ? (
              isCompleted ? (
                <Badge variant="success" className="px-3 py-1.5 text-xs">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Completed
                </Badge>
              ) : (
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleMarkLessonComplete}
                  disabled={isSavingLesson}
                >
                  {isSavingLesson ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Mark Lesson Complete (+25 XP)
                    </>
                  )}
                </Button>
              )
            ) : !isDemoMode ? (
              <Link
                href={`/login?next=${encodeURIComponent(`/learn/python/${lesson.slug}`)}`}
                className={buttonVariants("primary", "sm")}
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Log In to Save Progress
              </Link>
            ) : (
              <Badge variant="warning">Demo Mode · Not Saved</Badge>
            )}
          </div>
        </div>
      </section>

      {/* Section J: Next Lesson Navigation */}
      <section
        aria-label="Lesson navigation"
        className="border-t border-border pt-8"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">
          J. Continue Learning
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {prevLesson ? (
            <Link
              href={`/learn/python/${prevLesson.slug}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-border-strong"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-text-secondary"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-xs text-text-secondary">
                  Previous · Lesson {prevLesson.lessonNumber}
                </p>
                <p className="truncate text-sm font-semibold text-text-primary">
                  {prevLesson.title}
                </p>
              </div>
            </Link>
          ) : (
            <Link
              href="/learn/python"
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-border-strong"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-text-secondary"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-text-secondary">Back to Roadmap</p>
                <p className="text-sm font-semibold text-text-primary">
                  Python Learning Path
                </p>
              </div>
            </Link>
          )}

          {nextLesson ? (
            <Link
              href={`/learn/python/${nextLesson.slug}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-accent-primary/40 bg-accent-primary/10 p-4 transition-colors hover:bg-accent-primary/15"
            >
              <div className="min-w-0">
                <p className="text-xs text-accent-primary">
                  Next · Lesson {nextLesson.lessonNumber}
                </p>
                <p className="truncate text-sm font-semibold text-text-primary">
                  {nextLesson.title}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-accent-primary"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-border-strong bg-card p-4">
              <div>
                <p className="text-xs text-success">Full Python Track Complete</p>
                <p className="text-sm font-semibold text-text-primary">
                  Continue to Practice or Roadmap
                </p>
              </div>
              <Link href="/learn/python" className={buttonVariants("primary", "sm")}>
                Roadmap
              </Link>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}
