"use client";
import type { Depth } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { formatPeriod } from "@/shared/lib/formatDate";
import { Check } from "lucide-react";
import { SeeDetailsButton } from "@/shared/door/SeeDetailsButton";
import { CodeBlock } from "@/features/projects/CodeBlock";
import { LINK_CLASSES } from "@/shared/ui/linkClasses";
import { VideoDemoButton } from "./VideoDemoButton";

type ProjectsSectionProps = {
  depth: Depth;
};

// Projects. Unlike other sections, details replace the summary (they overlap).
export function ProjectsSection({ depth }: ProjectsSectionProps) {
  const { lang } = useLang();
  return (
    <section id="projects" className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <h2 className="mb-6 text-2xl font-medium">
        {siteContent.sectionTitles.projects[lang]}
      </h2>
      <div className="flex flex-col gap-6">
        {siteContent.projects.map((entry) => {
          return (
            <article
              key={entry.id}
              id={entry.id}
              tabIndex={-1} // focusable by "see details", not by Tab
              className="flex scroll-mt-20 flex-col gap-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <h3 className="text-lg font-medium">{entry.name[lang]}</h3>
              <p className="text-sm text-front-muted">{entry.context[lang]}</p>
              <p className="text-sm text-front-muted">
                {formatPeriod(
                  entry.startDate,
                  entry.ongoing,
                  lang,
                  entry.endDate,
                )}
              </p>
              <div className="mt-1 flex gap-4 text-sm">
                {/* No demo yet: "coming soon". */}
                {entry.demo === undefined && (
                  <span className="text-front-muted">
                    {siteContent.ui.comingSoon[lang]}
                  </span>
                )}
                {entry.demo && entry.demo.kind === "link" && (
                  <a href={entry.demo.url} className={LINK_CLASSES}>
                    {siteContent.ui.demo[lang]}
                  </a>
                )}
                {entry.demo && entry.demo.kind === "video" && (
                  <VideoDemoButton
                    src={entry.demo.src}
                    poster={entry.demo.poster}
                    title={entry.name[lang]}
                  />
                )}
                {entry.repoUrl && (
                  <a href={entry.repoUrl} className={LINK_CLASSES}>
                    {siteContent.ui.github}
                  </a>
                )}
              </div>
              {depth === "summary" && (
                <p className="mt-2 whitespace-pre-line">
                  {entry.summary[lang]}
                </p>
              )}
              {depth === "summary" && entry.details.length > 0 && (
                <SeeDetailsButton targetId={entry.id} />
              )}
              {depth === "details" &&
                entry.details.map((section, sectionIndex) => {
                  return (
                    <div key={sectionIndex} className="mt-3">
                      <h4 className="text-sm font-medium">
                        {section.title[lang]}
                      </h4>
                      <ul className="mt-1 flex flex-col gap-1 text-sm">
                        {section.items.map((item, itemIndex) => {
                          return (
                            <li
                              key={itemIndex}
                              className="flex items-start gap-2"
                            >
                              <Check
                                className="mt-0.5 size-4 shrink-0 text-accent"
                                aria-hidden="true"
                              />
                              <div className="flex min-w-0 flex-1 flex-col gap-2">
                                {item[lang]}
                                {item.code !== undefined && (
                                  <CodeBlock code={item.code} />
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
            </article>
          );
        })}
      </div>
    </section>
  );
}
