"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Eye,
  EyeOff,
  FolderKanban,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { CodeBlock } from "@/components/lesson/CodeBlock";
import { PythonPlayground } from "@/components/playground";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import type { GuidedProject, ProjectDifficulty } from "@/content/projects";
import { cn } from "@/lib/utils";

const DIFFICULTY_BADGE: Record<ProjectDifficulty, BadgeVariant> = {
  Beginner: "success",
  Easy: "primary",
  Intermediate: "warning",
  Hard: "error",
};

export function ProjectWorkspaceClient({
  project,
}: {
  project: GuidedProject;
}) {
  const [completedSteps, setCompletedSteps] = React.useState<Set<number>>(
    () => new Set()
  );
  const [showSolution, setShowSolution] = React.useState(false);
  const [editorCode, setEditorCode] = React.useState(project.starterCode);
  const [editorKey, setEditorKey] = React.useState(0);

  const toggleStep = (stepNum: number) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(stepNum)) {
        next.delete(stepNum);
      } else {
        next.add(stepNum);
      }
      return next;
    });
  };

  const handleLoadStarter = () => {
    setEditorCode(project.starterCode);
    setEditorKey((prev) => prev + 1);
  };

  const handleLoadSolution = () => {
    setShowSolution(true);
    setEditorCode(project.finalSolution);
    setEditorKey((prev) => prev + 1);
  };

  return (
    <div className="space-y-8 pb-8">
      {/* Breadcrumb & Header */}
      <div className="border-b border-border pb-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to All Projects
        </Link>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge variant="primary">
            <FolderKanban className="h-3 w-3" aria-hidden="true" />
            Guided Project
          </Badge>
          <Badge variant={DIFFICULTY_BADGE[project.difficulty]}>
            {project.difficulty}
          </Badge>
          <Badge variant="outline">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {project.estimatedMinutes} min
          </Badge>
        </div>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
          {project.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.conceptsUsed.map((concept) => (
            <Badge key={concept} variant="secondary">
              {concept}
            </Badge>
          ))}
        </div>
      </div>

      {/* Objectives */}
      <Card className="group/obj relative overflow-hidden transition-all duration-300 hover:border-success/45 hover:shadow-[0_14px_32px_-14px_rgba(34,197,94,0.28)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-success/30 blur-2xl opacity-0 transition-opacity duration-300 group-hover/obj:opacity-70"
        />
        <CardHeader className="relative pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <ListChecks
              className="h-4 w-4 text-accent-secondary transition-transform duration-300 group-hover/obj:scale-110"
              aria-hidden="true"
            />
            Project Objectives
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <ul className="grid gap-2.5 sm:grid-cols-3">
            {project.objectives.map((objective) => (
              <li
                key={objective}
                className="group/oitem flex items-start gap-2 rounded-lg border border-border bg-background-secondary/60 p-3 text-xs leading-relaxed text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-success/50 hover:bg-card hover:text-text-primary"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-success transition-transform duration-200 group-hover/oitem:scale-110"
                  aria-hidden="true"
                />
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Main Split: Steps + Expected Output on Left, Editor on Right */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <Card className="group/steps relative overflow-hidden transition-all duration-300 hover:border-accent-primary/50 hover:shadow-[0_14px_34px_-14px_rgba(139,92,246,0.3)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent-primary/30 blur-2xl opacity-0 transition-opacity duration-300 group-hover/steps:opacity-70"
            />
            <CardHeader className="relative pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">Step-by-Step Tasks</CardTitle>
                <Badge variant="outline">
                  {completedSteps.size}/{project.steps.length} Checked
                </Badge>
              </div>
              <CardDescription>
                Follow each step and understand why it exists before moving on.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative space-y-3">
              {project.steps.map((step) => {
                const checked = completedSteps.has(step.stepNumber);
                return (
                  <div
                    key={step.stepNumber}
                    className={cn(
                      "group/step relative overflow-hidden rounded-xl border p-3.5 transition-all duration-200 hover:translate-x-1",
                      checked
                        ? "border-success/45 bg-success/5 hover:border-success/70 hover:bg-success/10"
                        : "border-border bg-background-secondary/60 hover:border-accent-primary/55 hover:bg-card"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-2 left-0 w-1 origin-center scale-y-0 rounded-r-full transition-transform duration-200 group-hover/step:scale-y-100",
                        checked
                          ? "bg-success"
                          : "bg-gradient-to-b from-accent-secondary to-accent-primary"
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => toggleStep(step.stepNumber)}
                      className="flex w-full items-start gap-2.5 pl-1 text-left cursor-pointer"
                    >
                      {checked ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-success transition-transform duration-200 group-hover/step:scale-110"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="mt-0.5 h-4 w-4 shrink-0 text-text-secondary transition-colors group-hover/step:text-accent-primary"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-text-primary transition-colors group-hover/step:text-accent-primary">
                          Step {step.stepNumber}: {step.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                          {step.instruction}
                        </p>
                      </div>
                    </button>

                    <div className="mt-2.5 rounded-lg border border-border bg-background/70 p-2.5 text-[11px] leading-relaxed text-text-secondary">
                      <span className="font-semibold text-accent-secondary">
                        Why this matters:{" "}
                      </span>
                      {step.whyItMatters}
                    </div>

                    {step.codeSnippet ? (
                      <pre className="mt-2 overflow-x-auto rounded-lg bg-background p-2 font-mono text-[11px] text-text-primary">
                        {step.codeSnippet}
                      </pre>
                    ) : null}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Expected Output Card */}
          <Card className="group/exp relative overflow-hidden transition-all duration-300 hover:border-success/50 hover:shadow-[0_14px_32px_-14px_rgba(34,197,94,0.3)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-success/30 blur-2xl opacity-0 transition-opacity duration-300 group-hover/exp:opacity-70"
            />
            <CardHeader className="relative pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Terminal
                  className="h-4 w-4 text-success transition-transform duration-300 group-hover/exp:scale-110"
                  aria-hidden="true"
                />
                Sample Input &amp; Expected Output
              </CardTitle>
              <CardDescription>
                Use these sample input lines in the runner to verify your program.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative space-y-3 text-xs">
              <div>
                <p className="font-semibold uppercase tracking-wider text-text-secondary">
                  Sample Stdin (One Value Per Line)
                </p>
                <pre className="mt-1 whitespace-pre-wrap rounded-lg border border-border bg-background p-2.5 font-mono text-text-primary">
                  {project.sampleStdin}
                </pre>
              </div>
              <div>
                <p className="font-semibold uppercase tracking-wider text-text-secondary">
                  Expected Stdout
                </p>
                <pre className="mt-1 whitespace-pre-wrap rounded-lg border border-success/30 bg-background p-2.5 font-mono text-success">
                  {project.expectedOutput}
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Live Python Playground */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-medium text-text-primary">
              <Code2
                className="h-4 w-4 text-accent-primary"
                aria-hidden="true"
              />
              Build Workspace (Starter Code &amp; Sample Input Loaded)
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="ghost" size="sm" onClick={handleLoadStarter}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Starter Code
              </Button>
              <Button variant="outline" size="sm" onClick={handleLoadSolution}>
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                Load Reference Solution
              </Button>
            </div>
          </div>

          <PythonPlayground
            key={editorKey}
            initialCode={editorCode}
            initialStdin={project.sampleStdin}
            showSamples={false}
            editorHeight="340px"
          />
        </div>
      </div>

      {/* Solution & Why Each Part Is Written */}
      <Card className="group/sol relative overflow-hidden border-border-strong transition-all duration-300 hover:border-warning/55 hover:shadow-[0_14px_34px_-14px_rgba(245,158,11,0.3)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-warning/25 blur-2xl opacity-0 transition-opacity duration-300 group-hover/sol:opacity-75"
        />
        <CardHeader className="relative flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Lightbulb
                className="h-5 w-5 text-warning transition-transform duration-300 group-hover/sol:scale-110 group-hover/sol:-rotate-6"
                aria-hidden="true"
              />
              Final Solution &amp; Why Each Part Is Written
            </CardTitle>
            <CardDescription>
              Try implementing the steps above yourself first, then inspect the
              reference solution and line-by-line reasoning.
            </CardDescription>
          </div>
          <Button
            variant={showSolution ? "outline" : "primary"}
            size="sm"
            onClick={() => setShowSolution((prev) => !prev)}
          >
            {showSolution ? (
              <>
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                Hide Solution
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" aria-hidden="true" />
                Reveal Solution &amp; Explanation
              </>
            )}
          </Button>
        </CardHeader>

        {showSolution ? (
          <CardContent className="relative space-y-6 border-t border-border pt-5">
            <CodeBlock
              code={project.finalSolution}
              filename={`${project.slug}.py`}
              caption={`${project.title} — Reference Python Solution`}
            />

            <div className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-secondary">
                Why Each Part Is Written
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {project.whyEachPart.map((part) => (
                  <div
                    key={part.partTitle}
                    className="group/part relative overflow-hidden rounded-xl border border-border bg-background-secondary/70 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent-secondary/60 hover:bg-card hover:shadow-[0_14px_32px_-14px_rgba(59,130,246,0.38)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full bg-accent-secondary/30 blur-xl opacity-0 transition-opacity duration-300 group-hover/part:opacity-80"
                    />
                    <h3 className="relative text-sm font-semibold text-text-primary transition-colors group-hover/part:text-accent-secondary">
                      {part.partTitle}
                    </h3>
                    <pre className="relative mt-2 overflow-x-auto rounded-lg border border-transparent bg-background p-2.5 font-mono text-xs text-accent-secondary transition-colors group-hover/part:border-accent-secondary/35">
                      {part.codeSnippet}
                    </pre>
                    <p className="relative mt-2.5 text-xs leading-relaxed text-text-secondary">
                      {part.whyWritten}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        ) : null}
      </Card>

      <div className="flex flex-wrap justify-between gap-3 border-t border-border pt-6">
        <Link href="/projects" className={buttonVariants("outline", "sm")}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Guided Projects
        </Link>
        <Link href="/practice" className={buttonVariants("primary", "sm")}>
          Try Practice Problems
        </Link>
      </div>
    </div>
  );
}
