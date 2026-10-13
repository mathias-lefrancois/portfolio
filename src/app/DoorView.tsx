"use client";

import type { Door, SectionId, Depth } from "@/shared/data/types";
import { useEffect, useLayoutEffect, useRef, type ComponentType } from "react";
import { EducationSection } from "@/features/education/EducationSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { SkillsSection } from "@/features/skills/SkillsSection";
import { ContactSection } from "@/features/contact/ContactSection";
import { StorySection } from "@/features/curious/StorySection";
import { StoryEducationSection } from "@/features/curious/StoryEducationSection";
import { StoryProjectsSection } from "@/features/curious/StoryProjectsSection";
import { Header } from "@/features/header/Header";
import { Hero } from "@/features/hero/Hero";
import { Rail } from "@/features/rail/Rail";
import { useDoor } from "@/shared/door/DoorContext";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";

// One door's view: its sections, in its order and depth.

const STORAGE_PREFIX = "scroll-";
// The page column, right of the rail; wide screens keep room for the contents names.
const COLUMN =
  "mr-(--column-end) ml-(--column-x) max-w-280 wide:ml-[calc(var(--rail-x)+270px)]";

// Same props for all, so any section fits any door.
const SECTIONS: Record<SectionId, ComponentType<{ depth: Depth }>> = {
  education: EducationSection,
  projects: ProjectsSection,
  skills: SkillsSection,
  contact: ContactSection,
  story: StorySection,
  storyEducation: StoryEducationSection,
  storyProjects: StoryProjectsSection,
};

type DoorViewProps = {
  door: Door;
};

export function DoorView({ door }: DoorViewProps) {
  const { targetRef } = useDoor();
  const { lang } = useLang();
  const { legal, contact } = siteContent;
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Layout effect: scroll before paint, no visible jump.
  useLayoutEffect(() => {
    const target = targetRef.current;
    if (target !== null) {
      // "See details" target wins over the saved position.
      targetRef.current = null;
      // The projects section has already put the focus on the entry's button.
      document.getElementById(target)?.scrollIntoView();
    } else {
      const position = Number(sessionStorage.getItem(STORAGE_PREFIX + door.id));
      window.scrollTo(0, position);
      // Announces the new view; preventScroll keeps the restored position.
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [door.id, targetRef]);
  // Save the position, at most once per frame.
  useEffect(() => {
    let frame: number | null = null;
    function handleScroll() {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        sessionStorage.setItem(
          STORAGE_PREFIX + door.id,
          window.scrollY.toString(),
        );
        frame = null;
      });
    }
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      // A pending frame would save under the wrong door.
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, [door.id]);
  return (
    // Over the gate during a passage, hence its own background; phone: room for the bottom door bar.
    <div
      data-view
      className="relative z-40 min-h-dvh bg-back pb-[calc(var(--door-bar-h)+env(safe-area-inset-bottom))] md:pb-0"
    >
      <Header />
      {/* The main content, outside the header so it stays the page's banner. */}
      <main className={COLUMN}>
        <Hero door={door} headingRef={headingRef} />
        <Rail sections={door.sections} />
        {door.sections.map((id) => {
          const Section = SECTIONS[id];
          return <Section key={id} depth={door.depth} />;
        })}
      </main>
      <footer
        className={`${COLUMN} flex flex-col gap-1.5 border-t border-border py-8 text-[11px] text-front-muted`}
      >
        <h2 className="text-xs font-medium text-front-secondary">
          {legal.title[lang]}
        </h2>
        <p>
          {legal.publisher[lang]}{" "}
          <a
            href={`mailto:${contact.email}`}
            className="hover:text-accent focus-visible:outline-2 focus-visible:outline-focus"
          >
            {contact.email}
          </a>
        </p>
        <p>{legal.host[lang]}</p>
        <p>{legal.analytics[lang]}</p>
      </footer>
    </div>
  );
}
