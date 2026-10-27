// lib/llm/router.ts
import { APICallError, RetryError, type ModelMessage } from "ai";
import { callGeminiWithMessages } from "./gemini";
import { callGroqWithMessages } from "./groq";

function isRateLimitError(err: unknown): boolean {
  // The AI SDK wraps errors in a RetryError after retrying; look at the last real error.
  if (RetryError.isInstance(err)) {
    return isRateLimitError(err.lastError);
  }
  if (APICallError.isInstance(err)) {
    return (
      err.statusCode === 429 ||
      (err.responseBody ?? "").includes("RESOURCE_EXHAUSTED")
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
  return code === 429 || codeStr === "RESOURCE_EXHAUSTED";
}

/** Gemini first; Groq when Gemini is rate-limited. */
export async function generateReply(input: {
  system: string;
  messages: ModelMessage[];
}): Promise<string> {
  try {
    return await callGeminiWithMessages(input.system, input.messages);
  } catch (err) {
    if (isRateLimitError(err)) {
      return await callGroqWithMessages(input.system, input.messages);
    }
    throw err;
  }
}
