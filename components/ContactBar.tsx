import { CalendarCheck, Mail, Phone } from "lucide-react";
import { contact, type Copy } from "@/lib/copy";

const itemClass =
  "flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-2 text-sm font-medium text-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50";

export function ContactBar({ t }: { t: Copy }) {
  return (
    <nav aria-label={t.contact.label} className="flex gap-2">
      <a className={itemClass} href={contact.phoneHref}>
        <Phone aria-hidden="true" className="size-4" />
        {t.contact.call}
      </a>
      <a className={itemClass} href={contact.emailHref}>
        <Mail aria-hidden="true" className="size-4" />
        {t.contact.email}
      </a>
      <a className={itemClass} href={contact.bookingUrl} target="_blank" rel="noopener noreferrer">
        <CalendarCheck aria-hidden="true" className="size-4" />
        {t.contact.book}
        <span className="sr-only"> ({t.newTab})</span>
      </a>
    </nav>
  );
}
