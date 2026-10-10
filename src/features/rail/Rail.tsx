"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { SectionId } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";

// A section counts as started once its top passes this share of the screen.
const READING_LINE = 0.35;
const MIN_GAP = 30;
const WIDE = "(min-width: 68.8125rem)";

type RailProps = {
  sections: SectionId[];
};

// The rail of light on the left, and the contents: on a wide screen each name sits
// on the rail where its section starts, as a share of the page; narrower, a sticky bar.
export function Rail({ sections }: RailProps) {
  const { lang } = useLang();
  const railRef = useRef<HTMLSpanElement>(null);
  const [tops, setTops] = useState<number[] | null>(null);
  // Remeasured on mount, resize and language change: the only things that move the sections.
  useLayoutEffect(() => {
    function measure() {
      const rail = railRef.current;
      if (rail === null || !window.matchMedia(WIDE).matches) {
        setTops(null);
        return;
      }
      const railBox = rail.getBoundingClientRect();
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const next = sections.map((id) => {
        const section = document.getElementById(id);
        const sectionTop =
          (section?.getBoundingClientRect().top ?? 0) + window.scrollY;
        const start = sectionTop - window.innerHeight * READING_LINE;
        const share =
          maxScroll > 0 ? Math.min(Math.max(start / maxScroll, 0), 1) : 0;
        return railBox.top + share * railBox.height;
      });
      // Push names apart going down, then pull them back up if the last one overflows the rail.
      for (let i = 1; i < next.length; i++) {
        next[i] = Math.max(next[i], next[i - 1] + MIN_GAP);
      }
      for (let i = next.length - 1; i >= 0; i--) {
        const limit =
          i === next.length - 1 ? railBox.bottom : next[i + 1] - MIN_GAP;
        next[i] = Math.min(next[i], limit);
      }
      setTops(next);
    }
    measure();
    let frame: number | null = null;
    function handleResize() {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        measure();
      });
    }
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, [sections, lang]);
  return (
    <>
      <span
        ref={railRef}
        aria-hidden="true"
        // Ends well above the bottom: the last name stays easy to reach.
        className="fixed top-21 bottom-[15svh] left-(--rail-x) z-5 w-0.75 rounded-[3px] bg-[color-mix(in_oklab,var(--accent)_25%,transparent)] md:top-23"
      />
      <nav
        aria-label={siteContent.ui.contents[lang]}
        // Edge to edge, out of the page column: nothing shows on its sides.
        className="sticky top-16 z-9 -mr-4 mb-7.5 -ml-[calc(var(--rail-x)+26px)] bg-back pt-2.5 pr-4 pb-3 pl-[calc(var(--rail-x)+26px)] shadow-[0_1px_0_var(--border)] md:top-18 md:-mr-[clamp(16px,4vw,56px)] md:pr-[clamp(16px,4vw,56px)] wide:fixed wide:top-0 wide:left-0 wide:z-26 wide:m-0 wide:size-0 wide:bg-transparent wide:p-0 wide:shadow-none"
      >
        <ul className="flex gap-4 overflow-x-auto scrollbar-none wide:block wide:overflow-visible">
          {sections.map((id, index) => (
            <li
              key={id}
              // Off screen until measured, so no name flashes at the top.
              style={tops === null ? undefined : { top: `${tops[index]}px` }}
              className="shrink-0 wide:absolute wide:-top-25 wide:left-[calc(var(--rail-x)+1.5px)] wide:-mt-3.25 wide:flex wide:h-6.5 wide:w-50 wide:items-center wide:before:absolute wide:before:top-1/2 wide:before:-left-1 wide:before:-mt-1 wide:before:size-2 wide:before:rounded-full wide:before:bg-back wide:before:shadow-[inset_0_0_0_1.5px_var(--accent)] wide:before:content-['']"
            >
              <a
                href={`#${id}`}
                onClick={(event) => {
                  // A plain hash link would push a history entry the door switch reads as "back to the gate".
                  event.preventDefault();
                  const section = document.getElementById(id);
                  section?.scrollIntoView();
                  section?.focus({ preventScroll: true });
                }}
                className="block py-1 text-sm whitespace-nowrap text-front-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-focus wide:pl-5.5 wide:text-[15px]"
              >
                {siteContent.sectionTitles[id][lang]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
