"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { formatPeriod } from "@/shared/lib/formatDate";
import { StoryRow, STORY_PLACEHOLDER } from "@/features/curious/StoryRow";

// Oldest first: the curious door tells the path in order.
const PROJECTS = siteContent.projects.toSorted((a, b) =>
  a.startDate.localeCompare(b.startDate),
);

export function StoryProjectsSection() {
  const { lang } = useLang();
  return (
    <section id="storyProjects" className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <h2 className="section-title">
        {siteContent.sectionTitles.storyProjects[lang]}
      </h2>
      <ol>
        {PROJECTS.map((project) => (
          <StoryRow
            key={project.id}
            period={formatPeriod(
              project.startDate,
              project.ongoing,
              lang,
              project.endDate,
            )}
            title={project.name[lang]}
            sub={project.context[lang]}
          >
            {project.story?.[lang] ?? STORY_PLACEHOLDER}
          </StoryRow>
        ))}
      </ol>
    </section>
  );
}
