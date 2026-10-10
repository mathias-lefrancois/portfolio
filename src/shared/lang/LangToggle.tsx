"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { LANGS } from "@/shared/data/types";

// FR / EN switch, on the gate and in the header.

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label={siteContent.ui.language[lang]}
      className="flex items-center gap-0.5"
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === lang}
          onClick={() => setLang(code)}
          className="min-h-10 min-w-8.5 cursor-pointer px-1.5 text-sm font-medium text-front-muted hover:text-front focus-visible:outline-2 focus-visible:outline-focus aria-pressed:text-front aria-pressed:shadow-[inset_0_-2px_var(--accent)]"
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
