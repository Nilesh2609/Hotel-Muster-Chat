"use client";

import type { Lang } from "@/lib/copy";

const OPTIONS: { value: Lang; short: string; name: string }[] = [
  { value: "de", short: "DE", name: "Deutsch" },
  { value: "en", short: "EN", name: "English" },
];

export function LanguageToggle({
  lang,
  onChange,
  label,
}: {
  lang: Lang;
  onChange: (lang: Lang) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex shrink-0 rounded-full border border-border bg-muted p-0.5">
      {OPTIONS.map((o) => {
        const active = o.value === lang;
        return (
          <button
            key={o.value}
            type="button"
            lang={o.value}
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            // Active state is shown by fill and bold weight, not by colour alone.
            className={
              "min-h-11 min-w-11 rounded-full px-3 text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 " +
              (active
                ? "bg-primary font-bold text-primary-foreground shadow-sm"
                : "font-medium text-foreground hover:bg-card")
            }
          >
            {o.short}
            {/* Name contains the visible "DE"/"EN", so voice control ("tap DE") works too. */}
            <span className="sr-only"> {o.name}</span>
          </button>
        );
      })}
    </div>
  );
}
