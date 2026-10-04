"use client";
import type { Depth } from "@/data/types";
import { useLang } from "@/contexts/LanguageContext";
import { siteContent } from "@/data/siteContent";

type SkillsSectionProps = {
  depth: Depth;
};

export function SkillsSection({ depth }: SkillsSectionProps) {
  const { lang } = useLang();
  return (
    <section id="skills">
      <h2>{siteContent.sectionTitles.skills[lang]}</h2>
      <p>{depth}</p>
    </section>
  );
}
