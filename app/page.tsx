"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Chat } from "@/components/Chat";
import { ContactBar } from "@/components/ContactBar";
import { LanguageToggle } from "@/components/LanguageToggle";
import { copy, type Lang } from "@/lib/copy";

// Browser language is read on the client only: the server always renders German,
// then React switches after hydration, so there's no hydration mismatch.
const noSubscribe = () => () => {};
const browserLang = (): Lang => (navigator.language.toLowerCase().startsWith("de") ? "de" : "en");
const serverLang = (): Lang => "de";

export default function Home() {
  const detected = useSyncExternalStore(noSubscribe, browserLang, serverLang);
  const [chosen, setChosen] = useState<Lang | null>(null);
  const lang = chosen ?? detected;
  const t = copy[lang];

  // Keep <html lang> in sync so screen readers pronounce the text correctly.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="flex h-dvh justify-center bg-muted">
      <main className="flex h-full w-full max-w-[640px] flex-col bg-background">
        <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
          <h1 className="text-lg font-semibold">{t.title}</h1>
          <LanguageToggle lang={lang} onChange={setChosen} label={t.languageLabel} />
        </header>

        <Chat lang={lang} t={t} />

        <footer className="space-y-2 px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <ContactBar t={t} />
          <p className="text-xs text-muted-foreground">{t.footerNote}</p>
        </footer>
      </main>
    </div>
  );
}
