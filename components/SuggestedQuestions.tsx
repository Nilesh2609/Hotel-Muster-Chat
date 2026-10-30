"use client";

import { ArrowRight } from "lucide-react";
import type { SuggestionIcon } from "@/lib/copy";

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
    <section aria-label={label}>
      <h2 className="mb-2 font-mono text-xs tracking-wider text-muted-foreground uppercase">{label}</h2>
      {/* A plain index table: 1px rules between cells (gap-px over the border colour). */}
      <ul className="grid grid-cols-1 gap-px border border-border bg-border min-[420px]:grid-cols-2">
        {suggestions.map((s, i) => (
          <li key={s.label} className="bg-card">
            <button
              type="button"
              disabled={disabled}
              onClick={() => onPick(s.question)}
              className="group flex min-h-11 w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-medium text-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:opacity-50"
            >
              <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1">{s.label}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none"
              />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
