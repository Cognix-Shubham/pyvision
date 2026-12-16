export type AiAssistMode = "progressive_hint" | "explain_error";

export type AiHintLevel = 1 | 2 | 3 | 4;

export type AiProvider = "gemini" | "openai";

export interface AiAssistantRequest {
  mode: AiAssistMode;
  code: string;
  errorMessage?: string;
  contextTitle?: string;
  hintLevel?: AiHintLevel;
}

export interface AiAssistantStatusResponse {
  configured: boolean;
  provider: AiProvider | null;
  modes: AiAssistMode[];
  message: string;
}

export interface AiAssistantResultResponse {
  configured: boolean;
  status: "not_configured" | "ready" | "error";
  provider: AiProvider | null;
  mode: AiAssistMode;
  hintLevel?: AiHintLevel;
  message: string;
  guidance?: string;
}
