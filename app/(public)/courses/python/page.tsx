import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Eye,
  Layers,
  Lock,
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
import {
  PYTHON_CURRICULUM_MODULES,
  getPythonCurriculumSummary,
} from "@/content/curriculum";
import { getLessonBySlug } from "@/content/lessons";
import { ALL_PRACTICE_QUESTIONS } from "@/content/questions";

export const metadata = {
  title: "Python Course — 17-Module Syllabus",
  description:
    "Complete 17-module visual Python syllabus in simple English, from zero programming knowledge through loops, functions, and OOP.",
};

const LESSON_TEMPLATE_SECTIONS = [
  "A. Intro & Learning Objectives",
  "B. Simple English Explanation + Real-Life Examples",
  "C. Interactive Visual Explanation",
  "D. Highlighted Code Example",
  "E. Step-by-Step Execution Trace",
  "F. Try It Yourself (In-Browser Editor)",
  "G. Quick MCQ Quiz",
  "H. 3–5 Guided Practice Exercises",
  "I. Key Takeaways Summary",
  "J. Next Lesson Navigation",
];

const VISUALIZER_LABELS: Record<string, string> = {
  concept: "Concept Visual",
  variable: "Variable Visualizer",
  "data-type": "Data Type Visualizer",
  io: "I/O Visualizer",
  operator: "Operator Visualizer",
  conditional: "Conditional Visualizer",
  loop: "Loop Visualizer",
  string: "String Visualizer",
  list: "List Visualizer",
  function: "Function Visualizer",
  recursion: "Call Stack Visualizer",
};

export default function PythonCoursePage() {
  const summary = getPythonCurriculumSummary();
  const availableModules = PYTHON_CURRICULUM_MODULES.filter(
    (m) => m.status === "available"
  );
  const comingSoonModules = PYTHON_CURRICULUM_MODULES.filter(
    (m) => m.status === "coming-soon"
  );

  return (
    <div>
      {/* Course Hero */}
      <section className="border-b border-border bg-background-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">Python Visual Course</Badge>
            <Badge variant="success">
              {summary.comingSoonModulesCount > 0
                ? `Modules 1–${summary.availableModulesCount} Live`
                : `All ${summary.totalModules} Modules Unlocked`}
            </Badge>
            {summary.comingSoonModulesCount > 0 ? (
              <Badge variant="outline">
                Modules {summary.availableModulesCount + 1}–{summary.totalModules} Coming
                Soon
              </Badge>
            ) : null}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            Python Visual Course (Zero to Confident)
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-text-secondary">
            Start with zero programming background. Every module is written in
            clear, beginner-friendly English with step-by-step execution visuals
            so you learn how to build logic without memorizing code.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/learn/python" className={buttonVariants("primary", "lg")}>
              Start Learning Free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/playground" className={buttonVariants("outline", "lg")}>
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Open Python Playground
            </Link>
          </div>

          {/* Curriculum Counts from Real Data */}
          <div className="mt-8 grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-text-secondary">Total Modules</p>
              <p className="mt-1 text-2xl font-semibold text-text-primary">
                {summary.totalModules}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-text-secondary">Available Modules</p>
              <p className="mt-1 text-2xl font-semibold text-success">
                {summary.availableModulesCount} Modules
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-text-secondary">Interactive Lessons</p>
              <p className="mt-1 text-2xl font-semibold text-accent-primary">
                {summary.availableLessons} Lessons
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-text-secondary">
                {summary.comingSoonModulesCount > 0
                  ? "Upcoming Modules"
                  : "Curriculum Access"}
              </p>
              <p className="mt-1 text-2xl font-semibold text-text-primary">
                {summary.comingSoonModulesCount > 0
                  ? `${summary.comingSoonModulesCount} Modules`
                  : "100% Unlocked"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: 17 Modules + Lesson Structure Sidebar */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Curriculum Modules List */}
          <div className="space-y-10 lg:col-span-8">
            {/* Available Modules 1-6 */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
                    {comingSoonModules.length > 0
                      ? `Core Track (Modules 1–${availableModules.length})`
                      : `Complete Python Track (Modules 1–${availableModules.length})`}
                  </h2>
                  <p className="mt-1 text-sm text-text-secondary">
                    Complete path from fundamentals, control flow, strings, and
                    lists to tuples, dictionaries, functions, recursion, files,
                    OOP, and problem-solving patterns.
                  </p>
                </div>
                <Badge variant="success">All Unlocked</Badge>
              </div>

              <div className="mt-5 space-y-4">
                {availableModules.map((mod) => {
                  const modNumber = String(mod.id).padStart(2, "0");
                  const visCount = mod.lessons.filter(
                    (l) => l.visualizerType !== "none"
                  ).length;
                  const modQuestions = ALL_PRACTICE_QUESTIONS.filter(
                    (q) => q.moduleId === mod.id
                  );
                  let quizCount = 0;
                  let exerciseCount = 0;
                  for (const lesson of mod.lessons) {
                    const content = getLessonBySlug(lesson.slug);
                    if (content) {
                      quizCount += content.quiz.length;
                      exerciseCount += content.practiceExercises.length;
                    }
                  }
                  const totalElements =
                    mod.lessons.length +
                    visCount +
                    quizCount +
                    exerciseCount +
                    modQuestions.length;
                  return (
                    <Card
                      key={mod.id}
                      className="group/mod relative overflow-hidden border-border-strong transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-primary/60 hover:shadow-[0_18px_40px_-14px_rgba(139,92,246,0.4)]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-secondary via-accent-primary to-success transition-transform duration-300 ease-out group-hover/mod:scale-x-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-primary/12 via-accent-secondary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover/mod:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-1 -top-3 select-none font-mono text-6xl font-bold tracking-tighter text-accent-primary/10 transition-all duration-300 ease-out group-hover/mod:scale-110 group-hover/mod:text-accent-primary/20"
                      >
                        {modNumber}
                      </span>

                      <CardHeader className="relative pb-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded-md border border-accent-primary/30 bg-accent-primary/15 px-2 py-0.5 font-mono text-xs font-semibold text-accent-primary transition-colors duration-300 group-hover/mod:border-accent-primary/60 group-hover/mod:bg-accent-primary/20">
                              Module {modNumber}
                            </span>
                            <Badge variant="success">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              Available
                            </Badge>
                            <Badge variant="outline" className="font-mono text-[11px]">
                              <Layers className="h-3 w-3" aria-hidden="true" />
                              {totalElements} Elements
                            </Badge>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-text-secondary">
                            <span>{mod.difficulty}</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {mod.estimatedHours}
                            </span>
                          </div>
                        </div>
                        <CardTitle className="mt-2.5 text-lg transition-colors duration-200 group-hover/mod:text-text-primary">
                          {mod.title}
                        </CardTitle>
                        <p className="mt-1 text-xs font-medium text-accent-secondary">
                          {mod.hinglishTagline}
                        </p>
                        <CardDescription>{mod.description}</CardDescription>
                      </CardHeader>

                      <CardContent className="relative pt-2">
                        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                            {mod.lessons.length} Lessons · {visCount} Visualizers ·{" "}
                            {quizCount} Quizzes · {exerciseCount} Exercises ·{" "}
                            {modQuestions.length} Practice
                          </p>
                        </div>
                        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-background-secondary/60">
                          {mod.lessons.map((lesson, idx) => {
                            const visLabel =
                              VISUALIZER_LABELS[lesson.visualizerType];
                            return (
                              <li key={lesson.slug}>
                                <Link
                                  href={`/learn/python/${lesson.slug}`}
                                  className="group/lesson relative flex flex-col justify-between gap-2 overflow-hidden px-3.5 py-2.5 transition-all duration-200 hover:bg-background sm:flex-row sm:items-center"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="absolute inset-y-1.5 left-0 w-1 origin-center scale-y-0 rounded-r-full bg-gradient-to-b from-accent-secondary to-success transition-transform duration-200 ease-out group-hover/lesson:scale-y-100"
                                  />
                                  <div className="min-w-0 transition-transform duration-200 ease-out group-hover/lesson:translate-x-1.5">
                                    <p className="text-sm font-medium text-text-primary transition-colors group-hover/lesson:text-accent-secondary">
                                      <span className="mr-2 rounded border border-accent-secondary/25 bg-accent-secondary/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-accent-secondary transition-colors duration-200 group-hover/lesson:border-accent-secondary group-hover/lesson:bg-accent-secondary group-hover/lesson:text-white">
                                        {mod.id}.{idx + 1}
                                      </span>
                                      {lesson.title}
                                    </p>
                                    <p className="mt-0.5 text-xs text-text-secondary">
                                      {lesson.hinglishSummary}
                                    </p>
                                  </div>
                                  <div className="flex shrink-0 items-center gap-2">
                                    {visLabel ? (
                                      <Badge variant="primary" className="text-[11px]">
                                        <Eye className="h-3 w-3" aria-hidden="true" />
                                        {visLabel}
                                      </Badge>
                                    ) : null}
                                    <span className="font-mono text-xs text-text-secondary">
                                      {lesson.durationMinutes}m
                                    </span>
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card text-text-secondary/70 transition-all duration-200 group-hover/lesson:translate-x-0.5 group-hover/lesson:border-accent-secondary/60 group-hover/lesson:bg-accent-secondary/15 group-hover/lesson:text-accent-secondary">
                                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                    </span>
                                  </div>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Extended / Upcoming Modules (shown only when any module is coming-soon) */}
            {comingSoonModules.length > 0 ? (
              <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
                    Extended Roadmap (Modules{" "}
                    {availableModules.length + 1}–{summary.totalModules})
                  </h2>
                  <p className="mt-1 text-sm text-text-secondary">
                    Strings, data structures, functions, recursion, error handling,
                    files, and OOP — clearly marked as Coming Soon.
                  </p>
                </div>
                <Badge variant="default">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Coming Soon
                </Badge>
              </div>

              <div className="mt-5 space-y-4">
                {comingSoonModules.map((mod) => {
                  const modNumber = String(mod.id).padStart(2, "0");
                  const visCount = mod.lessons.filter(
                    (l) => l.visualizerType !== "none"
                  ).length;
                  return (
                    <Card
                      key={mod.id}
                      className="group/mod relative overflow-hidden bg-card/60 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-secondary/50 hover:bg-card/85 hover:shadow-[0_14px_32px_-14px_rgba(59,130,246,0.28)]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-secondary/80 to-accent-primary/70 transition-transform duration-300 ease-out group-hover/mod:scale-x-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-secondary/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/mod:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-1 -top-3 select-none font-mono text-6xl font-bold tracking-tighter text-text-secondary/10 transition-all duration-300 ease-out group-hover/mod:scale-110 group-hover/mod:text-accent-secondary/20"
                      >
                        {modNumber}
                      </span>

                      <CardHeader className="relative pb-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded-md border border-border-strong bg-background-secondary px-2 py-0.5 font-mono text-xs font-semibold text-text-secondary transition-colors duration-300 group-hover/mod:border-accent-secondary/45 group-hover/mod:text-accent-secondary">
                              Module {modNumber}
                            </span>
                            <Badge variant="default">Coming Soon</Badge>
                            <Badge variant="outline" className="font-mono text-[11px]">
                              <Layers className="h-3 w-3" aria-hidden="true" />
                              {mod.lessons.length} Lessons · {visCount} Visuals
                            </Badge>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-text-secondary">
                            <span>{mod.difficulty}</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {mod.estimatedHours}
                            </span>
                          </div>
                        </div>
                        <CardTitle className="mt-2.5 text-lg transition-colors duration-200 group-hover/mod:text-accent-secondary">
                          {mod.title}
                        </CardTitle>
                        <p className="mt-1 text-xs font-medium text-text-secondary">
                          {mod.hinglishTagline}
                        </p>
                        <CardDescription>{mod.description}</CardDescription>
                      </CardHeader>

                      <CardContent className="relative pt-2">
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {mod.lessons.map((lesson, idx) => (
                            <li
                              key={lesson.slug}
                              className="group/locked relative overflow-hidden rounded-lg border border-border bg-background-secondary/50 px-3 py-2 transition-all duration-200 hover:border-accent-secondary/35 hover:bg-background/75"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute inset-y-1.5 left-0 w-1 origin-center scale-y-0 rounded-r-full bg-accent-secondary/50 transition-transform duration-200 ease-out group-hover/locked:scale-y-100"
                              />
                              <div className="transition-transform duration-200 ease-out group-hover/locked:translate-x-1">
                                <p className="text-xs font-medium text-text-primary transition-colors group-hover/locked:text-accent-secondary">
                                  <span className="mr-1.5 rounded border border-border bg-background px-1 py-0.5 font-mono text-[10px] text-text-secondary group-hover/locked:border-accent-secondary/40 group-hover/locked:text-accent-secondary">
                                    {mod.id}.{idx + 1}
                                  </span>
                                  {lesson.title}
                                </p>
                                <p className="mt-0.5 text-[11px] text-text-secondary">
                                  {lesson.hinglishSummary}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
            ) : null}
          </div>

          {/* Right Sidebar: Lesson Structure & Navigation */}
          <aside className="space-y-5 lg:col-span-4">
            <Card className="lg:sticky lg:top-22">
              <CardHeader>
                <div className="flex items-center gap-2 text-accent-primary">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Universal Lesson Template
                  </span>
                </div>
                <CardTitle className="mt-2 text-lg">
                  Inside Every PyVision Lesson
                </CardTitle>
                <CardDescription>
                  Every lesson follows the same consistent 10-step learning flow.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ol className="space-y-2 text-xs text-text-secondary">
                  {LESSON_TEMPLATE_SECTIONS.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-border bg-background-secondary/70 px-3 py-2 text-text-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ol>

                <div className="space-y-2 border-t border-border pt-4">
                  <Link
                    href="/learn/python"
                    className={buttonVariants("primary", "md", "w-full")}
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Go to Learning Roadmap
                  </Link>
                  <Link
                    href="/practice"
                    className={buttonVariants("outline", "md", "w-full")}
                  >
                    Browse Practice Problems
                  </Link>
                  <Link
                    href="/courses"
                    className={buttonVariants("ghost", "sm", "w-full")}
                  >
                    Back to All Courses
                  </Link>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}
