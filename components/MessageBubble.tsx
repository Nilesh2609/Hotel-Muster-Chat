import type { ReactNode } from "react";

// Safe Markdown for assistant replies: **bold**, lists and links only.
// Everything is rendered as React text nodes, so raw HTML in a reply is never executed.

type Role = "user" | "assistant";

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:)/i;

// One pass over the text finds, in order: [label](url), **bold**, bare URLs, emails, +49 phone numbers.
// Phone numbers may use typographic hyphens (e.g. U+2011 "123456‑0"), which the model sometimes writes.
const INLINE =
  /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(https?:\/\/[^\s<>()]*[^\s<>().,;:!?"'])|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|(\+49[\d\s\-‐-–/()]{6,}\d)/g;

function linkProps(href: string) {
  return /^https?:/i.test(href)
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href };
}

const linkClass =
  "font-medium text-primary underline underline-offset-2 break-words outline-none focus-visible:ring-2 focus-visible:ring-ring";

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
        "flex flex-col gap-1 animate-in fade-in duration-200 motion-reduce:animate-none " +
        (isUser ? "items-end" : "items-start")
      }
    >
      {/* Visible speaker label in small mono caps: who said what never depends on side or colour. */}
      <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
        {speakerLabel}
      </span>
      <div
        className={
          isUser
            ? "max-w-[85%] bg-foreground px-4 py-3 text-base text-background"
            : "max-w-[92%] space-y-2 border border-border border-l-2 border-l-primary bg-card px-4 py-3 text-base leading-relaxed text-card-foreground"
        }
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words">{text}</p>
        ) : (
          renderReply(text, newTabLabel)
        )}
      </div>
    </div>
  );
}
