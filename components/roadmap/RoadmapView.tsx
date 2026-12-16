"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bug,
  CheckCircle2,
  Clock,
  Code2,
  Eye,
  FolderKanban,
  GitBranch,
  Layers,
  Lock,
  Play,
  Sparkles,
  Terminal,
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
import type { CurriculumModule } from "@/content/curriculum";
import type { GuidedProject, ProjectDifficulty } from "@/content/projects";
import { cn } from "@/lib/utils";

export interface RoadmapModuleMeta {
  mod: CurriculumModule;
  isAvailable: boolean;
  visualizerCount: number;
  codingCount: number;
  debugCount: number;
  quizCount: number;
  completedCount: number;
}

export interface RoadmapViewProps {
  modulesMeta: RoadmapModuleMeta[];
  projects: GuidedProject[];
  totalPracticeCount: number;
  totalDebugCount: number;
  totalCompletedLessons: number;
  totalSolvedPractice: number;
}

type FilterTab = "all" | "live" | "projects" | "upcoming";

const PHASE_GROUPS = [
  {
    id: "phase-1",
    code: "PHASE 01 // CORE FOUNDATIONS",
    title: "Programming Basics, Variables, I/O & Operators",
    subtitle: "Build mental models for how Python stores values and evaluates expressions.",
    moduleRange: [1, 4] as const,
  },
  {
    id: "phase-2",
    code: "PHASE 02 // FLOW & COLLECTIONS",
    title: "Conditionals, Loops, Strings & Lists",
    subtitle: "Control execution paths, loop over data, slice text, and manage lists.",
    moduleRange: [5, 8] as const,
  },
  {
    id: "phase-3",
    code: "PHASE 03 // DATA STRUCTURES, FUNCTIONS & RECURSION",
    title: "Tuples, Sets, Dictionaries, Functions, Scope & Call Stack",
    subtitle: "Model key-value data, write reusable functions, and trace stack frames.",
    moduleRange: [9, 13] as const,
  },
  {
    id: "phase-4",
    code: "PHASE 04 // ROBUST PYTHON & PROBLEM SOLVING",
    title: "Error Handling, Files, OOP & Logic Patterns",
    subtitle: "Handle exceptions, read/write files, design classes, and dry-run algorithms.",
    moduleRange: [14, 17] as const,
  },
];

const PROJECT_DIFFICULTY_VARIANT: Record<
  ProjectDifficulty,
  "primary" | "success" | "warning" | "error"
> = {
  Beginner: "primary",
  Easy: "success",
  Intermediate: "warning",
  Hard: "error",
};

export function RoadmapView({
  modulesMeta,
  projects,
  totalPracticeCount,
  totalDebugCount,
  totalCompletedLessons,
  totalSolvedPractice,
}: RoadmapViewProps) {
  const [activeTab, setActiveTab] = React.useState<FilterTab>("all");

  const availableModules = React.useMemo(
    () => modulesMeta.filter((m) => m.isAvailable),
    [modulesMeta]
  );
  const upcomingModules = React.useMemo(
    () => modulesMeta.filter((m) => !m.isAvailable),
    [modulesMeta]
  );

  const availableLessonsTotal = availableModules.reduce(
    (sum, m) => sum + m.mod.lessons.length,
    0
  );
  const overallLivePct =
    availableLessonsTotal > 0
      ? Math.round((totalCompletedLessons / availableLessonsTotal) * 100)
      : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" className="font-mono text-[11px]">
              <GitBranch className="h-3 w-3" aria-hidden="true" />
              pyvision // roadmap.ts
            </Badge>
            <Badge variant="success">
              {availableModules.length} Core Modules Live
            </Badge>
            <Badge variant="secondary">{projects.length} Guided Projects</Badge>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            PyVision Developer Skill Roadmap
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            End-to-end learning architecture for this PyVision workspace — follow
            Modules 1–{availableModules.length} with live visualizers, clear 5
            debug checkpoints per module, and ship {projects.length} real-world
            Python projects.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/learn/python"
            className={buttonVariants("primary", "md")}
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Open Lesson Track
          </Link>
          <Link href="/practice" className={buttonVariants("outline", "md")}>
            <Code2 className="h-4 w-4" aria-hidden="true" />
            Practice ({totalPracticeCount})
          </Link>
        </div>
      </div>

      {/* Developer Telemetry Strip */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            code: "01 // CURRICULUM",
            label: "Live Core Track",
            value: `${availableModules.length} / ${modulesMeta.length} Modules`,
            sub: `${availableLessonsTotal} ready · ${totalCompletedLessons} completed (${overallLivePct}%)`,
            icon: BookOpen,
            accent: "text-accent-primary",
            iconBox: "border-accent-primary/35 bg-accent-primary/10 text-accent-primary",
            orb: "bg-accent-primary/40",
            topBar: "from-accent-secondary via-accent-primary to-success",
            cardHover: "hover:border-accent-primary/65 hover:shadow-[0_16px_36px_-14px_rgba(139,92,246,0.45)]",
          },
          {
            code: "02 // PRACTICE",
            label: "Coding + Debug Bank",
            value: `${totalPracticeCount} Challenges`,
            sub: `${totalDebugCount} Debug tasks · ${totalSolvedPractice} solved`,
            icon: Bug,
            accent: "text-warning",
            iconBox: "border-warning/35 bg-warning/10 text-warning",
            orb: "bg-warning/35",
            topBar: "from-warning to-accent-primary",
            cardHover: "hover:border-warning/65 hover:shadow-[0_16px_36px_-14px_rgba(245,158,11,0.38)]",
          },
          {
            code: "03 // PROJECTS",
            label: "Capstone & Mini-Builds",
            value: `${projects.length} Guided Builds`,
            sub: "Beginner, Easy, Intermediate & Hard",
            icon: FolderKanban,
            accent: "text-success",
            iconBox: "border-success/35 bg-success/10 text-success",
            orb: "bg-success/35",
            topBar: "from-success to-accent-secondary",
            cardHover: "hover:border-success/65 hover:shadow-[0_16px_36px_-14px_rgba(34,197,94,0.38)]",
          },
          {
            code: "04 // UPCOMING",
            label: "Extended Python Track",
            value: `${upcomingModules.length} Planned`,
            sub: "Functions, Recursion, Files & OOP",
            icon: Sparkles,
            accent: "text-accent-secondary",
            iconBox: "border-accent-secondary/35 bg-accent-secondary/10 text-accent-secondary",
            orb: "bg-accent-secondary/35",
            topBar: "from-accent-secondary to-accent-primary",
            cardHover: "hover:border-accent-secondary/65 hover:shadow-[0_16px_36px_-14px_rgba(59,130,246,0.38)]",
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card
              key={kpi.code}
              className={cn(
                "group/kpi relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1",
                kpi.cardHover
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 ease-out group-hover/kpi:scale-x-100",
                  kpi.topBar
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover/kpi:opacity-75",
                  kpi.orb
                )}
              />
              <CardContent className="relative flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-text-secondary/80">
                    {kpi.code}
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">{kpi.label}</p>
                  <p className={cn("mt-1 font-mono text-lg font-bold", kpi.accent)}>
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10px] text-text-secondary">
                    {kpi.sub}
                  </p>
                </div>
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ease-out group-hover/kpi:scale-110 group-hover/kpi:-rotate-6",
                    kpi.iconBox
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/70 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <Terminal className="h-4 w-4 text-accent-primary" aria-hidden="true" />
          <span className="font-mono text-xs text-text-secondary">filter:</span>
          {(
            [
              { id: "all", label: `All Tracks (${modulesMeta.length}M + ${projects.length}P)` },
              { id: "live", label: `Live Modules (${availableModules.length})` },
              { id: "projects", label: `Projects (${projects.length})` },
              ...(upcomingModules.length > 0
                ? [{ id: "upcoming" as const, label: `Extended (${upcomingModules.length})` }]
                : []),
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer",
                  active
                    ? "border-accent-primary bg-accent-primary/15 text-accent-primary shadow-[0_6px_16px_-6px_rgba(139,92,246,0.45)]"
                    : "border-border bg-background-secondary text-text-secondary hover:border-accent-primary/45 hover:bg-card hover:text-text-primary"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[11px] text-text-secondary">
          hover nodes to inspect path
        </span>
      </div>

      {/* Live Modules Phases (1–4 and 5–8) */}
      {(activeTab === "all" || activeTab === "live") && (
        <div className="space-y-8">
          {PHASE_GROUPS.map((phase) => {
            const phaseModules = availableModules.filter(
              (m) =>
                m.mod.id >= phase.moduleRange[0] &&
                m.mod.id <= phase.moduleRange[1]
            );
            if (phaseModules.length === 0) return null;

            return (
              <section key={phase.id} className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent-secondary">
                      {phase.code}
                    </p>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight text-text-primary">
                      {phase.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {phase.subtitle}
                    </p>
                  </div>
                  <Badge variant="success" className="font-mono text-[11px]">
                    Modules {phase.moduleRange[0]}–{phase.moduleRange[1]} Ready
                  </Badge>
                </div>

                {/* Vertical Git-Style Pipeline Spine */}
                <div className="relative space-y-4 border-l-2 border-border-strong pl-5 sm:pl-7">
                  {phaseModules.map((meta) => {
                    const { mod } = meta;
                    const modNumber = String(mod.id).padStart(2, "0");
                    const pct =
                      mod.lessons.length > 0
                        ? Math.round(
                            (meta.completedCount / mod.lessons.length) * 100
                          )
                        : 0;
                    const firstLessonHref = `/learn/python/${mod.lessons[0]?.slug ?? ""}`;

                    return (
                      <div key={mod.id} className="group/rmnode relative">
                        {/* Illuminated pipeline node dot */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute -left-[29px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-background transition-all duration-300 sm:-left-[37px]",
                            pct === 100
                              ? "border-success bg-success/20"
                              : "border-accent-primary/60 group-hover/rmnode:scale-125 group-hover/rmnode:border-accent-primary group-hover/rmnode:shadow-[0_0_14px_rgba(139,92,246,0.75)]"
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full transition-colors",
                              pct === 100
                                ? "bg-success"
                                : "bg-accent-primary/70 group-hover/rmnode:bg-accent-primary"
                            )}
                          />
                        </span>

                        <Card className="relative overflow-hidden border-border-strong transition-all duration-300 ease-out group-hover/rmnode:-translate-y-1.5 group-hover/rmnode:border-accent-primary/65 group-hover/rmnode:shadow-[0_18px_42px_-14px_rgba(139,92,246,0.45)]">
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-secondary via-accent-primary to-success transition-transform duration-300 ease-out group-hover/rmnode:scale-x-100"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-primary/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/rmnode:opacity-80"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/rmnode:opacity-100"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-3 right-3 select-none font-mono text-6xl font-bold tracking-tighter text-accent-primary/10 transition-all duration-300 group-hover/rmnode:scale-110 group-hover/rmnode:text-accent-primary/20"
                          >
                            M{modNumber}
                          </span>

                          <CardHeader className="relative pb-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-md border border-accent-primary/35 bg-accent-primary/12 px-2 py-0.5 font-mono text-xs font-semibold text-accent-primary">
                                  module_{modNumber}
                                </span>
                                <Badge variant="success" className="text-[11px]">
                                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                  {meta.completedCount}/{mod.lessons.length} Done ({pct}%)
                                </Badge>
                                <span className="rounded border border-border bg-background-secondary px-2 py-0.5 font-mono text-[10px] text-text-secondary">
                                  {mod.difficulty}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-text-secondary">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" aria-hidden="true" />
                                  {mod.estimatedHours}
                                </span>
                                <span className="inline-flex items-center gap-1 text-accent-secondary">
                                  <Eye className="h-3 w-3" aria-hidden="true" />
                                  {meta.visualizerCount} Visuals
                                </span>
                                {meta.debugCount > 0 ? (
                                  <Link
                                    href={`/practice?module=${mod.id}&type=debug`}
                                    className="inline-flex items-center gap-1 rounded-full border border-warning/40 bg-warning/10 px-2 py-0.5 text-[10px] font-medium text-warning transition-colors hover:bg-warning/20"
                                  >
                                    <Bug className="h-2.5 w-2.5" aria-hidden="true" />
                                    {meta.debugCount} Debug
                                  </Link>
                                ) : null}
                              </div>
                            </div>

                            <CardTitle className="mt-2.5 text-lg transition-colors group-hover/rmnode:text-accent-primary">
                              {mod.title}
                            </CardTitle>
                            <CardDescription>{mod.description}</CardDescription>
                          </CardHeader>

                          <CardContent className="relative space-y-3 pt-1">
                            {/* Lesson milestone pills */}
                            <div className="flex flex-wrap gap-1.5">
                              {mod.lessons.map((lesson, idx) => (
                                <Link
                                  key={lesson.slug}
                                  href={`/learn/python/${lesson.slug}`}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background-secondary/80 px-2.5 py-1 text-[11px] text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/60 hover:bg-card hover:text-text-primary"
                                >
                                  <span className="font-mono text-[10px] font-semibold text-accent-secondary">
                                    {mod.id}.{idx + 1}
                                  </span>
                                  <span>{lesson.title}</span>
                                </Link>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                              <span className="font-mono text-[11px] text-text-secondary">
                                <Layers className="mr-1 inline h-3 w-3 text-accent-secondary" aria-hidden="true" />
                                {mod.lessons.length} Lessons · {meta.quizCount} Quizzes ·{" "}
                                {meta.codingCount + meta.debugCount} Practice
                              </span>
                              <Link
                                href={firstLessonHref}
                                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent-secondary transition-transform duration-200 hover:text-accent-primary group-hover/rmnode:translate-x-1"
                              >
                                Open Module {modNumber}
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Phase 3: Guided Mini-Projects Track */}
      {(activeTab === "all" || activeTab === "projects") && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-success">
                PHASE 03 // REAL-WORLD BUILDS
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-text-primary">
                Guided Python Projects ({projects.length} Builds)
              </h2>
              <p className="mt-0.5 text-xs text-text-secondary">
                Apply fundamentals through Beginner, Easy, Intermediate, and Hard
                interactive Python mini-applications.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent-secondary hover:underline"
            >
              View Projects Hub
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((proj, idx) => {
              const projNum = String(idx + 1).padStart(2, "0");
              return (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group/proj relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border-strong bg-card p-5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-success/65 hover:shadow-[0_18px_40px_-14px_rgba(34,197,94,0.4)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-success via-accent-secondary to-accent-primary transition-transform duration-300 ease-out group-hover/proj:scale-x-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full bg-success/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/proj:opacity-75"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 right-3 select-none font-mono text-5xl font-bold tracking-tighter text-success/10 transition-all duration-300 group-hover/proj:scale-110 group-hover/proj:text-success/20"
                  >
                    P{projNum}
                  </span>

                  <div className="relative space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={PROJECT_DIFFICULTY_VARIANT[proj.difficulty]}
                        className="text-[11px]"
                      >
                        {proj.difficulty}
                      </Badge>
                      <span className="font-mono text-[11px] text-text-secondary">
                        ~{proj.estimatedMinutes} min
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-text-primary transition-colors group-hover/proj:text-success">
                      {proj.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-text-secondary">
                      {proj.description}
                    </p>
                  </div>

                  <div className="relative mt-4 flex items-center justify-between border-t border-border/70 pt-3 font-mono text-[11px]">
                    <span className="text-text-secondary">
                      {proj.steps.length} guided steps
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-success transition-transform duration-200 group-hover/proj:translate-x-1">
                      Build
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Upcoming Extended Modules (hidden once all modules are available) */}
      {upcomingModules.length > 0 &&
        (activeTab === "all" || activeTab === "upcoming") && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-text-secondary">
                PHASE 04 // EXTENDED ARCHITECTURE
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-text-primary">
                Upcoming Modules ({availableModules.length + 1}–{modulesMeta.length})
              </h2>
              <p className="mt-0.5 text-xs text-text-secondary">
                Planned PyVision visualizers and deep-dive modules for data
                structures, functions, recursion, files, and OOP.
              </p>
            </div>
            <Badge variant="default" className="font-mono text-[11px]">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Coming Soon
            </Badge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingModules.map((meta) => {
              const { mod } = meta;
              const modNumber = String(mod.id).padStart(2, "0");
              return (
                <Card
                  key={mod.id}
                  className="group/up relative overflow-hidden bg-card/65 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-secondary/55 hover:bg-card hover:shadow-[0_14px_34px_-14px_rgba(59,130,246,0.32)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-secondary to-accent-primary transition-transform duration-300 ease-out group-hover/up:scale-x-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-accent-secondary/30 blur-xl opacity-0 transition-opacity duration-300 group-hover/up:opacity-75"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 right-3 select-none font-mono text-4xl font-bold tracking-tighter text-text-secondary/10 transition-all duration-300 group-hover/up:scale-110 group-hover/up:text-accent-secondary/20"
                  >
                    M{modNumber}
                  </span>

                  <CardHeader className="relative pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded border border-border-strong bg-background-secondary px-2 py-0.5 font-mono text-[11px] font-semibold text-text-secondary group-hover/up:border-accent-secondary/45 group-hover/up:text-accent-secondary">
                        module_{modNumber}
                      </span>
                      <span className="font-mono text-[10px] text-text-secondary">
                        {mod.lessons.length} Lessons · {meta.visualizerCount} Visuals
                      </span>
                    </div>
                    <CardTitle className="mt-2 text-base transition-colors group-hover/up:text-accent-secondary">
                      {mod.title}
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {mod.hinglishTagline}
                    </CardDescription>
                    {meta.codingCount > 0 ? (
                      <div className="pt-2">
                        <Link
                          href={`/practice?module=${mod.id}&type=coding`}
                          className="inline-flex items-center gap-1 rounded border border-accent-secondary/35 bg-background-secondary px-2 py-0.5 font-mono text-[11px] font-medium text-accent-secondary transition-colors hover:border-accent-secondary hover:bg-accent-secondary/10"
                        >
                          {meta.codingCount} Coding Problems
                        </Link>
                      </div>
                    ) : null}
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
