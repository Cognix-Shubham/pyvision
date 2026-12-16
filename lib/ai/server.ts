import type { AiAssistantRequest, AiHintLevel, AiProvider } from "./types";

export interface AiServerConfig {
  configured: boolean;
  provider: AiProvider | null;
  apiKey: string | null;
}

const PLACEHOLDER_TOKENS = [
  "your-gemini-api-key",
  "your-openai-api-key",
  "your-api-key",
];

function cleanServerKey(raw?: string): string | null {
  const val = raw?.trim();
  if (!val) return null;
  if (PLACEHOLDER_TOKENS.some((token) => val.includes(token))) {
    return null;
  }
  return val;
}

/**
 * Reads AI API credentials strictly from server-only environment variables.
 * Never reads or exposes NEXT_PUBLIC_ keys.
 */
export function getAiServerConfig(): AiServerConfig {
  const geminiKey = cleanServerKey(process.env.GEMINI_API_KEY);
  if (geminiKey) {
    return { configured: true, provider: "gemini", apiKey: geminiKey };
  }

  const openaiKey = cleanServerKey(
    process.env.OPENAI_API_KEY ?? process.env.PYVISION_AI_API_KEY
  );
  if (openaiKey) {
    return { configured: true, provider: "openai", apiKey: openaiKey };
  }

  return { configured: false, provider: null, apiKey: null };
}

const HINT_DIRECTIVES: Record<AiHintLevel, string> = {
  1: "Give ONLY a Level 1 conceptual clue in 2–3 short sentences. Do NOT write Python solution code.",
  2: "Give ONLY a Level 2 logical direction (which Python construct or step order to use). Do NOT dump the full solution.",
  3: "Give ONLY Level 3 specific guidance pointing to the exact line or condition to adjust, without writing the entire finished script.",
  4: "Give a Level 4 complete walkthrough explaining why each step works for an absolute beginner.",
};

export function buildBeginnerAiPrompts(req: AiAssistantRequest): {
  systemPrompt: string;
  userPrompt: string;
} {
  const systemPrompt =
    "You are a patient Python tutor for absolute beginners on PyVision. Always explain in very simple, encouraging English. Never skip straight to full code dumps unless Level 4 is requested.";

  const contextLine = req.contextTitle
    ? `Context/Topic: ${req.contextTitle}\n`
    : "";

  if (req.mode === "explain_error") {
    return {
      systemPrompt,
      userPrompt: `${contextLine}Explain this Python error/traceback to a beginner, identify what went wrong, and explain how to fix it conceptually.\n\nCode:\n\`\`\`python\n${req.code.slice(0, 4000)}\n\`\`\`\n\nError Output:\n\`\`\`\n${(req.errorMessage || "No traceback provided").slice(0, 2000)}\n\`\`\``,
    };
  }

  const level: AiHintLevel = req.hintLevel ?? 1;
  return {
    systemPrompt,
    userPrompt: `${contextLine}${HINT_DIRECTIVES[level]}\n\nStudent's current code:\n\`\`\`python\n${req.code.slice(0, 4000)}\n\`\`\``,
  };
}

export async function callConfiguredAiProvider(
  config: AiServerConfig,
  req: AiAssistantRequest
): Promise<{ ok: true; guidance: string } | { ok: false; message: string }> {
  if (!config.configured || !config.apiKey || !config.provider) {
    return { ok: false, message: "AI assistant not configured." };
  }

  const { systemPrompt, userPrompt } = buildBeginnerAiPrompts(req);

  try {
    if (config.provider === "gemini") {
      const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent?key=${encodeURIComponent(config.apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(15000),
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: userPrompt }] }],
            generationConfig: { temperature: 0.3, maxOutputTokens: 500 },
          }),
        }
      );

      if (!response.ok) {
        return {
          ok: false,
          message: `AI provider returned HTTP ${response.status}. Check your server API key and quota.`,
        };
      }

      const json = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const text =
        json.candidates?.[0]?.content?.parts
          ?.map((p) => p.text ?? "")
          .join("")
          .trim() ?? "";

      if (!text) {
        return { ok: false, message: "AI provider returned an empty response." };
      }

      return { ok: true, guidance: text };
    }

    const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 500,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: `AI provider returned HTTP ${response.status}. Check your server API key and quota.`,
      };
    }

    const json = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = json.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) {
      return { ok: false, message: "AI provider returned an empty response." };
    }

    return { ok: true, guidance: text };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error
          ? `AI request failed: ${err.message}`
          : "AI request failed.",
    };
  }
}
