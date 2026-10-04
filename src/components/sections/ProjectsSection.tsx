"use client";
import type { Depth } from "@/data/types";
import { useLang } from "@/contexts/LanguageContext";
import { siteContent } from "@/data/siteContent";

type ProjectsSectionProps = {
  depth: Depth;
};

export function ProjectsSection({ depth }: ProjectsSectionProps) {
  const { lang } = useLang();
  return (
    <section id="projects">
      <h2>{siteContent.sectionTitles.projects[lang]}</h2>
      <p>{depth}</p>
    </section>
  );
}
