"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type {
  ExecutionTrace,
  VisualizerConfig,
} from "@/lib/visualizers/types";
import { StepTraceViewer } from "./StepTraceViewer";

export interface VisualizerComponentProps {
  config: VisualizerConfig;
  fallbackTrace: ExecutionTrace;
}

const PYTHON_KEYWORDS = new Set([
  "False",
  "None",
  "True",
  "and",
  "as",
  "assert",
  "async",
  "await",
  "break",
  "class",
  "continue",
  "def",
  "del",
  "elif",
  "else",
  "except",
  "finally",
  "for",
  "from",
  "global",
  "if",
  "import",
  "in",
  "is",
  "lambda",
  "nonlocal",
  "not",
  "or",
  "pass",
  "raise",
  "return",
  "try",
  "while",
  "with",
  "yield",
]);

function isValidPythonIdentifier(name: string): {
  valid: boolean;
  reason: string;
} {
  if (!name) {
    return { valid: false, reason: "Variable name cannot be empty." };
  }
  if (/^\d/.test(name)) {
    return {
      valid: false,
      reason: "A variable name cannot start with a number (digit).",
    };
  }
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
    return {
      valid: false,
      reason:
        "Only letters (A-Z, a-z), digits (0-9), and underscores (_) are allowed — no spaces or hyphens.",
    };
  }
  if (PYTHON_KEYWORDS.has(name)) {
    return {
      valid: false,
      reason: `'${name}' is a reserved Python keyword, so it cannot be used as a variable name.`,
    };
  }
  return {
    valid: true,
    reason: `'${name}' is a valid Python variable name.`,
  };
}

export function VariableVisualizer({ config }: VisualizerComponentProps) {
  const preset = config.variablePreset ?? "single-box";

  const [varName, setVarName] = React.useState("age");
  const [singleValue, setSingleValue] = React.useState("18");
  const [candidateName, setCandidateName] = React.useState("student_age");
  const [firstScore, setFirstScore] = React.useState("10");
  const [secondScore, setSecondScore] = React.useState("25");
  const [xVal, setXVal] = React.useState("5");
  const [addVal, setAddVal] = React.useState("2");

  const handleResetInputs = () => {
    setVarName("age");
    setSingleValue("18");
    setCandidateName("student_age");
    setFirstScore("10");
    setSecondScore("25");
    setXVal("5");
    setAddVal("2");
  };

  const generatedTrace = React.useMemo((): ExecutionTrace => {
    if (preset === "naming-compare") {
      const check = isValidPythonIdentifier(candidateName.trim());
      const cleanName = candidateName.trim() || "<empty>";
      const codeLines = [`${cleanName} = 100`, `print(${cleanName})`];

      if (!check.valid) {
        return {
          traceType: "curated",
          codeLines,
          steps: [
            {
              line: 1,
              code: codeLines[0],
              variables: {},
              output: "",
              explanation: `${check.reason} Python will raise a SyntaxError before running this line.`,
              status: "error",
            },
          ],
        };
      }

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { [cleanName]: { type: "int", value: 100 } },
            output: "",
            explanation: `${check.reason} A '${cleanName}' box was created in memory and set to 100.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: { [cleanName]: { type: "int", value: 100 } },
            output: "100",
            explanation: `print(${cleanName}) displayed the value inside '${cleanName}': 100.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "reassign-box") {
      const firstNum = Number.isFinite(Number(firstScore))
        ? Number(firstScore)
        : 0;
      const secondNum = Number.isFinite(Number(secondScore))
        ? Number(secondScore)
        : 0;

      const codeLines = [
        `score = ${firstNum}`,
        "print(score)",
        `score = ${secondNum}`,
        "print(score)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { score: { type: "int", value: firstNum } },
            output: "",
            explanation: `A 'score' box was created in memory with the first value ${firstNum}.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: { score: { type: "int", value: firstNum } },
            output: `${firstNum}`,
            explanation: `Right now the box holds ${firstNum}, so print(score) outputs ${firstNum}.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: { score: { type: "int", value: secondNum } },
            output: `${firstNum}`,
            explanation: `No new box is created — ${firstNum} is replaced with ${secondNum} inside the same 'score' box.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: { score: { type: "int", value: secondNum } },
            output: `${firstNum}\n${secondNum}`,
            explanation: `Now print(score) displays the updated value ${secondNum}.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "two-vars-math") {
      const x = Number.isFinite(Number(xVal)) ? Number(xVal) : 0;
      const delta = Number.isFinite(Number(addVal)) ? Number(addVal) : 0;
      const y = x + delta;

      const codeLines = [`x = ${x}`, `y = x + ${delta}`, "print(y)"];
      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { x: { type: "int", value: x } },
            output: "",
            explanation: `'x' box created in memory with value ${x}.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              x: { type: "int", value: x },
              y: { type: "int", value: y },
            },
            output: "",
            explanation: `Python added ${delta} to x (${x} + ${delta} = ${y}) and stored ${y} in 'y'.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              x: { type: "int", value: x },
              y: { type: "int", value: y },
            },
            output: `${y}`,
            explanation: `print(y) displayed the value of y (${y}) in the output panel.`,
            status: "finished",
          },
        ],
      };
    }

    // Default: "single-box"
    const cleanVar = varName.trim() || "age";
    const idCheck = isValidPythonIdentifier(cleanVar);
    const trimmedVal = singleValue.trim();
    const numericVal = Number(trimmedVal);
    const isNumeric = trimmedVal !== "" && Number.isFinite(numericVal);
    const formattedLiteral = isNumeric
      ? String(numericVal)
      : `"${singleValue.replace(/"/g, '\\"')}"`;
    const parsedType = isNumeric
      ? Number.isInteger(numericVal)
        ? "int"
        : "float"
      : "str";
    const parsedValue = isNumeric ? numericVal : singleValue;

    const codeLines = [`${cleanVar} = ${formattedLiteral}`, `print(${cleanVar})`];

    if (!idCheck.valid) {
      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: {},
            output: "",
            explanation: `${idCheck.reason} Try entering a valid variable name.`,
            status: "error",
          },
        ],
      };
    }

    return {
      traceType: "curated",
      codeLines,
      steps: [
        {
          line: 1,
          code: codeLines[0],
          variables: {
            [cleanVar]: { type: parsedType, value: parsedValue },
          },
          output: "",
          explanation: `A box labeled '${cleanVar}' was created in memory storing ${isNumeric ? parsedValue : `"${parsedValue}"`} (${parsedType}).`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: {
            [cleanVar]: { type: parsedType, value: parsedValue },
          },
          output: String(parsedValue),
          explanation: `print(${cleanVar}) displayed the value stored inside '${cleanVar}' (${parsedValue}).`,
          status: "finished",
        },
      ],
    };
  }, [
    preset,
    varName,
    singleValue,
    candidateName,
    firstScore,
    secondScore,
    xVal,
    addVal,
  ]);

  const resetKey = `${preset}-${varName}-${singleValue}-${candidateName}-${firstScore}-${secondScore}-${xVal}-${addVal}`;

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
          <Button variant="ghost" size="sm" onClick={handleResetInputs}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Values
          </Button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {preset === "single-box" ? (
            <>
              <div>
                <label
                  htmlFor="vis-single-name"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Variable Name (Label)
                </label>
                <input
                  id="vis-single-name"
                  type="text"
                  value={varName}
                  onChange={(e) => setVarName(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="vis-single-val"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Value (number or text)
                </label>
                <input
                  id="vis-single-val"
                  type="text"
                  value={singleValue}
                  onChange={(e) => setSingleValue(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
            </>
          ) : null}

          {preset === "naming-compare" ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="vis-candidate-name"
                className="block text-xs font-medium text-text-secondary"
              >
                Try any variable name (e.g. <code>student_age</code>,{" "}
                <code>2nd_rank</code>, <code>my-score</code>, <code>for</code>)
              </label>
              <input
                id="vis-candidate-name"
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}

          {preset === "reassign-box" ? (
            <>
              <div>
                <label
                  htmlFor="vis-first-score"
                  className="block text-xs font-medium text-text-secondary"
                >
                  First Value (<code className="font-mono">score</code>)
                </label>
                <input
                  id="vis-first-score"
                  type="number"
                  value={firstScore}
                  onChange={(e) => setFirstScore(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="vis-second-score"
                  className="block text-xs font-medium text-text-secondary"
                >
                  New Reassigned Value (<code className="font-mono">score</code>)
                </label>
                <input
                  id="vis-second-score"
                  type="number"
                  value={secondScore}
                  onChange={(e) => setSecondScore(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
            </>
          ) : null}

          {preset === "two-vars-math" ? (
            <>
              <div>
                <label
                  htmlFor="vis-x-val"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Value of <code className="font-mono">x</code>
                </label>
                <input
                  id="vis-x-val"
                  type="number"
                  value={xVal}
                  onChange={(e) => setXVal(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="vis-add-val"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Number to add
                </label>
                <input
                  id="vis-add-val"
                  type="number"
                  value={addVal}
                  onChange={(e) => setAddVal(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
            </>
          ) : null}
        </div>
      </div>

      <StepTraceViewer
        trace={generatedTrace}
        title="Live Variable Trace (Generated From Your Values)"
        subtitle="Edit the inputs above to immediately update the memory boxes, output, and steps."
        resetKey={resetKey}
      />
    </div>
  );
}
