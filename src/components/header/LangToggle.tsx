"use client";

import { useLang } from "@/contexts/LanguageContext";
import { LANGS } from "@/data/types";
import { ToggleGroup } from "@/components/ui/ToggleGroup";

export function LangToggle() {
  const { lang, setLang } = useLang();
  const options = LANGS.map((code) => ({
    value: code,
    label: code.toUpperCase(),
    content: code.toUpperCase(),
  }));
  return <ToggleGroup options={options} value={lang} onChange={setLang} />;
}
