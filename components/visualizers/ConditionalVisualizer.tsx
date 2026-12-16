"use client";

import * as React from "react";
import { ArrowRight, GitBranch, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { ExecutionTrace } from "@/lib/visualizers/types";
import { StepTraceViewer } from "./StepTraceViewer";
import type { VisualizerComponentProps } from "./VariableVisualizer";

interface DecisionSummary {
  conditionText: string;
  conditionResult: boolean;
  chosenBranch: string;
  finalOutput: string;
}

export function ConditionalVisualizer({ config }: VisualizerComponentProps) {
  const preset = config.conditionalPreset ?? "if-else";

  const [marksInput, setMarksInput] = React.useState("72");
  const [ageInput, setAgeInput] = React.useState("20");
  const [hasTicket, setHasTicket] = React.useState(true);
  const [billInput, setBillInput] = React.useState("1200");

  const handleReset = () => {
    setMarksInput("72");
    setAgeInput("20");
    setHasTicket(true);
    setBillInput("1200");
  };

  const marks = Number.isFinite(Number(marksInput))
    ? Math.trunc(Number(marksInput))
    : 0;
  const age = Number.isFinite(Number(ageInput))
    ? Math.trunc(Number(ageInput))
    : 0;
  const bill = Number.isFinite(Number(billInput))
    ? Math.trunc(Number(billInput))
    : 0;

  const { decision, generatedTrace } = React.useMemo((): {
    decision: DecisionSummary;
    generatedTrace: ExecutionTrace;
  } => {
    if (preset === "if-only" || preset === "indentation") {
      const passed = marks >= 40;
      const codeLines = [
        `marks = ${marks}`,
        "if marks >= 40:",
        '    print("Pass!")',
        'print("Check complete")',
      ];

      const steps: ExecutionTrace["steps"] = [
        {
          line: 1,
          code: codeLines[0],
          variables: { marks: { type: "int", value: marks } },
          output: "",
          explanation: `Stored ${marks} inside the marks box.`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: { marks: { type: "int", value: marks } },
          output: "",
          explanation: `Condition check: ${marks} >= 40 -> ${passed ? "True! Indented block will run." : "False! Indented line 3 is skipped."}`,
          status: "running",
        },
      ];

      if (passed) {
        steps.push({
          line: 3,
          code: codeLines[2],
          variables: { marks: { type: "int", value: marks } },
          output: "Pass!",
          explanation: "Because the condition was True, indented line 3 ran and printed 'Pass!'.",
          status: "running",
        });
      }

      const finalOut = passed ? "Pass!\nCheck complete" : "Check complete";
      steps.push({
        line: 4,
        code: codeLines[3],
        variables: { marks: { type: "int", value: marks } },
        output: finalOut,
        explanation:
          "Line 4 has no indentation (outside the if block), so it always runs.",
        status: "finished",
      });

      return {
        decision: {
          conditionText: `marks >= 40 (${marks} >= 40)`,
          conditionResult: passed,
          chosenBranch: passed ? 'if block -> print("Pass!")' : "Skip if block",
          finalOutput: finalOut,
        },
        generatedTrace: {
          traceType: "curated",
          codeLines,
          steps,
        },
      };
    }

    if (preset === "elif-chain") {
      const codeLines = [
        `marks = ${marks}`,
        "if marks >= 80:",
        '    grade = "A"',
        "elif marks >= 50:",
        '    grade = "B"',
        "else:",
        '    grade = "C"',
        'print("Grade:", grade)',
      ];

      let grade = "C";
      let branchDesc = "else block (marks < 50)";
      let condLabel = `marks >= 80 (${marks >= 80}) -> marks >= 50 (${marks >= 50})`;
      let condRes = marks >= 50;

      const steps: ExecutionTrace["steps"] = [
        {
          line: 1,
          code: codeLines[0],
          variables: { marks: { type: "int", value: marks } },
          output: "",
          explanation: `Stored marks = ${marks}.`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: { marks: { type: "int", value: marks } },
          output: "",
          explanation: `First check: is ${marks} >= 80? ${marks >= 80 ? "True!" : "False, checking the next elif."}`,
          status: "running",
        },
      ];

      if (marks >= 80) {
        grade = "A";
        branchDesc = 'if marks >= 80 -> grade = "A"';
        condLabel = `marks >= 80 (${marks} >= 80)`;
        condRes = true;
        steps.push({
          line: 3,
          code: codeLines[2],
          variables: {
            marks: { type: "int", value: marks },
            grade: { type: "str", value: "A" },
          },
          output: "",
          explanation: "First condition was True, so grade = 'A' was set and remaining elif/else branches were skipped.",
          status: "running",
        });
      } else {
        steps.push({
          line: 4,
          code: codeLines[3],
          variables: { marks: { type: "int", value: marks } },
          output: "",
          explanation: `elif check: is ${marks} >= 50? ${marks >= 50 ? "True!" : "False, entering else."}`,
          status: "running",
        });

        if (marks >= 50) {
          grade = "B";
          branchDesc = 'elif marks >= 50 -> grade = "B"';
          steps.push({
            line: 5,
            code: codeLines[4],
            variables: {
              marks: { type: "int", value: marks },
              grade: { type: "str", value: "B" },
            },
            output: "",
            explanation: "elif was True, so grade = 'B' was set and else was skipped.",
            status: "running",
          });
        } else {
          steps.push({
            line: 6,
            code: codeLines[5],
            variables: { marks: { type: "int", value: marks } },
            output: "",
            explanation: "None of the conditions above were True, so the else block was chosen.",
            status: "running",
          });
          steps.push({
            line: 7,
            code: codeLines[6],
            variables: {
              marks: { type: "int", value: marks },
              grade: { type: "str", value: "C" },
            },
            output: "",
            explanation: "Set grade = 'C'.",
            status: "running",
          });
        }
      }

      const finalOut = `Grade: ${grade}`;
      steps.push({
        line: 8,
        code: codeLines[7],
        variables: {
          marks: { type: "int", value: marks },
          grade: { type: "str", value: grade },
        },
        output: finalOut,
        explanation: `Printed final result: ${finalOut}.`,
        status: "finished",
      });

      return {
        decision: {
          conditionText: condLabel,
          conditionResult: condRes,
          chosenBranch: branchDesc,
          finalOutput: finalOut,
        },
        generatedTrace: { traceType: "curated", codeLines, steps },
      };
    }

    if (preset === "nested") {
      const ageOk = age >= 12;
      const codeLines = [
        `age = ${age}`,
        `has_ticket = ${hasTicket ? "True" : "False"}`,
        "if age >= 12:",
        "    if has_ticket:",
        '        print("Enjoy the ride!")',
        "    else:",
        '        print("Buy a ticket first")',
        "else:",
        '    print("Too young for this ride")',
      ];

      const steps: ExecutionTrace["steps"] = [
        {
          line: 1,
          code: codeLines[0],
          variables: { age: { type: "int", value: age } },
          output: "",
          explanation: `Stored age = ${age}.`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: {
            age: { type: "int", value: age },
            has_ticket: { type: "bool", value: hasTicket },
          },
          output: "",
          explanation: `Stored has_ticket = ${hasTicket ? "True" : "False"}.`,
          status: "running",
        },
        {
          line: 3,
          code: codeLines[2],
          variables: {
            age: { type: "int", value: age },
            has_ticket: { type: "bool", value: hasTicket },
          },
          output: "",
          explanation: `Outer condition: is ${age} >= 12? ${ageOk ? "True! Checking inner if." : "False! Jumping straight to outer else."}`,
          status: "running",
        },
      ];

      let finalOut = "";
      let chosenBranch = "";

      if (ageOk) {
        steps.push({
          line: 4,
          code: codeLines[3],
          variables: {
            age: { type: "int", value: age },
            has_ticket: { type: "bool", value: hasTicket },
          },
          output: "",
          explanation: `Inner condition: has_ticket is ${hasTicket ? "True" : "False"}.`,
          status: "running",
        });

        if (hasTicket) {
          finalOut = "Enjoy the ride!";
          chosenBranch = "Outer if (True) -> Inner if (True)";
          steps.push({
            line: 5,
            code: codeLines[4],
            variables: {
              age: { type: "int", value: age },
              has_ticket: { type: "bool", value: hasTicket },
            },
            output: finalOut,
            explanation: "Both conditions are True, so 'Enjoy the ride!' was printed.",
            status: "finished",
          });
        } else {
          finalOut = "Buy a ticket first";
          chosenBranch = "Outer if (True) -> Inner else";
          steps.push({
            line: 7,
            code: codeLines[6],
            variables: {
              age: { type: "int", value: age },
              has_ticket: { type: "bool", value: hasTicket },
            },
            output: finalOut,
            explanation: "Age passed, but has_ticket was False, so 'Buy a ticket first' was printed.",
            status: "finished",
          });
        }
      } else {
        finalOut = "Too young for this ride";
        chosenBranch = "Outer else (age < 12)";
        steps.push({
          line: 9,
          code: codeLines[8],
          variables: {
            age: { type: "int", value: age },
            has_ticket: { type: "bool", value: hasTicket },
          },
          output: finalOut,
          explanation: "Outer condition was False, so the inner block was skipped and 'Too young for this ride' was printed.",
          status: "finished",
        });
      }

      return {
        decision: {
          conditionText: `age >= 12 (${ageOk}) & has_ticket (${hasTicket})`,
          conditionResult: ageOk && hasTicket,
          chosenBranch,
          finalOutput: finalOut,
        },
        generatedTrace: { traceType: "curated", codeLines, steps },
      };
    }

    if (preset === "decision-discount") {
      const hasDiscount = bill >= 1000;
      const discount = hasDiscount ? 100 : 0;
      const finalPay = bill - discount;
      const codeLines = [
        `bill = ${bill}`,
        "if bill >= 1000:",
        "    discount = 100",
        "else:",
        "    discount = 0",
        "final_pay = bill - discount",
        'print("Pay:", final_pay)',
      ];

      const steps: ExecutionTrace["steps"] = [
        {
          line: 1,
          code: codeLines[0],
          variables: { bill: { type: "int", value: bill } },
          output: "",
          explanation: `Stored bill = ${bill}.`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: { bill: { type: "int", value: bill } },
          output: "",
          explanation: `Check: ${bill} >= 1000 -> ${hasDiscount ? "True (Rs 100 discount applied)" : "False (0 discount)"}.`,
          status: "running",
        },
        {
          line: hasDiscount ? 3 : 5,
          code: codeLines[hasDiscount ? 2 : 4],
          variables: {
            bill: { type: "int", value: bill },
            discount: { type: "int", value: discount },
          },
          output: "",
          explanation: `Set discount = ${discount}.`,
          status: "running",
        },
        {
          line: 6,
          code: codeLines[5],
          variables: {
            bill: { type: "int", value: bill },
            discount: { type: "int", value: discount },
            final_pay: { type: "int", value: finalPay },
          },
          output: "",
          explanation: `final_pay = ${bill} - ${discount} = ${finalPay}.`,
          status: "running",
        },
        {
          line: 7,
          code: codeLines[6],
          variables: {
            bill: { type: "int", value: bill },
            discount: { type: "int", value: discount },
            final_pay: { type: "int", value: finalPay },
          },
          output: `Pay: ${finalPay}`,
          explanation: `Printed final payable amount ${finalPay}.`,
          status: "finished",
        },
      ];

      return {
        decision: {
          conditionText: `bill >= 1000 (${bill} >= 1000)`,
          conditionResult: hasDiscount,
          chosenBranch: hasDiscount ? "discount = 100" : "discount = 0",
          finalOutput: `Pay: ${finalPay}`,
        },
        generatedTrace: { traceType: "curated", codeLines, steps },
      };
    }

    // Default: "if-else"
    const isAdult = age >= 18;
    const codeLines = [
      `age = ${age}`,
      "if age >= 18:",
      '    print("Eligible to vote")',
      "else:",
      '    print("Not eligible yet")',
    ];
    const finalOut = isAdult ? "Eligible to vote" : "Not eligible yet";

    const steps: ExecutionTrace["steps"] = [
      {
        line: 1,
        code: codeLines[0],
        variables: { age: { type: "int", value: age } },
        output: "",
        explanation: `Stored age = ${age} in memory.`,
        status: "running",
      },
      {
        line: 2,
        code: codeLines[1],
        variables: { age: { type: "int", value: age } },
        output: "",
        explanation: `Condition check: is ${age} >= 18? Result: ${isAdult ? "True! Running the if branch." : "False! Running the else branch."}`,
        status: "running",
      },
      {
        line: isAdult ? 3 : 5,
        code: codeLines[isAdult ? 2 : 4],
        variables: { age: { type: "int", value: age } },
        output: finalOut,
        explanation: isAdult
          ? "The if branch ran and printed 'Eligible to vote'."
          : "The else branch ran and printed 'Not eligible yet'.",
        status: "finished",
      },
    ];

    return {
      decision: {
        conditionText: `age >= 18 (${age} >= 18)`,
        conditionResult: isAdult,
        chosenBranch: isAdult ? "if branch" : "else branch",
        finalOutput: finalOut,
      },
      generatedTrace: { traceType: "curated", codeLines, steps },
    };
  }, [preset, marks, age, hasTicket, bill]);

  const resetKey = `${preset}-${marks}-${age}-${hasTicket}-${bill}`;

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
            Reset Inputs
          </Button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(preset === "if-only" ||
            preset === "indentation" ||
            preset === "elif-chain") ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="cond-marks"
                className="block text-xs font-medium text-text-secondary"
              >
                Edit <code className="font-mono">marks</code>
              </label>
              <input
                id="cond-marks"
                type="number"
                value={marksInput}
                onChange={(e) => setMarksInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}

          {preset === "if-else" ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="cond-age"
                className="block text-xs font-medium text-text-secondary"
              >
                Edit <code className="font-mono">age</code> (threshold: 18)
              </label>
              <input
                id="cond-age"
                type="number"
                value={ageInput}
                onChange={(e) => setAgeInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}

          {preset === "nested" ? (
            <>
              <div>
                <label
                  htmlFor="cond-nested-age"
                  className="block text-xs font-medium text-text-secondary"
                >
                  <code className="font-mono">age</code> (min 12)
                </label>
                <input
                  id="cond-nested-age"
                  type="number"
                  value={ageInput}
                  onChange={(e) => setAgeInput(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div className="flex items-end">
                <label className="flex h-9 w-full cursor-pointer items-center justify-between rounded-lg border border-border-strong bg-background px-3 text-sm text-text-primary">
                  <span>
                    <code className="font-mono">has_ticket</code> ={" "}
                    <strong>{hasTicket ? "True" : "False"}</strong>
                  </span>
                  <input
                    type="checkbox"
                    checked={hasTicket}
                    onChange={(e) => setHasTicket(e.target.checked)}
                    className="h-4 w-4 accent-accent-primary"
                  />
                </label>
              </div>
            </>
          ) : null}

          {preset === "decision-discount" ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="cond-bill"
                className="block text-xs font-medium text-text-secondary"
              >
                Edit <code className="font-mono">bill</code> (discount at &gt;= 1000)
              </label>
              <input
                id="cond-bill"
                type="number"
                value={billInput}
                onChange={(e) => setBillInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}
        </div>

        {/* Decision Path Summary: condition -> True/False -> chosen branch -> output */}
        <div className="mt-4 rounded-xl border border-border bg-card/80 p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-secondary">
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Decision Path</span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-lg border border-border bg-background-secondary px-2.5 py-1.5 font-mono text-text-primary">
              {decision.conditionText}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
            <Badge variant={decision.conditionResult ? "success" : "warning"}>
              {decision.conditionResult ? "True" : "False"}
            </Badge>
            <ArrowRight className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
            <span className="rounded-lg border border-accent-primary/40 bg-accent-primary/10 px-2.5 py-1.5 font-medium text-text-primary">
              {decision.chosenBranch}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
            <span className="rounded-lg border border-success/40 bg-success/10 px-2.5 py-1.5 font-mono text-success">
              {decision.finalOutput.replace(/\n/g, " | ")}
            </span>
          </div>
        </div>
      </div>

      <StepTraceViewer
        trace={generatedTrace}
        title="Conditional Branch Execution"
        subtitle="Use Previous and Next to see which lines ran and which were skipped."
        resetKey={resetKey}
      />
    </div>
  );
}
