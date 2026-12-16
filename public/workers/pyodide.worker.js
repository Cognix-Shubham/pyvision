/**
 * Pyodide Web Worker for PyVision.
 * Runs Python code off the main UI thread so infinite loops can be terminated
 * cleanly with worker.terminate().
 */

const PYODIDE_INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/";
const MAX_OUTPUT_CHARS = 50000;

let pyodide = null;
let initPromise = null;

async function ensurePyodideLoaded() {
  if (pyodide) return pyodide;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      importScripts(`${PYODIDE_INDEX_URL}pyodide.js`);
      if (typeof loadPyodide !== "function") {
        throw new Error("loadPyodide was not found after loading pyodide.js.");
      }

      const instance = await loadPyodide({
        indexURL: PYODIDE_INDEX_URL,
      });

      // Bootstrap an isolated execution helper inside Python so tracebacks
      // hide Pyodide wrapper frames and input() reads cleanly from pre-filled stdin.
      await instance.runPythonAsync(`
import builtins
import io
import sys
import traceback

def __pyvision_exec__(user_code, stdin_text, on_stdout, on_stderr):
    lines = stdin_text.splitlines() if stdin_text else []
    line_index = 0

    class _StreamWriter(io.TextIOBase):
        def __init__(self, emit_fn):
            self._emit = emit_fn

        def write(self, s):
            if s:
                self._emit(str(s))
            return len(s)

        def flush(self):
            pass

    def _custom_input(prompt=""):
        nonlocal line_index
        if prompt:
            sys.stdout.write(str(prompt))
            sys.stdout.flush()
        if line_index >= len(lines):
            raise EOFError(
                "No more input lines available. Enter one line per input() call in the Program Input box before clicking Run."
            )
        value = lines[line_index]
        line_index += 1
        return value

    old_stdout = sys.stdout
    old_stderr = sys.stderr
    old_input = builtins.input

    sys.stdout = _StreamWriter(on_stdout)
    sys.stderr = _StreamWriter(on_stderr)
    builtins.input = _custom_input

    exec_globals = {"__name__": "__main__"}

    try:
        compiled = compile(user_code, "<main.py>", "exec")
        exec(compiled, exec_globals)
        return True
    except SyntaxError as exc:
        sys.stderr.write("".join(traceback.format_exception_only(SyntaxError, exc)))
        return False
    except Exception:
        tb = traceback.extract_tb(sys.exc_info()[2])
        # Drop our own __pyvision_exec__ frame so learners see only their code's frames.
        filtered = [frame for frame in tb if frame.filename == "<main.py>" or frame.name != "__pyvision_exec__"]
        exc_type, exc_value, _ = sys.exc_info()
        lines_out = ["Traceback (most recent call last):\\n"]
        lines_out.extend(traceback.format_list(filtered))
        lines_out.extend(traceback.format_exception_only(exc_type, exc_value))
        sys.stderr.write("".join(lines_out))
        return False
    finally:
        sys.stdout = old_stdout
        sys.stderr = old_stderr
        builtins.input = old_input
`);

      pyodide = instance;
      self.postMessage({ type: "ready" });
      return pyodide;
    } catch (error) {
      initPromise = null;
      const message =
        error instanceof Error
          ? error.message
          : "Failed to initialize Python runtime.";
      self.postMessage({
        type: "init-error",
        error: message,
      });
      throw error;
    }
  })();

  return initPromise;
}

self.onmessage = async (event) => {
  const payload = event.data;
  if (!payload || typeof payload !== "object") return;

  if (payload.type === "init") {
    try {
      await ensurePyodideLoaded();
    } catch {
      // Error already posted as init-error
    }
    return;
  }

  if (payload.type === "run") {
    const { runId, code, stdin = "" } = payload;

    let instance;
    try {
      instance = await ensurePyodideLoaded();
    } catch (error) {
      self.postMessage({
        type: "run-complete",
        runId,
        ok: false,
        stdout: "",
        stderr:
          error instanceof Error
            ? error.message
            : "Python runtime failed to load.",
      });
      return;
    }

    let stdoutBuffer = "";
    let stderrBuffer = "";
    let stdoutTruncated = false;

    const handleStdout = (chunk) => {
      if (stdoutTruncated) return;
      if (stdoutBuffer.length + chunk.length > MAX_OUTPUT_CHARS) {
        const remaining = Math.max(0, MAX_OUTPUT_CHARS - stdoutBuffer.length);
        const slice = chunk.slice(0, remaining);
        const notice = "\n... [Output truncated at 50,000 characters]";
        stdoutBuffer += slice + notice;
        stdoutTruncated = true;
        self.postMessage({
          type: "stdout",
          runId,
          chunk: slice + notice,
        });
        return;
      }
      stdoutBuffer += chunk;
      self.postMessage({
        type: "stdout",
        runId,
        chunk,
      });
    };

    const handleStderr = (chunk) => {
      if (stderrBuffer.length > MAX_OUTPUT_CHARS) return;
      stderrBuffer += chunk;
      self.postMessage({
        type: "stderr",
        runId,
        chunk,
      });
    };

    try {
      const execFn = instance.globals.get("__pyvision_exec__");
      const ok = Boolean(execFn(code, stdin, handleStdout, handleStderr));
      execFn.destroy?.();

      self.postMessage({
        type: "run-complete",
        runId,
        ok,
        stdout: stdoutBuffer,
        stderr: stderrBuffer,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error ?? "Execution failed");
      stderrBuffer += message;
      self.postMessage({
        type: "run-complete",
        runId,
        ok: false,
        stdout: stdoutBuffer,
        stderr: stderrBuffer,
      });
    }
  }
};
