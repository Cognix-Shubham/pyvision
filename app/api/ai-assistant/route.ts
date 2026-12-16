import { NextResponse } from "next/server";
import {
  callConfiguredAiProvider,
  getAiServerConfig,
} from "@/lib/ai/server";
import type {
  AiAssistMode,
  AiAssistantRequest,
  AiAssistantResultResponse,
  AiAssistantStatusResponse,
  AiHintLevel,
} from "@/lib/ai/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = getAiServerConfig();

  const body: AiAssistantStatusResponse = {
    configured: config.configured,
    provider: config.provider,
    modes: ["progressive_hint", "explain_error"],
    message: config.configured
      ? `AI assistant configured (${config.provider}).`
      : "AI assistant not configured. Add GEMINI_API_KEY or OPENAI_API_KEY on the server to enable progressive hints and error explanations.",
  };

  return NextResponse.json(body);
}

export async function POST(request: Request) {
  const config = getAiServerConfig();

  let payload: Partial<AiAssistantRequest>;
  try {
    payload = (await request.json()) as Partial<AiAssistantRequest>;
  } catch {
    return NextResponse.json<AiAssistantResultResponse>(
      {
        configured: config.configured,
        status: "error",
        provider: config.provider,
        mode: "progressive_hint",
        message: "Invalid JSON request body.",
      },
      { status: 400 }
    );
  }

  const mode: AiAssistMode =
    payload.mode === "explain_error" ? "explain_error" : "progressive_hint";
  const hintLevel: AiHintLevel =
    payload.hintLevel === 1 ||
    payload.hintLevel === 2 ||
    payload.hintLevel === 3 ||
    payload.hintLevel === 4
      ? payload.hintLevel
      : 1;
  const code = typeof payload.code === "string" ? payload.code : "";

  if (!config.configured) {
    return NextResponse.json<AiAssistantResultResponse>(
      {
        configured: false,
        status: "not_configured",
        provider: null,
        mode,
        hintLevel,
        message:
          "AI assistant not configured. Set GEMINI_API_KEY or OPENAI_API_KEY in server environment variables to enable progressive hints and error explanations.",
      },
      { status: 503 }
    );
  }

  if (!code.trim()) {
    return NextResponse.json<AiAssistantResultResponse>(
      {
        configured: true,
        status: "error",
        provider: config.provider,
        mode,
        hintLevel,
        message: "Write some Python code first so the assistant has context.",
      },
      { status: 400 }
    );
  }

  const result = await callConfiguredAiProvider(config, {
    mode,
    code,
    errorMessage:
      typeof payload.errorMessage === "string" ? payload.errorMessage : undefined,
    contextTitle:
      typeof payload.contextTitle === "string" ? payload.contextTitle : undefined,
    hintLevel,
  });

  if (!result.ok) {
    return NextResponse.json<AiAssistantResultResponse>(
      {
        configured: true,
        status: "error",
        provider: config.provider,
        mode,
        hintLevel,
        message: result.message,
      },
      { status: 502 }
    );
  }

  return NextResponse.json<AiAssistantResultResponse>({
    configured: true,
    status: "ready",
    provider: config.provider,
    mode,
    hintLevel,
    message: "Guidance generated.",
    guidance: result.guidance,
  });
}
