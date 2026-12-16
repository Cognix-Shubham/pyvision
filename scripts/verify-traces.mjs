import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";
import { loadPyodide } from "pyodide";

const ROOT = process.cwd();
const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "pyvision-verify-"));

function compileLessonsToTemp() {
  const tsconfigPath = path.join(ROOT, "tsconfig.json");
  const rawConfig = ts.readConfigFile(tsconfigPath, ts.sys.readFile);
  if (rawConfig.error) {
    throw new Error(ts.flattenDiagnosticMessageText(rawConfig.error.messageText, "\n"));
  }

  const entryFiles = [
    path.join(ROOT, "content/curriculum/index.ts"),
    path.join(ROOT, "content/lessons/index.ts"),
    path.join(ROOT, "lib/visualizers/types.ts"),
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
  const { ALL_LESSONS } = require(path.join(TMP_DIR, "content/lessons/index.js"));
  const { PYTHON_CURRICULUM_MODULES } = require(
    path.join(TMP_DIR, "content/curriculum/index.js")
  );
  return { ALL_LESSONS, PYTHON_CURRICULUM_MODULES };
}

async function main() {
  try {
    const { ALL_LESSONS, PYTHON_CURRICULUM_MODULES } = compileLessonsToTemp();

    const expectedSlugs = PYTHON_CURRICULUM_MODULES.filter(
      (m) => m.status === "available"
    ).flatMap((m) => m.lessons.map((l) => l.slug));

    if (ALL_LESSONS.length !== expectedSlugs.length) {
      throw new Error(
        `Lesson count mismatch: expected ${expectedSlugs.length} across Modules 1-6, found ${ALL_LESSONS.length}`
      );
    }

    const pyodide = await loadPyodide();

    await pyodide.runPythonAsync(`
import builtins, io, sys, traceback

def __verify_exec__(user_code, stdin_text):
    lines = stdin_text.splitlines() if stdin_text else []
    idx = 0
    out_buf = io.StringIO()
    err_buf = io.StringIO()

    def _input(prompt=""):
        nonlocal idx
        if prompt:
            out_buf.write(str(prompt))
        if idx >= len(lines):
            raise EOFError("Missing traceStdin line")
        val = lines[idx]
        idx += 1
        return val

    old_out, old_err, old_in = sys.stdout, sys.stderr, builtins.input
    sys.stdout = out_buf
    sys.stderr = err_buf
    builtins.input = _input

    ok = True
    try:
        exec(compile(user_code, "<lesson.py>", "exec"), {"__name__": "__main__"})
    except Exception:
        ok = False
        err_buf.write(traceback.format_exc())
    finally:
        sys.stdout = old_out
        sys.stderr = old_err
        builtins.input = old_in

    return ok, out_buf.getvalue(), err_buf.getvalue()
`);

    const verifyExec = pyodide.globals.get("__verify_exec__");
    let failures = 0;

    for (const slug of expectedSlugs) {
      const lesson = ALL_LESSONS.find((l) => l.slug === slug);
      if (!lesson) {
        console.error(`[FAIL] Missing lesson content for curriculum slug: ${slug}`);
        failures++;
        continue;
      }

      const codeLines = lesson.codeExample.code.split("\n");
      if (
        codeLines.length !== lesson.executionTrace.codeLines.length ||
        codeLines.some((line, i) => line !== lesson.executionTrace.codeLines[i])
      ) {
        console.error(`[FAIL] ${slug}: codeExample.code does not match executionTrace.codeLines`);
        failures++;
        continue;
      }

      for (const step of lesson.executionTrace.steps) {
        if (
          step.line < 1 ||
          step.line > lesson.executionTrace.codeLines.length ||
          step.code !== lesson.executionTrace.codeLines[step.line - 1]
        ) {
          console.error(`[FAIL] ${slug}: invalid step line/code at line ${step.line}`);
          failures++;
        }
      }

      const finalStep =
        lesson.executionTrace.steps[lesson.executionTrace.steps.length - 1];
      const pyRes = verifyExec(lesson.codeExample.code, lesson.traceStdin ?? "");
      const [ok, rawStdout, rawStderr] = pyRes.toJs();
      pyRes.destroy?.();

      const actualStdout = String(rawStdout).replace(/\r?\n$/, "");
      const expectedOutput = String(finalStep.output);

      if (finalStep.status === "error") {
        if (ok) {
          console.error(
            `[FAIL] ${slug}: trace expects an error step, but Pyodide succeeded.`
          );
          failures++;
        } else {
          console.log(`[PASS] ${lesson.lessonNumber} ${slug} (verified error trace)`);
        }
      } else {
        if (!ok) {
          console.error(
            `[FAIL] ${slug}: Pyodide raised an unexpected error:\n${rawStderr}`
          );
          failures++;
        } else if (actualStdout !== expectedOutput) {
          console.error(
            `[FAIL] ${slug}: output mismatch!\n  Expected: ${JSON.stringify(expectedOutput)}\n  Pyodide:  ${JSON.stringify(actualStdout)}`
          );
          failures++;
        } else {
          console.log(`[PASS] ${lesson.lessonNumber} ${slug}`);
        }
      }
    }

    verifyExec.destroy?.();

    if (failures > 0) {
      console.error(`\nTrace verification failed with ${failures} error(s).`);
      process.exitCode = 1;
    } else {
      console.log(
        `\nAll ${ALL_LESSONS.length} curated lesson traces matched real Pyodide output!`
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
