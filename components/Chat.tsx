"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp, RotateCcw, Square } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { MessageBubble, renderReply } from "@/components/MessageBubble";
import { Monogram } from "@/components/Monogram";
import { SuggestedQuestions } from "@/components/SuggestedQuestions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { Copy, Lang } from "@/lib/copy";

// Same limits as /api/chat (CLAUDE.md rule 9).
const MAX_CHARS = 1000;
const MAX_MESSAGES = 20;
// Show the character counter only when the guest gets close to the limit.
const COUNTER_FROM = 800;
const TYPING_SHAPES = [
  "rounded-full bg-primary",
  "bg-bh-yellow",
  "bg-bh-blue [clip-path:polygon(50%_0,100%_100%,0_100%)]",
];

function messageText(message: UIMessage): string {
  return message.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
}

export function Chat({ lang, t, compact = false }: { lang: Lang; t: Copy; compact?: boolean }) {
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        // Send only the latest messages, so a long chat keeps working within the API limit.
        // `body` carries the current language, passed with each send below.
        prepareSendMessagesRequest: ({ id, messages, body }) => ({
          body: { ...body, id, messages: messages.slice(-MAX_MESSAGES) },
        }),
      }),
    [],
  );

  const { messages, setMessages, sendMessage, status, error, stop, regenerate, clearError } =
    useChat({ transport });
  const busy = status === "submitted" || status === "streaming";

  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const atBottomRef = useRef(true);

  // Auto-scroll only when the guest is already at the bottom (not while they read older answers).
  useEffect(() => {
    const list = listRef.current;
    if (list && atBottomRef.current) list.scrollTop = list.scrollHeight;
  }, [messages, status, error]);

  // The input is disabled while the bot answers; give focus back when it's done.
  const wasBusy = useRef(false);
  useEffect(() => {
    if (wasBusy.current && !busy && document.activeElement === document.body) {
      inputRef.current?.focus();
    }
    wasBusy.current = busy;
  }, [busy]);

  function onScroll() {
    const list = listRef.current;
    if (!list) return;
    atBottomRef.current = list.scrollHeight - list.scrollTop - list.clientHeight < 40;
  }

  function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    atBottomRef.current = true;
    void sendMessage({ text: question.slice(0, MAX_CHARS) }, { body: { lang } });
    setDraft("");
  }

  function newChat() {
    // The browser's own confirm dialog: simple, and works with keyboard and screen readers.
    if (!window.confirm(t.newChatConfirm)) return;
    if (busy) void stop();
    clearError();
    setMessages([]);
    setDraft("");
    atBottomRef.current = true;
    inputRef.current?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter sends, Shift+Enter adds a new line. Ignore Enter while an IME is composing.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(draft);
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div
        ref={listRef}
        onScroll={onScroll}
        className={`min-h-0 flex-1 space-y-4 overflow-y-auto ${compact ? "px-3 py-3" : "px-4 py-5"}`}
      >
        {/* Static welcome, shown in the current language and never sent to the model. */}
        <MessageBubble role="assistant" text={t.welcome} speakerLabel={t.assistant} newTabLabel={t.newTab} />

        {messages.length === 0 && (
          <SuggestedQuestions
            label={t.suggestionsLabel}
            suggestions={t.suggestions}
            onPick={send}
            disabled={busy}
          />
        )}

        {/* Polite live region: screen readers hear new answers without losing their place. */}
        <div aria-live="polite" className="space-y-4">
          {messages.map((m) => (
            <MessageBubble
              key={m.id}
              role={m.role === "user" ? "user" : "assistant"}
              text={messageText(m)}
              speakerLabel={m.role === "user" ? t.you : t.assistant}
              newTabLabel={t.newTab}
            />
          ))}

          {status === "submitted" && (
            <div className="flex items-end gap-2">
              <Monogram size="sm" />
              <div className="flex items-center gap-1.5 border-2 border-foreground bg-card px-4 py-4 shadow-[4px_4px_0_0_var(--bh-blue)]">
                <span className="sr-only">{t.typing}</span>
                {/* Typing dots as the three Bauhaus shapes: circle, square, triangle. */}
                {TYPING_SHAPES.map((shape, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className={`size-2.5 animate-bounce motion-reduce:animate-none ${shape}`}
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {error && (
          <div role="alert" className="space-y-2 border-2 border-destructive bg-card px-4 py-3 text-base">
            {renderReply(t.error, t.newTab)}
            <Button
              variant="outline"
              className="h-11 border-2 border-foreground px-4 text-sm font-semibold"
              onClick={() => {
                atBottomRef.current = true;
                void regenerate({ body: { lang } });
              }}
            >
              {t.tryAgain}
            </Button>
          </div>
        )}

        {/* At the end of the conversation rather than above the input, so it takes no fixed space. */}
        {messages.length > 0 && (
          <div className="flex justify-center">
            <Button
              type="button"
              variant="ghost"
              className="h-11 px-4 text-xs font-bold tracking-[0.15em] text-foreground uppercase hover:bg-secondary"
              onClick={newChat}
            >
              <RotateCcw aria-hidden="true" />
              {t.newChat}
            </Button>
          </div>
        )}
      </div>

      <form
        className={`border-t-2 border-foreground bg-card ${compact ? "px-3 pt-2" : "px-4 pt-3"}`}
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
      >
        <label htmlFor="question" className="sr-only">
          {t.inputLabel}
        </label>
        {/* One rounded field holds the text and the round send button; the focus ring sits on the field. */}
        <div className="flex items-end gap-2 border-2 border-foreground bg-background p-1.5 pl-4 focus-within:ring-3 focus-within:ring-ring/50 focus-within:ring-offset-2">
          <Textarea
            id="question"
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={busy}
            maxLength={MAX_CHARS}
            rows={1}
            placeholder={t.inputPlaceholder}
            aria-describedby={draft.length >= COUNTER_FROM ? "char-count" : undefined}
            className="max-h-40 min-h-11 flex-1 resize-none rounded-none border-0 bg-transparent px-0 py-2.5 text-base shadow-none focus-visible:ring-0 disabled:bg-transparent md:text-base"
          />
          {busy ? (
            <Button type="button" variant="outline" className="size-11 shrink-0 rounded-full border-2 border-foreground" onClick={() => stop()}>
              <Square aria-hidden="true" className="fill-current" />
              <span className="sr-only">{t.stop}</span>
            </Button>
          ) : (
            <Button type="submit" className="size-11 shrink-0 rounded-full" disabled={!draft.trim()}>
              <ArrowUp aria-hidden="true" className="size-5" />
              <span className="sr-only">{t.send}</span>
            </Button>
          )}
        </div>
        {draft.length >= COUNTER_FROM && (
          <p id="char-count" className="mt-1 text-right text-sm text-muted-foreground" aria-live="polite">
            {t.charCount(draft.length, MAX_CHARS)}
          </p>
        )}
      </form>
    </div>
  );
}
