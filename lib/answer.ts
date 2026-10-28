import type { ModelMessage } from "ai";
import type { Lang } from "@/lib/copy";
import { loadKnowledgeBase } from "@/lib/knowledge";
import { buildSystemPrompt } from "@/lib/systemPrompt";
import { generateReply, type Reply } from "@/lib/llm/router";

/** The one answer function: used by /api/chat and by scripts/eval.ts. */
export async function answerQuestion({
  messages,
  lang,
}: {
  messages: ModelMessage[];
  lang: Lang;
}): Promise<Reply> {
  const knowledge = await loadKnowledgeBase();
  const system = buildSystemPrompt(knowledge, lang);
  return generateReply({ system, messages });
}
