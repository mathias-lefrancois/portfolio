"use client";
import type { Depth } from "@/data/types";
import { useLang } from "@/contexts/LanguageContext";
import { siteContent } from "@/data/siteContent";

type StorySectionProps = {
  depth: Depth;
};

export function StorySection({ depth }: StorySectionProps) {
  const { lang } = useLang();
  return (
    <section id="story">
      <h2>{siteContent.sectionTitles.story[lang]}</h2>
      <p>{depth}</p>
    </section>
  );
}
