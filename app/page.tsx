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
// ?embed=1: compact layout without the header, for a later iframe on rennschuh.de.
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
    <div
      className={`relative flex h-dvh justify-center overflow-hidden ${embed ? "bg-background" : "page-backdrop md:p-6"}`}
    >
      {/* Desktop only: big Bauhaus shapes behind the chat card. */}
      {!embed && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
          <span className="absolute -top-24 -left-24 size-96 rounded-full bg-bh-yellow" />
          <span className="absolute top-1/3 left-[8%] h-3 w-64 -rotate-45 bg-foreground" />
          <span className="absolute right-[6%] -bottom-16 size-80 bg-bh-blue" />
          <span className="absolute top-12 right-[10%] size-48 bg-primary [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          <span className="absolute bottom-[18%] left-[12%] size-24 rounded-full border-[10px] border-foreground" />
        </div>
      )}
      <main
        className={`relative flex h-full w-full max-w-[680px] flex-col overflow-hidden bg-background ${
          embed ? "" : "md:border-2 md:border-foreground md:shadow-[10px_10px_0_0_var(--foreground)]"
        }`}
      >
        {embed ? (
          // No visible header in embed mode; the page still needs one heading for screen readers.
          <h1 className="sr-only">{t.title}</h1>
        ) : (
          <header className="relative flex items-center gap-3 bg-card px-4 pt-3 pb-4">
            <Monogram />
            <div className="min-w-0 flex-1">
              <h1 className="truncate font-heading text-[17px] leading-tight font-bold tracking-[0.04em] uppercase sm:text-xl sm:tracking-[0.08em]">{t.title}</h1>
              <p className="truncate text-sm text-muted-foreground">{t.subtitle}</p>
            </div>
            <LanguageToggle lang={lang} onChange={setChosen} label={t.languageLabel} />
            {/* Red–yellow–blue bar under the header. */}
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-1.5">
              <span className="flex-[3] bg-primary" />
              <span className="flex-1 bg-bh-yellow" />
              <span className="flex-[2] bg-bh-blue" />
            </span>
          </header>
        )}

        <Chat lang={lang} t={t} compact={embed} />

        <footer
          className={`space-y-2 bg-card pb-[max(0.75rem,env(safe-area-inset-bottom))] ${embed ? "px-3 pt-2" : "px-4 pt-2"}`}
        >
          <ContactBar t={t} />
          <p className="text-center text-xs text-muted-foreground">{t.footerNote}</p>
        </footer>
      </main>
    </div>
  );
}
