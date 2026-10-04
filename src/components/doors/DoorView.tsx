"use client";

import type { Door, SectionId, Depth } from "@/data/types";
import { useEffect, useLayoutEffect, type ComponentType } from "react";
import { EducationSection } from "@/components/sections/EducationSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { StorySection } from "@/components/sections/StorySection";
import { useDoor } from "@/contexts/DoorContext";

const STORAGE_PREFIX = "scroll-";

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
  useLayoutEffect(() => {
    const target = targetRef.current;
    if (target !== null) {
      // One-shot request from "see details": it wins over the remembered position.
      targetRef.current = null;
      document.getElementById(target)?.scrollIntoView();
    } else {
      const position = Number(sessionStorage.getItem(STORAGE_PREFIX + door.id));
      window.scrollTo(0, position);
    }
  }, [door.id, targetRef]);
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
