"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ExecutionTrace } from "@/lib/visualizers/types";
import { StepTraceViewer } from "./StepTraceViewer";
import type { VisualizerComponentProps } from "./VariableVisualizer";

export function ConceptTraceVisualizer({
  config,
  fallbackTrace,
}: VisualizerComponentProps) {
  const defaultMsg = config.editableMessage ?? "";
  const [message, setMessage] = React.useState(defaultMsg);
  const isEditable = Boolean(config.editableMessage !== undefined);

  const trace: ExecutionTrace = React.useMemo(() => {
    if (!isEditable) {
      return fallbackTrace;
    }

    const safeText = message.replace(/"/g, '\\"');
    const codeLine = `print("${safeText}")`;

    return {
      traceType: "curated",
      codeLines: [codeLine],
      steps: [
        {
          line: 1,
          code: codeLine,
          variables: {},
          output: message,
          explanation: `print() sent the text "${message}" inside the quotes directly to the screen (Output).`,
          status: "finished",
        },
      ],
    };
  }, [fallbackTrace, isEditable, message]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-background-secondary/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-text-primary">
              {config.title}
            </p>
            <p className="mt-0.5 text-xs text-text-secondary">
              {config.hinglishHint}
            </p>
          </div>
          {isEditable ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMessage(defaultMsg)}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Text
            </Button>
          ) : null}
        </div>

        {isEditable ? (
          <div className="mt-3">
            <label
              htmlFor="concept-print-input"
              className="block text-xs font-medium text-text-secondary"
            >
              Edit message inside <code className="font-mono">print(&quot;...&quot;)</code>
            </label>
            <input
              id="concept-print-input"
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
            />
          </div>
        ) : null}
      </div>

      <StepTraceViewer
        trace={trace}
        title="Visual Execution Walkthrough"
        subtitle="Use Previous and Next to inspect the code and output at each step."
        resetKey={isEditable ? message : undefined}
      />
    </div>
  );
}
