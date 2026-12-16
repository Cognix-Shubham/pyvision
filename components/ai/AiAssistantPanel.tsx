"use client";

import * as React from "react";
import { AlertCircle, Bot, Lightbulb, Loader2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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

export interface AiAssistantPanelProps {
  code: string;
  errorMessage?: string;
  contextTitle?: string;
}

const HINT_LEVEL_OPTIONS: Array<{ level: AiHintLevel; label: string }> = [
  { level: 1, label: "Level 1 · Clue" },
  { level: 2, label: "Level 2 · Direction" },
  { level: 3, label: "Level 3 · Guidance" },
  { level: 4, label: "Level 4 · Explanation" },
];

export function AiAssistantPanel({
  code,
  errorMessage = "",
  contextTitle,
}: AiAssistantPanelProps) {
  const [statusInfo, setStatusInfo] =
    React.useState<AiAssistantStatusResponse | null>(null);
  const [selectedLevel, setSelectedLevel] = React.useState<AiHintLevel>(1);
  const [loading, setLoading] = React.useState(false);
  const [responseState, setResponseState] =
    React.useState<AiAssistantResultResponse | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    fetch("/api/ai-assistant", { method: "GET" })
      .then((res) => res.json() as Promise<AiAssistantStatusResponse>)
      .then((data) => {
        if (!cancelled) {
          setStatusInfo(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatusInfo({
            configured: false,
            provider: null,
            modes: ["progressive_hint", "explain_error"],
            message: "AI assistant not configured.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleRequest = async (mode: AiAssistMode) => {
    if (!statusInfo?.configured || loading) return;
    setLoading(true);
    setResponseState(null);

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
      const json = (await res.json()) as AiAssistantResultResponse;
      setResponseState(json);
    } catch {
      setResponseState({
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
    <Card className="group/ai relative overflow-hidden border-border bg-card/80 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent-primary/55 hover:shadow-[0_14px_34px_-12px_rgba(139,92,246,0.32)]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent-primary/35 blur-2xl opacity-0 transition-opacity duration-300 group-hover/ai:opacity-70"
      />
      <CardHeader className="relative pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold">
            <Bot
              className="h-4 w-4 text-accent-primary transition-transform duration-300 group-hover/ai:scale-110 group-hover/ai:rotate-6"
              aria-hidden="true"
            />
            AI Study Assistant (Progressive Hints &amp; Error Help)
          </CardTitle>

          {statusInfo === null ? (
            <Badge variant="secondary">Checking server config...</Badge>
          ) : statusInfo.configured ? (
            <Badge variant="success">
              Connected ({statusInfo.provider})
            </Badge>
          ) : (
            <Badge variant="warning">AI Assistant Not Configured</Badge>
          )}
        </div>
        <CardDescription>
          Server-side API route architecture supporting 4-level progressive hints
          and traceback explanations (never exposes keys to the browser).
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3 text-xs">
        {statusInfo && !statusInfo.configured ? (
          <div className="flex items-start gap-2.5 rounded-xl border border-warning/35 bg-warning/10 p-3.5 text-text-secondary">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-warning"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-text-primary">
                AI assistant not configured
              </p>
              <p className="mt-1 leading-relaxed">
                No AI API key (`GEMINI_API_KEY` or `OPENAI_API_KEY`) is configured
                on the server, so AI replies are unavailable. PyVision never shows
                a fake chatbot—built-in curated hints, visualizers, and real
                Pyodide tracebacks remain fully functional.
              </p>
            </div>
          </div>
        ) : statusInfo?.configured ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="ai-hint-level"
                className="text-xs font-medium text-text-secondary"
              >
                Hint Level:
              </label>
              <select
                id="ai-hint-level"
                value={selectedLevel}
                onChange={(e) =>
                  setSelectedLevel(Number(e.target.value) as AiHintLevel)
                }
                className="h-8 rounded-lg border border-border-strong bg-background-secondary px-2.5 text-xs text-text-primary"
              >
                {HINT_LEVEL_OPTIONS.map((opt) => (
                  <option key={opt.level} value={opt.level}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => void handleRequest("progressive_hint")}
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                Get Hint
              </Button>

              {errorMessage.trim() ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void handleRequest("explain_error")}
                  disabled={loading}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Explain Current Error
                </Button>
              ) : null}
            </div>

            {responseState ? (
              <div
                className={
                  responseState.status === "ready"
                    ? "rounded-xl border border-accent-primary/35 bg-accent-primary/10 p-3.5 text-text-primary"
                    : "rounded-xl border border-error/35 bg-error/10 p-3.5 text-error"
                }
              >
                <p className="whitespace-pre-line leading-relaxed">
                  {responseState.guidance ?? responseState.message}
                </p>
              </div>
            ) : null}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
