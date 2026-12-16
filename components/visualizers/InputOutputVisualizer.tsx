"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ExecutionTrace } from "@/lib/visualizers/types";
import { StepTraceViewer } from "./StepTraceViewer";
import type { VisualizerComponentProps } from "./VariableVisualizer";

export function InputOutputVisualizer({
  config,
  fallbackTrace,
}: VisualizerComponentProps) {
  const preset = config.ioPreset ?? "message-only";

  const [message, setMessage] = React.useState(config.editableMessage ?? "Hello!");
  const [nameInput, setNameInput] = React.useState("Aarav");
  const [scoreInput, setScoreInput] = React.useState("92");
  const [ageInput, setAgeInput] = React.useState("18");
  const [sepValue, setSepValue] = React.useState(" - ");
  const [endValue, setEndValue] = React.useState("!");

  const handleReset = () => {
    setMessage(config.editableMessage ?? "Hello!");
    setNameInput("Aarav");
    setScoreInput("92");
    setAgeInput("18");
    setSepValue(" - ");
    setEndValue("!");
  };

  const generatedTrace = React.useMemo((): ExecutionTrace => {
    if (preset === "message-only") {
      if (config.editableMessage === undefined) {
        return fallbackTrace;
      }
      const safeMsg = message.replace(/"/g, '\\"');
      const line = `print("${safeMsg}")`;
      return {
        traceType: "curated",
        codeLines: [line],
        steps: [
          {
            line: 1,
            code: line,
            variables: {},
            output: message,
            explanation: `print() displayed "${message}" directly in the output panel.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "print-vars") {
      const safeName = nameInput.replace(/"/g, '\\"');
      const scoreNum = Number.isFinite(Number(scoreInput))
        ? Math.trunc(Number(scoreInput))
        : 0;
      const codeLines = [
        `student = "${safeName}"`,
        `marks = ${scoreNum}`,
        'print("Student:", student, "Marks:", marks)',
      ];
      const out = `Student: ${nameInput} Marks: ${scoreNum}`;

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { student: { type: "str", value: nameInput } },
            output: "",
            explanation: `Stored "${nameInput}" in the student box.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              student: { type: "str", value: nameInput },
              marks: { type: "int", value: scoreNum },
            },
            output: "",
            explanation: `Stored ${scoreNum} in the marks box.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              student: { type: "str", value: nameInput },
              marks: { type: "int", value: scoreNum },
            },
            output: out,
            explanation:
              "Python automatically inserts a single space between comma-separated items when printing.",
            status: "finished",
          },
        ],
      };
    }

    if (preset === "f-strings") {
      const safeName = nameInput.replace(/"/g, '\\"');
      const scoreNum = Number.isFinite(Number(scoreInput))
        ? Math.trunc(Number(scoreInput))
        : 0;
      const codeLines = [
        `name = "${safeName}"`,
        `score = ${scoreNum}`,
        'msg = f"Hi {name}, your score is {score}/100"',
        "print(msg)",
      ];
      const formatted = `Hi ${nameInput}, your score is ${scoreNum}/100`;

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { name: { type: "str", value: nameInput } },
            output: "",
            explanation: `Stored "${nameInput}" in name.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              name: { type: "str", value: nameInput },
              score: { type: "int", value: scoreNum },
            },
            output: "",
            explanation: `Stored ${scoreNum} in score.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              name: { type: "str", value: nameInput },
              score: { type: "int", value: scoreNum },
              msg: { type: "str", value: formatted },
            },
            output: "",
            explanation: `The f-string replaced {name} with "${nameInput}" and {score} with ${scoreNum}.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              name: { type: "str", value: nameInput },
              score: { type: "int", value: scoreNum },
              msg: { type: "str", value: formatted },
            },
            output: formatted,
            explanation: `print(msg) displayed the formatted sentence: "${formatted}".`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "user-input") {
      const codeLines = [
        'name = input("Enter your name: ")',
        'print("Welcome,", name)',
      ];
      const promptOutput = "Enter your name: ";
      const finalOutput = `${promptOutput}\nWelcome, ${nameInput}`;

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { name: { type: "str", value: nameInput } },
            output: promptOutput,
            explanation: `input() printed the prompt, read "${nameInput}", and stored it as a String (str) inside 'name'.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: { name: { type: "str", value: nameInput } },
            output: finalOutput,
            explanation: `print() displayed 'Welcome, ${nameInput}' on screen.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "convert-input") {
      const trimmedAge = ageInput.trim();
      const validInt = /^-?\d+$/.test(trimmedAge);
      const codeLines = [
        'age_text = input("Age: ")',
        "age = int(age_text)",
        "next_year = age + 1",
        'print("Next year:", next_year)',
      ];

      if (!validInt) {
        return {
          traceType: "curated",
          codeLines,
          steps: [
            {
              line: 1,
              code: codeLines[0],
              variables: { age_text: { type: "str", value: ageInput } },
              output: "Age: ",
              explanation: `input() read "${ageInput}" as a string (str).`,
              status: "running",
            },
            {
              line: 2,
              code: codeLines[1],
              variables: { age_text: { type: "str", value: ageInput } },
              output: "Age: ",
              explanation: `ValueError: invalid literal for int() with base 10: '${ageInput}'. Please enter a valid whole number.`,
              status: "error",
            },
          ],
        };
      }

      const ageNum = Number.parseInt(trimmedAge, 10);
      const nextYear = ageNum + 1;

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { age_text: { type: "str", value: ageInput } },
            output: "Age: ",
            explanation: `input() always returns a string, so age_text = "${ageInput}" (str).`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              age_text: { type: "str", value: ageInput },
              age: { type: "int", value: ageNum },
            },
            output: "Age: ",
            explanation: `int(age_text) converted "${ageInput}" into the integer ${ageNum} so math can work.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              age_text: { type: "str", value: ageInput },
              age: { type: "int", value: ageNum },
              next_year: { type: "int", value: nextYear },
            },
            output: "Age: ",
            explanation: `Calculated ${ageNum} + 1 = ${nextYear}.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              age_text: { type: "str", value: ageInput },
              age: { type: "int", value: ageNum },
              next_year: { type: "int", value: nextYear },
            },
            output: `Age: \nNext year: ${nextYear}`,
            explanation: `print() displayed 'Next year: ${nextYear}'.`,
            status: "finished",
          },
        ],
      };
    }

    // "sep-end"
    const safeSep = sepValue.replace(/"/g, '\\"');
    const safeEnd = endValue.replace(/"/g, '\\"');
    const codeLines = [
      `print("A", "B", "C", sep="${safeSep}", end="${safeEnd}")`,
      'print("Done")',
    ];
    const line1Out = `A${sepValue}B${sepValue}C${endValue}`;

    return {
      traceType: "curated",
      codeLines,
      steps: [
        {
          line: 1,
          code: codeLines[0],
          variables: {},
          output: line1Out,
          explanation: `sep="${sepValue}" goes between items and end="${endValue}" replaces the trailing newline.`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: {},
          output: `${line1Out}Done`,
          explanation: `Because the previous print() did not end with a newline, "Done" is printed right next to it on the same line.`,
          status: "finished",
        },
      ],
    };
  }, [
    preset,
    config.editableMessage,
    fallbackTrace,
    message,
    nameInput,
    scoreInput,
    ageInput,
    sepValue,
    endValue,
  ]);

  const resetKey = `${preset}-${message}-${nameInput}-${scoreInput}-${ageInput}-${sepValue}-${endValue}`;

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
          {preset !== "message-only" || config.editableMessage !== undefined ? (
            <Button variant="ghost" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Inputs
            </Button>
          ) : null}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {preset === "message-only" && config.editableMessage !== undefined ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="io-msg"
                className="block text-xs font-medium text-text-secondary"
              >
                Message inside <code className="font-mono">print(&quot;...&quot;)</code>
              </label>
              <input
                id="io-msg"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}

          {(preset === "print-vars" || preset === "f-strings") ? (
            <>
              <div>
                <label
                  htmlFor="io-name"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Student Name
                </label>
                <input
                  id="io-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="io-score"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Score
                </label>
                <input
                  id="io-score"
                  type="number"
                  value={scoreInput}
                  onChange={(e) => setScoreInput(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
            </>
          ) : null}

          {preset === "user-input" ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="io-user-name"
                className="block text-xs font-medium text-text-secondary"
              >
                Simulated user response for <code className="font-mono">input()</code>
              </label>
              <input
                id="io-user-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}

          {preset === "convert-input" ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="io-age-input"
                className="block text-xs font-medium text-text-secondary"
              >
                Simulated <code className="font-mono">input()</code> value (try{" "}
                <code>18</code> or <code>eighteen</code>)
              </label>
              <input
                id="io-age-input"
                type="text"
                value={ageInput}
                onChange={(e) => setAgeInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}

          {preset === "sep-end" ? (
            <>
              <div>
                <label
                  htmlFor="io-sep"
                  className="block text-xs font-medium text-text-secondary"
                >
                  <code className="font-mono">sep</code> separator
                </label>
                <input
                  id="io-sep"
                  type="text"
                  value={sepValue}
                  onChange={(e) => setSepValue(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="io-end"
                  className="block text-xs font-medium text-text-secondary"
                >
                  <code className="font-mono">end</code> ending text
                </label>
                <input
                  id="io-end"
                  type="text"
                  value={endValue}
                  onChange={(e) => setEndValue(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
            </>
          ) : null}
        </div>
      </div>

      <StepTraceViewer
        trace={generatedTrace}
        title="Input / Output Execution Trace"
        subtitle="See how input(), formatting, and print() update the output panel."
        resetKey={resetKey}
      />
    </div>
  );
}
