"use client";

import * as React from "react";
import {
  DEFAULT_PYTHON_TIMEOUT_MS,
  PyodideWorkerClient,
} from "./client";
import type {
  PythonExecutionResult,
  RunCodeOptions,
  RunnerStatus,
  UsePythonRunnerOptions,
} from "./types";

export interface UsePythonRunnerReturn {
  status: RunnerStatus;
  isRuntimeReady: boolean;
  isRunning: boolean;
  stdout: string;
  stderr: string;
  initError: string | null;
  durationMs: number | null;
  runCode: (code: string, options?: RunCodeOptions) => Promise<PythonExecutionResult>;
  stop: () => void;
  clearOutput: () => void;
  retryInit: () => void;
}

/**
 * Reusable React hook for running Python code inside a Pyodide Web Worker
 * with timeout protection, live stdout streaming, and clean worker restarts.
 */
export function usePythonRunner(
  options: UsePythonRunnerOptions = {}
): UsePythonRunnerReturn {
  const { timeoutMs = DEFAULT_PYTHON_TIMEOUT_MS, autoInit = true } = options;

  const [status, setStatus] = React.useState<RunnerStatus>("loading");
  const [isRuntimeReady, setIsRuntimeReady] = React.useState(false);
  const [stdout, setStdout] = React.useState("");
  const [stderr, setStderr] = React.useState("");
  const [initError, setInitError] = React.useState<string | null>(null);
  const [durationMs, setDurationMs] = React.useState<number | null>(null);

  const clientRef = React.useRef<PyodideWorkerClient | null>(null);
  const statusRef = React.useRef<RunnerStatus>("loading");

  React.useEffect(() => {
    statusRef.current = status;
  }, [status]);

  React.useEffect(() => {
    const client = new PyodideWorkerClient({
      onRuntimeStateChange: (runtimeState, errorMessage) => {
        if (runtimeState === "loading") {
          setIsRuntimeReady(false);
          setInitError(null);
          // Preserve "timed_out" or "error" outcome badges after a run completes
          // while the worker quietly restarts in the background.
          if (statusRef.current !== "timed_out" && statusRef.current !== "error") {
            setStatus("loading");
          }
        } else if (runtimeState === "ready") {
          setIsRuntimeReady(true);
          setInitError(null);
          if (
            statusRef.current === "loading" ||
            statusRef.current === "init_error"
          ) {
            setStatus("ready");
          }
        } else if (runtimeState === "init_error") {
          setIsRuntimeReady(false);
          setInitError(errorMessage ?? "Failed to initialize Python runtime.");
          setStatus("init_error");
        }
      },
      onStdoutChunk: (chunk) => {
        setStdout((prev) => prev + chunk);
      },
      onStderrChunk: (chunk) => {
        setStderr((prev) => prev + chunk);
      },
    });

    clientRef.current = client;

    if (autoInit) {
      client.init().catch(() => {
        // Error state already propagated through onRuntimeStateChange.
      });
    }

    return () => {
      client.dispose();
      clientRef.current = null;
    };
  }, [autoInit]);

  const runCode = React.useCallback(
    async (
      code: string,
      runOptions: RunCodeOptions = {}
    ): Promise<PythonExecutionResult> => {
      const client = clientRef.current;
      if (!client) {
        return {
          ok: false,
          stdout: "",
          stderr: "Python runner is not mounted.",
          timedOut: false,
          stopped: false,
          durationMs: 0,
          status: "init_error",
        };
      }

      setStdout("");
      setStderr("");
      setDurationMs(null);
      setStatus("running");

      const result = await client.run(code, {
        stdin: runOptions.stdin,
        timeoutMs: runOptions.timeoutMs ?? timeoutMs,
      });

      setStdout(result.stdout);
      setStderr(result.stderr);
      setDurationMs(result.durationMs);
      if (!result.stopped) {
        setStatus(result.status);
      }

      return result;
    },
    [timeoutMs]
  );

  const stop = React.useCallback(() => {
    const client = clientRef.current;
    if (!client) return;
    setStatus("loading");
    setIsRuntimeReady(false);
    client.stopAndRestart("Execution stopped by user. Restarting Python worker...");
  }, []);

  const clearOutput = React.useCallback(() => {
    setStdout("");
    setStderr("");
    setDurationMs(null);
    if (isRuntimeReady) {
      setStatus("ready");
    } else if (initError) {
      setStatus("init_error");
    } else {
      setStatus("loading");
    }
  }, [initError, isRuntimeReady]);

  const retryInit = React.useCallback(() => {
    const client = clientRef.current;
    if (!client) return;
    setInitError(null);
    setStderr("");
    setStatus("loading");
    client.retryInit().catch(() => {
      // Handled via callback
    });
  }, []);

  return {
    status,
    isRuntimeReady,
    isRunning: status === "running",
    stdout,
    stderr,
    initError,
    durationMs,
    runCode,
    stop,
    clearOutput,
    retryInit,
  };
}
