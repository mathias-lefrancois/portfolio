"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { formatPeriod } from "@/shared/lib/formatDate";
import { StoryRow, STORY_PLACEHOLDER } from "@/features/curious/StoryRow";

// Oldest first: the curious door tells the path in order.
const EDUCATION = siteContent.education.toSorted((a, b) =>
  a.startDate.localeCompare(b.startDate),
);

export function StoryEducationSection() {
  const { lang } = useLang();
  return (
    <section
      id="storyEducation"
      className="mx-auto max-w-3xl px-4 py-8 md:px-8"
    >
      <h2 className="section-title">
        {siteContent.sectionTitles.storyEducation[lang]}
      </h2>
      <ol>
        {EDUCATION.map((entry) => (
          <StoryRow
            key={entry.id}
            period={formatPeriod(
              entry.startDate,
              entry.ongoing,
              lang,
              entry.endDate,
            )}
            title={entry.title[lang]}
            sub={entry.place}
          >
            {entry.story?.[lang] ?? STORY_PLACEHOLDER}
          </StoryRow>
        ))}
      </ol>
    </section>
  );
}
