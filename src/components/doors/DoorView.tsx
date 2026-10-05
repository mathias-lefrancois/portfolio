"use client";

import type { Door, SectionId, Depth } from "@/data/types";
import { useEffect, useLayoutEffect, type ComponentType } from "react";
import { EducationSection } from "@/components/sections/EducationSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { StorySection } from "@/components/sections/StorySection";
import { useDoor } from "@/contexts/DoorContext";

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
  // Layout effect: scroll before paint, no visible jump.
  useLayoutEffect(() => {
    const target = targetRef.current;
    if (target !== null) {
      // "See details" target wins over the saved position.
      targetRef.current = null;
      document.getElementById(target)?.scrollIntoView();
    } else {
      const position = Number(sessionStorage.getItem(STORAGE_PREFIX + door.id));
      window.scrollTo(0, position);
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
      {door.sections.map((id) => {
        const Section = SECTIONS[id];
        return <Section key={id} depth={door.depth} />;
      })}
    </div>
  );
}
