"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { LANGS } from "@/shared/data/types";
import { ToggleGroup } from "@/shared/ui/ToggleGroup";

// FR / EN switch.

export function LangToggle() {
  const { lang, setLang } = useLang();
  const options = LANGS.map((code) => ({
    value: code,
    label: code.toUpperCase(),
    content: code.toUpperCase(),
  }));
  return <ToggleGroup options={options} value={lang} onChange={setLang} />;
}
