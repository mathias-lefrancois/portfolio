"use client";

import { useLayoutEffect, useState } from "react";
import { PROJECT_TYPE_NAMES, type Depth } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { useDoor } from "@/shared/door/DoorContext";
import { siteContent } from "@/shared/data/siteContent";
import { formatPeriod } from "@/shared/lib/formatDate";
import { ArrowRight, Play } from "lucide-react";
import { ProjectDrawer } from "@/features/projects/ProjectDrawer";
import { IMAGE_HEIGHT, IMAGE_WIDTH } from "@/features/projects/imageSize";
import Image from "next/image";
import { Section } from "@/shared/ui/Section";
import { ExternalLink } from "@/shared/ui/ExternalLink";

type ProjectsSectionProps = {
  depth: Depth;
};

// Newest first: recruiter and dev read projects like a CV.
const PROJECTS = siteContent.projects.toSorted((a, b) =>
  b.startDate.localeCompare(a.startDate),
);

// Projects as an index: one row each, the whole row opens the drawer.
export function ProjectsSection({ depth }: ProjectsSectionProps) {
  const { lang } = useLang();
  const { targetRef } = useDoor();
  const [openId, setOpenId] = useState<string | null>(null);
  // Runs before DoorView's effect: a project sent from another door opens at once.
  useLayoutEffect(() => {
    const target = targetRef.current;
    if (PROJECTS.some((project) => project.id === target)) {
      // The dialog gives focus back to whatever had it before opening: the row, then.
      document
        .getElementById(target ?? "")
        ?.querySelector("button")
        ?.focus();
      setOpenId(target);
    }
  }, [targetRef]);
  const openProject = PROJECTS.find((project) => project.id === openId);
  return (
    <Section id="projects">
      <ul className="border-t border-border">
        {PROJECTS.map((project) => (
          <li
            key={project.id}
            id={project.id}
            // The line under the row lights up on hover and keyboard focus.
            className="group relative grid scroll-mt-36 grid-cols-1 items-center gap-x-7 gap-y-2 border-b border-border py-5 after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-accent after:shadow-[0_0_12px_var(--accent)] after:transition-transform after:duration-600 after:ease-[cubic-bezier(.2,.8,.2,1)] hover:after:scale-x-100 has-focus-visible:after:scale-x-100 md:grid-cols-[168px_minmax(0,1fr)_auto] wide:scroll-mt-24"
          >
            <Image
              src={project.image.src}
              alt=""
              width={IMAGE_WIDTH}
              height={IMAGE_HEIGHT}
              className="aspect-16/10 w-full object-cover shadow-[-2px_0_color-mix(in_oklab,var(--accent)_70%,transparent)] brightness-85 transition-[filter,scale] duration-500 group-hover:scale-104 group-hover:brightness-100 md:w-42"
            />
            <div>
              <h3 className="text-[clamp(28px,3.4vw,50px)] leading-[1.05] font-light tracking-tight">
                <button
                  type="button"
                  onClick={() => setOpenId(project.id)}
                  aria-haspopup="dialog"
                  // Stretched over the row: the whole row opens the drawer.
                  className="cursor-pointer text-left transition-colors group-hover:text-accent after:absolute after:inset-0 after:z-1 focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
                >
                  {project.name[lang]}
                </button>
              </h3>
              <p className="mt-2 max-w-[60ch] text-front-secondary">
                {project.context[lang]}
              </p>
              <p className="mt-1.5 text-sm text-front-muted">
                {formatPeriod(
                  project.startDate,
                  project.ongoing,
                  lang,
                  project.endDate,
                )}
                {depth !== "base" &&
                  `, ${project.stack.slice(0, 4).join(", ")}`}
              </p>
              <span
                aria-hidden="true"
                className="mt-3 inline-flex items-center gap-2 text-[15px] font-medium text-accent"
              >
                {siteContent.ui.seeDetails[lang]}
                <ArrowRight className="size-4" />
              </span>
            </div>
            {/* Above the stretched button, so these links stay clickable. */}
            <p className="relative z-2 flex gap-x-5 gap-y-1.5 text-[15px] select-none max-md:flex-wrap md:flex-col md:items-end md:gap-1.5">
              {/* Phone: on its own line, above the links. */}
              <span className="text-base text-front font-light text-[clamp(15px,3.4vw,20px)] max-md:basis-full">
                {PROJECT_TYPE_NAMES[project.type][lang]}
              </span>
              {project.demo === undefined && (
                <span className="text-front-muted">
                  {siteContent.ui.comingSoon[lang]}
                </span>
              )}
              {project.demo?.kind === "link" && (
                <ExternalLink href={project.demo.url}>
                  {siteContent.ui.demo[lang]}
                </ExternalLink>
              )}
              {project.demo?.kind === "video" && (
                <span className="flex items-center gap-1 py-1.5 text-front-muted">
                  <Play className="size-4" aria-hidden="true" />
                  {siteContent.ui.videoDemo[lang]}
                </span>
              )}
              <ExternalLink href={project.repoUrl}>
                {siteContent.ui.github}
              </ExternalLink>
            </p>
          </li>
        ))}
      </ul>
      <ProjectDrawer
        project={openProject}
        depth={depth}
        onClose={() => setOpenId(null)}
      />
    </Section>
  );
}
