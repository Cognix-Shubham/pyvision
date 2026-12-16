import { PyodideWorkerClient } from "@/lib/pyodide";
import type {
  PracticeEvaluationSummary,
  PracticeQuestion,
  PracticeTestCase,
  TestCaseEvaluationResult,
} from "./types";

export const DEFAULT_TEST_TIMEOUT_MS = 5000;

/**
 * Normalizes stdout/expected output consistently:
 * - Converts CRLF to LF
 * - Trims trailing horizontal whitespace on each line
 * - Removes leading/trailing blank newlines only at start/end? No, only trailing newlines
 *   so missing/extra leading blank lines are still caught honestly.
 */
export function normalizePracticeOutput(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""))
    .join("\n")
    .replace(/\n+$/g, "");
}

export function buildFailureHint(
  testCase: PracticeTestCase,
  actual: string,
  stderr: string,
  timedOut: boolean
): string {
  if (timedOut) {
    return "Code timed out before finishing. Check for an infinite loop (e.g., missing loop counter update like i += 1).";
  }

  if (stderr) {
    if (stderr.includes("EOFError")) {
      return "Your program called input() more times than this test provides inputs. Match the exact number of input lines described in Input Format.";
    }
    if (stderr.includes("SyntaxError") || stderr.includes("IndentationError")) {
      return "Fix the syntax or indentation error shown in the traceback first.";
    }
    if (stderr.includes("ValueError")) {
      return "Check type conversions like int(input()) — make sure you read inputs in the expected format.";
    }
    if (stderr.includes("NameError")) {
      return "Check variable spelling and make sure every variable is defined before it is used.";
    }
    if (stderr.includes("TypeError")) {
      return "Type mismatch! Remember input() returns a string (str) — convert numbers with int() or float() before doing math.";
    }
    return "Your code raised a Python error on this test case. Read the last line of the error message to locate the bug.";
  }

  if (actual.length === 0) {
    return "Nothing was printed to stdout. Make sure you use print() to output the final answer.";
  }

  if (
    actual.toLowerCase() === testCase.expectedOutput.toLowerCase() &&
    actual !== testCase.expectedOutput
  ) {
    return "Your output text matches except for capitalization (uppercase/lowercase). Check exact casing.";
  }

  return "Output did not match expected output. Check spacing, formatting, and edge-case logic (remember not to put prompt text inside input()).";
}

export interface EvaluateSubmissionOptions {
  client: PyodideWorkerClient;
  question: PracticeQuestion;
  code: string;
  onProgress?: (completed: number, total: number, latest: TestCaseEvaluationResult) => void;
}

/**
 * Evaluates a student's Python code against all visible and hidden test cases
 * sequentially in the Pyodide worker, each with its own timeout.
 */
export async function evaluatePracticeSubmission({
  client,
  question,
  code,
  onProgress,
}: EvaluateSubmissionOptions): Promise<PracticeEvaluationSummary> {
  const totalCount = question.testCases.length;

  // Empty or whitespace-only submissions must always fail immediately.
  if (code.trim().length === 0) {
    const emptyResults: TestCaseEvaluationResult[] = question.testCases.map(
      (tc, index) => ({
        testId: tc.id,
        label: tc.label ?? (tc.isHidden ? `Hidden Test ${index + 1}` : `Sample Test ${index + 1}`),
        isHidden: tc.isHidden,
        passed: false,
        inputPreview: tc.isHidden ? "Hidden input" : tc.input,
        expectedOutput: normalizePracticeOutput(tc.expectedOutput),
        actualOutput: "",
        stderr: "Submission is empty. Write Python code before running tests.",
        timedOut: false,
        durationMs: 0,
        failureHint: "Write your Python solution in the editor first.",
      })
    );

    return {
      allPassed: false,
      passedCount: 0,
      totalCount,
      emptySubmission: true,
      results: emptyResults,
      summaryMessage: "Your editor is empty. Write Python code and try again.",
    };
  }

  const results: TestCaseEvaluationResult[] = [];
  let passedCount = 0;

  for (let index = 0; index < question.testCases.length; index++) {
    const tc = question.testCases[index];
    const label =
      tc.label ?? (tc.isHidden ? `Hidden Test ${index + 1}` : `Sample Test ${index + 1}`);

    const execResult = await client.run(code, {
      stdin: tc.input,
      timeoutMs: tc.timeoutMs ?? DEFAULT_TEST_TIMEOUT_MS,
    });

    const normalizedActual = normalizePracticeOutput(execResult.stdout);
    const normalizedExpected = normalizePracticeOutput(tc.expectedOutput);

    const passed =
      execResult.ok &&
      !execResult.timedOut &&
      !execResult.stopped &&
      execResult.stderr.trim().length === 0 &&
      normalizedActual === normalizedExpected;

    if (passed) {
      passedCount += 1;
    }

    const resultItem: TestCaseEvaluationResult = {
      testId: tc.id,
      label,
      isHidden: tc.isHidden,
      passed,
      inputPreview: tc.isHidden ? "Hidden input" : tc.input,
      expectedOutput: normalizedExpected,
      actualOutput: normalizedActual,
      stderr: execResult.stderr,
      timedOut: execResult.timedOut,
      durationMs: execResult.durationMs,
      failureHint: passed
        ? null
        : buildFailureHint(tc, normalizedActual, execResult.stderr, execResult.timedOut),
    };

    results.push(resultItem);
    onProgress?.(index + 1, totalCount, resultItem);
  }

  const allPassed = totalCount > 0 && passedCount === totalCount;

  return {
    allPassed,
    passedCount,
    totalCount,
    emptySubmission: false,
    results,
    summaryMessage: allPassed
      ? `All ${totalCount} test cases passed!`
      : `${passedCount} of ${totalCount} test cases passed. Review the failed test details below and retry.`,
  };
}
