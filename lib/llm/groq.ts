// lib/llm/groq.ts
import { createGroq } from "@ai-sdk/groq";
import { generateText, type ModelMessage } from "ai";

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY ?? "",
});

// Llama 3.3 70B was shut down on Groq's free tier (16 Aug 2026); see CLAUDE.md decision log.
export const GROQ_MODEL = "openai/gpt-oss-120b" as const;

export async function callGroqWithMessages(
  system: string,
  messages: ModelMessage[],
): Promise<string> {
  const { text } = await generateText({
    model: groq(GROQ_MODEL),
    system,
    messages,
    temperature: 0.2,
    providerOptions: {
      // GPT-OSS is a reasoning model; low effort is plenty for FAQ answers and faster.
      groq: { reasoningEffort: "low" },
    },
  });

  return text ?? "";
}
