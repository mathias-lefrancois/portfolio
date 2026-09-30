"use client";

import { useLang } from "@/contexts/LanguageContext";
import { LANGS } from "@/data/types";

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div>
      {LANGS.map((code) => (
        <button
          aria-pressed={code === lang}
          onClick={() => setLang(code)}
          key={code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
