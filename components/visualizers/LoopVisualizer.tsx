"use client";

import * as React from "react";
import { Repeat, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { ExecutionTrace } from "@/lib/visualizers/types";
import { StepTraceViewer } from "./StepTraceViewer";
import type { VisualizerComponentProps } from "./VariableVisualizer";

export function LoopVisualizer({ config }: VisualizerComponentProps) {
  const preset = config.loopPreset ?? "for-range";

  const [countInput, setCountInput] = React.useState("4");
  const [wordInput, setWordInput] = React.useState("CODE");
  const [stopTargetInput, setStopTargetInput] = React.useState("3");

  const handleReset = () => {
    setCountInput("4");
    setWordInput("CODE");
    setStopTargetInput("3");
  };

  // Clamp loop count cleanly so visual step lists stay responsive
  const rawCount = Number.isFinite(Number(countInput))
    ? Math.trunc(Number(countInput))
    : 4;
  const loopCount = Math.max(1, Math.min(6, rawCount));
  const cleanWord = (wordInput || "PY").slice(0, 6);
  const stopTarget = Math.max(
    1,
    Math.min(6, Number.isFinite(Number(stopTargetInput)) ? Math.trunc(Number(stopTargetInput)) : 3)
  );

  const generatedTrace = React.useMemo((): ExecutionTrace => {
    if (preset === "loop-string") {
      const safeWord = cleanWord.replace(/"/g, '\\"');
      const codeLines = [
        `word = "${safeWord}"`,
        "for ch in word:",
        "    print(ch)",
        'print("Loop complete!")',
      ];
      const steps: ExecutionTrace["steps"] = [
        {
          line: 1,
          code: codeLines[0],
          variables: { word: { type: "str", value: cleanWord } },
          output: "",
          explanation: `Stored word = "${cleanWord}" (${cleanWord.length} characters).`,
          status: "running",
        },
      ];

      let out = "";
      for (let idx = 0; idx < cleanWord.length; idx++) {
        const ch = cleanWord[idx];
        steps.push({
          line: 2,
          code: codeLines[1],
          variables: {
            word: { type: "str", value: cleanWord },
            ch: { type: "str", value: ch },
            iteration: { type: "int", value: idx + 1 },
          },
          output: out,
          explanation: `Iteration ${idx + 1}: ch received the next character '${ch}'.`,
          status: "running",
        });
        out = out ? `${out}\n${ch}` : ch;
        steps.push({
          line: 3,
          code: codeLines[2],
          variables: {
            word: { type: "str", value: cleanWord },
            ch: { type: "str", value: ch },
            iteration: { type: "int", value: idx + 1 },
          },
          output: out,
          explanation: `print(ch) printed '${ch}' on screen.`,
          status: "running",
        });
      }

      steps.push({
        line: 4,
        code: codeLines[3],
        variables: {
          word: { type: "str", value: cleanWord },
          iteration: { type: "int", value: cleanWord.length },
        },
        output: out ? `${out}\nLoop complete!` : "Loop complete!",
        explanation: `All ${cleanWord.length} characters are done — loop finished!`,
        status: "finished",
      });

      return { traceType: "curated", codeLines, steps };
    }

    if (preset === "while-loop" || preset === "infinite-safety") {
      const codeLines = [
        "i = 1",
        `while i <= ${loopCount}:`,
        "    print(i)",
        "    i += 1",
        'print("Done! Final i =", i)',
      ];
      const steps: ExecutionTrace["steps"] = [
        {
          line: 1,
          code: codeLines[0],
          variables: { i: { type: "int", value: 1 } },
          output: "",
          explanation: "Loop counter started at i = 1.",
          status: "running",
        },
      ];

      let i = 1;
      let iter = 0;
      let out = "";
      while (i <= loopCount) {
        iter += 1;
        steps.push({
          line: 2,
          code: codeLines[1],
          variables: {
            i: { type: "int", value: i },
            iteration: { type: "int", value: iter },
          },
          output: out,
          explanation: `Iteration ${iter}: condition ${i} <= ${loopCount} is True, so the loop body runs.`,
          status: "running",
        });

        out = out ? `${out}\n${i}` : `${i}`;
        steps.push({
          line: 3,
          code: codeLines[2],
          variables: {
            i: { type: "int", value: i },
            iteration: { type: "int", value: iter },
          },
          output: out,
          explanation: `print(i) printed ${i}.`,
          status: "running",
        });

        i += 1;
        steps.push({
          line: 4,
          code: codeLines[3],
          variables: {
            i: { type: "int", value: i },
            iteration: { type: "int", value: iter },
          },
          output: out,
          explanation: `i += 1 increased i to ${i} (this prevents an infinite loop!).`,
          status: "running",
        });
      }

      steps.push({
        line: 2,
        code: codeLines[1],
        variables: {
          i: { type: "int", value: i },
          iteration: { type: "int", value: iter },
        },
        output: out,
        explanation: `Condition ${i} <= ${loopCount} is now False — the while loop stops here.`,
        status: "running",
      });

      steps.push({
        line: 5,
        code: codeLines[4],
        variables: {
          i: { type: "int", value: i },
          iteration: { type: "int", value: iter },
        },
        output: `${out}\nDone! Final i = ${i}`,
        explanation: `Loop complete! Ran ${iter} iterations and printed final i = ${i}.`,
        status: "finished",
      });

      return { traceType: "curated", codeLines, steps };
    }

    if (preset === "break-continue") {
      const codeLines = [
        "for i in range(1, 6):",
        `    if i == ${stopTarget}:`,
        "        break",
        "    print(i)",
        'print("Stopped at", i)',
      ];
      const steps: ExecutionTrace["steps"] = [];
      let out = "";
      let lastI = 1;
      let iter = 0;

      for (let i = 1; i <= 5; i++) {
        lastI = i;
        iter += 1;
        steps.push({
          line: 1,
          code: codeLines[0],
          variables: {
            i: { type: "int", value: i },
            iteration: { type: "int", value: iter },
          },
          output: out,
          explanation: `Iteration ${iter}: i = ${i}.`,
          status: "running",
        });

        const isBreak = i === stopTarget;
        steps.push({
          line: 2,
          code: codeLines[1],
          variables: {
            i: { type: "int", value: i },
            iteration: { type: "int", value: iter },
          },
          output: out,
          explanation: `Check i == ${stopTarget}: ${isBreak ? "True! break will run." : "False, continuing to print(i)."}`,
          status: "running",
        });

        if (isBreak) {
          steps.push({
            line: 3,
            code: codeLines[2],
            variables: {
              i: { type: "int", value: i },
              iteration: { type: "int", value: iter },
            },
            output: out,
            explanation: `break immediately exited the loop at i = ${i} — remaining numbers were skipped.`,
            status: "running",
          });
          break;
        }

        out = out ? `${out}\n${i}` : `${i}`;
        steps.push({
          line: 4,
          code: codeLines[3],
          variables: {
            i: { type: "int", value: i },
            iteration: { type: "int", value: iter },
          },
          output: out,
          explanation: `print(i) printed ${i}.`,
          status: "running",
        });
      }

      steps.push({
        line: 5,
        code: codeLines[4],
        variables: {
          i: { type: "int", value: lastI },
          iteration: { type: "int", value: iter },
        },
        output: out ? `${out}\nStopped at ${lastI}` : `Stopped at ${lastI}`,
        explanation: `After exiting the loop, 'Stopped at ${lastI}' was printed.`,
        status: "finished",
      });

      return { traceType: "curated", codeLines, steps };
    }

    if (preset === "nested-loop") {
      const rows = Math.min(3, loopCount);
      const codeLines = [
        `for row in range(1, ${rows + 1}):`,
        "    for col in range(1, 3):",
        '        print(f"({row},{col})")',
        'print("Grid complete")',
      ];
      const steps: ExecutionTrace["steps"] = [];
      let out = "";
      let iter = 0;

      for (let row = 1; row <= rows; row++) {
        steps.push({
          line: 1,
          code: codeLines[0],
          variables: { row: { type: "int", value: row } },
          output: out,
          explanation: `Outer loop started row = ${row}.`,
          status: "running",
        });
        for (let col = 1; col <= 2; col++) {
          iter += 1;
          steps.push({
            line: 2,
            code: codeLines[1],
            variables: {
              row: { type: "int", value: row },
              col: { type: "int", value: col },
              iteration: { type: "int", value: iter },
            },
            output: out,
            explanation: `Inner loop (iteration ${iter}): row=${row}, col=${col}.`,
            status: "running",
          });
          const cell = `(${row},${col})`;
          out = out ? `${out}\n${cell}` : cell;
          steps.push({
            line: 3,
            code: codeLines[2],
            variables: {
              row: { type: "int", value: row },
              col: { type: "int", value: col },
              iteration: { type: "int", value: iter },
            },
            output: out,
            explanation: `Printed ${cell}.`,
            status: "running",
          });
        }
      }

      steps.push({
        line: 4,
        code: codeLines[3],
        variables: { iteration: { type: "int", value: iter } },
        output: `${out}\nGrid complete`,
        explanation: `All ${iter} inner steps finished — nested loop complete!`,
        status: "finished",
      });

      return { traceType: "curated", codeLines, steps };
    }

    // Default: "why-loops" or "for-range"
    const codeLines = [
      `for i in range(${loopCount}):`,
      '    print("Step", i)',
      'print("Loop finished!")',
    ];
    const steps: ExecutionTrace["steps"] = [];
    let out = "";

    for (let i = 0; i < loopCount; i++) {
      const iter = i + 1;
      steps.push({
        line: 1,
        code: codeLines[0],
        variables: {
          i: { type: "int", value: i },
          iteration: { type: "int", value: iter },
        },
        output: out,
        explanation: `Iteration ${iter} of ${loopCount}: range(${loopCount}) gave i = ${i}.`,
        status: "running",
      });

      out = out ? `${out}\nStep ${i}` : `Step ${i}`;
      steps.push({
        line: 2,
        code: codeLines[1],
        variables: {
          i: { type: "int", value: i },
          iteration: { type: "int", value: iter },
        },
        output: out,
        explanation: `print("Step", i) wrote "Step ${i}" to the output panel.`,
        status: "running",
      });
    }

    steps.push({
      line: 3,
      code: codeLines[2],
      variables: {
        i: { type: "int", value: loopCount - 1 },
        iteration: { type: "int", value: loopCount },
      },
      output: `${out}\nLoop finished!`,
      explanation: `All ${loopCount} iterations finished! Now line 3 outside the loop runs.`,
      status: "finished",
    });

    return { traceType: "curated", codeLines, steps };
  }, [preset, loopCount, cleanWord, stopTarget]);

  const resetKey = `${preset}-${loopCount}-${cleanWord}-${stopTarget}`;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-background-secondary/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-start gap-2.5">
            <Repeat className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-text-primary">
                {config.title}
              </p>
              <p className="mt-0.5 text-xs text-text-secondary">
                {config.hinglishHint}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">
              {preset === "loop-string"
                ? `${cleanWord.length} iterations`
                : preset === "break-continue"
                  ? `Stops at ${stopTarget}`
                  : preset === "nested-loop"
                    ? `${Math.min(3, loopCount) * 2} inner steps`
                    : `${loopCount} iterations`}
            </Badge>
            <Button variant="ghost" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </Button>
          </div>
        </div>

        <div className="mt-4">
          {preset === "loop-string" ? (
            <div>
              <label
                htmlFor="loop-word"
                className="block text-xs font-medium text-text-secondary"
              >
                Word to loop over (max 6 chars)
              </label>
              <input
                id="loop-word"
                type="text"
                maxLength={6}
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary sm:max-w-xs"
              />
            </div>
          ) : preset === "break-continue" ? (
            <div>
              <label
                htmlFor="loop-break-target"
                className="block text-xs font-medium text-text-secondary"
              >
                Break when <code className="font-mono">i ==</code> (1 to 5)
              </label>
              <input
                id="loop-break-target"
                type="number"
                min={1}
                max={5}
                value={stopTargetInput}
                onChange={(e) => setStopTargetInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary sm:max-w-xs"
              />
            </div>
          ) : (
            <div>
              <label
                htmlFor="loop-count"
                className="block text-xs font-medium text-text-secondary"
              >
                Iterations count (1 to {preset === "nested-loop" ? "3 rows" : "6"})
              </label>
              <input
                id="loop-count"
                type="number"
                min={1}
                max={preset === "nested-loop" ? 3 : 6}
                value={countInput}
                onChange={(e) => setCountInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary sm:max-w-xs"
              />
            </div>
          )}
        </div>
      </div>

      <StepTraceViewer
        trace={generatedTrace}
        title="Loop Iteration-by-Iteration Trace"
        subtitle="Check 'i', 'iteration' count, and output at each step (Previous / Next / Replay)."
        resetKey={resetKey}
      />
    </div>
  );
}
