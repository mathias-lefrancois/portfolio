"use client";
import type { Depth } from "@/data/types";
import { useLang } from "@/contexts/LanguageContext";
import { siteContent } from "@/data/siteContent";

type ContactSectionProps = {
  depth: Depth;
};

export function ContactSection({ depth }: ContactSectionProps) {
  const { lang } = useLang();
  return (
    <section id="contact">
      <h2>{siteContent.sectionTitles.contact[lang]}</h2>
      <p>{depth}</p>
    </section>
  );
}
