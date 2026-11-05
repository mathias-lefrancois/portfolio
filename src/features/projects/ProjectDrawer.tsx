"use client";

import { useEffect, useRef, useState } from "react";
import {
  PROJECT_TYPE_NAMES,
  type Depth,
  type DetailKind,
  type Project,
} from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { useDoor } from "@/shared/door/DoorContext";
import { siteContent } from "@/shared/data/siteContent";
import { formatPeriod } from "@/shared/lib/formatDate";
import {
  ArrowRight,
  Check,
  CircleDashed,
  X,
  type LucideIcon,
} from "lucide-react";
import { CodeBlock } from "@/features/projects/CodeBlock";
import { IMAGE_HEIGHT, IMAGE_WIDTH } from "@/features/projects/imageSize";
import Image from "next/image";
import { ExternalLink } from "@/shared/ui/ExternalLink";

// One project in full, in a native <dialog> sliding from the right.

const KIND_ICONS: Record<DetailKind, LucideIcon> = {
  done: Check,
  regret: X,
  todo: CircleDashed,
};

type ProjectDrawerProps = {
  project: Project | undefined;
  depth: Depth;
  onClose: () => void;
};

export function ProjectDrawer({ project, depth, onClose }: ProjectDrawerProps) {
  const { lang } = useLang();
  const { setDoor, targetRef } = useDoor();
  const ref = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // The last project shown stays in the drawer while it slides out after closing.
  const [shown, setShown] = useState<Project | undefined>(project);
  if (project !== undefined && project !== shown) {
    setShown(project);
  }
  useEffect(() => {
    const dialog = ref.current;
    if (project !== undefined && dialog !== null && !dialog.open) {
      dialog.showModal();
      // The title, not the close button: the reader starts with the project.
      titleRef.current?.focus();
    }
  }, [project]);
  const demo = shown?.demo;
  const picture = shown !== undefined && (
    <Image
      src={shown.image.src}
      alt={shown.image.alt[lang]}
      width={IMAGE_WIDTH}
      height={IMAGE_HEIGHT}
      className="aspect-16/10 w-full object-cover"
    />
  );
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
      // Slides in from the right and back out; display and overlay keep it shown and on top until the end.
      className="fixed inset-y-0 right-0 left-auto z-50 m-0 h-dvh max-h-none w-[min(760px,100%)] max-w-none translate-x-full overflow-y-auto border-l-2 border-accent bg-raised p-0 text-front shadow-[-20px_0_80px_#000] transition-[translate,display,overlay] transition-discrete duration-400 ease-[cubic-bezier(.2,.8,.2,1)] backdrop:bg-black/0 backdrop:transition-[background-color,display,overlay] backdrop:transition-discrete backdrop:duration-400 open:translate-x-0 open:backdrop:bg-black/60 starting:open:translate-x-full starting:open:backdrop:bg-black/0 motion-reduce:transition-none motion-reduce:backdrop:transition-none"
    >
      {shown !== undefined && (
        <div className="px-[clamp(18px,4vw,48px)] pb-20">
          <div className="sticky top-0 z-3 -mx-[clamp(18px,4vw,48px)] mb-2 flex justify-end bg-raised px-[clamp(18px,4vw,48px)] py-3.5 shadow-[0_10px_14px_-10px_rgb(0_0_0/0.6)]">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="line-button flex cursor-pointer items-center gap-1.5 text-sm font-medium"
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
                {picture}
              </a>
            ) : (
              picture
            )}
            <figcaption className="px-3 py-2 text-[13px] text-front-muted">
              {shown.image.caption[lang]}
            </figcaption>
          </figure>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
            <h3
              ref={titleRef}
              id="drawer-title"
              tabIndex={-1}
              className="text-[clamp(32px,3.4vw,46px)] font-light outline-none"
            >
              {shown.name[lang]}
            </h3>
            <span className="text-sm text-front-muted">
              {PROJECT_TYPE_NAMES[shown.type][lang]},{" "}
              {formatPeriod(
                shown.startDate,
                shown.ongoing,
                lang,
                shown.endDate,
              )}
            </span>
          </div>
          <p className="mt-2 text-front-secondary">{shown.context[lang]}</p>
          {depth !== "base" && (
            <>
              <ul className="mt-3 flex flex-wrap font-mono text-xs text-front-secondary">
                {shown.stack.map((tech) => (
                  <li key={tech} className="slit-item">
                    {tech}
                  </li>
                ))}
              </ul>
              <p className="mt-3 max-w-[64ch] whitespace-pre-line">
                {shown.summary[lang]}
              </p>
            </>
          )}
          {depth === "details" && (
            <div className="mt-4.5 grid gap-4">
              {shown.details.map((section, sectionIndex) => {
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
              <ExternalLink href={demo.url}>
                {siteContent.ui.demo[lang]}
              </ExternalLink>
            )}
            <ExternalLink href={shown.repoUrl}>
              {siteContent.ui.github}
            </ExternalLink>
            {depth === "summary" && shown.details.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  // Read by the dev view when it opens: it scrolls there and opens this shown.
                  targetRef.current = shown.id;
                  ref.current?.close();
                  setDoor("dev");
                }}
                className="line-button-main flex cursor-pointer items-center gap-1.5"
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
