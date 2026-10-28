import {
  APICallError,
  RetryError,
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  type UIMessage,
} from "ai";
import { answerQuestion } from "@/lib/answer";
import { copy, type Lang } from "@/lib/copy";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_MESSAGES = 20;
const MAX_CHARS = 1000;

function jsonError(
  message: string,
  status: number,
  extra?: { requestId: string; errorType: string },
) {
  return Response.json({ error: message, ...extra }, { status });
}

function textLength(message: UIMessage): number {
  return message.parts.reduce(
    (sum, part) => sum + (part.type === "text" ? part.text.length : 0),
    0,
  );
}

function isUIMessageList(value: unknown): value is UIMessage[] {
  return (
    Array.isArray(value) &&
    value.every(
      (m) =>
        typeof m === "object" &&
        m !== null &&
        (m.role === "user" || m.role === "assistant") &&
        Array.isArray(m.parts),
    )
  );
}

export async function POST(req: Request) {
  // Short ID so an error can be found in the logs without logging any chat content.
  const requestId = generateId().slice(0, 8);

  let body: { messages?: unknown; lang?: unknown };
  try {
    body = await req.json();
  } catch {
    return jsonError(copy.de.apiErrors.badRequest, 400);
  }

  const lang: Lang = body?.lang === "en" ? "en" : "de";
  const t = copy[lang].apiErrors;

  if (!isUIMessageList(body.messages) || body.messages.length === 0) {
    return jsonError(t.badRequest, 400);
  }
  const messages = body.messages;

  if (messages.length > MAX_MESSAGES) {
    return jsonError(t.tooManyMessages, 400);
  }
  if (messages.some((m) => m.role === "user" && textLength(m) > MAX_CHARS)) {
    return jsonError(t.messageTooLong, 400);
  }

  let answer: string;
  let answeredBy: string;
  let fallbackReason: string | undefined;
  try {
    const modelMessages = await convertToModelMessages(messages);
    ({ text: answer, answeredBy, fallbackReason } = await answerQuestion({
      messages: modelMessages,
      lang,
    }));
  } catch (err) {
    // Error type and HTTP status only: enough to diagnose, never any chat text.
    const cause = RetryError.isInstance(err) ? err.lastError : err;
    const name = cause instanceof Error ? cause.name : "UnknownError";
    const status = APICallError.isInstance(cause) ? ` (status ${cause.statusCode})` : "";
    console.error(`[chat] request ${requestId} failed: ${name}${status}`);
    // The error type (e.g. "AI_LoadAPIKeyError") holds no secrets or chat text and makes failures easy to report.
    return jsonError(t.server, 500, { requestId, errorType: `${name}${status}` });
  }

  // Same stream shape as nileshai, so useChat on the page can read it.
  return createUIMessageStreamResponse({
    // Which model answered (and why Gemini was skipped), for the eval and debugging. Not shown to guests.
    headers: {
      "x-answered-by": answeredBy,
      ...(fallbackReason ? { "x-fallback-reason": `gemini ${fallbackReason}` } : {}),
    },
    stream: createUIMessageStream({
      originalMessages: messages,
      execute: ({ writer }) => {
        const id = generateId();
        writer.write({ type: "text-start", id });
        writer.write({ type: "text-delta", id, delta: answer });
        writer.write({ type: "text-end", id });
      },
    }),
  });
}
