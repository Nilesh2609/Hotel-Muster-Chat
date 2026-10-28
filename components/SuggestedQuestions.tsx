"use client";

export function SuggestedQuestions({
  label,
  suggestions,
  onPick,
  disabled,
}: {
  label: string;
  suggestions: { label: string; question: string }[];
  onPick: (question: string) => void;
  disabled?: boolean;
}) {
  return (
    <section aria-label={label}>
      <h2 className="mb-2 text-sm font-medium text-muted-foreground">{label}</h2>
      <ul className="flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <li key={s.label}>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onPick(s.question)}
              className="min-h-11 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
            >
              {s.label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
