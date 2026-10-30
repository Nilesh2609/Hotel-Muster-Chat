import { CalendarCheck, Mail, Phone } from "lucide-react";
import { contact, type Copy } from "@/lib/copy";

const base =
  "flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50";
// Call and email are quiet; "Book online" is the main action, so it gets the filled style.
const quiet = `${base} border border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5`;
const main = `${base} bg-primary text-primary-foreground shadow-sm hover:bg-primary/90`;

export function ContactBar({ t }: { t: Copy }) {
  return (
    <nav aria-label={t.contact.label} className="flex gap-2">
      <a className={quiet} href={contact.phoneHref}>
        <Phone aria-hidden="true" className="size-4" />
        {t.contact.call}
      </a>
      <a className={quiet} href={contact.emailHref}>
        <Mail aria-hidden="true" className="size-4" />
        {t.contact.email}
      </a>
      <a className={`${main} whitespace-nowrap`} href={contact.bookingUrl} target="_blank" rel="noopener noreferrer">
        {/* Icon hidden on very narrow phones so the label stays on one line. */}
        <CalendarCheck aria-hidden="true" className="hidden size-4 min-[400px]:block" />
        {t.contact.book}
        <span className="sr-only"> ({t.newTab})</span>
      </a>
    </nav>
  );
}
