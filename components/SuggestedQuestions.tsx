"use client";

import { Bus, Car, Clock, Coffee, Dog, Waves, type LucideIcon } from "lucide-react";
import { Shapes } from "@/components/Shapes";
import type { SuggestionIcon } from "@/lib/copy";

const ICONS: Record<SuggestionIcon, LucideIcon> = {
  clock: Clock,
  coffee: Coffee,
  car: Car,
  dog: Dog,
  waves: Waves,
  bus: Bus,
};

// Icon tiles cycle through red, yellow and blue (icon colour chosen for contrast on each).
const TILES = ["bg-primary text-primary-foreground", "bg-bh-yellow text-foreground", "bg-bh-blue text-white"];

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
      <h2 className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-foreground uppercase">
        <Shapes />
        {label}
      </h2>
      <ul className="flex flex-wrap gap-2">
        {suggestions.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <li key={s.label}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onPick(s.question)}
                className="flex min-h-11 items-stretch border-2 border-foreground bg-card text-sm font-medium text-foreground outline-none transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--foreground)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-2 disabled:opacity-50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span aria-hidden="true" className={`grid w-10 place-items-center border-r-2 border-foreground ${TILES[i % 3]}`}>
                  <Icon className="size-4" />
                </span>
                <span className="flex items-center px-3">{s.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
