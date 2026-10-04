import type { Door, SectionId, Depth } from "@/data/types";
import type { ComponentType } from "react";
import { EducationSection } from "@/components/sections/EducationSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { StorySection } from "@/components/sections/StorySection";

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
  return (
    <div>
      {door.sections.map((id) => {
        const Section = SECTIONS[id];
        return <Section key={id} depth={door.depth} />;
      })}
    </div>
  );
}
