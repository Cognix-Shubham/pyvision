"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Bug,
  CheckCircle2,
  Code2,
  Lightbulb,
  Loader2,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import type {
  AiAssistMode,
  AiAssistantResultResponse,
  AiAssistantStatusResponse,
  AiHintLevel,
} from "@/lib/ai/types";
import { cn } from "@/lib/utils";

interface QuickTopic {
  id: string;
  label: string;
  moduleTag: string;
  sampleCode: string;
  summary: string;
  checklist: string[];
  lessonHref: string;
}

const SAMPLE_PROMPTS: QuickTopic[] = [
  {
    id: "append-none",
    label: "Why does .append() return None?",
    moduleTag: "Module 8 · Lists",
    sampleCode: `items = ["red", "green"]\nitems = items.append("blue")\nprint(items)`,
    summary:
      "`.append()` changes the list directly in memory (in-place) and always returns `None`. Assigning `items = items.append(...)` overwrites your list variable with `None`!",
    checklist: [
      "Call `items.append(\"blue\")` on its own line without `items =`.",
      "Same rule applies to `nums.sort()` and `nums.reverse()`.",
      "If you want a new sorted list instead, use `sorted(nums)`.",
    ],
    lessonHref: "/learn/python/modifying-lists",
  },
  {
    id: "string-immutable",
    label: "Fix String Item Assignment",
    moduleTag: "Module 7 · Strings",
    sampleCode: `word = "python"\nword[0] = "P"\nprint(word)`,
    summary:
      "Python strings are **immutable** — once created, individual characters cannot be overwritten via `word[0] = ...`, raising `TypeError`.",
    checklist: [
      "Build a new string with slicing + concatenation: `word = \"P\" + word[1:]`.",
      "Or use built-in `.capitalize()` / `.replace()` and assign the returned string.",
    ],
    lessonHref: "/learn/python/string-indexing-slicing",
  },
  {
    id: "range-bounds",
    label: "range(1, 5) vs range(5)",
    moduleTag: "Module 6 · Loops",
    sampleCode: `for i in range(1, 5):\n    print(i)`,
    summary:
      "`range(start, stop)` stops **before** `stop` (`stop` is exclusive). So `range(1, 5)` yields `1, 2, 3, 4` — it stops right before `5`.",
    checklist: [
      "To include `n`, pass `range(1, n + 1)`.",
      "`range(5)` starts at `0` by default and produces `0, 1, 2, 3, 4`.",
    ],
    lessonHref: "/learn/python/for-loops-range",
  },
  {
    id: "if-equals",
    label: "= vs == inside if statements",
    moduleTag: "Module 5 · Conditionals",
    sampleCode: `score = 10\nif score = 10:\n    print("Perfect")`,
    summary:
      "`=` assigns a value to a variable, while `==` compares two values. Using single `=` inside `if` triggers a `SyntaxError`.",
    checklist: [
      "Change `if score = 10:` to `if score == 10:`.",
      "Also remember the colon `:` at the end of `if`, `elif`, `else`, `for`, and `while`.",
    ],
    lessonHref: "/learn/python/if-statements",
  },
];

interface DiagnosticFinding {
  severity: "warning" | "info";
  title: string;
  explanation: string;
  fix: string;
}

function runBuiltInPythonTutor(code: string, errorText: string): DiagnosticFinding[] {
  const findings: DiagnosticFinding[] = [];
  const lines = code.split(/\r?\n/);

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    const lineNum = index + 1;
    if (!trimmed || trimmed.startsWith("#")) return;

    if (/=\s*[A-Za-z_]\w*\.(append|sort|reverse)\s*\(/.test(trimmed)) {
      findings.push({
        severity: "warning",
        title: `Line ${lineNum}: Assigning in-place list method (.append / .sort / .reverse)`,
        explanation:
          "These list methods mutate the list in-place and return `None`, wiping out your list variable.",
        fix: "Remove the `var =` assignment and call the method standalone on its own line.",
      });
    }

    if (/^\w+\[\s*[^\]]+\s*\]\s*=\s*["']/.test(trimmed)) {
      findings.push({
        severity: "info",
        title: `Line ${lineNum}: Direct index assignment check`,
        explanation:
          "If this variable is a string (`str`), direct index assignment raises `TypeError` because strings are immutable (lists are mutable, strings are not).",
        fix: "For strings, build a new string with slicing: `s = \"X\" + s[1:]`.",
      });
    }

    if (/^(if|elif|else|for|while|def)\b/.test(trimmed) && !trimmed.endsWith(":") && !trimmed.includes("#")) {
      findings.push({
        severity: "warning",
        title: `Line ${lineNum}: Missing colon ':' at end of block header`,
        explanation:
          "Python requires a colon `:` at the end of `if`, `elif`, `else`, `for`, `while`, and `def` lines.",
        fix: `Add ":" to the end of line ${lineNum}.`,
      });
    }

    if (/^(if|elif|while)\b[^=]*[^!<>=]=[^=]/.test(trimmed)) {
      findings.push({
        severity: "warning",
        title: `Line ${lineNum}: Assignment '=' used instead of comparison '=='`,
        explanation:
          "Inside `if`/`elif`/`while`, use `==` to compare values. Single `=` tries to assign and raises SyntaxError.",
        fix: "Replace single `=` in your condition with `==`.",
      });
    }

    if (/^Print\s*\(/.test(trimmed)) {
      findings.push({
        severity: "warning",
        title: `Line ${lineNum}: Capitalized 'Print()'`,
        explanation:
          "Python is case-sensitive. Built-in functions must be lowercase (`print`, `len`, `input`, `int`).",
        fix: "Change `Print(...)` to lowercase `print(...)`.",
      });
    }
  });

  if (errorText.trim()) {
    const errLower = errorText.toLowerCase();
    if (errLower.includes("indexerror")) {
      findings.push({
        severity: "warning",
        title: "Traceback detected: IndexError",
        explanation:
          "Your code accessed an index that is >= `len(seq)` or out of bounds. Remember Python indices run from `0` to `len(seq) - 1`.",
        fix: "Check `range(...)` bounds or use negative index `[-1]` for the last element.",
      });
    } else if (errLower.includes("typeerror")) {
      findings.push({
        severity: "warning",
        title: "Traceback detected: TypeError",
        explanation:
          "You mixed incompatible types (e.g., adding `str + int`, or calling a method on `None`).",
        fix: "Convert with `int()`, `float()`, or `str()`, or check if a list method returned `None`.",
      });
    } else if (errLower.includes("indentationerror")) {
      findings.push({
        severity: "warning",
        title: "Traceback detected: IndentationError",
        explanation:
          "Code inside `if`, `for`, `while`, or `def` must be indented consistently with 4 spaces.",
        fix: "Align all statements in the same block to exact 4-space indentation.",
      });
    }
  }

  if (findings.length === 0) {
    findings.push({
      severity: "info",
      title: "Quick Static Scan Looks Clean",
      explanation:
        "No common syntax traps (`:`, `=`, `.append() =`, `Print()`) spotted in the snippet. Test edge cases or empty/multi-line inputs in the Playground!",
      fix: "Try running it in PyVision Playground or click a topic chip above for deeper concept notes.",
    });
  }

  return findings;
}

export function AiTutorClient() {
  const [statusInfo, setStatusInfo] =
    React.useState<AiAssistantStatusResponse | null>(null);
  const [code, setCode] = React.useState(SAMPLE_PROMPTS[0].sampleCode);
  const [errorMessage, setErrorMessage] = React.useState("");
  const [contextTitle, setContextTitle] = React.useState("Module 8 · Lists");
  const [selectedLevel, setSelectedLevel] = React.useState<AiHintLevel>(1);
  const [loading, setLoading] = React.useState(false);
  const [aiResult, setAiResult] =
    React.useState<AiAssistantResultResponse | null>(null);
  const [selectedTopic, setSelectedTopic] = React.useState<QuickTopic>(
    SAMPLE_PROMPTS[0]
  );
  const [localFindings, setLocalFindings] = React.useState<DiagnosticFinding[]>(
    () => runBuiltInPythonTutor(SAMPLE_PROMPTS[0].sampleCode, "")
  );

  React.useEffect(() => {
    let cancelled = false;
    fetch("/api/ai-assistant", { method: "GET" })
      .then((res) => res.json() as Promise<AiAssistantStatusResponse>)
      .then((data) => {
        if (!cancelled) setStatusInfo(data);
      })
      .catch(() => {
        if (!cancelled) {
          setStatusInfo({
            configured: false,
            provider: null,
            modes: ["progressive_hint", "explain_error"],
            message: "Using built-in PyVision static tutor.",
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLoadTopic = (topic: QuickTopic) => {
    setSelectedTopic(topic);
    setCode(topic.sampleCode);
    setContextTitle(topic.moduleTag);
    setErrorMessage("");
    setAiResult(null);
    setLocalFindings(runBuiltInPythonTutor(topic.sampleCode, ""));
  };

  const handleLocalAnalyze = () => {
    setLocalFindings(runBuiltInPythonTutor(code, errorMessage));
  };

  const handleServerAi = async (mode: AiAssistMode) => {
    setLocalFindings(runBuiltInPythonTutor(code, errorMessage));
    if (!statusInfo?.configured || loading) return;
    setLoading(true);
    setAiResult(null);
    try {
      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          code,
          errorMessage,
          contextTitle,
          hintLevel: selectedLevel,
        }),
      });
      setAiResult((await res.json()) as AiAssistantResultResponse);
    } catch {
      setAiResult({
        configured: Boolean(statusInfo?.configured),
        status: "error",
        provider: statusInfo?.provider ?? null,
        mode,
        message: "Unable to reach /api/ai-assistant.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" className="font-mono text-[11px]">
              <Bot className="h-3 w-3" aria-hidden="true" />
              ai_tutor // pyvision
            </Badge>
            {statusInfo === null ? (
              <Badge variant="secondary">Checking server AI...</Badge>
            ) : statusInfo.configured ? (
              <Badge variant="success">
                Live AI Connected ({statusInfo.provider})
              </Badge>
            ) : (
              <Badge variant="warning">Built-In Static Tutor Active</Badge>
            )}
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Python AI Tutor &amp; Code Mentor
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            Paste Python code or any traceback below for progressive beginner
            hints, common trap checks, and step-by-step concept clarity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/playground" className={buttonVariants("outline", "sm")}>
            <Code2 className="h-4 w-4" aria-hidden="true" />
            Open Playground
          </Link>
          <Link
            href="/practice?type=debug"
            className={buttonVariants("primary", "sm")}
          >
            <Bug className="h-4 w-4" aria-hidden="true" />
            Debug Challenges
          </Link>
        </div>
      </div>

      {/* Quick Concept Starter Chips */}
      <div className="space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-secondary">
          {"// load common beginner doubts"}
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLE_PROMPTS.map((topic) => {
            const active = selectedTopic.id === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleLoadTopic(topic)}
                className={cn(
                  "group/chip relative overflow-hidden rounded-xl border p-3.5 text-left transition-all duration-300 ease-out hover:-translate-y-1 cursor-pointer",
                  active
                    ? "border-accent-primary/65 bg-accent-primary/12 shadow-[0_14px_30px_-14px_rgba(139,92,246,0.45)]"
                    : "border-border bg-card/80 hover:border-accent-primary/50 hover:bg-card"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-accent-secondary to-accent-primary transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0 group-hover/chip:scale-x-100"
                  )}
                />
                <p className="font-mono text-[10px] text-accent-secondary">
                  {topic.moduleTag}
                </p>
                <p className="mt-1 text-xs font-semibold text-text-primary group-hover/chip:text-accent-primary">
                  {topic.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Code & Traceback Input */}
        <Card className="group/ed relative overflow-hidden border-border-strong transition-all duration-300 hover:border-accent-primary/50 lg:col-span-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Terminal
                  className="h-4 w-4 text-accent-secondary"
                  aria-hidden="true"
                />
                Your Python Snippet
              </CardTitle>
              <span className="rounded border border-border bg-background-secondary px-2 py-0.5 font-mono text-[10px] text-text-secondary">
                {contextTitle}
              </span>
            </div>
            <CardDescription>
              Edit or paste Python code you want explained or debugged.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={9}
              spellCheck={false}
              aria-label="Python code snippet"
              className="w-full rounded-xl border border-border-strong bg-background px-3.5 py-3 font-mono text-xs leading-relaxed text-text-primary focus:border-accent-primary focus:outline-none"
              placeholder="# Paste your Python code here..."
            />

            <div>
              <label
                htmlFor="tutor-error-input"
                className="mb-1.5 block font-mono text-[11px] text-text-secondary"
              >
                Optional error / traceback output:
              </label>
              <input
                id="tutor-error-input"
                type="text"
                value={errorMessage}
                onChange={(e) => setErrorMessage(e.target.value)}
                placeholder="e.g. TypeError: 'str' object does not support item assignment"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 font-mono text-xs text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={handleLocalAnalyze}
              >
                <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                Analyze Snippet
              </Button>

              {statusInfo?.configured ? (
                <>
                  <select
                    value={selectedLevel}
                    onChange={(e) =>
                      setSelectedLevel(Number(e.target.value) as AiHintLevel)
                    }
                    aria-label="Hint depth level"
                    className="h-8 rounded-lg border border-border bg-background-secondary px-2 font-mono text-xs text-text-primary"
                  >
                    <option value={1}>Hint Lv 1 · Clue</option>
                    <option value={2}>Hint Lv 2 · Direction</option>
                    <option value={3}>Hint Lv 3 · Line Guide</option>
                    <option value={4}>Hint Lv 4 · Walkthrough</option>
                  </select>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={loading}
                    onClick={() => handleServerAi("progressive_hint")}
                  >
                    {loading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5 text-accent-primary" />
                    )}
                    Ask Server AI
                  </Button>
                </>
              ) : null}
            </div>
          </CardContent>
        </Card>

        {/* Right: AI Tutor Mentor Response */}
        <div className="space-y-4 lg:col-span-6">
          {/* Static / Instant Code Diagnostics */}
          <Card className="border-border-strong">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Lightbulb className="h-4 w-4 text-warning" aria-hidden="true" />
                Tutor Feedback &amp; Diagnostics
              </CardTitle>
              <CardDescription>
                Instant pattern checks plus beginner guidance.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {localFindings.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className={cn(
                    "rounded-xl border p-3.5 text-xs",
                    item.severity === "warning"
                      ? "border-warning/40 bg-warning/10"
                      : "border-accent-secondary/35 bg-accent-secondary/10"
                  )}
                >
                  <p className="font-semibold text-text-primary">{item.title}</p>
                  <p className="mt-1 leading-relaxed text-text-secondary">
                    {item.explanation}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-text-primary">
                    Fix: {item.fix}
                  </p>
                </div>
              ))}

              {aiResult ? (
                <div
                  className={cn(
                    "rounded-xl border p-3.5 text-xs",
                    aiResult.status === "ready"
                      ? "border-success/45 bg-success/10"
                      : "border-error/45 bg-error/10"
                  )}
                >
                  <p className="font-semibold text-text-primary">
                    {aiResult.status === "ready"
                      ? `Server AI Guidance (${aiResult.provider})`
                      : "Server AI Message"}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap leading-relaxed text-text-secondary">
                    {aiResult.guidance ?? aiResult.message}
                  </p>
                </div>
              ) : null}
            </CardContent>
          </Card>

          {/* Concept Breakdown Card */}
          <Card className="group/concept relative overflow-hidden border-border transition-all duration-300 hover:border-accent-primary/50">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-sm font-semibold">
                  Topic Spotlight: {selectedTopic.label}
                </CardTitle>
                <Badge variant="outline" className="font-mono text-[10px]">
                  {selectedTopic.moduleTag}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <p className="leading-relaxed text-text-secondary">
                {selectedTopic.summary}
              </p>
              <ul className="space-y-1.5">
                {selectedTopic.checklist.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2 text-text-primary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1">
                <Link
                  href={selectedTopic.lessonHref}
                  className="inline-flex items-center gap-1 font-medium text-accent-secondary hover:underline"
                >
                  Open Matching Visual Lesson
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
