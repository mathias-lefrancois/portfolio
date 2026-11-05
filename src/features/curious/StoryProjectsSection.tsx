"use client";

import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { PROJECT_TYPE_NAMES } from "@/shared/data/types";
import { formatPeriod } from "@/shared/lib/formatDate";
import { StoryRow } from "@/features/curious/StoryRow";
import { Section } from "@/shared/ui/Section";

// Oldest first: the curious door tells the path in order.
const PROJECTS = siteContent.projects.toSorted((a, b) =>
  a.startDate.localeCompare(b.startDate),
);

export function StoryProjectsSection() {
  const { lang } = useLang();
  return (
    <Section id="storyProjects">
      <ol>
        {PROJECTS.map((project) => (
          <StoryRow
            key={project.id}
            period={`${PROJECT_TYPE_NAMES[project.type][lang]}, ${formatPeriod(
              project.startDate,
              project.ongoing,
              lang,
              project.endDate,
            )}`}
            title={project.name[lang]}
            sub={project.context[lang]}
          >
            {project.story[lang]}
          </StoryRow>
        ))}
      </ol>
    </Section>
  );
}
