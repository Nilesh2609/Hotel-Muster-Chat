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
    <div role="group" aria-label={label} className="flex shrink-0 border-2 border-foreground bg-card">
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
              "min-h-11 min-w-11 px-3 text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset " +
              (active
                ? "bg-foreground font-bold text-background"
                : "font-medium text-foreground hover:bg-secondary")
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
