"use client";

import type { ReactNode } from "react";
import type { SectionId } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";

// Frame of every page section: its id, its title, and a focus target for the contents.

type SectionProps = {
  id: SectionId;
  children: ReactNode;
};

export function Section({ id, children }: SectionProps) {
  const { lang } = useLang();
  return (
    <section
      id={id}
      // Focusable by the contents links, not by Tab.
      tabIndex={-1}
      // Below 1100 px the contents bar sticks under the header: more room above.
      className="mb-[clamp(80px,12vh,120px)] scroll-mt-36 outline-none wide:scroll-mt-24"
    >
      <h2 className="section-title">{siteContent.sectionTitles[id][lang]}</h2>
      {children}
    </section>
  );
}
