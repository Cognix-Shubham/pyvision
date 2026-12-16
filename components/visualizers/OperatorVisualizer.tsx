"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ExecutionTrace } from "@/lib/visualizers/types";
import { StepTraceViewer } from "./StepTraceViewer";
import type { VisualizerComponentProps } from "./VariableVisualizer";

export function OperatorVisualizer({ config }: VisualizerComponentProps) {
  const preset = config.operatorPreset ?? "arithmetic";

  const [aInput, setAInput] = React.useState("17");
  const [bInput, setBInput] = React.useState("5");
  const [hasId, setHasId] = React.useState(true);
  const [ageInput, setAgeInput] = React.useState("20");

  const handleReset = () => {
    setAInput("17");
    setBInput("5");
    setHasId(true);
    setAgeInput("20");
  };

  const aNum = Number.isFinite(Number(aInput)) ? Math.trunc(Number(aInput)) : 0;
  const bNum = Number.isFinite(Number(bInput)) ? Math.trunc(Number(bInput)) : 0;
  const ageNum = Number.isFinite(Number(ageInput))
    ? Math.trunc(Number(ageInput))
    : 0;

  const generatedTrace = React.useMemo((): ExecutionTrace => {
    if (preset === "modulo-floor") {
      const codeLines = [
        `a = ${aNum}`,
        `b = ${bNum}`,
        "quotient = a // b",
        "remainder = a % b",
        'print("Quotient:", quotient, "Remainder:", remainder)',
      ];

      if (bNum === 0) {
        return {
          traceType: "curated",
          codeLines,
          steps: [
            {
              line: 1,
              code: codeLines[0],
              variables: { a: { type: "int", value: aNum } },
              output: "",
              explanation: `Stored ${aNum} in a.`,
              status: "running",
            },
            {
              line: 2,
              code: codeLines[1],
              variables: {
                a: { type: "int", value: aNum },
                b: { type: "int", value: 0 },
              },
              output: "",
              explanation: "Stored 0 in b.",
              status: "running",
            },
            {
              line: 3,
              code: codeLines[2],
              variables: {
                a: { type: "int", value: aNum },
                b: { type: "int", value: 0 },
              },
              output: "",
              explanation:
                "ZeroDivisionError: integer division or modulo by zero — you cannot divide by 0!",
              status: "error",
            },
          ],
        };
      }

      const quotient = Math.floor(aNum / bNum);
      const remainder = aNum - quotient * bNum;

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { a: { type: "int", value: aNum } },
            output: "",
            explanation: `Stored ${aNum} in a.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
            },
            output: "",
            explanation: `Stored ${bNum} in b.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
              quotient: { type: "int", value: quotient },
            },
            output: "",
            explanation: `Floor division (//) returns only the whole quotient: ${aNum} // ${bNum} = ${quotient}.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
              quotient: { type: "int", value: quotient },
              remainder: { type: "int", value: remainder },
            },
            output: "",
            explanation: `Modulo (%) returns the remainder: ${aNum} % ${bNum} = ${remainder}.`,
            status: "running",
          },
          {
            line: 5,
            code: codeLines[4],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
              quotient: { type: "int", value: quotient },
              remainder: { type: "int", value: remainder },
            },
            output: `Quotient: ${quotient} Remainder: ${remainder}`,
            explanation: "Both results were printed.",
            status: "finished",
          },
        ],
      };
    }

    if (preset === "assignment") {
      const afterAdd = aNum + bNum;
      const afterMul = afterAdd * 2;
      const codeLines = [
        `points = ${aNum}`,
        `points += ${bNum}`,
        "points *= 2",
        "print(points)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { points: { type: "int", value: aNum } },
            output: "",
            explanation: `points started at ${aNum}.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: { points: { type: "int", value: afterAdd } },
            output: "",
            explanation: `points += ${bNum} means points = ${aNum} + ${bNum} = ${afterAdd}.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: { points: { type: "int", value: afterMul } },
            output: "",
            explanation: `points *= 2 means points = ${afterAdd} * 2 = ${afterMul}.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: { points: { type: "int", value: afterMul } },
            output: `${afterMul}`,
            explanation: `Printed the final updated value ${afterMul}.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "comparison") {
      const isGreater = aNum > bNum;
      const isEqual = aNum === bNum;
      const codeLines = [
        `a = ${aNum}`,
        `b = ${bNum}`,
        "is_greater = a > b",
        "is_equal = a == b",
        "print(is_greater, is_equal)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { a: { type: "int", value: aNum } },
            output: "",
            explanation: `Stored a = ${aNum}.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
            },
            output: "",
            explanation: `Stored b = ${bNum}.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
              is_greater: { type: "bool", value: isGreater },
            },
            output: "",
            explanation: `Is ${aNum} > ${bNum}? Result: ${isGreater ? "True" : "False"}.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
              is_greater: { type: "bool", value: isGreater },
              is_equal: { type: "bool", value: isEqual },
            },
            output: "",
            explanation: `Is ${aNum} == ${bNum}? Result: ${isEqual ? "True" : "False"}.`,
            status: "running",
          },
          {
            line: 5,
            code: codeLines[4],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
              is_greater: { type: "bool", value: isGreater },
              is_equal: { type: "bool", value: isEqual },
            },
            output: `${isGreater ? "True" : "False"} ${isEqual ? "True" : "False"}`,
            explanation: "Printed both comparison booleans.",
            status: "finished",
          },
        ],
      };
    }

    if (preset === "logical") {
      const ageOk = ageNum >= 18;
      const canEnter = ageOk && hasId;
      const codeLines = [
        `age = ${ageNum}`,
        `has_id = ${hasId ? "True" : "False"}`,
        "can_enter = (age >= 18) and has_id",
        "print(can_enter)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { age: { type: "int", value: ageNum } },
            output: "",
            explanation: `Stored age = ${ageNum}.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              age: { type: "int", value: ageNum },
              has_id: { type: "bool", value: hasId },
            },
            output: "",
            explanation: `Stored has_id = ${hasId ? "True" : "False"}.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              age: { type: "int", value: ageNum },
              has_id: { type: "bool", value: hasId },
              can_enter: { type: "bool", value: canEnter },
            },
            output: "",
            explanation: `age >= 18 (${ageOk ? "True" : "False"}) AND has_id (${hasId ? "True" : "False"}) -> ${canEnter ? "True" : "False"}. 'and' is True only when BOTH are True!`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              age: { type: "int", value: ageNum },
              has_id: { type: "bool", value: hasId },
              can_enter: { type: "bool", value: canEnter },
            },
            output: canEnter ? "True" : "False",
            explanation: `Printed result ${canEnter ? "True" : "False"}.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "precedence") {
      const withoutParens = aNum + bNum * 2;
      const withParens = (aNum + bNum) * 2;
      const codeLines = [
        `a = ${aNum}`,
        `b = ${bNum}`,
        "res1 = a + b * 2",
        "res2 = (a + b) * 2",
        "print(res1, res2)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { a: { type: "int", value: aNum } },
            output: "",
            explanation: `a = ${aNum}.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
            },
            output: "",
            explanation: `b = ${bNum}.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
              res1: { type: "int", value: withoutParens },
            },
            output: "",
            explanation: `Multiplication (*) runs first: ${bNum} * 2 = ${bNum * 2}, then ${aNum} + ${bNum * 2} = ${withoutParens}.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
              res1: { type: "int", value: withoutParens },
              res2: { type: "int", value: withParens },
            },
            output: "",
            explanation: `Parentheses () are solved first: (${aNum} + ${bNum}) = ${aNum + bNum}, then * 2 = ${withParens}.`,
            status: "running",
          },
          {
            line: 5,
            code: codeLines[4],
            variables: {
              a: { type: "int", value: aNum },
              b: { type: "int", value: bNum },
              res1: { type: "int", value: withoutParens },
              res2: { type: "int", value: withParens },
            },
            output: `${withoutParens} ${withParens}`,
            explanation: `Parentheses changed the order and final result: ${withoutParens} vs ${withParens}.`,
            status: "finished",
          },
        ],
      };
    }

    // Default: "arithmetic"
    const sum = aNum + bNum;
    const diff = aNum - bNum;
    const prod = aNum * bNum;
    const codeLines = [
      `a = ${aNum}`,
      `b = ${bNum}`,
      "total = a + b",
      "diff = a - b",
      "prod = a * b",
      "print(total, diff, prod)",
    ];

    return {
      traceType: "curated",
      codeLines,
      steps: [
        {
          line: 1,
          code: codeLines[0],
          variables: { a: { type: "int", value: aNum } },
          output: "",
          explanation: `Stored a = ${aNum}.`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: {
            a: { type: "int", value: aNum },
            b: { type: "int", value: bNum },
          },
          output: "",
          explanation: `Stored b = ${bNum}.`,
          status: "running",
        },
        {
          line: 3,
          code: codeLines[2],
          variables: {
            a: { type: "int", value: aNum },
            b: { type: "int", value: bNum },
            total: { type: "int", value: sum },
          },
          output: "",
          explanation: `${aNum} + ${bNum} = ${sum}.`,
          status: "running",
        },
        {
          line: 4,
          code: codeLines[3],
          variables: {
            a: { type: "int", value: aNum },
            b: { type: "int", value: bNum },
            total: { type: "int", value: sum },
            diff: { type: "int", value: diff },
          },
          output: "",
          explanation: `${aNum} - ${bNum} = ${diff}.`,
          status: "running",
        },
        {
          line: 5,
          code: codeLines[4],
          variables: {
            a: { type: "int", value: aNum },
            b: { type: "int", value: bNum },
            total: { type: "int", value: sum },
            diff: { type: "int", value: diff },
            prod: { type: "int", value: prod },
          },
          output: "",
          explanation: `${aNum} * ${bNum} = ${prod}.`,
          status: "running",
        },
        {
          line: 6,
          code: codeLines[5],
          variables: {
            a: { type: "int", value: aNum },
            b: { type: "int", value: bNum },
            total: { type: "int", value: sum },
            diff: { type: "int", value: diff },
            prod: { type: "int", value: prod },
          },
          output: `${sum} ${diff} ${prod}`,
          explanation: `Printed all three results: ${sum} ${diff} ${prod}.`,
          status: "finished",
        },
      ],
    };
  }, [preset, aNum, bNum, ageNum, hasId]);

  const resetKey = `${preset}-${aNum}-${bNum}-${ageNum}-${hasId}`;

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
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Values
          </Button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {preset === "logical" ? (
            <>
              <div>
                <label
                  htmlFor="op-age"
                  className="block text-xs font-medium text-text-secondary"
                >
                  <code className="font-mono">age</code> (needs &gt;= 18)
                </label>
                <input
                  id="op-age"
                  type="number"
                  value={ageInput}
                  onChange={(e) => setAgeInput(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div className="flex items-end">
                <label className="flex h-9 w-full cursor-pointer items-center justify-between rounded-lg border border-border-strong bg-background px-3 text-sm text-text-primary">
                  <span>
                    <code className="font-mono">has_id</code> ={" "}
                    <strong>{hasId ? "True" : "False"}</strong>
                  </span>
                  <input
                    type="checkbox"
                    checked={hasId}
                    onChange={(e) => setHasId(e.target.checked)}
                    className="h-4 w-4 accent-accent-primary"
                  />
                </label>
              </div>
            </>
          ) : (
            <>
              <div>
                <label
                  htmlFor="op-a"
                  className="block text-xs font-medium text-text-secondary"
                >
                  First Number (<code className="font-mono">a</code>)
                </label>
                <input
                  id="op-a"
                  type="number"
                  value={aInput}
                  onChange={(e) => setAInput(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="op-b"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Second Number (<code className="font-mono">b</code>)
                </label>
                <input
                  id="op-b"
                  type="number"
                  value={bInput}
                  onChange={(e) => setBInput(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
            </>
          )}
        </div>
      </div>

      <StepTraceViewer
        trace={generatedTrace}
        title="Live Operator Evaluation Trace"
        subtitle="Change the operands above to see how each operation updates variables and output."
        resetKey={resetKey}
      />
    </div>
  );
}
