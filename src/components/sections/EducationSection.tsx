"use client";

import type { Depth } from "@/data/types";
import { useLang } from "@/contexts/LanguageContext";
import { siteContent } from "@/data/siteContent";
import { formatPeriod } from "@/lib/formatDate";
import { SeeDetailsButton } from "@/components/sections/SeeDetailsButton";

// Education, layered by depth: facts, then summary, then details.

type EducationSectionProps = {
  depth: Depth;
};

export function EducationSection({ depth }: EducationSectionProps) {
  const { lang } = useLang();
  return (
    <section id="education" className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <h2 className="mb-6 text-2xl font-medium">
        {siteContent.sectionTitles.education[lang]}
      </h2>
      <div className="flex flex-col gap-6">
        {siteContent.education.map((entry) => {
          return (
            <article
              key={entry.id}
              id={entry.id}
              tabIndex={-1} // focusable by "see details", not by Tab
              className="flex scroll-mt-20 flex-col gap-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <h3 className="text-lg font-medium">{entry.title[lang]}</h3>
              <p className="text-sm text-front-muted">{entry.place}</p>
              <p className="text-sm text-front-muted">
                {formatPeriod(
                  entry.startDate,
                  entry.ongoing,
                  lang,
                  entry.endDate,
                )}
              </p>
              {depth !== "base" && (
                <p className="mt-2 whitespace-pre-line">
                  {entry.summary[lang]}
                </p>
              )}
              {depth === "summary" && entry.details && (
                <SeeDetailsButton targetId={entry.id} />
              )}
              {depth !== "base" && depth == "details" && entry.details && (
                <p className="mt-2 text-sm">{entry.details[lang]}</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
