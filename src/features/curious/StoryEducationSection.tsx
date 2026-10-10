"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { formatPeriod } from "@/shared/lib/formatDate";
import { StoryRow, STORY_PLACEHOLDER } from "@/features/curious/StoryRow";
import { Section } from "@/shared/ui/Section";

// Oldest first: the curious door tells the path in order.
const EDUCATION = siteContent.education.toSorted((a, b) =>
  a.startDate.localeCompare(b.startDate),
);

export function StoryEducationSection() {
  const { lang } = useLang();
  return (
    <Section id="storyEducation">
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
    </Section>
  );
}
