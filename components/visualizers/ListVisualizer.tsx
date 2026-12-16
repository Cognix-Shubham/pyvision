"use client";

import * as React from "react";
import { Layers, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { ExecutionTrace } from "@/lib/visualizers/types";
import { StepTraceViewer } from "./StepTraceViewer";
import type { VisualizerComponentProps } from "./VariableVisualizer";

function parseNumberList(raw: string): number[] {
  const parsed = raw
    .split(",")
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n))
    .slice(0, 6);
  return parsed.length > 0 ? parsed : [10, 25, 40];
}

export function ListVisualizer({ config }: VisualizerComponentProps) {
  const preset = config.listPreset ?? "create-index";

  const [listInput, setListInput] = React.useState("30, 10, 40, 20");
  const [newItemInput, setNewItemInput] = React.useState("99");

  const handleReset = () => {
    setListInput("30, 10, 40, 20");
    setNewItemInput("99");
  };

  const items = React.useMemo(() => parseNumberList(listInput), [listInput]);
  const newItem = Number.isFinite(Number(newItemInput))
    ? Math.trunc(Number(newItemInput))
    : 99;

  const generatedTrace = React.useMemo((): ExecutionTrace => {
    const initialStr = `[${items.join(", ")}]`;

    if (preset === "modify-list") {
      const afterAppend = [...items, newItem];
      const popped = afterAppend[afterAppend.length - 1];
      const afterPop = afterAppend.slice(0, -1);

      const codeLines = [
        `nums = ${initialStr}`,
        `nums.append(${newItem})`,
        "last = nums.pop()",
        "print(nums, last)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { nums: { type: "list", value: initialStr } },
            output: "",
            explanation: `Created list nums with ${items.length} elements.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              nums: { type: "list", value: `[${afterAppend.join(", ")}]` },
            },
            output: "",
            explanation: `.append(${newItem}) added ${newItem} to the end of nums (mutated in place!).`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              nums: { type: "list", value: `[${afterPop.join(", ")}]` },
              last: { type: "int", value: popped },
            },
            output: "",
            explanation: `.pop() removed and returned the last item (${popped}).`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              nums: { type: "list", value: `[${afterPop.join(", ")}]` },
              last: { type: "int", value: popped },
            },
            output: `[${afterPop.join(", ")}] ${popped}`,
            explanation: `Printed final list [${afterPop.join(", ")}] and popped value ${popped}.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "slice-sort") {
      const sliced = items.slice(1, 3);
      const sortedCopy = [...items].sort((a, b) => a - b);
      const codeLines = [
        `scores = ${initialStr}`,
        "part = scores[1:3]",
        "ordered = sorted(scores)",
        "print(part, ordered)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { scores: { type: "list", value: initialStr } },
            output: "",
            explanation: `Created list scores = ${initialStr}.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              scores: { type: "list", value: initialStr },
              part: { type: "list", value: `[${sliced.join(", ")}]` },
            },
            output: "",
            explanation: `scores[1:3] extracted a new sliced list [${sliced.join(", ")}] without changing scores.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              scores: { type: "list", value: initialStr },
              part: { type: "list", value: `[${sliced.join(", ")}]` },
              ordered: { type: "list", value: `[${sortedCopy.join(", ")}]` },
            },
            output: "",
            explanation: `sorted(scores) returned a new sorted list [${sortedCopy.join(", ")}].`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              part: { type: "list", value: `[${sliced.join(", ")}]` },
              ordered: { type: "list", value: `[${sortedCopy.join(", ")}]` },
            },
            output: `[${sliced.join(", ")}] [${sortedCopy.join(", ")}]`,
            explanation: `Printed sliced list and sorted list side by side.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "loop-list") {
      const codeLines = [
        `nums = ${initialStr}`,
        "total = 0",
        "for n in nums:",
        "    total += n",
        "print(total)",
      ];

      const steps: ExecutionTrace["steps"] = [
        {
          line: 1,
          code: codeLines[0],
          variables: { nums: { type: "list", value: initialStr } },
          output: "",
          explanation: `Created list nums = ${initialStr}.`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: {
            nums: { type: "list", value: initialStr },
            total: { type: "int", value: 0 },
          },
          output: "",
          explanation: "Initialized running sum total = 0 before the loop.",
          status: "running",
        },
      ];

      let runningSum = 0;
      for (let i = 0; i < items.length; i++) {
        const val = items[i];
        steps.push({
          line: 3,
          code: codeLines[2],
          variables: {
            nums: { type: "list", value: initialStr },
            n: { type: "int", value: val },
            total: { type: "int", value: runningSum },
          },
          output: "",
          explanation: `Iteration ${i + 1}: n took element at index ${i} (${val}).`,
          status: "running",
        });

        runningSum += val;
        steps.push({
          line: 4,
          code: codeLines[3],
          variables: {
            nums: { type: "list", value: initialStr },
            n: { type: "int", value: val },
            total: { type: "int", value: runningSum },
          },
          output: "",
          explanation: `Added ${val} → total is now ${runningSum}.`,
          status: "running",
        });
      }

      steps.push({
        line: 5,
        code: codeLines[4],
        variables: {
          nums: { type: "list", value: initialStr },
          total: { type: "int", value: runningSum },
        },
        output: String(runningSum),
        explanation: `Loop finished over all ${items.length} elements. Printed final sum: ${runningSum}.`,
        status: "finished",
      });

      return { traceType: "curated", codeLines, steps };
    }

    // Default: create-index
    const first = items[0];
    const last = items[items.length - 1];
    const count = items.length;
    const codeLines = [
      `nums = ${initialStr}`,
      "first = nums[0]",
      "last = nums[-1]",
      "print(first, last, len(nums))",
    ];

    return {
      traceType: "curated",
      codeLines,
      steps: [
        {
          line: 1,
          code: codeLines[0],
          variables: { nums: { type: "list", value: initialStr } },
          output: "",
          explanation: `Stored ${count} ordered elements inside one list variable nums.`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: {
            nums: { type: "list", value: initialStr },
            first: { type: "int", value: first },
          },
          output: "",
          explanation: `nums[0] accessed the first item (${first}).`,
          status: "running",
        },
        {
          line: 3,
          code: codeLines[2],
          variables: {
            nums: { type: "list", value: initialStr },
            first: { type: "int", value: first },
            last: { type: "int", value: last },
          },
          output: "",
          explanation: `nums[-1] accessed the last item (${last}) using negative indexing.`,
          status: "running",
        },
        {
          line: 4,
          code: codeLines[3],
          variables: {
            first: { type: "int", value: first },
            last: { type: "int", value: last },
          },
          output: `${first} ${last} ${count}`,
          explanation: `Printed first (${first}), last (${last}), and length len(nums) (${count}).`,
          status: "finished",
        },
      ],
    };
  }, [items, newItem, preset]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border-strong bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
            <span className="text-sm font-semibold text-text-primary">
              {config.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline">Interactive List Trace</Badge>
            <Button variant="ghost" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </Button>
          </div>
        </div>

        <p className="mt-1 text-xs text-text-secondary">{config.hinglishHint}</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="list-vis-items"
              className="block text-xs font-medium text-text-secondary"
            >
              List Items (comma-separated numbers, max 6)
            </label>
            <input
              id="list-vis-items"
              type="text"
              value={listInput}
              onChange={(e) => setListInput(e.target.value)}
              className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background-secondary px-3 font-mono text-sm text-text-primary"
            />
          </div>

          {preset === "modify-list" ? (
            <div>
              <label
                htmlFor="list-vis-append"
                className="block text-xs font-medium text-text-secondary"
              >
                Value for .append()
              </label>
              <input
                id="list-vis-append"
                type="number"
                value={newItemInput}
                onChange={(e) => setNewItemInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background-secondary px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}
        </div>

        {/* Live List Slot Visualization */}
        <div className="mt-4 rounded-xl border border-border bg-background-secondary/70 p-3">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
            List Memory Slots (Length: {items.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {items.map((val, idx) => (
              <div
                key={`${idx}-${val}`}
                className="flex min-w-[54px] flex-col items-center rounded-lg border border-accent-secondary/40 bg-card px-2.5 py-1.5 font-mono"
              >
                <span className="text-[10px] text-accent-secondary">[{idx}]</span>
                <span className="my-0.5 text-sm font-semibold text-text-primary">
                  {val}
                </span>
                <span className="text-[10px] text-text-secondary">
                  [{idx - items.length}]
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <StepTraceViewer trace={generatedTrace} title="List Execution Trace" />
    </div>
  );
}
