// lib/llm/router.ts
import { APICallError, RetryError, type ModelMessage } from "ai";
import { callGeminiWithMessages } from "./gemini";
import { callGroqWithMessages } from "./groq";

// Rate limited (429) or Google overloaded / briefly down (5xx): worth trying Groq.
const FALLBACK_STATUSES = new Set([429, 500, 502, 503, 504]);

function shouldFallBack(err: unknown): boolean {
  // The AI SDK wraps errors in a RetryError after retrying; look at the last real error.
  if (RetryError.isInstance(err)) {
    return shouldFallBack(err.lastError);
  }
  if (APICallError.isInstance(err)) {
    const body = err.responseBody ?? "";
    return (
      (err.statusCode !== undefined && FALLBACK_STATUSES.has(err.statusCode)) ||
      body.includes("RESOURCE_EXHAUSTED") ||
      body.includes("UNAVAILABLE")
    );
  }
  if (typeof err !== "object" || err === null) {
    return false;
  }
  const rec = err as Record<string, unknown>;
  const response =
    typeof rec.response === "object" && rec.response !== null
      ? (rec.response as Record<string, unknown>)
      : undefined;
  const code =
    rec.status ??
    rec.code ??
    ("statusCode" in rec ? rec.statusCode : undefined) ??
    response?.status;
  const codeStr =
    typeof code === "string" ? code : code != null ? String(code) : "";
  return (
    (typeof code === "number" && FALLBACK_STATUSES.has(code)) ||
    codeStr === "RESOURCE_EXHAUSTED" ||
    codeStr === "UNAVAILABLE"
  );
}

export type Reply = {
  text: string;
  answeredBy: "gemini" | "groq";
  /** Why Gemini was skipped, e.g. "429" or "503" (only set when Groq answered). */
  fallbackReason?: string;
};

function errorStatus(err: unknown): string {
  const cause = RetryError.isInstance(err) ? err.lastError : err;
  return APICallError.isInstance(cause) ? String(cause.statusCode ?? "unknown") : "unknown";
}

/** Gemini first; Groq when Gemini is rate-limited or overloaded. */
export async function generateReply(input: {
  system: string;
  messages: ModelMessage[];
}): Promise<Reply> {
  try {
    const text = await callGeminiWithMessages(input.system, input.messages);
    return { text, answeredBy: "gemini" };
  } catch (err) {
    if (shouldFallBack(err)) {
      const text = await callGroqWithMessages(input.system, input.messages);
      return { text, answeredBy: "groq", fallbackReason: errorStatus(err) };
    }
    throw err;
  }
}
