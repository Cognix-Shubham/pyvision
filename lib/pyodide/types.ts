export type RunnerStatus =
  | "loading"
  | "ready"
  | "running"
  | "finished"
  | "error"
  | "timed_out"
  | "init_error";

export interface RunCodeOptions {
  stdin?: string;
  timeoutMs?: number;
}

export interface PythonExecutionResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  timedOut: boolean;
  stopped: boolean;
  durationMs: number;
  status: Exclude<RunnerStatus, "loading" | "running">;
}

export interface UsePythonRunnerOptions {
  timeoutMs?: number;
  autoInit?: boolean;
}
