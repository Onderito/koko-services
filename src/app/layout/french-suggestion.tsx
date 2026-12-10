"use client";

// English pages only: a browser whose first language is French, with no `lang` cookie (set by the header's language
// menu or by this note), sees a small note under the header linking to the same page in French, when that page exists.
// Nothing is in the server HTML, and the page never redirects. Closing the note keeps English for a year.

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { frenchTwin } from "../data/i18n/addresses";
import { Flag, isFrenchPath, rememberLanguage } from "./language-menu";

export default function FrenchSuggestion() {
  const pathname = usePathname() ?? "/";
  const [href, setHref] = useState<string | null>(null);

  useEffect(() => {
    setHref(null);
    if (isFrenchPath(pathname) || /(?:^|;\s*)lang=/.test(document.cookie)) return;
    const first = (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase();
    if (first !== "fr" && !first.startsWith("fr-")) return;
    setHref(frenchTwin(pathname) ?? null);
  }, [pathname]);

  if (!href) return null;
  return (
    <div
      lang="fr"
      role="region"
      aria-label="Version française"
      className="fixed right-4 top-[calc(var(--header-h)+12px)] z-40 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-card border border-white/10 bg-[#0f1115]/95 py-2 pl-3 pr-1.5 text-[14px] text-white shadow-lg"
    >
      <Flag lang="fr" size={18} />
      <a
        href={href}
        hrefLang="fr"
        onClick={() => rememberLanguage("fr")}
        className="font-semibold underline decoration-[#d4b471] underline-offset-4 transition-colors hover:text-[#d4b471]"
      >
        Voir cette page en français
      </a>
      <button
        type="button"
        aria-label="Fermer"
        onClick={() => {
          rememberLanguage("en");
          setHref(null);
        }}
        className="inline-flex h-7 w-7 items-center justify-center rounded-control text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 2.5 9.5 9.5M9.5 2.5 2.5 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
