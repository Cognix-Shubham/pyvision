import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bug,
  CheckCircle2,
  Clock,
  Code2,
  Eye,
  Layers,
  Lock,
  Play,
  Sparkles,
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
import { PYTHON_CURRICULUM_MODULES } from "@/content/curriculum";
import { ALL_LESSONS, getLessonBySlug, hasLessonContent } from "@/content/lessons";
import { ALL_PRACTICE_QUESTIONS } from "@/content/questions";
import { getServerCompletedLessonSlugs } from "@/lib/progress/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Learn Python — Visual Roadmap",
  description:
    "Interactive Python learning roadmap with visual execution traces, step-by-step explanations, and hands-on practice across all 17 modules.",
};

type RoadmapModuleState = "available" | "locked" | "coming-soon";

function getModuleState(
  moduleStatus: "available" | "coming-soon",
  lessonSlugs: string[]
): RoadmapModuleState {
  if (moduleStatus === "coming-soon") return "coming-soon";
  const hasAnyContent = lessonSlugs.some((slug) => hasLessonContent(slug));
  return hasAnyContent ? "available" : "locked";
}

export default async function LearnPythonPage() {
  const completedSlugs = new Set(await getServerCompletedLessonSlugs());
  const availableLessonsCount = ALL_LESSONS.length;
  const availableModulesCount = PYTHON_CURRICULUM_MODULES.filter(
    (m) => getModuleState(m.status, m.lessons.map((l) => l.slug)) === "available"
  ).length;
  const lockedModulesCount = PYTHON_CURRICULUM_MODULES.filter(
    (m) => getModuleState(m.status, m.lessons.map((l) => l.slug)) === "locked"
  ).length;
  const comingSoonModulesCount = PYTHON_CURRICULUM_MODULES.filter(
    (m) =>
      getModuleState(m.status, m.lessons.map((l) => l.slug)) === "coming-soon"
  ).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">Interactive Learning Workspace</Badge>
            <Badge variant="success">{availableLessonsCount} Lessons Ready</Badge>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Learn Python — Visual Roadmap
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            Start from zero. All {availableLessonsCount} lessons across Modules
            1–{availableModulesCount} are unlocked with interactive visualizers
            and an in-browser Python runner.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/learn/python/what-is-programming"
            className={buttonVariants("primary", "md")}
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Start Lesson 1.1
          </Link>
          <Link href="/playground" className={buttonVariants("outline", "md")}>
            <Code2 className="h-4 w-4" aria-hidden="true" />
            Open Playground
          </Link>
        </div>
      </div>

      {/* Real State Summary Cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            label: "Available Now",
            value: `${availableModulesCount} Modules (${availableLessonsCount} Lessons)`,
            icon: CheckCircle2,
            valueClass: "text-success",
            iconBox: "border-success/30 bg-success/10 text-success group-hover/sum:border-success/60 group-hover/sum:bg-success/20",
            orb: "bg-success/35",
            topBar: "bg-gradient-to-r from-success via-accent-secondary to-accent-primary",
            hoverCard: "hover:border-success/60 hover:shadow-[0_16px_36px_-14px_rgba(34,197,94,0.38)]",
          },
          lockedModulesCount > 0
            ? {
                label: "Locked (Next Release)",
                value: `${lockedModulesCount} Core Modules`,
                icon: Lock,
                valueClass: "text-warning",
                iconBox: "border-warning/30 bg-warning/10 text-warning group-hover/sum:border-warning/60 group-hover/sum:bg-warning/20",
                orb: "bg-warning/35",
                topBar: "bg-gradient-to-r from-warning to-accent-primary",
                hoverCard: "hover:border-warning/60 hover:shadow-[0_16px_36px_-14px_rgba(245,158,11,0.35)]",
              }
            : {
                label: "Practice Library",
                value: `${ALL_PRACTICE_QUESTIONS.length} Coding & Debug`,
                icon: Bug,
                valueClass: "text-warning",
                iconBox: "border-warning/30 bg-warning/10 text-warning group-hover/sum:border-warning/60 group-hover/sum:bg-warning/20",
                orb: "bg-warning/35",
                topBar: "bg-gradient-to-r from-warning to-accent-primary",
                hoverCard: "hover:border-warning/60 hover:shadow-[0_16px_36px_-14px_rgba(245,158,11,0.35)]",
              },
          comingSoonModulesCount > 0
            ? {
                label: "Coming Soon",
                value: `${comingSoonModulesCount} Extended Modules`,
                icon: Sparkles,
                valueClass: "text-text-primary group-hover/sum:text-accent-secondary",
                iconBox: "border-accent-secondary/30 bg-accent-secondary/10 text-accent-secondary group-hover/sum:border-accent-secondary/60 group-hover/sum:bg-accent-secondary/20",
                orb: "bg-accent-secondary/35",
                topBar: "bg-gradient-to-r from-accent-secondary to-accent-primary",
                hoverCard: "hover:border-accent-secondary/60 hover:shadow-[0_16px_36px_-14px_rgba(59,130,246,0.38)]",
              }
            : {
                label: "Curriculum Access",
                value: "100% Unlocked",
                icon: Sparkles,
                valueClass: "text-text-primary group-hover/sum:text-accent-secondary",
                iconBox: "border-accent-secondary/30 bg-accent-secondary/10 text-accent-secondary group-hover/sum:border-accent-secondary/60 group-hover/sum:bg-accent-secondary/20",
                orb: "bg-accent-secondary/35",
                topBar: "bg-gradient-to-r from-accent-secondary to-accent-primary",
                hoverCard: "hover:border-accent-secondary/60 hover:shadow-[0_16px_36px_-14px_rgba(59,130,246,0.38)]",
              },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              className={`group/sum relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 ${stat.hoverCard}`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/sum:scale-x-100 ${stat.topBar}`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/sum:opacity-75 ${stat.orb}`}
              />
              <CardContent className="relative flex items-center justify-between p-4">
                <div>
                  <p className="text-xs text-text-secondary">{stat.label}</p>
                  <p className={`mt-1 text-xl font-semibold transition-colors ${stat.valueClass}`}>
                    {stat.value}
                  </p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ease-out group-hover/sum:scale-110 group-hover/sum:-rotate-6 ${stat.iconBox}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Modules & Lessons List */}
      <div className="space-y-6">
        {PYTHON_CURRICULUM_MODULES.map((mod) => {
          const state = getModuleState(
            mod.status,
            mod.lessons.map((l) => l.slug)
          );
          const isAvailable = state === "available";
          const modNumber = String(mod.id).padStart(2, "0");
          const moduleReadySlugs = mod.lessons.filter(
            (l) => isAvailable && hasLessonContent(l.slug)
          );
          const moduleCompletedCount = moduleReadySlugs.filter((l) =>
            completedSlugs.has(l.slug)
          ).length;
          const lessonCount = mod.lessons.length;
          const visualizerCount = mod.lessons.filter(
            (l) => l.visualizerType !== "none"
          ).length;
          const modQuestions = ALL_PRACTICE_QUESTIONS.filter(
            (q) => q.moduleId === mod.id
          );
          const debugCount = modQuestions.filter(
            (q) => q.questionType === "debug"
          ).length;
          const codingCount = modQuestions.length - debugCount;
          let quizCount = 0;
          let exerciseCount = 0;
          if (isAvailable) {
            for (const lesson of mod.lessons) {
              const content = getLessonBySlug(lesson.slug);
              if (content) {
                quizCount += content.quiz.length;
                exerciseCount += content.practiceExercises.length;
              }
            }
          }
          const totalModuleElements =
            lessonCount +
            visualizerCount +
            quizCount +
            exerciseCount +
            modQuestions.length;

          return (
            <Card
              key={mod.id}
              className={`group/mod relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 ${
                isAvailable
                  ? "border-border-strong hover:border-accent-primary/60 hover:shadow-[0_18px_40px_-14px_rgba(139,92,246,0.4)]"
                  : "bg-card/60 hover:border-accent-secondary/50 hover:bg-card/85 hover:shadow-[0_14px_32px_-14px_rgba(59,130,246,0.28)]"
              }`}
            >
              {/* Animated gradient top accent bar */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/mod:scale-x-100 ${
                  isAvailable
                    ? "bg-gradient-to-r from-accent-secondary via-accent-primary to-success"
                    : "bg-gradient-to-r from-accent-secondary/80 to-accent-primary/70"
                }`}
              />
              {/* Blurred ambient corner orb */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/mod:opacity-75 ${
                  isAvailable ? "bg-accent-primary/40" : "bg-accent-secondary/30"
                }`}
              />
              {/* Soft radial corner glow */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover/mod:opacity-100 ${
                  isAvailable
                    ? "from-accent-primary/12 via-accent-secondary/5 to-transparent"
                    : "from-accent-secondary/10 via-transparent to-transparent"
                }`}
              />
              {/* Watermark module number */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -right-1 -top-3 select-none font-mono text-6xl font-bold tracking-tighter transition-all duration-300 ease-out group-hover/mod:scale-110 ${
                  isAvailable
                    ? "text-accent-primary/10 group-hover/mod:text-accent-primary/20"
                    : "text-text-secondary/10 group-hover/mod:text-accent-secondary/20"
                }`}
              >
                {modNumber}
              </span>

              <CardHeader className="relative pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold transition-colors duration-300 ${
                        isAvailable
                          ? "border-accent-secondary/35 bg-accent-secondary/10 text-accent-secondary group-hover/mod:border-accent-primary/55 group-hover/mod:bg-accent-primary/15 group-hover/mod:text-accent-primary"
                          : "border-border-strong bg-background-secondary text-text-secondary group-hover/mod:border-accent-secondary/45 group-hover/mod:text-accent-secondary"
                      }`}
                    >
                      Module {modNumber}
                    </span>

                    {isAvailable ? (
                      <Badge variant="success">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Available
                      </Badge>
                    ) : state === "locked" ? (
                      <Badge variant="warning">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        Locked · Unlocks Next Phase
                      </Badge>
                    ) : (
                      <Badge variant="default">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        Coming Soon
                      </Badge>
                    )}

                    <Badge variant="outline" className="font-mono text-[11px]">
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      {lessonCount} Lessons
                    </Badge>

                    {isAvailable && moduleReadySlugs.length > 0 && moduleCompletedCount > 0 ? (
                      <Badge variant="outline">
                        {moduleCompletedCount}/{moduleReadySlugs.length} Done
                      </Badge>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
                    {isAvailable && debugCount > 0 ? (
                      <Link
                        href={`/practice?module=${mod.id}&type=debug`}
                        className="inline-flex items-center gap-1 rounded-full border border-warning/40 bg-warning/10 px-2.5 py-0.5 text-[11px] font-medium text-warning transition-colors hover:bg-warning/20"
                      >
                        <Bug className="h-3 w-3" aria-hidden="true" />
                        {debugCount} Debug Questions
                      </Link>
                    ) : null}
                    <span>{mod.difficulty}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {mod.estimatedHours}
                    </span>
                  </div>
                </div>

                <CardTitle
                  className={`mt-2.5 text-lg transition-colors duration-200 ${
                    isAvailable
                      ? "group-hover/mod:text-text-primary"
                      : "group-hover/mod:text-accent-secondary"
                  }`}
                >
                  {mod.title}
                </CardTitle>
                <p className="mt-1 text-xs font-medium text-accent-secondary">
                  {mod.hinglishTagline}
                </p>
                <CardDescription>{mod.description}</CardDescription>
              </CardHeader>

              <CardContent className="relative pt-2">
                <div className="mb-3 flex flex-wrap items-center gap-1.5 rounded-lg border border-border bg-background-secondary/60 px-3 py-2 text-[11px] text-text-secondary">
                  <span className="mr-1 font-semibold text-text-primary">
                    Module Elements ({totalModuleElements}):
                  </span>
                  <span className="rounded border border-border bg-card px-2 py-0.5 font-mono text-text-primary">
                    {lessonCount} Lessons
                  </span>
                  <span className="rounded border border-accent-secondary/30 bg-accent-secondary/10 px-2 py-0.5 font-mono text-accent-secondary">
                    {visualizerCount} Visuals
                  </span>
                  {isAvailable ? (
                    <>
                      <span className="rounded border border-accent-primary/30 bg-accent-primary/10 px-2 py-0.5 font-mono text-accent-primary">
                        {quizCount} Quizzes
                      </span>
                      <span className="rounded border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-success">
                        {exerciseCount} Try-It Exercises
                      </span>
                      {codingCount > 0 ? (
                        <Link
                          href={`/practice?module=${mod.id}&type=coding`}
                          className="rounded border border-accent-secondary/35 bg-card px-2 py-0.5 font-mono text-text-primary transition-colors hover:border-accent-secondary hover:text-accent-secondary"
                        >
                          {codingCount} Coding Problems
                        </Link>
                      ) : null}
                      {debugCount > 0 ? (
                        <Link
                          href={`/practice?module=${mod.id}&type=debug`}
                          className="rounded border border-warning/35 bg-warning/10 px-2 py-0.5 font-mono text-warning transition-colors hover:bg-warning/20"
                        >
                          {debugCount} Debug Challenges
                        </Link>
                      ) : null}
                    </>
                  ) : (
                    <>
                      <span className="rounded border border-border bg-card/60 px-2 py-0.5 font-mono text-text-secondary">
                        Planned Roadmap Track
                      </span>
                      {codingCount > 0 ? (
                        <Link
                          href={`/practice?module=${mod.id}&type=coding`}
                          className="rounded border border-accent-secondary/35 bg-card px-2 py-0.5 font-mono text-text-primary transition-colors hover:border-accent-secondary hover:text-accent-secondary"
                        >
                          {codingCount} Coding Problems
                        </Link>
                      ) : null}
                    </>
                  )}
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {mod.lessons.map((lesson, idx) => {
                    const isLessonReady =
                      isAvailable && hasLessonContent(lesson.slug);
                    const isLessonDone = completedSlugs.has(lesson.slug);

                    if (isLessonReady) {
                      return (
                        <Link
                          key={lesson.slug}
                          href={`/learn/python/${lesson.slug}`}
                          className="group/lesson relative flex items-start justify-between gap-3 overflow-hidden rounded-xl border border-border bg-background-secondary/80 p-3.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-primary/65 hover:bg-card hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.42)]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-secondary via-accent-primary to-success transition-transform duration-300 ease-out group-hover/lesson:scale-x-100"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-accent-primary/35 blur-xl opacity-0 transition-opacity duration-300 group-hover/lesson:opacity-75"
                          />
                          <div className="relative min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md border border-accent-primary/30 bg-accent-primary/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-accent-primary transition-colors duration-200 group-hover/lesson:border-accent-primary group-hover/lesson:bg-accent-primary group-hover/lesson:text-white">
                                {mod.id}.{idx + 1}
                              </span>
                              <p className="truncate text-sm font-medium text-text-primary transition-colors group-hover/lesson:text-accent-primary">
                                {lesson.title}
                              </p>
                              {isLessonDone ? (
                                <Badge variant="success" className="text-[10px]">
                                  <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                                  Done
                                </Badge>
                              ) : null}
                            </div>
                            <p className="mt-1 text-xs text-text-secondary transition-colors group-hover/lesson:text-text-primary/90">
                              {lesson.hinglishSummary}
                            </p>
                            <div className="mt-2 flex items-center gap-2 text-[11px] text-text-secondary">
                              <span className="inline-flex items-center gap-1">
                                <BookOpen className="h-3 w-3" aria-hidden="true" />
                                {lesson.durationMinutes} min
                              </span>
                              {lesson.visualizerType !== "none" ? (
                                <span className="inline-flex items-center gap-1 text-accent-secondary">
                                  <Eye className="h-3 w-3" aria-hidden="true" />
                                  Interactive Visual
                                </span>
                              ) : null}
                            </div>
                          </div>

                          <span className="relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-background-secondary text-text-secondary transition-all duration-300 group-hover/lesson:translate-x-0.5 group-hover/lesson:border-accent-primary/60 group-hover/lesson:bg-accent-primary/15 group-hover/lesson:text-accent-primary">
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </Link>
                      );
                    }

                    return (
                      <div
                        key={lesson.slug}
                        aria-disabled="true"
                        className="group/locked relative flex items-start justify-between gap-3 overflow-hidden rounded-xl border border-border bg-background-secondary/35 p-3.5 opacity-80 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent-secondary/45 hover:bg-card/80 hover:opacity-100 hover:shadow-[0_12px_28px_-12px_rgba(59,130,246,0.3)]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-secondary/80 to-accent-primary/70 transition-transform duration-300 ease-out group-hover/locked:scale-x-100"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full bg-accent-secondary/30 blur-xl opacity-0 transition-opacity duration-300 group-hover/locked:opacity-70"
                        />
                        <div className="relative min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[11px] text-text-secondary transition-colors group-hover/locked:border-accent-secondary/45 group-hover/locked:text-accent-secondary">
                              {mod.id}.{idx + 1}
                            </span>
                            <p className="truncate text-sm font-medium text-text-secondary transition-colors group-hover/locked:text-text-primary">
                              {lesson.title}
                            </p>
                          </div>
                          <p className="mt-1 text-xs text-text-secondary/80">
                            {lesson.hinglishSummary}
                          </p>
                        </div>
                        <Lock
                          className="relative mt-1 h-4 w-4 shrink-0 text-text-secondary/70 transition-colors group-hover/locked:text-accent-secondary"
                          aria-hidden="true"
                        />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
