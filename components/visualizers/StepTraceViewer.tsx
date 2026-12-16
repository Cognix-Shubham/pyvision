"use client";

import * as React from "react";
import {
  AlertCircle,
  Box,
  CheckCircle2,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { ExecutionTrace, TraceVariableValue } from "@/lib/visualizers/types";
import { cn } from "@/lib/utils";

export interface StepTraceViewerProps {
  trace: ExecutionTrace;
  title?: string;
  subtitle?: string;
  resetKey?: string;
}

function formatVarValue(variable: TraceVariableValue): string {
  if (variable.value === null) return "None";
  if (variable.type === "str") return `"${String(variable.value)}"`;
  if (variable.type === "bool") return variable.value ? "True" : "False";
  return String(variable.value);
}

export function StepTraceViewer({
  trace,
  title = "Step-by-Step Execution",
  subtitle,
  resetKey,
}: StepTraceViewerProps) {
  const [stepState, setStepState] = React.useState<{
    key: string | undefined;
    index: number;
  }>({ key: resetKey, index: 0 });

  const stepIndex = stepState.key === resetKey ? stepState.index : 0;

  const setStepIndex = (updater: number | ((prev: number) => number)) => {
    setStepState((prev) => {
      const current = prev.key === resetKey ? prev.index : 0;
      const next = typeof updater === "function" ? updater(current) : updater;
      return { key: resetKey, index: next };
    });
  };

  const totalSteps = trace.steps.length;
  const safeIndex = Math.min(stepIndex, Math.max(0, totalSteps - 1));
  const currentStep = trace.steps[safeIndex];
  const prevStep = safeIndex > 0 ? trace.steps[safeIndex - 1] : null;

  if (!currentStep) {
    return null;
  }

  const variableEntries = Object.entries(currentStep.variables);
  const traceBadgeLabel =
    trace.traceType === "real" ? "Real execution" : "Curated trace";

  return (
    <div className="rounded-2xl border border-border-strong bg-card/90 p-4 sm:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div>
          <h3 className="text-base font-semibold text-text-primary">{title}</h3>
          {subtitle ? (
            <p className="mt-0.5 text-xs text-text-secondary">{subtitle}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={trace.traceType === "real" ? "success" : "primary"}>
            {traceBadgeLabel}
          </Badge>
          <span className="rounded-md border border-border bg-background-secondary px-2 py-0.5 font-mono text-xs text-text-secondary">
            Step {safeIndex + 1} / {totalSteps}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
            disabled={safeIndex === 0}
          >
            <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
            Previous
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() =>
              setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1))
            }
            disabled={safeIndex >= totalSteps - 1}
          >
            Next
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setStepIndex(0)}
            disabled={safeIndex === 0}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Replay
          </Button>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          {currentStep.status === "finished" ? (
            <span className="inline-flex items-center gap-1 text-success">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Finished
            </span>
          ) : currentStep.status === "error" ? (
            <span className="inline-flex items-center gap-1 text-error">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Error
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-accent-secondary">
              <Play className="h-3 w-3" aria-hidden="true" />
              Running line {currentStep.line}
            </span>
          )}
        </div>
      </div>

      {/* Code + Variables Grid */}
      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        {/* Code Panel */}
        <div className="rounded-xl border border-border bg-background-secondary p-3 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-text-secondary">
            <span>Code Execution</span>
            <span className="font-mono text-accent-secondary">
              Line {currentStep.line}
            </span>
          </div>
          <div className="space-y-1 font-mono text-xs sm:text-sm">
            {trace.codeLines.map((lineText, idx) => {
              const lineNum = idx + 1;
              const isCurrent = lineNum === currentStep.line;
              return (
                <div
                  key={`${lineNum}-${lineText}`}
                  className={cn(
                    "flex items-start gap-3 rounded-lg px-2.5 py-1.5 transition-colors",
                    isCurrent
                      ? currentStep.status === "error"
                        ? "border border-error/50 bg-error/15 text-text-primary"
                        : "border border-accent-primary/45 bg-accent-primary/15 text-text-primary"
                      : "border border-transparent text-text-secondary"
                  )}
                >
                  <span
                    className={cn(
                      "w-5 shrink-0 select-none text-right text-xs",
                      isCurrent
                        ? "font-semibold text-accent-primary"
                        : "text-text-secondary/60"
                    )}
                  >
                    {lineNum}
                  </span>
                  <code className="flex-1 whitespace-pre-wrap break-all">
                    {lineText || " "}
                  </code>
                </div>
              );
            })}
          </div>
        </div>

        {/* Variables Panel */}
        <div className="rounded-xl border border-border bg-background-secondary p-3 lg:col-span-5">
          <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-text-secondary">
            <span className="inline-flex items-center gap-1.5">
              <Box className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
              Variables in Memory
            </span>
            <span>{variableEntries.length} active</span>
          </div>

          {variableEntries.length === 0 ? (
            <div className="flex min-h-[112px] items-center justify-center rounded-lg border border-dashed border-border p-4 text-center text-xs text-text-secondary">
              No variables have been created in memory yet.
            </div>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {variableEntries.map(([name, variable]) => {
                const prevVar = prevStep?.variables[name];
                const isNew = !prevVar;
                const isChanged =
                  isNew ||
                  prevVar.value !== variable.value ||
                  prevVar.type !== variable.type;

                return (
                  <div
                    key={name}
                    className={cn(
                      "rounded-lg border p-2.5 transition-colors",
                      isChanged
                        ? "border-accent-primary/60 bg-accent-primary/10"
                        : "border-border bg-card/70"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-text-primary">
                        {name}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {isChanged ? (
                          <span className="rounded bg-accent-primary/20 px-1.5 py-0.5 text-[10px] font-medium text-accent-primary">
                            {isNew ? "created" : "updated"}
                          </span>
                        ) : null}
                        <span className="rounded bg-background px-1.5 py-0.5 font-mono text-[10px] text-accent-secondary">
                          {variable.type}
                        </span>
                      </div>
                    </div>
                    <p className="mt-1.5 break-all font-mono text-base font-semibold text-text-primary">
                      {formatVarValue(variable)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Hinglish Explanation + Output */}
      <div className="mt-4 grid gap-3 lg:grid-cols-12">
        <div
          className={cn(
            "rounded-xl border p-3.5 lg:col-span-7",
            currentStep.status === "error"
              ? "border-error/40 bg-error/10"
              : "border-border bg-background-secondary/80"
          )}
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-primary">
            Line {currentStep.line} Explanation
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-text-primary">
            {currentStep.explanation}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-background p-3.5 lg:col-span-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-success">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Output Panel</span>
          </div>
          <pre className="mt-1.5 min-h-[42px] whitespace-pre-wrap break-words font-mono text-xs text-text-primary sm:text-sm">
            {currentStep.output ? (
              currentStep.output
            ) : (
              <span className="italic text-text-secondary/70">
                No output at this step
              </span>
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}
