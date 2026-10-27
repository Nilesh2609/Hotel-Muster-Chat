import { readFile } from "node:fs/promises";
import path from "node:path";

/** Same order as CLAUDE.md section 5: hotel basics first, "never guess" list last. */
const KNOWLEDGE_FILES = [
  "hotel.md",
  "rooms.md",
  "food-drink.md",
  "wellness.md",
  "arrival.md",
  "policies.md",
  "events.md",
  "surroundings.md",
  "sustainability.md",
  "unknowns.md",
] as const;

let cached: string | null = null;

export async function loadKnowledgeBase(): Promise<string> {
  if (process.env.NODE_ENV === "production" && cached !== null) {
    return cached;
  }

  const dir = path.join(process.cwd(), "content");
  const chunks: string[] = [];

  for (const name of KNOWLEDGE_FILES) {
    try {
      const text = (await readFile(path.join(dir, name), "utf8")).trim();
      if (text.length > 0) {
        chunks.push(`## ${name}\n\n${text}`);
      }
    } catch {
      console.warn(`[knowledge] skipped missing file: content/${name}`);
    }
  }

  const combined = chunks.join("\n\n---\n\n");

  if (process.env.NODE_ENV === "production") {
    cached = combined;
  }
  return combined;
}
