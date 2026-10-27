// lib/llm/gemini.ts
import { google } from "@ai-sdk/google";
import { generateText, type ModelMessage } from "ai";

// One place to change if Google retires this model.
export const GEMINI_MODEL = "gemini-2.5-flash" as const;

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
      // Short FAQ answers don't need "thinking"; turning it off keeps replies fast.
      google: { thinkingConfig: { thinkingBudget: 0 } },
    },
  });

  return text ?? "";
}
