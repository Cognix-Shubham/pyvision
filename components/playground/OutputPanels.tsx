"use client";

import { AlertCircle, RefreshCw, Terminal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import type { RunnerStatus } from "@/lib/pyodide";

export interface OutputPanelsProps {
  status: RunnerStatus;
  stdout: string;
  stderr: string;
  initError: string | null;
  onRetryInit: () => void;
}

export function OutputPanels({
  status,
  stdout,
  stderr,
  initError,
  onRetryInit,
}: OutputPanelsProps) {
  const hasOutput = stdout.length > 0;
  const hasError = stderr.length > 0;

  return (
    <div className="flex flex-col gap-4">
      {status === "init_error" ? (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-error/40 bg-error/10 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5 text-sm">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-error" aria-hidden="true" />
            <div>
              <p className="font-medium text-text-primary">
                Failed to load Python runtime (Pyodide)
              </p>
              <p className="mt-0.5 text-xs text-text-secondary">
                {initError ||
                  "Check your internet connection or retry loading the browser Python worker."}
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onRetryInit}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Retry
          </Button>
        </div>
      ) : null}

      {/* Standard Output Panel */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between border-b border-border py-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-success" aria-hidden="true" />
            <CardTitle className="text-sm font-semibold">
              Output (stdout)
            </CardTitle>
          </div>
          {status === "running" ? (
            <span className="font-mono text-[11px] text-accent-primary">
              Running...
            </span>
          ) : null}
        </CardHeader>
        <CardContent className="p-0">
          <pre
            aria-live="polite"
            className="min-h-[150px] max-h-[260px] overflow-auto whitespace-pre-wrap break-words bg-background-secondary/70 p-4 font-mono text-xs leading-relaxed text-text-primary sm:text-sm"
          >
            {hasOutput ? (
              stdout
            ) : (
              <span className="italic text-text-secondary/70">
                {status === "running"
                  ? "Waiting for output..."
                  : "Run your code to see printed output here."}
              </span>
            )}
          </pre>
        </CardContent>
      </Card>

      {/* Error & Traceback Panel */}
      <Card className={hasError ? "border-error/40" : undefined}>
        <CardHeader className="flex flex-row items-center justify-between border-b border-border py-3">
          <div className="flex items-center gap-2">
            <AlertCircle
              className={
                hasError ? "h-4 w-4 text-error" : "h-4 w-4 text-text-secondary"
              }
              aria-hidden="true"
            />
            <CardTitle className="text-sm font-semibold">
              Errors &amp; Tracebacks
            </CardTitle>
          </div>
          {status === "timed_out" ? (
            <span className="font-mono text-[11px] font-medium text-warning">
              Timeout limit reached
            </span>
          ) : null}
        </CardHeader>
        <CardContent className="p-0">
          <pre
            role={hasError ? "alert" : undefined}
            className={`min-h-[110px] max-h-[220px] overflow-auto whitespace-pre-wrap break-words bg-background-secondary/70 p-4 font-mono text-xs leading-relaxed sm:text-sm ${
              hasError ? "text-error" : "text-text-secondary/70 italic"
            }`}
          >
            {hasError
              ? stderr
              : "No errors. Any Python syntax or runtime tracebacks will appear here."}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
