"use client";

import * as React from "react";
import { RotateCcw, Type } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { ExecutionTrace } from "@/lib/visualizers/types";
import { StepTraceViewer } from "./StepTraceViewer";
import type { VisualizerComponentProps } from "./VariableVisualizer";

export function StringVisualizer({ config }: VisualizerComponentProps) {
  const preset = config.stringPreset ?? "indexing-slicing";

  const [wordInput, setWordInput] = React.useState(
    preset === "split-join"
      ? "python is visual"
      : preset === "methods"
        ? "  PyVision  "
        : "PYTHON"
  );
  const [searchInput, setSearchInput] = React.useState("py");

  const handleReset = () => {
    setWordInput(
      preset === "split-join"
        ? "python is visual"
        : preset === "methods"
          ? "  PyVision  "
          : "PYTHON"
    );
    setSearchInput("py");
  };

  const safeText = (wordInput || "PYTHON").slice(0, 22);
  const chars = Array.from(safeText).slice(0, 12);

  const generatedTrace = React.useMemo((): ExecutionTrace => {
    const escaped = safeText.replace(/"/g, '\\"');

    if (preset === "methods") {
      const stripped = safeText.trim();
      const upper = stripped.toUpperCase();
      const codeLines = [
        `raw = "${escaped}"`,
        "cleaned = raw.strip()",
        "shout = cleaned.upper()",
        "print(shout)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { raw: { type: "str", value: safeText } },
            output: "",
            explanation: `Stored raw string "${safeText}" (${safeText.length} chars).`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              raw: { type: "str", value: safeText },
              cleaned: { type: "str", value: stripped },
            },
            output: "",
            explanation: `.strip() removed extra edge spaces → "${stripped}". Original raw stayed unchanged!`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              raw: { type: "str", value: safeText },
              cleaned: { type: "str", value: stripped },
              shout: { type: "str", value: upper },
            },
            output: "",
            explanation: `.upper() returned a new uppercase string "${upper}".`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              cleaned: { type: "str", value: stripped },
              shout: { type: "str", value: upper },
            },
            output: upper,
            explanation: `print(shout) displayed "${upper}".`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "split-join") {
      const parts = safeText.trim().split(/\s+/).filter(Boolean);
      const joined = parts.join("-");
      const codeLines = [
        `sentence = "${escaped}"`,
        "words = sentence.split()",
        'slug = "-".join(words)',
        "print(slug)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { sentence: { type: "str", value: safeText } },
            output: "",
            explanation: `Stored sentence = "${safeText}".`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              sentence: { type: "str", value: safeText },
              words: { type: "list", value: JSON.stringify(parts) },
            },
            output: "",
            explanation: `.split() broke the string at spaces into ${parts.length} words: ${JSON.stringify(parts)}.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              words: { type: "list", value: JSON.stringify(parts) },
              slug: { type: "str", value: joined },
            },
            output: "",
            explanation: `"-".join(words) stitched all ${parts.length} items back into "${joined}".`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: { slug: { type: "str", value: joined } },
            output: joined,
            explanation: `Printed final joined string: "${joined}".`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "search") {
      const needle = (searchInput || "py").slice(0, 10);
      const lowerText = safeText.toLowerCase();
      const lowerNeedle = needle.toLowerCase();
      const found = lowerNeedle.length > 0 && lowerText.includes(lowerNeedle);
      const pos = lowerNeedle ? lowerText.indexOf(lowerNeedle) : -1;
      const escapedNeedle = needle.replace(/"/g, '\\"');
      const codeLines = [
        `text = "${escaped}".lower()`,
        `target = "${escapedNeedle}".lower()`,
        "found = target in text",
        "pos = text.find(target)",
        "print(found, pos)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { text: { type: "str", value: lowerText } },
            output: "",
            explanation: `Normalized text to lowercase: "${lowerText}".`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              text: { type: "str", value: lowerText },
              target: { type: "str", value: lowerNeedle },
            },
            output: "",
            explanation: `Target substring to search: "${lowerNeedle}".`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              text: { type: "str", value: lowerText },
              target: { type: "str", value: lowerNeedle },
              found: { type: "bool", value: found },
            },
            output: "",
            explanation: `"${lowerNeedle}" in "${lowerText}" evaluated to ${found ? "True" : "False"}.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              found: { type: "bool", value: found },
              pos: { type: "int", value: pos },
            },
            output: "",
            explanation:
              pos >= 0
                ? `.find() located "${lowerNeedle}" starting at index ${pos}.`
                : `.find() returned -1 because "${lowerNeedle}" was not found.`,
            status: "running",
          },
          {
            line: 5,
            code: codeLines[4],
            variables: {
              found: { type: "bool", value: found },
              pos: { type: "int", value: pos },
            },
            output: `${found ? "True" : "False"} ${pos}`,
            explanation: `Printed search result: ${found ? "True" : "False"} ${pos}.`,
            status: "finished",
          },
        ],
      };
    }

    // Default: indexing-slicing
    const first = safeText[0] ?? "";
    const last = safeText[safeText.length - 1] ?? "";
    const slice = safeText.slice(1, 4);
    const codeLines = [
      `word = "${escaped}"`,
      "first = word[0]",
      "last = word[-1]",
      "mid = word[1:4]",
      "print(first, last, mid)",
    ];

    return {
      traceType: "curated",
      codeLines,
      steps: [
        {
          line: 1,
          code: codeLines[0],
          variables: { word: { type: "str", value: safeText } },
          output: "",
          explanation: `Created string "${safeText}" with indices 0 to ${Math.max(0, safeText.length - 1)}.`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: {
            word: { type: "str", value: safeText },
            first: { type: "str", value: first },
          },
          output: "",
          explanation: `word[0] picked the first character '${first}' at index 0.`,
          status: "running",
        },
        {
          line: 3,
          code: codeLines[2],
          variables: {
            word: { type: "str", value: safeText },
            first: { type: "str", value: first },
            last: { type: "str", value: last },
          },
          output: "",
          explanation: `word[-1] picked the last character '${last}' counting backwards from the end.`,
          status: "running",
        },
        {
          line: 4,
          code: codeLines[3],
          variables: {
            first: { type: "str", value: first },
            last: { type: "str", value: last },
            mid: { type: "str", value: slice },
          },
          output: "",
          explanation: `word[1:4] sliced indices 1, 2, 3 (stopping before 4) → "${slice}".`,
          status: "running",
        },
        {
          line: 5,
          code: codeLines[4],
          variables: {
            first: { type: "str", value: first },
            last: { type: "str", value: last },
            mid: { type: "str", value: slice },
          },
          output: `${first} ${last} ${slice}`,
          explanation: `Printed extracted characters and slice: "${first} ${last} ${slice}".`,
          status: "finished",
        },
      ],
    };
  }, [preset, safeText, searchInput]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border-strong bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Type className="h-4 w-4 text-accent-primary" aria-hidden="true" />
            <span className="text-sm font-semibold text-text-primary">
              {config.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline">Interactive String Trace</Badge>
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
              htmlFor="string-vis-input"
              className="block text-xs font-medium text-text-secondary"
            >
              String Text (editable)
            </label>
            <input
              id="string-vis-input"
              type="text"
              maxLength={22}
              value={wordInput}
              onChange={(e) => setWordInput(e.target.value)}
              className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background-secondary px-3 font-mono text-sm text-text-primary"
            />
          </div>

          {preset === "search" ? (
            <div>
              <label
                htmlFor="string-vis-search"
                className="block text-xs font-medium text-text-secondary"
              >
                Target Substring
              </label>
              <input
                id="string-vis-search"
                type="text"
                maxLength={10}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background-secondary px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}
        </div>

        {/* Live Character Index Boxes */}
        <div className="mt-4 rounded-xl border border-border bg-background-secondary/70 p-3">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
            Character Index Map (Positive &amp; Negative Indices)
          </p>
          <div className="flex flex-wrap gap-2">
            {chars.map((ch, idx) => (
              <div
                key={`${idx}-${ch}`}
                className="flex min-w-[42px] flex-col items-center rounded-lg border border-border-strong bg-card px-2 py-1.5 font-mono"
              >
                <span className="text-[10px] text-accent-secondary">[{idx}]</span>
                <span className="my-0.5 text-sm font-semibold text-text-primary">
                  {ch === " " ? "␣" : ch}
                </span>
                <span className="text-[10px] text-accent-primary">
                  [{idx - chars.length}]
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <StepTraceViewer trace={generatedTrace} title="String Execution Trace" />
    </div>
  );
}
