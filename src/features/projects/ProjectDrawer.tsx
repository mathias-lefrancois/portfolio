"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { Depth, DetailKind, Project } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { useDoor } from "@/shared/door/DoorContext";
import { siteContent } from "@/shared/data/siteContent";
import { formatPeriod } from "@/shared/lib/formatDate";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleDashed,
  X,
  type LucideIcon,
} from "lucide-react";
import { CodeBlock } from "@/features/projects/CodeBlock";
import { IMAGE_HEIGHT, IMAGE_WIDTH } from "@/features/projects/imageSize";
import Image from "next/image";

// One project in full, in a native <dialog> sliding from the right.

const KIND_ICONS: Record<DetailKind, LucideIcon> = {
  done: Check,
  regret: X,
  todo: CircleDashed,
};

type ProjectDrawerProps = {
  ref: RefObject<HTMLDialogElement | null>;
  project: Project | undefined;
  depth: Depth;
  onClose: () => void;
};

export function ProjectDrawer({
  ref,
  project,
  depth,
  onClose,
}: ProjectDrawerProps) {
  const { lang } = useLang();
  const { setDoor, targetRef } = useDoor();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (project !== undefined && dialog !== null && !dialog.open) {
      dialog.showModal();
      // The title, not the close button: the reader starts with the project.
      titleRef.current?.focus();
    }
  }, [project, ref]);
  const demo = project?.demo;
  return (
    <dialog
      ref={ref}
      aria-labelledby="drawer-title"
      onClose={() => {
        videoRef.current?.pause();
        onClose();
      }}
      // Backdrop clicks land on <dialog> itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          ref.current?.close();
        }
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(760px,100%)] max-w-none overflow-y-auto border-l-2 border-accent bg-raised p-0 text-front shadow-[-20px_0_80px_#000] backdrop:bg-black/60"
    >
      {project !== undefined && (
        <div className="px-[clamp(18px,4vw,48px)] pb-20">
          <div className="sticky top-0 z-3 -mx-[clamp(18px,4vw,48px)] mb-2 flex justify-end bg-raised px-[clamp(18px,4vw,48px)] py-3.5 shadow-[0_10px_14px_-10px_rgb(0_0_0/0.6)]">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="line-button flex cursor-pointer items-center gap-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-focus"
            >
              {siteContent.ui.close[lang]}
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <figure className="mb-4 shadow-[inset_2px_0_color-mix(in_oklab,var(--accent)_70%,transparent)]">
            {demo?.kind === "video" ? (
              <video
                ref={videoRef}
                src={demo.src[lang]}
                poster={demo.poster[lang]}
                controls
                preload="none"
                playsInline
                className="aspect-video w-full"
              />
            ) : demo?.kind === "link" ? (
              // The picture leads to the live demo.
              <a href={demo.url} target="_blank" rel="noopener">
                <Image
                  src={project.image.src}
                  alt={project.image.alt[lang]}
                  width={IMAGE_WIDTH}
                  height={IMAGE_HEIGHT}
                  className="aspect-16/10 w-full object-cover"
                />
              </a>
            ) : (
              <Image
                src={project.image.src}
                alt={project.image.alt[lang]}
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT}
                className="aspect-16/10 w-full object-cover"
              />
            )}
            <figcaption className="px-3 py-2 text-[13px] text-front-muted">
              {project.image.caption[lang]}
            </figcaption>
          </figure>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
            <h3
              ref={titleRef}
              id="drawer-title"
              tabIndex={-1}
              className="text-[clamp(32px,3.4vw,46px)] font-light outline-none"
            >
              {project.name[lang]}
            </h3>
            <span className="text-sm text-front-muted">
              {formatPeriod(
                project.startDate,
                project.ongoing,
                lang,
                project.endDate,
              )}
            </span>
          </div>
          <p className="mt-2 text-front-secondary">{project.context[lang]}</p>
          {depth !== "base" && (
            <>
              <ul className="mt-3 flex flex-wrap font-mono text-xs text-front-secondary">
                {project.stack.map((tech) => (
                  <li key={tech} className="slit-item">
                    {tech}
                  </li>
                ))}
              </ul>
              <p className="mt-3 max-w-[64ch] whitespace-pre-line">
                {project.summary[lang]}
              </p>
            </>
          )}
          {depth === "details" && (
            <div className="mt-4.5 grid gap-4">
              {project.details.map((section, sectionIndex) => {
                const Icon = KIND_ICONS[section.kind ?? "done"];
                return (
                  <div key={sectionIndex}>
                    <h4 className="mb-1.5 font-medium text-accent">
                      {section.title[lang]}
                    </h4>
                    <ul className="flex flex-col gap-1.5">
                      {section.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="grid grid-cols-[1.15em_minmax(0,1fr)] items-start gap-x-2.5"
                        >
                          <Icon
                            aria-hidden="true"
                            className={`mt-[0.22em] size-[1.15em] ${section.kind === undefined ? "text-accent" : "text-front-muted"}`}
                          />
                          <div className="flex min-w-0 flex-col gap-2">
                            {item[lang]}
                            {item.code !== undefined && (
                              <CodeBlock code={item.code} />
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
          <p className="mt-5 flex flex-wrap gap-x-6.5 gap-y-2.5 text-[15px]">
            {demo?.kind === "link" && (
              <a
                href={demo.url}
                target="_blank"
                rel="noopener"
                className="line-button flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-focus"
              >
                {siteContent.ui.demo[lang]}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener"
              className="line-button flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-focus"
            >
              {siteContent.ui.github}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            {depth === "summary" && project.details.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  // Read by the dev view when it opens: it scrolls there and opens this project.
                  targetRef.current = project.id;
                  ref.current?.close();
                  setDoor("dev");
                }}
                className="line-button-main flex cursor-pointer items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-focus"
              >
                {siteContent.ui.allDetails[lang]}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            )}
          </p>
        </div>
      )}
    </dialog>
  );
}
