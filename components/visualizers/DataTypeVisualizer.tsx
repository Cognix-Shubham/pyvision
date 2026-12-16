"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type {
  ExecutionTrace,
  TraceVariableValue,
} from "@/lib/visualizers/types";
import { StepTraceViewer } from "./StepTraceViewer";
import type { VisualizerComponentProps } from "./VariableVisualizer";

function inspectUserLiteral(raw: string): {
  codeLiteral: string;
  variable: TraceVariableValue;
  typeClassOutput: string;
  explanation: string;
} {
  const trimmed = raw.trim();
  if (trimmed === "True" || trimmed === "False") {
    const boolVal = trimmed === "True";
    return {
      codeLiteral: trimmed,
      variable: { type: "bool", value: boolVal },
      typeClassOutput: "<class 'bool'>",
      explanation: `Without quotes, ${trimmed} is a Boolean (bool) value.`,
    };
  }
  if (/^-?\d+$/.test(trimmed)) {
    const num = Number.parseInt(trimmed, 10);
    return {
      codeLiteral: String(num),
      variable: { type: "int", value: num },
      typeClassOutput: "<class 'int'>",
      explanation: `A whole number without a decimal point (${num}) is an 'int' in Python.`,
    };
  }
  if (/^-?\d+\.\d+$/.test(trimmed)) {
    const num = Number.parseFloat(trimmed);
    return {
      codeLiteral: trimmed,
      variable: { type: "float", value: num },
      typeClassOutput: "<class 'float'>",
      explanation: `A number with a decimal point (${trimmed}) is a 'float' in Python.`,
    };
  }
  const safeStr = raw.replace(/"/g, '\\"');
  return {
    codeLiteral: `"${safeStr}"`,
    variable: { type: "str", value: raw },
    typeClassOutput: "<class 'str'>",
    explanation: `Anything inside quotes ("${safeStr}") is always a String (str) — even if it only contains digits!`,
  };
}

export function DataTypeVisualizer({ config }: VisualizerComponentProps) {
  const preset = config.dataTypePreset ?? "int-float";

  const [wholeInput, setWholeInput] = React.useState("25");
  const [decimalInput, setDecimalInput] = React.useState("9.5");
  const [firstName, setFirstName] = React.useState("Aarav");
  const [cityName, setCityName] = React.useState("Pune");
  const [userAge, setUserAge] = React.useState("20");
  const [inspectInput, setInspectInput] = React.useState("42");
  const [convertText, setConvertText] = React.useState("18");
  const [bonusYears, setBonusYears] = React.useState("2");

  const handleReset = () => {
    setWholeInput("25");
    setDecimalInput("9.5");
    setFirstName("Aarav");
    setCityName("Pune");
    setUserAge("20");
    setInspectInput("42");
    setConvertText("18");
    setBonusYears("2");
  };

  const generatedTrace = React.useMemo((): ExecutionTrace => {
    if (preset === "strings") {
      const safeName = firstName.replace(/"/g, '\\"');
      const safeCity = cityName.replace(/"/g, '\\"');
      const fullMessage = `${firstName} lives in ${cityName}`;

      const codeLines = [
        `name = "${safeName}"`,
        `city = "${safeCity}"`,
        'message = name + " lives in " + city',
        "print(message)",
      ];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { name: { type: "str", value: firstName } },
            output: "",
            explanation: `The String '${firstName}' (str) was stored inside the 'name' box.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              name: { type: "str", value: firstName },
              city: { type: "str", value: cityName },
            },
            output: "",
            explanation: `A second String '${cityName}' (str) was stored inside the 'city' box.`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              name: { type: "str", value: firstName },
              city: { type: "str", value: cityName },
              message: { type: "str", value: fullMessage },
            },
            output: "",
            explanation: `'+' between strings joins (concatenates) them together: "${fullMessage}".`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              name: { type: "str", value: firstName },
              city: { type: "str", value: cityName },
              message: { type: "str", value: fullMessage },
            },
            output: fullMessage,
            explanation: `print(message) displayed the complete joined text on screen.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "booleans") {
      const ageNum = Number.isFinite(Number(userAge)) ? Number(userAge) : 0;
      const isAdult = ageNum >= 18;
      const pyBool = isAdult ? "True" : "False";

      const codeLines = [
        `age = ${ageNum}`,
        "is_adult = age >= 18",
        "print(is_adult)",
        "print(type(is_adult))",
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
            explanation: `Stored ${ageNum} (int) inside the age box.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              age: { type: "int", value: ageNum },
              is_adult: { type: "bool", value: isAdult },
            },
            output: "",
            explanation: `Python checked: is ${ageNum} >= 18? The result is ${pyBool} (type: bool).`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              age: { type: "int", value: ageNum },
              is_adult: { type: "bool", value: isAdult },
            },
            output: pyBool,
            explanation: `print(is_adult) printed ${pyBool}.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              age: { type: "int", value: ageNum },
              is_adult: { type: "bool", value: isAdult },
            },
            output: `${pyBool}\n<class 'bool'>`,
            explanation: `type(is_adult) confirms that its data type is bool.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "type-inspect") {
      const info = inspectUserLiteral(inspectInput);
      const codeLines = [`item = ${info.codeLiteral}`, "print(type(item))"];

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { item: info.variable },
            output: "",
            explanation: info.explanation,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: { item: info.variable },
            output: info.typeClassOutput,
            explanation: `type(item) inspected the memory box and printed ${info.typeClassOutput}.`,
            status: "finished",
          },
        ],
      };
    }

    if (preset === "type-convert") {
      const trimmed = convertText.trim();
      const safeRaw = convertText.replace(/"/g, '\\"');
      const bonus = Number.isFinite(Number(bonusYears))
        ? Number.parseInt(bonusYears, 10)
        : 1;

      const isValidIntStr = /^-?\d+$/.test(trimmed);
      const codeLines = [
        `age_text = "${safeRaw}"`,
        "age_num = int(age_text)",
        `future_age = age_num + ${bonus}`,
        "print(future_age)",
      ];

      if (!isValidIntStr) {
        return {
          traceType: "curated",
          codeLines,
          steps: [
            {
              line: 1,
              code: codeLines[0],
              variables: { age_text: { type: "str", value: convertText } },
              output: "",
              explanation: `Stored "${convertText}" as a string (str) in age_text.`,
              status: "running",
            },
            {
              line: 2,
              code: codeLines[1],
              variables: { age_text: { type: "str", value: convertText } },
              output: "",
              explanation: `ValueError: invalid literal for int() with base 10: '${convertText}'. Python cannot convert non-numeric text into an int!`,
              status: "error",
            },
          ],
        };
      }

      const parsedInt = Number.parseInt(trimmed, 10);
      const futureAge = parsedInt + bonus;

      return {
        traceType: "curated",
        codeLines,
        steps: [
          {
            line: 1,
            code: codeLines[0],
            variables: { age_text: { type: "str", value: convertText } },
            output: "",
            explanation: `age_text is currently a string ("${convertText}"), so math cannot be performed directly on it.`,
            status: "running",
          },
          {
            line: 2,
            code: codeLines[1],
            variables: {
              age_text: { type: "str", value: convertText },
              age_num: { type: "int", value: parsedInt },
            },
            output: "",
            explanation: `int(age_text) converted the string "${convertText}" into the integer ${parsedInt} (int).`,
            status: "running",
          },
          {
            line: 3,
            code: codeLines[2],
            variables: {
              age_text: { type: "str", value: convertText },
              age_num: { type: "int", value: parsedInt },
              future_age: { type: "int", value: futureAge },
            },
            output: "",
            explanation: `Now math works: ${parsedInt} + ${bonus} = ${futureAge}.`,
            status: "running",
          },
          {
            line: 4,
            code: codeLines[3],
            variables: {
              age_text: { type: "str", value: convertText },
              age_num: { type: "int", value: parsedInt },
              future_age: { type: "int", value: futureAge },
            },
            output: `${futureAge}`,
            explanation: `print(future_age) displayed ${futureAge}.`,
            status: "finished",
          },
        ],
      };
    }

    // Default: "int-float"
    const whole = Number.isFinite(Number(wholeInput))
      ? Math.trunc(Number(wholeInput))
      : 0;
    const rawDec = Number.isFinite(Number(decimalInput))
      ? Number(decimalInput)
      : 0.0;
    const decCode = Number.isInteger(rawDec) ? `${rawDec}.0` : String(rawDec);
    const total = Number((whole + rawDec).toFixed(4));

    const codeLines = [
      `items = ${whole}`,
      `price = ${decCode}`,
      "total = items + price",
      "print(total)",
    ];

    return {
      traceType: "curated",
      codeLines,
      steps: [
        {
          line: 1,
          code: codeLines[0],
          variables: { items: { type: "int", value: whole } },
          output: "",
          explanation: `The whole number ${whole} was stored as an Integer (int).`,
          status: "running",
        },
        {
          line: 2,
          code: codeLines[1],
          variables: {
            items: { type: "int", value: whole },
            price: { type: "float", value: rawDec },
          },
          output: "",
          explanation: `The decimal number ${decCode} was stored as a Float (float).`,
          status: "running",
        },
        {
          line: 3,
          code: codeLines[2],
          variables: {
            items: { type: "int", value: whole },
            price: { type: "float", value: rawDec },
            total: { type: "float", value: total },
          },
          output: "",
          explanation: `When an int (${whole}) and a float (${decCode}) are added, Python produces a float (${total}).`,
          status: "running",
        },
        {
          line: 4,
          code: codeLines[3],
          variables: {
            items: { type: "int", value: whole },
            price: { type: "float", value: rawDec },
            total: { type: "float", value: total },
          },
          output: `${total}`,
          explanation: `print(total) displayed ${total} on screen.`,
          status: "finished",
        },
      ],
    };
  }, [
    preset,
    wholeInput,
    decimalInput,
    firstName,
    cityName,
    userAge,
    inspectInput,
    convertText,
    bonusYears,
  ]);

  const resetKey = `${preset}-${wholeInput}-${decimalInput}-${firstName}-${cityName}-${userAge}-${inspectInput}-${convertText}-${bonusYears}`;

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
          {preset === "int-float" ? (
            <>
              <div>
                <label
                  htmlFor="dt-whole"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Integer Value (<code className="font-mono">int</code>)
                </label>
                <input
                  id="dt-whole"
                  type="number"
                  step="1"
                  value={wholeInput}
                  onChange={(e) => setWholeInput(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="dt-decimal"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Decimal Value (<code className="font-mono">float</code>)
                </label>
                <input
                  id="dt-decimal"
                  type="number"
                  step="0.5"
                  value={decimalInput}
                  onChange={(e) => setDecimalInput(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
            </>
          ) : null}

          {preset === "strings" ? (
            <>
              <div>
                <label
                  htmlFor="dt-name"
                  className="block text-xs font-medium text-text-secondary"
                >
                  <code className="font-mono">name</code> (str)
                </label>
                <input
                  id="dt-name"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="dt-city"
                  className="block text-xs font-medium text-text-secondary"
                >
                  <code className="font-mono">city</code> (str)
                </label>
                <input
                  id="dt-city"
                  type="text"
                  value={cityName}
                  onChange={(e) => setCityName(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
            </>
          ) : null}

          {preset === "booleans" ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="dt-bool-age"
                className="block text-xs font-medium text-text-secondary"
              >
                Edit <code className="font-mono">age</code> to see{" "}
                <code className="font-mono">age &gt;= 18</code> flip between{" "}
                <code className="font-mono">True</code> and{" "}
                <code className="font-mono">False</code>
              </label>
              <input
                id="dt-bool-age"
                type="number"
                value={userAge}
                onChange={(e) => setUserAge(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}

          {preset === "type-inspect" ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="dt-inspect"
                className="block text-xs font-medium text-text-secondary"
              >
                Type any value (try <code>42</code>, <code>3.14</code>,{" "}
                <code>True</code>, <code>hello</code>)
              </label>
              <input
                id="dt-inspect"
                type="text"
                value={inspectInput}
                onChange={(e) => setInspectInput(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
              />
            </div>
          ) : null}

          {preset === "type-convert" ? (
            <>
              <div>
                <label
                  htmlFor="dt-convert-text"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Text inside quotes (try <code>18</code> or <code>abc</code>)
                </label>
                <input
                  id="dt-convert-text"
                  type="text"
                  value={convertText}
                  onChange={(e) => setConvertText(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="dt-bonus"
                  className="block text-xs font-medium text-text-secondary"
                >
                  Years to add
                </label>
                <input
                  id="dt-bonus"
                  type="number"
                  value={bonusYears}
                  onChange={(e) => setBonusYears(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border-strong bg-background px-3 font-mono text-sm text-text-primary"
                />
              </div>
            </>
          ) : null}
        </div>
      </div>

      <StepTraceViewer
        trace={generatedTrace}
        title="Live Data Type Trace (Generated From Your Values)"
        subtitle="Each value's type tag and output update live as you edit."
        resetKey={resetKey}
      />
    </div>
  );
}
