"use client";
import type { Depth } from "@/data/types";
import { useLang } from "@/contexts/LanguageContext";
import { siteContent } from "@/data/siteContent";

type EducationSectionProps = {
  depth: Depth;
};

export function EducationSection({ depth }: EducationSectionProps) {
  const { lang } = useLang();
  return (
    <section id="education">
      <h2>{siteContent.sectionTitles.education[lang]}</h2>
      <p>{depth}</p>
    </section>
  );
}
