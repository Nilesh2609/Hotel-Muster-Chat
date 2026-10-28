// lib/llm/gemini.ts
import { google } from "@ai-sdk/google";
import { generateText, type ModelMessage } from "ai";

// One place to change if Google retires this model.
// gemini-2.5-flash returns 404 for new API keys (Oct 2026); see CLAUDE.md decision log.
export const GEMINI_MODEL = "gemini-3.6-flash" as const;

export async function callGeminiWithMessages(
  system: string,
  messages: ModelMessage[],
): Promise<string> {
  const { text } = await generateText({
    model: google(GEMINI_MODEL),
    system,
    messages,
    temperature: 0.2,
    // No silent retries: on a rate limit we want to hand over to Groq at once.
    maxRetries: 0,
    providerOptions: {
      // Short FAQ answers need almost no "thinking"; minimal keeps replies under ~5 s.
      google: { thinkingConfig: { thinkingLevel: "minimal" } },
    },
  });

  return text ?? "";
}
