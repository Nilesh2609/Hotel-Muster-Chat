import { copy } from "@/lib/copy";

// Placeholder for Task 1. The real chat replaces this in Task 3.
export default function Home() {
  const t = copy.de;

  return (
    <div className="flex flex-1 justify-center bg-zinc-50">
      <main className="flex w-full max-w-[640px] flex-1 flex-col bg-white">
        <header className="border-b border-zinc-200 px-4 py-3">
          <h1 className="text-lg font-semibold text-zinc-900">{t.title}</h1>
        </header>

        <section className="flex-1 px-4 py-4">
          <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-zinc-100 px-4 py-3 text-base text-zinc-900">
            {t.welcome}
          </p>
        </section>

        <form className="flex gap-2 border-t border-zinc-200 px-4 py-3">
          <label htmlFor="question" className="sr-only">
            {t.inputLabel}
          </label>
          <input
            id="question"
            type="text"
            disabled
            placeholder={t.inputPlaceholder}
            className="min-h-11 min-w-0 flex-1 rounded-lg border border-zinc-300 px-3 text-base disabled:cursor-not-allowed disabled:bg-zinc-100"
          />
          <button
            type="submit"
            disabled
            className="min-h-11 rounded-lg bg-zinc-900 px-4 text-base font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t.send}
          </button>
        </form>

        <footer className="px-4 pb-4 text-xs text-zinc-600">{t.footerNote}</footer>
      </main>
    </div>
  );
}
