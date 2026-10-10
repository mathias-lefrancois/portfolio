"use client";

import type { CSSProperties } from "react";
import type { LangLevel } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { Section } from "@/shared/ui/Section";

// Share of a full bar for each CEFR level; a native language fills it.
const LEVEL_SHARE: Record<LangLevel, number> = {
  A1: 1 / 6,
  A2: 2 / 6,
  B1: 3 / 6,
  B2: 4 / 6,
  C1: 5 / 6,
  C2: 1,
  Native: 1,
};

// Group titles are the bright, heavy line; the technologies stay discreet (K3).
const GROUP_TITLE =
  "mb-2.5 flex items-center gap-2.5 text-[15px] font-medium before:h-[0.85em] before:w-0.5 before:flex-none before:bg-accent before:shadow-[0_0_10px_1px_color-mix(in_oklab,var(--accent)_60%,transparent)] before:content-['']";

// Skills are plain facts with no text layers, so every door shows the same list.
export function SkillsSection() {
  const { lang } = useLang();
  return (
    <Section id="skills">
      <div className="grid gap-6.5">
        {/* Three columns from 600 px: narrower, the group titles get cramped. */}
        <div className="grid gap-4.5 min-[600px]:grid-cols-3 min-[600px]:gap-0">
          {siteContent.skills.map((group, index) => (
            <div
              key={index}
              className="min-[600px]:px-6 min-[600px]:pt-0.5 min-[600px]:pb-1 min-[600px]:shadow-[inset_1px_0_color-mix(in_oklab,var(--accent)_45%,var(--border-strong))] min-[600px]:first:pl-0 min-[600px]:first:shadow-none"
            >
              <h3 className={GROUP_TITLE}>{group.label[lang]}</h3>
              <ul className="flex flex-wrap font-mono text-[13px] text-front-muted min-[600px]:flex-col min-[600px]:gap-2">
                {group.items.map((item) => (
                  <li key={item} className="max-[599px]:slit-item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div>
          <h3 className={GROUP_TITLE}>{siteContent.ui.languages[lang]}</h3>
          <ul className="grid max-w-105 gap-3.5">
            {siteContent.languages.map((language) => (
              <li
                key={language.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1.5"
              >
                <span>{language.name[lang]}</span>
                <span className="text-sm text-front-muted">
                  {language.level === "Native"
                    ? siteContent.ui.native[lang]
                    : language.level}
                </span>
                {/* The level is already written: the bar only shows it. */}
                <span
                  aria-hidden="true"
                  className="col-span-full h-0.5 bg-border"
                >
                  <span
                    // Empty while the section waits to appear, then fills up to the level.
                    className="block h-full origin-left scale-x-(--level) bg-accent shadow-[0_0_8px_var(--accent)] transition-[scale] delay-200 duration-1100 ease-[cubic-bezier(.2,.8,.2,1)] in-data-[reveal=pending]:scale-x-0"
                    // A CSS variable is not a known style key for TypeScript.
                    style={
                      {
                        "--level": LEVEL_SHARE[language.level],
                      } as CSSProperties
                    }
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
