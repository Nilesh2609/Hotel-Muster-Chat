"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Chat } from "@/components/Chat";
import { ContactBar } from "@/components/ContactBar";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Monogram } from "@/components/Monogram";
import { copy, type Lang } from "@/lib/copy";

// Browser language is read on the client only: the server always renders German,
// then React switches after hydration, so there's no hydration mismatch.
const noSubscribe = () => () => {};
const browserLang = (): Lang => {
  // An embedding page can force the language with ?lang=en or ?lang=de.
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "de" || param === "en") return param;
  return navigator.language.toLowerCase().startsWith("de") ? "de" : "en";
};
const serverLang = (): Lang => "de";
// ?embed=1: compact layout without the header, for a later iframe on the hotel's website.
const isEmbed = () => new URLSearchParams(window.location.search).get("embed") === "1";
const serverEmbed = () => false;

export default function Home() {
  const detected = useSyncExternalStore(noSubscribe, browserLang, serverLang);
  const embed = useSyncExternalStore(noSubscribe, isEmbed, serverEmbed);
  const [chosen, setChosen] = useState<Lang | null>(null);
  const lang = chosen ?? detected;
  const t = copy[lang];

  // Keep <html lang> in sync so screen readers pronounce the text correctly.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className={`flex h-dvh justify-center ${embed ? "bg-background" : "bg-secondary md:p-6"}`}>
      <main
        className={`flex h-full w-full max-w-[680px] flex-col overflow-hidden bg-background ${
          embed ? "" : "md:border md:border-foreground"
        }`}
      >
        {embed ? (
          // No visible header in embed mode; the page still needs one heading for screen readers.
          <h1 className="sr-only">{t.title}</h1>
        ) : (
          <header className="flex items-center gap-3 border-b border-foreground bg-card px-4 py-3">
            <Monogram />
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-xl leading-tight font-semibold tracking-tight">{t.title}</h1>
              <p className="truncate font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                {t.subtitle}
              </p>
            </div>
            <LanguageToggle lang={lang} onChange={setChosen} label={t.languageLabel} />
          </header>
        )}

        <Chat lang={lang} t={t} compact={embed} />

        <footer
          className={`space-y-2 bg-card pb-[max(0.75rem,env(safe-area-inset-bottom))] ${embed ? "px-3 pt-2" : "px-4 pt-2"}`}
        >
          <ContactBar t={t} />
          <p className="text-xs text-muted-foreground">{t.footerNote}</p>
        </footer>
      </main>
    </div>
  );
}
