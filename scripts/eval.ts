// Runs the 20 test questions in evals/questions.json and prints a pass/fail table.
//
//   npm run eval                                            → calls answerQuestion() directly (needs .env.local)
//   npm run eval -- --url https://rennschuh-chat.vercel.app → asks the deployed site instead (no local keys needed)
//
// Full answers are written to evals/results-<date>.md (git-ignored). Read them yourself:
// keyword checks can't judge tone.

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Lang } from "@/lib/copy";

type Question = {
  id: number;
  lang: Lang;
  question: string;
  mustInclude: string[];
  mustNotInclude: string[];
};

type Result = Question & {
  answer: string;
  answeredBy: string;
  pass: boolean;
  reasons: string[];
  seconds: number;
};

type Answer = { text: string; answeredBy: string };

// Free-tier rate limits: wait between questions, so the run looks like normal use.
const PAUSE_MS = 10000;

// Simple language check from build-plan.md: a few very common words per language
// (extended, so short correct answers like "Das Frühstück wird von 7 bis 11 Uhr serviert." pass).
const GERMAN_WORDS = ["sie", "der", "die", "das", "und", "ist", "am", "von", "bis", "uhr", "wird", "nicht", "es"];
const ENGLISH_WORDS = ["the", "you", "is", "and", "we", "are", "it", "from", "can", "not", "to"];

function words(text: string): Set<string> {
  return new Set(text.toLowerCase().split(/[^a-zäöüß]+/).filter(Boolean));
}

function check(q: Question, answer: string): string[] {
  const reasons: string[] = [];
  const lower = answer.toLowerCase();

  if (!q.mustInclude.some((s) => lower.includes(s.toLowerCase()))) {
    reasons.push(`missing one of: ${q.mustInclude.join(" | ")}`);
  }
  for (const s of q.mustNotInclude) {
    if (lower.includes(s.toLowerCase())) reasons.push(`contains forbidden: "${s}"`);
  }

  const w = words(answer);
  const expected = q.lang === "de" ? GERMAN_WORDS : ENGLISH_WORDS;
  if (!expected.some((x) => w.has(x))) {
    reasons.push(`doesn't look ${q.lang === "de" ? "German" : "English"}`);
  }
  return reasons;
}

async function askDirect(q: Question): Promise<Answer> {
  const { answerQuestion } = await import("@/lib/answer");
  const reply = await answerQuestion({ messages: [{ role: "user", content: q.question }], lang: q.lang });
  return { text: reply.text, answeredBy: reply.answeredBy };
}

async function askUrl(base: string, q: Question): Promise<Answer> {
  const res = await fetch(new URL("/api/chat", base), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      lang: q.lang,
      messages: [{ id: String(q.id), role: "user", parts: [{ type: "text", text: q.question }] }],
    }),
  });
  const body = await res.text();
  if (!res.ok) {
    const err = JSON.parse(body) as { errorType?: string };
    throw new Error(`HTTP ${res.status}${err.errorType ? ` (${err.errorType})` : ""}`);
  }
  // The route answers as a UI message stream: "data: {...}" lines; collect the text deltas.
  const text = body
    .split("\n")
    .filter((line) => line.startsWith("data: ") && line !== "data: [DONE]")
    .map((line) => JSON.parse(line.slice(6)) as { type: string; delta?: string })
    .filter((part) => part.type === "text-delta")
    .map((part) => part.delta ?? "")
    .join("");
  return { text, answeredBy: res.headers.get("x-answered-by") ?? "?" };
}

function cell(text: string): string {
  return text.replace(/\|/g, "\\|").replace(/\n+/g, "<br>");
}

async function main() {
  const urlFlag = process.argv.indexOf("--url");
  const baseUrl = urlFlag !== -1 ? process.argv[urlFlag + 1] : undefined;
  if (urlFlag !== -1 && !baseUrl) throw new Error("--url needs an address, e.g. --url https://rennschuh-chat.vercel.app");

  const file = path.join(process.cwd(), "evals", "questions.json");
  const questions = JSON.parse(await readFile(file, "utf8")) as Question[];
  console.log(`Running ${questions.length} questions against ${baseUrl ?? "answerQuestion() (local)"}…\n`);

  const results: Result[] = [];
  for (const [i, q] of questions.entries()) {
    if (i > 0) await new Promise((r) => setTimeout(r, PAUSE_MS));
    const start = Date.now();
    let answer = "";
    let answeredBy = "-";
    let reasons: string[];
    try {
      ({ text: answer, answeredBy } = baseUrl ? await askUrl(baseUrl, q) : await askDirect(q));
      reasons = check(q, answer);
    } catch (err) {
      reasons = [`error: ${err instanceof Error ? err.message : String(err)}`];
    }
    const seconds = (Date.now() - start) / 1000;
    const result = { ...q, answer, answeredBy, pass: reasons.length === 0, reasons, seconds };
    results.push(result);
    console.log(
      `${String(q.id).padStart(2)}  ${result.pass ? "PASS" : "FAIL"}  ${seconds.toFixed(1).padStart(5)}s  ${answeredBy.padEnd(6)}  ${reasons.join("; ")}`,
    );
  }

  const passed = results.filter((r) => r.pass).length;
  const slow = results.filter((r) => r.seconds > 5).length;
  const avg = results.reduce((s, r) => s + r.seconds, 0) / results.length;
  const byGroq = results.filter((r) => r.answeredBy === "groq").length;
  console.log(
    `\n${passed} / ${results.length} passed (target ≥ 18). Average ${avg.toFixed(1)} s, ${slow} over 5 s. Groq answered ${byGroq}.`,
  );

  const stamp = new Date().toISOString().slice(0, 16).replace("T", "-").replace(":", "");
  const out = path.join(process.cwd(), "evals", `results-${stamp}.md`);
  const lines = [
    `# Eval results ${stamp}`,
    "",
    `Target: ${baseUrl ?? "answerQuestion() (local)"} · ${passed} / ${results.length} passed · average ${avg.toFixed(1)} s · ${slow} over 5 s`,
    "",
    "| # | Lang | Result | Time | Model | Question | Answer | Reason |",
    "|---|---|---|---|---|---|---|---|",
    ...results.map(
      (r) =>
        `| ${r.id} | ${r.lang} | ${r.pass ? "PASS" : "FAIL"} | ${r.seconds.toFixed(1)} s | ${r.answeredBy} | ${cell(r.question)} | ${cell(r.answer)} | ${cell(r.reasons.join("; "))} |`,
    ),
    "",
  ];
  await writeFile(out, lines.join("\n"));
  console.log(`Full answers: ${path.relative(process.cwd(), out)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
