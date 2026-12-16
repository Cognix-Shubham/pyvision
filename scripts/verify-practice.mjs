import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";
import { loadPyodide } from "pyodide";

const ROOT = process.cwd();
const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "pyvision-practice-"));

function compilePracticeToTemp() {
  const tsconfigPath = path.join(ROOT, "tsconfig.json");
  const rawConfig = ts.readConfigFile(tsconfigPath, ts.sys.readFile);
  if (rawConfig.error) {
    throw new Error(ts.flattenDiagnosticMessageText(rawConfig.error.messageText, "\n"));
  }

  const entryFiles = [
    path.join(ROOT, "lib/evaluator/index.ts"),
    path.join(ROOT, "content/questions/index.ts"),
  ];

  const parsed = ts.parseJsonConfigFileContent(
    {
      ...rawConfig.config,
      compilerOptions: {
        ...rawConfig.config.compilerOptions,
        noEmit: false,
        incremental: false,
        module: "commonjs",
        moduleResolution: "node",
        baseUrl: ROOT,
        outDir: TMP_DIR,
      },
      include: entryFiles,
    },
    ts.sys,
    ROOT
  );

  const program = ts.createProgram(parsed.fileNames, parsed.options);
  const emitResult = program.emit();
  const diagnostics = ts
    .getPreEmitDiagnostics(program)
    .concat(emitResult.diagnostics);

  if (diagnostics.length > 0) {
    const msg = diagnostics
      .map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"))
      .join("\n");
    throw new Error(`TypeScript compilation failed:\n${msg}`);
  }

  const require = createRequire(import.meta.url);
  // Register simple @/* path resolver for compiled CJS modules
  const Module = require("node:module");
  const originalResolve = Module._resolveFilename;
  Module._resolveFilename = function (request, parent, isMain, options) {
    if (request.startsWith("@/")) {
      const mapped = path.join(TMP_DIR, request.slice(2));
      return originalResolve.call(this, mapped, parent, isMain, options);
    }
    return originalResolve.call(this, request, parent, isMain, options);
  };

  const { ALL_PRACTICE_QUESTIONS, getTopicQuestionCounts } = require(
    path.join(TMP_DIR, "content/questions/index.js")
  );
  const { evaluatePracticeSubmission } = require(
    path.join(TMP_DIR, "lib/evaluator/index.js")
  );

  return {
    ALL_PRACTICE_QUESTIONS,
    getTopicQuestionCounts,
    evaluatePracticeSubmission,
  };
}

async function main() {
  try {
    const {
      ALL_PRACTICE_QUESTIONS,
      getTopicQuestionCounts,
      evaluatePracticeSubmission,
    } = compilePracticeToTemp();

    const counts = getTopicQuestionCounts();
    for (const topic of [
      "Python Intro",
      "Variables",
      "Data Types",
      "Input/Output",
      "Operators",
      "Conditions",
      "Loops",
      "Strings",
      "Lists",
    ]) {
      if (counts[topic] < 5) {
        throw new Error(`Topic ${topic} has only ${counts[topic]} questions (expected >= 5).`);
      }
    }

    for (const modId of [1, 2, 3, 4, 5, 6, 7, 8]) {
      const debugCount = ALL_PRACTICE_QUESTIONS.filter(
        (q) => q.moduleId === modId && q.questionType === "debug"
      ).length;
      if (debugCount < 5) {
        throw new Error(`Module ${modId} has only ${debugCount} debug questions (expected >= 5).`);
      }
    }

    const pyodide = await loadPyodide();

    await pyodide.runPythonAsync(`
import builtins, io, sys, traceback

def __eval_exec__(user_code, stdin_text):
    lines = stdin_text.splitlines() if stdin_text else []
    idx = 0
    out_buf = io.StringIO()
    err_buf = io.StringIO()

    def _input(prompt=""):
        nonlocal idx
        if prompt:
            out_buf.write(str(prompt))
        if idx >= len(lines):
            raise EOFError("No more input lines available.")
        val = lines[idx]
        idx += 1
        return val

    old_out, old_err, old_in = sys.stdout, sys.stderr, builtins.input
    sys.stdout = out_buf
    sys.stderr = err_buf
    builtins.input = _input

    ok = True
    try:
        exec(compile(user_code, "<main.py>", "exec"), {"__name__": "__main__"})
    except Exception:
        ok = False
        err_buf.write(traceback.format_exc())
    finally:
        sys.stdout = old_out
        sys.stderr = old_err
        builtins.input = old_in

    return ok, out_buf.getvalue(), err_buf.getvalue()
`);

    const evalExec = pyodide.globals.get("__eval_exec__");

    // Adapter implementing the same .run(code, { stdin, timeoutMs }) interface used by PyodideWorkerClient
    const nodePyodideClient = {
      async run(code, options = {}) {
        const start = performance.now();
        const pyRes = evalExec(code, options.stdin ?? "");
        const [ok, stdout, stderr] = pyRes.toJs();
        pyRes.destroy?.();
        return {
          ok: Boolean(ok),
          stdout: String(stdout),
          stderr: String(stderr),
          timedOut: false,
          stopped: false,
          durationMs: Math.round(performance.now() - start),
          status: ok ? "finished" : "error",
        };
      },
    };

    let failures = 0;

    for (const question of ALL_PRACTICE_QUESTIONS) {
      // 1. Reference solution MUST pass all tests
      const passEval = await evaluatePracticeSubmission({
        client: nodePyodideClient,
        question,
        code: question.solutionCode,
      });

      if (!passEval.allPassed) {
        console.error(
          `[FAIL] ${question.slug}: reference solution failed (${passEval.passedCount}/${passEval.totalCount})`
        );
        failures++;
        continue;
      }

      // 2. Empty code MUST fail
      const emptyEval = await evaluatePracticeSubmission({
        client: nodePyodideClient,
        question,
        code: "   \n  ",
      });
      if (emptyEval.allPassed || emptyEval.passedCount !== 0) {
        console.error(`[FAIL] ${question.slug}: empty submission was NOT rejected!`);
        failures++;
      }

      // 3. Wrong code MUST fail
      const wrongEval = await evaluatePracticeSubmission({
        client: nodePyodideClient,
        question,
        code: 'print("DEFINITELY_WRONG_12345")',
      });
      if (wrongEval.allPassed) {
        console.error(`[FAIL] ${question.slug}: wrong code passed!`);
        failures++;
      }

      // 4. Hardcoded Sample Test 1 output MUST fail (caught by hidden/other tests)
      const hardcodedLines = question.testCases[0].expectedOutput
        .split("\n")
        .map((line) => `print(${JSON.stringify(line)})`)
        .join("\n");

      const hardcodedEval = await evaluatePracticeSubmission({
        client: nodePyodideClient,
        question,
        code: hardcodedLines,
      });

      if (hardcodedEval.allPassed) {
        console.error(
          `[FAIL] ${question.slug}: hardcoded output for Test 1 passed all tests!`
        );
        failures++;
      }

      // 5. For Debug questions, buggy starterCode MUST fail
      if (question.questionType === "debug") {
        const starterEval = await evaluatePracticeSubmission({
          client: nodePyodideClient,
          question,
          code: question.starterCode,
        });
        if (starterEval.allPassed) {
          console.error(
            `[FAIL] ${question.slug}: buggy starterCode unexpectedly passed all tests!`
          );
          failures++;
        }
      }

      console.log(
        `[PASS] ${question.topic} | ${question.difficulty} | ${question.slug} (${passEval.totalCount} tests, rejected empty/wrong/hardcoded)`
      );
    }

    evalExec.destroy?.();

    if (failures > 0) {
      console.error(`\nPractice verification failed with ${failures} error(s).`);
      process.exitCode = 1;
    } else {
      console.log(
        `\nVerified all ${ALL_PRACTICE_QUESTIONS.length} practice questions: reference solutions passed, and empty/wrong/hardcoded solutions all failed!`
      );
    }
  } finally {
    fs.rmSync(TMP_DIR, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
