"use client";

import type { Door, SectionId, Depth } from "@/shared/data/types";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  type ComponentType,
} from "react";
import { EducationSection } from "@/features/education/EducationSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { SkillsSection } from "@/features/skills/SkillsSection";
import { ContactSection } from "@/features/contact/ContactSection";
import { StorySection } from "@/features/curious/StorySection";
import { Header } from "@/features/header/Header";
import { useDoor } from "@/shared/door/DoorContext";
import { useLang } from "@/shared/lang/LanguageContext";

// One door's view: its sections, in its order and depth.

const STORAGE_PREFIX = "scroll-";

// Same props for all, so any section fits any door.
const SECTIONS: Record<SectionId, ComponentType<{ depth: Depth }>> = {
  education: EducationSection,
  projects: ProjectsSection,
  skills: SkillsSection,
  contact: ContactSection,
  story: StorySection,
};

type DoorViewProps = {
  door: Door;
};

export function DoorView({ door }: DoorViewProps) {
  const { targetRef } = useDoor();
  const { lang } = useLang();
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Layout effect: scroll before paint, no visible jump.
  useLayoutEffect(() => {
    const target = targetRef.current;
    if (target !== null) {
      // "See details" target wins over the saved position.
      targetRef.current = null;
      const entry = document.getElementById(target);
      entry?.scrollIntoView();
      // Keyboard users go on from the entry, not from the header.
      entry?.focus({ preventScroll: true });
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
    <div>
      <Header />
      {/* Screen readers only: the header switch already shows the door. */}
      <h1 ref={headingRef} tabIndex={-1} className="sr-only">
        {door.label[lang]}
      </h1>
      {door.sections.map((id) => {
        const Section = SECTIONS[id];
        return <Section key={id} depth={door.depth} />;
      })}
    </div>
  );
}
