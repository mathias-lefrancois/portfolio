"use client";

import {
  createContext,
  useEffect,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { Lang } from "@/data/site";
import { detectLang } from "@/lib/detectLang";

const STORAGE_KEY = "lang";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");
  useEffect(() => {
    const localLang: string | null = localStorage.getItem(STORAGE_KEY);
    const navigatorLang: string = navigator.language;
    // localStorage and navigator only exist in the browser, not during the static build,
    // so the language can only be read here, once, after the first render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLang(detectLang(localLang, navigatorLang));
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  function changeLang(newLang: Lang) {
    setLang(newLang);
    localStorage.setItem(STORAGE_KEY, newLang);
  }
  return (
    <LangContext value={{ lang, setLang: changeLang }}>{children}</LangContext>
  );
}

export function useLang() {
  const value = useContext(LangContext);
  if (value === null) {
    throw new Error("useLang() needs to be used inside LanguageProvider.");
  }
  return value;
}
