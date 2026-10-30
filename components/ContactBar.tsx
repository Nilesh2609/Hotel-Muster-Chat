import { CalendarCheck, Mail, Phone } from "lucide-react";
import { contact, type Copy } from "@/lib/copy";

const base =
  "flex min-h-11 flex-1 items-center justify-center gap-1.5 px-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
// Call and email are plain cells; "Book online" is the main action, so it gets the brand red.
const quiet = `${base} bg-card text-foreground hover:bg-secondary`;
const main = `${base} bg-primary text-primary-foreground hover:bg-primary/90`;

export function ContactBar({ t }: { t: Copy }) {
  return (
    // Three equal cells divided by 1px rules.
    <nav aria-label={t.contact.label} className="flex gap-px border border-foreground bg-foreground">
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
