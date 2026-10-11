"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import type { SectionId } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { prefersReducedMotion } from "@/shared/lib/motion";

// Frame of every page section: its id, its title, a focus target for the contents,
// and its entrance, once, the first time it comes on screen.

type SectionProps = {
  id: SectionId;
  children: ReactNode;
};

export function Section({ id, children }: SectionProps) {
  const { lang } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  // Before paint: hidden from the very first frame, so a section never flashes in then out.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (section === null || prefersReducedMotion()) {
      return;
    }
    // Hidden only now that the script can show it again: without JavaScript, it stays visible.
    section.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      // Starts once the section is a little way into the screen, not on its very edge.
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={sectionRef}
      id={id}
      // Focusable by the contents links, not by Tab.
      tabIndex={-1}
      // Below 1100 px the contents bar sticks under the header: more room above.
      className="mb-[clamp(80px,12vh,120px)] scroll-mt-36 outline-none transition-[opacity,translate] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] data-[reveal=pending]:translate-y-6 data-[reveal=pending]:opacity-0 wide:scroll-mt-24"
    >
      <h2 className="section-title">{siteContent.sectionTitles[id][lang]}</h2>
      {children}
    </section>
  );
}
