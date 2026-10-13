"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { SectionId } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { prefersReducedMotion } from "@/shared/lib/motion";

// A section counts as started once its top passes this share of the screen.
const READING_LINE = 0.35;
const MIN_GAP = 30;

type RailProps = {
  sections: SectionId[];
};

// The rail of light on the left, and the contents: on a wide screen each name sits
// on the rail where its section starts, as a share of the page; narrower, a sticky bar.
export function Rail({ sections }: RailProps) {
  const { lang } = useLang();
  const railRef = useRef<HTMLSpanElement>(null);
  const navRef = useRef<HTMLElement>(null);
  // Where each name sits on the rail, as a share of it: read on every scroll, so a ref, not state.
  const marksRef = useRef<number[] | null>(null);
  // Top of each section in the page, measured with the rest, never on scroll.
  const sectionTopsRef = useRef<number[]>([]);
  const [tops, setTops] = useState<number[] | null>(null);
  const [active, setActive] = useState<number>(-1);
  // Remeasured whenever something on the page changes size (language, late fonts, window):
  // any of them moves the sections.
  useLayoutEffect(() => {
    function measure() {
      sectionTopsRef.current = sections.map(
        (id) =>
          (document.getElementById(id)?.getBoundingClientRect().top ?? 0) +
          window.scrollY,
      );
      const rail = railRef.current;
      const nav = navRef.current;
      // Asks the CSS which layout it shows, so the breakpoint lives in one place.
      if (
        rail === null ||
        nav === null ||
        getComputedStyle(nav).position !== "fixed"
      ) {
        marksRef.current = null;
        setTops(null);
        return;
      }
      const railBox = rail.getBoundingClientRect();
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const next = sectionTopsRef.current.map((sectionTop) => {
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
      marksRef.current = next.map(
        (top) => (top - railBox.top) / railBox.height,
      );
      setTops(next);
    }
    // Fills the rail and lights the name its light has reached: one computation for both, so they agree.
    function follow() {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0
          ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
          : 0;
      // Straight to CSS: a state here would re-render the rail on every frame.
      railRef.current?.style.setProperty("--progress", progress.toString());
      const marks = marksRef.current;
      let current = -1;
      sections.forEach((id, index) => {
        if (marks !== null) {
          if (progress >= marks[index]) current = index;
        } else {
          // No names on the rail: the section in the upper half of the screen is the current one.
          if (
            sectionTopsRef.current[index] <
            window.scrollY + window.innerHeight / 2
          )
            current = index;
        }
      });
      setActive(current);
    }
    measure();
    follow();
    let frame: number | null = null;
    // Kept apart from the frame: a scroll already waiting must not swallow a measurement.
    let measureDue = false;
    function schedule() {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        if (measureDue) {
          measureDue = false;
          measure();
        }
        follow();
      });
    }
    function handleResize() {
      measureDue = true;
      schedule();
    }
    function handleScroll() {
      schedule();
    }
    // The window too: its height alone changes the reading line without resizing the page.
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    const observer = new ResizeObserver(handleResize);
    const column = railRef.current?.parentElement;
    if (column) {
      [...column.children].forEach((child) => observer.observe(child));
    }
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, [sections]);
  return (
    <>
      <span
        ref={railRef}
        data-rail
        aria-hidden="true"
        // Ends well above the bottom: the last name stays easy to reach.
        // Above the phone's contents bar, whose opaque background would otherwise cut it.
        className="fixed top-[calc(var(--header-h)+20px)] bottom-[15svh] left-[calc(var(--rail-x)+env(safe-area-inset-left))] z-10 w-0.75 rounded-[3px] bg-[color-mix(in_oklab,var(--accent)_25%,transparent)]"
      >
        {/* The light: --progress (0 to 1) is written by follow(). Height, not scale: a scale would squash the glow. */}
        <span className="absolute inset-x-0 top-0 h-[calc(var(--progress,0)*100%)] rounded-[3px] bg-accent shadow-[0_0_18px_2px_var(--accent)]" />
      </span>
      <nav
        ref={navRef}
        aria-label={siteContent.ui.contents[lang]}
        // Edge to edge, out of the page column: nothing shows on its sides.
        // Its bottom line starts with the names, so it never crosses the rail.
        className="sticky top-(--header-h) z-9 -mr-(--column-end) mb-7.5 -ml-(--column-x) bg-back pt-2.5 pr-(--column-end) pb-3 pl-(--column-x) after:absolute after:right-0 after:bottom-0 after:left-(--column-x) after:h-px after:bg-border wide:fixed wide:top-0 wide:left-0 wide:z-26 wide:m-0 wide:size-0 wide:bg-transparent wide:p-0 wide:after:hidden"
      >
        <ul className="flex gap-4 overflow-x-auto scrollbar-none wide:block wide:overflow-visible">
          {sections.map((id, index) => (
            <li
              key={id}
              data-past={index < active || undefined}
              data-active={index === active || undefined}
              // Off screen until measured, so no name flashes at the top.
              style={tops === null ? undefined : { top: `${tops[index]}px` }}
              className="shrink-0 wide:absolute wide:-top-25 wide:left-[calc(var(--rail-x)+env(safe-area-inset-left)+1.5px)] wide:-mt-3.25 wide:flex wide:h-6.5 wide:w-50 wide:items-center wide:before:absolute wide:before:top-1/2 wide:before:-left-1 wide:before:-mt-1 wide:before:size-2 wide:before:rounded-full wide:before:bg-back wide:before:shadow-[inset_0_0_0_1.5px_var(--accent)] wide:before:content-[''] motion-safe:wide:before:transition-[background-color,scale,box-shadow] motion-safe:wide:before:duration-300 data-past:wide:before:bg-accent data-active:wide:before:scale-145 data-active:wide:before:bg-accent data-active:wide:before:shadow-[0_0_12px_2px_var(--accent)]"
            >
              <a
                href={`#${id}`}
                aria-current={index === active ? "location" : undefined}
                onClick={(event) => {
                  // A plain hash link would push a history entry the door switch reads as "back to the gate".
                  event.preventDefault();
                  const section = document.getElementById(id);
                  const behavior = prefersReducedMotion() ? "auto" : "smooth";
                  const marks = marksRef.current;
                  if (marks !== null) {
                    // Names on the rail: scroll to where the light ends exactly on this name's dot.
                    // Rounded up, so the light reaches the mark and the name lights up.
                    const maxScroll =
                      document.documentElement.scrollHeight -
                      window.innerHeight;
                    window.scrollTo({
                      top: Math.ceil(marks[index] * maxScroll),
                      behavior,
                    });
                  } else {
                    section?.scrollIntoView({ behavior });
                  }
                  section?.focus({ preventScroll: true });
                }}
                className="block py-1 text-sm whitespace-nowrap text-front-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-focus aria-[current=location]:text-front max-wide:aria-[current=location]:shadow-[inset_0_-2px_var(--accent)] wide:pl-5.5 wide:text-[15px] motion-safe:wide:transition-[translate,color] motion-safe:wide:duration-300 wide:aria-[current=location]:translate-x-1"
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
