"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { LANGS } from "@/shared/data/types";
import { prefersReducedMotion } from "@/shared/lib/motion";
import { rewrite, textsOnScreen } from "@/shared/lang/rewrite";

// FR / EN switch, on the gate and in the header.

export function LangToggle() {
  const { lang, setLang } = useLang();
  // Read on click, compared once the new language is in the page.
  const beforeRef = useRef<Map<HTMLElement, string> | null>(null);
  // The line only travels after a click: the language detected on load just sets it in place.
  const [clicked, setClicked] = useState<boolean>(false);
  // Layout effect: the new text is in the DOM, not yet painted, so it never shows before its animation.
  useLayoutEffect(() => {
    if (beforeRef.current !== null) {
      rewrite(beforeRef.current);
      beforeRef.current = null;
    }
  }, [lang]);
  return (
    <div
      role="group"
      aria-label={siteContent.ui.language[lang]}
      className="relative grid auto-cols-fr grid-flow-col"
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === lang}
          onClick={() => {
            if (code !== lang && !prefersReducedMotion()) {
              beforeRef.current = textsOnScreen();
            }
            setClicked(true);
            setLang(code);
          }}
          className="min-h-10 min-w-8.5 cursor-pointer px-1.5 text-sm font-medium text-front-muted hover:text-front focus-visible:outline-2 focus-visible:outline-focus aria-pressed:text-front"
        >
          {code.toUpperCase()}
        </button>
      ))}
      {/* One line under the group, moved to the active language: it travels from one to the other. */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-0.5 w-(--share) translate-x-[calc(var(--index)*100%)] bg-accent shadow-[0_0_8px_var(--accent)] ${clicked ? "transition-[translate] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none" : ""}`}
        // CSS variables are not known style keys for TypeScript.
        style={
          {
            "--index": LANGS.indexOf(lang),
            "--share": `${100 / LANGS.length}%`,
          } as CSSProperties
        }
      />
    </div>
  );
}
