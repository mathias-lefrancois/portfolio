"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";

// Skills are plain facts with no text layers, so every door shows the same list.
export function SkillsSection() {
  const { lang } = useLang();
  return (
    <section id="skills" className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <h2 className="mb-6 text-2xl font-medium">
        {siteContent.sectionTitles.skills[lang]}
      </h2>
      <div className="flex flex-col gap-6">
        {siteContent.skills.map((group, index) => (
          <div key={index}>
            <h3 className="text-lg font-medium">{group.label[lang]}</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded border border-border px-2 py-1 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-lg font-medium">
            {siteContent.ui.languages[lang]}
          </h3>
          <ul className="mt-2 flex flex-col gap-1 text-sm">
            {siteContent.languages.map((language) => (
              <li key={language.id} className="flex gap-2">
                <span>{language.name[lang]}</span>
                <span className="text-front-muted">
                  {language.level === "Native"
                    ? siteContent.ui.native[lang]
                    : language.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
