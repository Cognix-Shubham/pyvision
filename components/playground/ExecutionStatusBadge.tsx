"use client";

import { AlertTriangle, CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import type { RunnerStatus } from "@/lib/pyodide";

export interface ExecutionStatusBadgeProps {
  status: RunnerStatus;
  durationMs?: number | null;
}

const STATUS_META: Record<
  RunnerStatus,
  { label: string; variant: BadgeVariant; spin?: boolean }
> = {
  loading: { label: "Loading Python...", variant: "secondary", spin: true },
  ready: { label: "Ready", variant: "success" },
  running: { label: "Running...", variant: "primary", spin: true },
  finished: { label: "Finished", variant: "success" },
  error: { label: "Error", variant: "error" },
  timed_out: { label: "Timed Out", variant: "warning" },
  init_error: { label: "Load Failed", variant: "error" },
};

export function ExecutionStatusBadge({
  status,
  durationMs,
}: ExecutionStatusBadgeProps) {
  const meta = STATUS_META[status];

  const renderIcon = () => {
    if (meta.spin) {
      return <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />;
    }
    if (status === "ready" || status === "finished") {
      return <CheckCircle2 className="h-3 w-3" aria-hidden="true" />;
    }
    if (status === "timed_out") {
      return <Clock className="h-3 w-3" aria-hidden="true" />;
    }
    if (status === "init_error") {
      return <AlertTriangle className="h-3 w-3" aria-hidden="true" />;
    }
    return <XCircle className="h-3 w-3" aria-hidden="true" />;
  };

  return (
    <Badge variant={meta.variant} aria-live="polite">
      {renderIcon()}
      <span>{meta.label}</span>
      {status === "finished" && typeof durationMs === "number" ? (
        <span className="ml-0.5 opacity-80">({durationMs}ms)</span>
      ) : null}
    </Badge>
  );
}
