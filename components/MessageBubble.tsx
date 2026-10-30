import type { ReactNode } from "react";
import { Monogram } from "@/components/Monogram";

// Safe Markdown for assistant replies: **bold**, lists and links only.
// Everything is rendered as React text nodes, so raw HTML in a reply is never executed.

type Role = "user" | "assistant";

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:)/i;

// One pass over the text finds, in order: [label](url), **bold**, bare URLs, emails, +49 phone numbers.
// Phone numbers may use typographic hyphens (e.g. U+2011 "9009‑0"), which the model sometimes writes.
const INLINE =
  /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(https?:\/\/[^\s<>()]*[^\s<>().,;:!?"'])|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|(\+49[\d\s\-‐-–/()]{6,}\d)/g;

function linkProps(href: string) {
  return /^https?:/i.test(href)
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href };
}

const linkClass =
  "font-semibold text-primary underline decoration-2 underline-offset-2 break-words outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

function renderInline(text: string, keyPrefix: string, newTabLabel: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(INLINE)) {
    const index = m.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    const key = `${keyPrefix}-${i++}`;
    const [whole, mdLabel, mdHref, bold, url, email, phone] = m;

    if (mdLabel !== undefined && mdHref !== undefined) {
      nodes.push(
        SAFE_HREF.test(mdHref) ? (
          <a key={key} className={linkClass} {...linkProps(mdHref)}>
            {mdLabel}
            {/^https?:/i.test(mdHref) && <span className="sr-only"> ({newTabLabel})</span>}
          </a>
        ) : (
          mdLabel
        ),
      );
    } else if (bold !== undefined) {
      nodes.push(<strong key={key}>{renderInline(bold, key, newTabLabel)}</strong>);
    } else if (url !== undefined) {
      nodes.push(
        <a key={key} className={linkClass} {...linkProps(url)}>
          {url}
          <span className="sr-only"> ({newTabLabel})</span>
        </a>,
      );
    } else if (email !== undefined) {
      nodes.push(
        <a key={key} className={linkClass} href={`mailto:${email}`}>
          {email}
        </a>,
      );
    } else if (phone !== undefined) {
      nodes.push(
        <a key={key} className={linkClass} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
          {phone}
        </a>,
      );
    } else {
      nodes.push(whole);
    }
    last = index + whole.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const BULLET = /^\s*[-*•]\s+/;
const NUMBERED = /^\s*\d+[.)]\s+/;

export function renderReply(text: string, newTabLabel: string): ReactNode[] {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      i++;
      continue;
    }
    const listType = BULLET.test(line) ? "ul" : NUMBERED.test(line) ? "ol" : null;
    if (listType) {
      const marker = listType === "ul" ? BULLET : NUMBERED;
      const items: ReactNode[] = [];
      while (i < lines.length && marker.test(lines[i])) {
        items.push(
          <li key={i}>{renderInline(lines[i].replace(marker, ""), `li${i}`, newTabLabel)}</li>,
        );
        i++;
      }
      blocks.push(
        listType === "ul" ? (
          <ul key={`b${i}`} className="list-disc space-y-1 pl-5">
            {items}
          </ul>
        ) : (
          <ol key={`b${i}`} className="list-decimal space-y-1 pl-5">
            {items}
          </ol>
        ),
      );
      continue;
    }
    // Strip Markdown heading marks; the bubble is too small for real headings.
    const plain = line.replace(/^#{1,6}\s+/, "");
    blocks.push(<p key={`b${i}`}>{renderInline(plain, `p${i}`, newTabLabel)}</p>);
    i++;
  }
  return blocks;
}

export function MessageBubble({
  role,
  text,
  speakerLabel,
  newTabLabel,
}: {
  role: Role;
  text: string;
  speakerLabel: string;
  newTabLabel: string;
}) {
  const isUser = role === "user";
  return (
    <div
      className={
        "flex items-end gap-2 animate-in fade-in slide-in-from-bottom-1 duration-300 motion-reduce:animate-none " +
        (isUser ? "justify-end" : "justify-start")
      }
    >
      {!isUser && <Monogram size="sm" />}
      <div
        className={
          isUser
            ? "max-w-[85%] border-2 border-foreground bg-primary px-4 py-3 text-base text-primary-foreground shadow-[4px_4px_0_0_var(--bh-yellow)]"
            : "max-w-[85%] space-y-2 border-2 border-foreground bg-card px-4 py-3 text-base leading-relaxed text-card-foreground shadow-[4px_4px_0_0_var(--bh-blue)]"
        }
      >
        {/* Speaker name for screen readers; sighted users see it from side, avatar and colour. */}
        <span className="sr-only">{speakerLabel}: </span>
        {isUser ? (
          <p className="whitespace-pre-wrap break-words">{text}</p>
        ) : (
          renderReply(text, newTabLabel)
        )}
      </div>
    </div>
  );
}
