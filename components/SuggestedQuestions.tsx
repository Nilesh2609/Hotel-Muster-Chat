"use client";

import { Bus, Car, Clock, Coffee, Dog, Waves, type LucideIcon } from "lucide-react";
import type { SuggestionIcon } from "@/lib/copy";

const ICONS: Record<SuggestionIcon, LucideIcon> = {
  clock: Clock,
  coffee: Coffee,
  car: Car,
  dog: Dog,
  waves: Waves,
  bus: Bus,
};

export function SuggestedQuestions({
  label,
  suggestions,
  onPick,
  disabled,
}: {
  label: string;
  suggestions: { label: string; question: string; icon: SuggestionIcon }[];
  onPick: (question: string) => void;
  disabled?: boolean;
}) {
  return (
    // Indented to line up with the assistant's bubble (avatar width + gap).
    <section aria-label={label} className="pl-10">
      <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">{label}</h2>
      <ul className="flex flex-wrap gap-2">
        {suggestions.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <li key={s.label}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onPick(s.question)}
                className="flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground shadow-xs outline-none transition-colors hover:border-primary/40 hover:bg-primary/5 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
              >
                <Icon aria-hidden="true" className="size-4 text-primary" />
                {s.label}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
