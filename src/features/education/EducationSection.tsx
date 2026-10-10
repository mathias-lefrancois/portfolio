"use client";

import type { Depth } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { formatPeriod } from "@/shared/lib/formatDate";

type EducationSectionProps = {
  depth: Depth;
};

// Newest first: recruiter and dev read education like a CV.
const EDUCATION = siteContent.education.toSorted((a, b) =>
  b.startDate.localeCompare(a.startDate),
);

// Education as a timeline (D2): one tick per diploma, the current one glows.
export function EducationSection({ depth }: EducationSectionProps) {
  const { lang } = useLang();
  return (
    <section id="education" className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <h2 className="section-title">
        {siteContent.sectionTitles.education[lang]}
      </h2>
      {/* The line of the timeline, behind the ticks. */}
      <ol className="relative before:absolute before:top-2 before:bottom-2 before:left-1.5 before:w-0.5 before:bg-[color-mix(in_oklab,var(--accent)_30%,transparent)] sm:before:left-[calc(11em+11px)]">
        {EDUCATION.map((entry) => (
          <li
            key={entry.id}
            className="group grid grid-cols-[14px_minmax(0,1fr)] gap-x-3.5 pt-3.5 pb-5.5 sm:grid-cols-[11em_24px_minmax(0,1fr)] sm:gap-x-0"
            data-now={entry.ongoing || undefined}
          >
            <span className="col-start-2 row-start-1 pt-0.5 text-sm text-front-muted group-data-now:text-accent sm:col-start-1 sm:pr-3.5 sm:text-right">
              {formatPeriod(
                entry.startDate,
                entry.ongoing,
                lang,
                entry.endDate,
              )}
            </span>
            <span
              aria-hidden="true"
              className="relative z-1 col-start-1 row-start-1 mt-2.75 h-0.5 w-3.5 justify-self-center bg-accent group-data-now:h-0.75 group-data-now:w-5.5 group-data-now:shadow-[0_0_12px_2px_var(--accent)] sm:col-start-2"
            />
            <div className="col-start-2 min-w-0 sm:col-start-3 sm:pl-4.5">
              <h3 className="text-[19px] font-medium">{entry.title[lang]}</h3>
              <p className="text-[15px] text-front-muted">{entry.place}</p>
              {depth !== "base" && (
                <p className="mt-2 max-w-[62ch] whitespace-pre-line">
                  {entry.summary[lang]}
                </p>
              )}
              {depth === "details" && entry.details && (
                <p className="mt-2 max-w-[62ch] text-sm text-front-secondary">
                  {entry.details[lang]}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
