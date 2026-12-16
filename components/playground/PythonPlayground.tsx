"use client";

import * as React from "react";
import {
  Eraser,
  Info,
  Play,
  RotateCcw,
  ShieldAlert,
  Square,
} from "lucide-react";
import { AiAssistantPanel } from "@/components/ai/AiAssistantPanel";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { usePythonRunner } from "@/lib/pyodide";
import { ExecutionStatusBadge } from "./ExecutionStatusBadge";
import { OutputPanels } from "./OutputPanels";
import { PythonEditor } from "./PythonEditor";
import {
  DEFAULT_PLAYGROUND_CODE,
  SAMPLE_PROGRAMS,
} from "./samplePrograms";

export interface PythonPlaygroundProps {
  initialCode?: string;
  initialStdin?: string;
  timeoutMs?: number;
  showSamples?: boolean;
  showAiAssistant?: boolean;
  editorHeight?: string;
}

export function PythonPlayground({
  initialCode = DEFAULT_PLAYGROUND_CODE,
  initialStdin = "",
  timeoutMs = 10000,
  showSamples = true,
  showAiAssistant = true,
  editorHeight = "360px",
}: PythonPlaygroundProps) {
  const [code, setCode] = React.useState(initialCode);
  const [stdin, setStdin] = React.useState(initialStdin);
  const [selectedSampleId, setSelectedSampleId] = React.useState("hello-world");

  const {
    status,
    isRuntimeReady,
    isRunning,
    stdout,
    stderr,
    initError,
    durationMs,
    runCode,
    stop,
    clearOutput,
    retryInit,
  } = usePythonRunner({ timeoutMs });

  const handleRun = React.useCallback(() => {
    if (isRunning || status === "init_error") return;
    void runCode(code, { stdin, timeoutMs });
  }, [code, isRunning, runCode, status, stdin, timeoutMs]);

  const handleSampleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const id = event.target.value;
    setSelectedSampleId(id);
    const sample = SAMPLE_PROGRAMS.find((item) => item.id === id);
    if (!sample) return;
    setCode(sample.code);
    setStdin(sample.stdin ?? "");
    clearOutput();
  };

  const handleReset = () => {
    if (isRunning) {
      stop();
    }
    setSelectedSampleId("hello-world");
    setCode(initialCode);
    setStdin(initialStdin);
    clearOutput();
  };

  const timeoutSeconds = Math.round(timeoutMs / 1000);

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <ExecutionStatusBadge status={status} durationMs={durationMs} />

            {showSamples ? (
              <div className="flex items-center gap-2">
                <label
                  htmlFor="sample-program-select"
                  className="text-xs font-medium text-text-secondary"
                >
                  Sample:
                </label>
                <select
                  id="sample-program-select"
                  value={selectedSampleId}
                  onChange={handleSampleChange}
                  className="h-8 rounded-lg border border-border-strong bg-background-secondary px-2.5 text-xs text-text-primary focus-visible:outline-2 focus-visible:outline-accent-primary"
                >
                  {SAMPLE_PROGRAMS.map((sample) => (
                    <option key={sample.id} value={sample.id}>
                      {sample.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={handleRun}
              disabled={isRunning || !isRuntimeReady}
              title="Run Python code (Ctrl+Enter or Cmd+Enter)"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              Run
              <span className="hidden rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px] sm:inline">
                Ctrl+↵
              </span>
            </Button>

            <Button
              variant="danger"
              size="sm"
              onClick={stop}
              disabled={!isRunning}
              title="Terminate the running Python worker and restart cleanly"
            >
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              Stop
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={clearOutput}
              disabled={isRunning && !stdout && !stderr}
            >
              <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </Button>

            <Button variant="ghost" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Split Grid: Editor + Stdin on left, Output + Error on right */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <PythonEditor
            value={code}
            onChange={setCode}
            onRunShortcut={handleRun}
            height={editorHeight}
          />

          {/* Pre-filled stdin box for input() */}
          <Card>
            <CardHeader className="py-3 pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-sm font-semibold">
                  Program Input (for <code className="font-mono text-accent-primary">input()</code>)
                </CardTitle>
                <span className="text-[11px] text-text-secondary">
                  One line per <code className="font-mono">input()</code> call
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5 pt-1">
              <textarea
                aria-label="Program standard input lines for input()"
                rows={3}
                value={stdin}
                onChange={(event) => setStdin(event.target.value)}
                placeholder={"Optional: enter input values here, one per line\nExample:\nAarav\n18"}
                className="w-full rounded-lg border border-border bg-background-secondary p-3 font-mono text-xs text-text-primary placeholder:text-text-secondary/60 focus-visible:outline-2 focus-visible:outline-accent-primary"
              />
              <p className="flex items-start gap-2 text-xs text-text-secondary">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-secondary" aria-hidden="true" />
                <span>
                  How <code className="font-mono text-text-primary">input()</code>{" "}
                  works here: Python runs inside a background Web Worker that
                  cannot pause for live terminal popups, so values are read from
                  this box in order from top to bottom.
                </span>
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <OutputPanels
            status={status}
            stdout={stdout}
            stderr={stderr}
            initError={initError}
            onRetryInit={retryInit}
          />
        </div>
      </div>

      {showAiAssistant ? (
        <AiAssistantPanel
          code={code}
          errorMessage={stderr}
          contextTitle="Python Playground"
        />
      ) : null}

      {/* Honest Runtime & Security Note */}
      <div className="flex items-start gap-2.5 rounded-xl border border-border bg-background-secondary/60 px-4 py-3 text-xs text-text-secondary">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
        <p>
          <strong className="font-medium text-text-primary">
            Browser Execution Notice:
          </strong>{" "}
          Code runs locally inside your browser via Pyodide in a Web Worker with
          a {timeoutSeconds}-second execution limit (infinite loops like{" "}
          <code className="font-mono text-text-primary">while True: pass</code>{" "}
          are stopped automatically without freezing the page). Browser-side
          isolation is for learning convenience and is not a full security sandbox.
        </p>
      </div>
    </div>
  );
}
