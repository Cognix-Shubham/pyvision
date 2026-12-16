"use client";

import * as React from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface TraceVariable {
  name: string;
  type: string;
  value: number;
  changed?: boolean;
}

interface PreviewTraceStep {
  stepNumber: number;
  line: number;
  code: string;
  variables: TraceVariable[];
  output: string;
  explanation: string;
  statusLabel: string;
}

const CODE_LINES = [
  { line: 1, text: "x = 5" },
  { line: 2, text: "y = x + 2" },
  { line: 3, text: "print(y)" },
];

const TRACE_STEPS: PreviewTraceStep[] = [
  {
    stepNumber: 1,
    line: 1,
    code: "x = 5",
    variables: [{ name: "x", type: "int", value: 5, changed: true }],
    output: "",
    explanation:
      "A box named 'x' is created in memory and the value 5 is stored inside it.",
    statusLabel: "Assigning variable x",
  },
  {
    stepNumber: 2,
    line: 2,
    code: "y = x + 2",
    variables: [
      { name: "x", type: "int", value: 5, changed: false },
      { name: "y", type: "int", value: 7, changed: true },
    ],
    output: "",
    explanation:
      "Python reads x (5), adds 2 (5 + 2 = 7), and stores 7 inside the 'y' box.",
    statusLabel: "Evaluating x + 2 -> 7",
  },
  {
    stepNumber: 3,
    line: 3,
    code: "print(y)",
    variables: [
      { name: "x", type: "int", value: 5, changed: false },
      { name: "y", type: "int", value: 7, changed: false },
    ],
    output: "7",
    explanation:
      "print(y) reads the value inside the y box and displays 7 on the screen.",
    statusLabel: "Finished",
  },
];

export function HeroVisualizerPreview() {
  const [stepIndex, setStepIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);

  const activeStep = TRACE_STEPS[stepIndex];

  React.useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % TRACE_STEPS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handlePrev = () => {
    setIsPlaying(false);
    setStepIndex((prev) => (prev - 1 + TRACE_STEPS.length) % TRACE_STEPS.length);
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepIndex((prev) => (prev + 1) % TRACE_STEPS.length);
  };

  const handleReplay = () => {
    setStepIndex(0);
    setIsPlaying(true);
  };

  return (
    <div
      className="rounded-2xl border border-border-strong bg-card/90 p-4 shadow-2xl shadow-black/40 sm:p-5"
      aria-label="Interactive Python execution preview"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-error/80" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/80" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/80" aria-hidden="true" />
          <span className="ml-1.5 font-mono text-xs text-text-secondary">
            variables_demo.py
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="primary">Curated Trace</Badge>
          <span className="font-mono text-xs text-text-secondary">
            Step {activeStep.stepNumber}/{TRACE_STEPS.length}
          </span>
        </div>
      </div>

      {/* Python Code + Execution Controls */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-background-secondary p-3">
          <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-text-secondary">
            <span>Python Code</span>
            <span className="text-accent-secondary">Line {activeStep.line}</span>
          </div>
          <div className="space-y-1 font-mono text-sm">
            {CODE_LINES.map((item) => {
              const isCurrent = item.line === activeStep.line;
              return (
                <div
                  key={item.line}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-2.5 py-1.5 transition-colors duration-300",
                    isCurrent
                      ? "border border-accent-primary/40 bg-accent-primary/15 text-text-primary"
                      : "border border-transparent text-text-secondary"
                  )}
                >
                  <span
                    className={cn(
                      "w-4 select-none text-right text-xs",
                      isCurrent ? "text-accent-primary font-semibold" : "text-text-secondary/60"
                    )}
                  >
                    {item.line}
                  </span>
                  <code className="flex-1">{item.text}</code>
                  {isCurrent ? (
                    <span
                      className="h-2 w-2 rounded-full bg-accent-primary"
                      aria-label="Current line"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Variable Boxes */}
        <div className="rounded-xl border border-border bg-background-secondary p-3">
          <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-text-secondary">
            <span>Variable Boxes (Memory)</span>
            <span className="text-success">Live State</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {activeStep.variables.map((variable) => (
              <div
                key={variable.name}
                className={cn(
                  "rounded-lg border p-2.5 transition-all duration-300",
                  variable.changed
                    ? "border-accent-primary/60 bg-accent-primary/10 shadow-sm shadow-accent-primary/10"
                    : "border-border bg-card/80"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-text-primary">
                    {variable.name}
                  </span>
                  <span className="rounded bg-background px-1.5 py-0.5 font-mono text-[10px] text-accent-secondary">
                    {variable.type}
                  </span>
                </div>
                <div className="mt-2 font-mono text-xl font-semibold text-text-primary">
                  {variable.value}
                </div>
                <div className="mt-1 text-[10px] text-text-secondary">
                  {variable.changed ? "Updated just now" : "Stored in memory"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hinglish Step Explanation */}
      <div className="mt-3 rounded-xl border border-border bg-background-secondary/80 p-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-accent-primary">
            Step {activeStep.stepNumber}: {activeStep.statusLabel}
          </span>
          <div className="flex items-center gap-1">
            {TRACE_STEPS.map((step, index) => (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex(index);
                }}
                aria-label={`Jump to step ${step.stepNumber}`}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  index === stepIndex
                    ? "w-5 bg-accent-primary"
                    : "w-2 bg-border-strong hover:bg-text-secondary"
                )}
              />
            ))}
          </div>
        </div>
        <p className="mt-1.5 text-sm text-text-primary">{activeStep.explanation}</p>
      </div>

      {/* Output Panel + Controls */}
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2.5 rounded-xl border border-border bg-background px-3 py-2 font-mono text-xs">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
          <span className="text-text-secondary">Output:</span>
          {activeStep.output ? (
            <span className="font-semibold text-success">{activeStep.output}</span>
          ) : (
            <span className="italic text-text-secondary/70">No output yet</span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrev}
            aria-label="Previous execution step"
          >
            <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause step animation" : "Play step animation"}
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNext}
            aria-label="Next execution step"
          >
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReplay}
            aria-label="Replay animation"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
