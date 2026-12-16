"use client";

import type { PythonExecutionResult, RunCodeOptions } from "./types";

export const DEFAULT_PYTHON_TIMEOUT_MS = 10000;
const WORKER_SCRIPT_URL = "/workers/pyodide.worker.js";

interface ActiveRun {
  runId: number;
  startedAt: number;
  stdout: string;
  stderr: string;
  timeoutHandle: ReturnType<typeof setTimeout> | null;
  resolve: (result: PythonExecutionResult) => void;
}

export interface PyodideWorkerCallbacks {
  onRuntimeStateChange?: (state: "loading" | "ready" | "init_error", errorMessage?: string) => void;
  onStdoutChunk?: (chunk: string) => void;
  onStderrChunk?: (chunk: string) => void;
}

/**
 * Manages a Pyodide Web Worker instance with hard timeouts and clean termination.
 * Designed to be reused by usePythonRunner() and future practice evaluators.
 */
export class PyodideWorkerClient {
  private worker: Worker | null = null;
  private readyPromise: Promise<void> | null = null;
  private resolveReady: (() => void) | null = null;
  private rejectReady: ((err: Error) => void) | null = null;
  private isReady = false;
  private initError: string | null = null;
  private activeRun: ActiveRun | null = null;
  private nextRunId = 1;
  private callbacks: PyodideWorkerCallbacks;

  constructor(callbacks: PyodideWorkerCallbacks = {}) {
    this.callbacks = callbacks;
  }

  public setCallbacks(callbacks: PyodideWorkerCallbacks) {
    this.callbacks = callbacks;
  }

  public getIsReady(): boolean {
    return this.isReady;
  }

  public getInitError(): string | null {
    return this.initError;
  }

  public init(): Promise<void> {
    if (typeof window === "undefined") {
      return Promise.reject(new Error("Pyodide can only run in the browser."));
    }

    if (this.isReady && this.worker) {
      return Promise.resolve();
    }

    if (this.readyPromise && !this.initError) {
      return this.readyPromise;
    }

    this.spawnWorker();
    return this.readyPromise!;
  }

  private spawnWorker() {
    this.disposeWorkerOnly();
    this.isReady = false;
    this.initError = null;
    this.callbacks.onRuntimeStateChange?.("loading");

    const worker = new Worker(WORKER_SCRIPT_URL);
    this.worker = worker;

    this.readyPromise = new Promise<void>((resolve, reject) => {
      this.resolveReady = resolve;
      this.rejectReady = reject;
    });

    worker.onmessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== "object") return;

      if (data.type === "ready") {
        this.isReady = true;
        this.initError = null;
        this.callbacks.onRuntimeStateChange?.("ready");
        this.resolveReady?.();
        return;
      }

      if (data.type === "init-error") {
        const message =
          typeof data.error === "string" && data.error.trim().length > 0
            ? data.error
            : "Failed to load Pyodide in the browser.";
        this.isReady = false;
        this.initError = message;
        this.callbacks.onRuntimeStateChange?.("init_error", message);
        this.rejectReady?.(new Error(message));
        return;
      }

      if (!this.activeRun || data.runId !== this.activeRun.runId) {
        return;
      }

      if (data.type === "stdout" && typeof data.chunk === "string") {
        this.activeRun.stdout += data.chunk;
        this.callbacks.onStdoutChunk?.(data.chunk);
        return;
      }

      if (data.type === "stderr" && typeof data.chunk === "string") {
        this.activeRun.stderr += data.chunk;
        this.callbacks.onStderrChunk?.(data.chunk);
        return;
      }

      if (data.type === "run-complete") {
        const current = this.activeRun;
        this.activeRun = null;
        if (current.timeoutHandle) {
          clearTimeout(current.timeoutHandle);
        }
        const durationMs = Math.round(performance.now() - current.startedAt);
        const ok = Boolean(data.ok);
        const stdout =
          typeof data.stdout === "string" ? data.stdout : current.stdout;
        const stderr =
          typeof data.stderr === "string" ? data.stderr : current.stderr;

        current.resolve({
          ok,
          stdout,
          stderr,
          timedOut: false,
          stopped: false,
          durationMs,
          status: ok ? "finished" : "error",
        });
      }
    };

    worker.onerror = (event: ErrorEvent) => {
      const message =
        event.message || "Python Web Worker crashed unexpectedly.";
      if (this.activeRun) {
        const current = this.activeRun;
        this.activeRun = null;
        if (current.timeoutHandle) {
          clearTimeout(current.timeoutHandle);
        }
        current.resolve({
          ok: false,
          stdout: current.stdout,
          stderr: current.stderr
            ? `${current.stderr}\n${message}`
            : message,
          timedOut: false,
          stopped: false,
          durationMs: Math.round(performance.now() - current.startedAt),
          status: "error",
        });
      } else if (!this.isReady) {
        this.initError = message;
        this.callbacks.onRuntimeStateChange?.("init_error", message);
        this.rejectReady?.(new Error(message));
      }
    };

    worker.postMessage({ type: "init" });
  }

  public async run(
    code: string,
    options: RunCodeOptions = {}
  ): Promise<PythonExecutionResult> {
    const timeoutMs = options.timeoutMs ?? DEFAULT_PYTHON_TIMEOUT_MS;
    const stdin = options.stdin ?? "";

    // Ensure only one run executes at a time on this client.
    if (this.activeRun) {
      this.stopAndRestart("Previous run was interrupted by a new run.");
    }

    try {
      await this.init();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Python runtime failed to initialize.";
      return {
        ok: false,
        stdout: "",
        stderr: message,
        timedOut: false,
        stopped: false,
        durationMs: 0,
        status: "init_error",
      };
    }

    if (!this.worker) {
      return {
        ok: false,
        stdout: "",
        stderr: "Python worker is unavailable.",
        timedOut: false,
        stopped: false,
        durationMs: 0,
        status: "init_error",
      };
    }

    const runId = this.nextRunId++;
    const startedAt = performance.now();

    return new Promise<PythonExecutionResult>((resolve) => {
      const timeoutHandle = setTimeout(() => {
        if (!this.activeRun || this.activeRun.runId !== runId) return;
        const current = this.activeRun;
        this.activeRun = null;

        const seconds = (timeoutMs / 1000).toFixed(timeoutMs % 1000 === 0 ? 0 : 1);
        const timeoutMsg = `Execution timed out after ${seconds}s. Your code may contain an infinite loop (for example: while True: pass) or take too long to finish.`;

        // Hard-terminate the worker so blocked Python cannot freeze the browser,
        // then immediately spin up a fresh worker for the next run.
        this.spawnWorker();

        current.resolve({
          ok: false,
          stdout: current.stdout,
          stderr: current.stderr
            ? `${current.stderr}\n${timeoutMsg}`
            : timeoutMsg,
          timedOut: true,
          stopped: false,
          durationMs: Math.round(performance.now() - current.startedAt),
          status: "timed_out",
        });
      }, timeoutMs);

      this.activeRun = {
        runId,
        startedAt,
        stdout: "",
        stderr: "",
        timeoutHandle,
        resolve,
      };

      this.worker!.postMessage({
        type: "run",
        runId,
        code,
        stdin,
      });
    });
  }

  public stopAndRestart(reason = "Execution stopped by user.") {
    if (this.activeRun) {
      const current = this.activeRun;
      this.activeRun = null;
      if (current.timeoutHandle) {
        clearTimeout(current.timeoutHandle);
      }
      current.resolve({
        ok: false,
        stdout: current.stdout,
        stderr: current.stderr ? `${current.stderr}\n${reason}` : reason,
        timedOut: false,
        stopped: true,
        durationMs: Math.round(performance.now() - current.startedAt),
        status: "ready",
      });
    }
    this.spawnWorker();
  }

  public retryInit(): Promise<void> {
    this.spawnWorker();
    return this.readyPromise!;
  }

  private disposeWorkerOnly() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }

  public dispose() {
    if (this.activeRun) {
      const current = this.activeRun;
      this.activeRun = null;
      if (current.timeoutHandle) {
        clearTimeout(current.timeoutHandle);
      }
      current.resolve({
        ok: false,
        stdout: current.stdout,
        stderr: "Runner disposed.",
        timedOut: false,
        stopped: true,
        durationMs: Math.round(performance.now() - current.startedAt),
        status: "ready",
      });
    }
    this.disposeWorkerOnly();
    this.isReady = false;
    this.readyPromise = null;
  }
}
