"use client";

import { useLayoutEffect, useRef } from "react";
import type { DoorId } from "@/shared/data/types";
import { useDoor } from "@/shared/door/DoorContext";
import { prefersReducedMotion } from "@/shared/lib/motion";

// E3 "S'ouvrir": the chosen slit opens into the page. The page shows through a rectangle that grows
// from the slit to the screen; its left edge, a line of light, lands on the rail; its right edge runs off
// to the side; the gate fades. Leaving plays the same thing backwards. A click or Escape ends it at once.

const CHOOSE = 120; // ms for the other doors and the name to go out first: the choice reads before the opening
const OPEN = 620; // ms for the rectangle to reach the rail and the screen's edges
// The board's curves: power3.out for the opening, power2.out for the page, power1.out for the gate.
const OPENING = "cubic-bezier(0.165, 0.84, 0.44, 1)";
const SETTLE = "cubic-bezier(0.215, 0.61, 0.355, 1)";
const FADE = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

type PassageProps = {
  door: DoorId;
  direction: "entering" | "leaving";
};

export function Passage({ door, direction }: PassageProps) {
  const { endPassage } = useDoor();
  const leftRef = useRef<HTMLSpanElement>(null);
  const rightRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    // Found by their data attributes: the passage imports no other feature.
    const view = document.querySelector<HTMLElement>("[data-view]");
    const gate = document.querySelector<HTMLElement>("[data-gate]");
    const chosen = gate?.querySelector<HTMLElement>(`[data-door="${door}"]`);
    const slit = chosen?.querySelector<HTMLElement>("[data-slit]");
    const rail = document.querySelector<HTMLElement>("[data-rail]");
    const hero = view?.querySelector<HTMLElement>("[data-hero]");
    const left = leftRef.current;
    const right = rightRef.current;
    if (
      prefersReducedMotion() ||
      !view ||
      !gate ||
      !chosen ||
      !slit ||
      !rail ||
      !left ||
      !right
    ) {
      endPassage();
      return;
    }
    const s = slit.getBoundingClientRect();
    const r = rail.getBoundingClientRect();
    const v = view.getBoundingClientRect();
    const width = window.innerWidth;
    const height = window.innerHeight;
    const px = (value: number) => `${Math.max(value, 0)}px`;
    // clip-path inset() measures from the view's own edges, and the view may be scrolled.
    const fromSlit = `inset(${px(s.top - v.top)} ${px(v.right - s.right)} ${px(v.bottom - s.bottom)} ${px(s.left - v.left)})`;
    // The left edge stops on the rail: it is the line of light that becomes the rail.
    const toScreen = `inset(${px(-v.top)} ${px(v.right - width)} ${px(v.bottom - height)} ${px(r.left - v.left)})`;
    // Both held from the first frame to the last: the passage's unmount removes them.
    const fill = "both";
    const others = [
      ...gate.querySelectorAll<HTMLElement>("[data-door], [data-intro]"),
    ].filter((element) => element !== chosen);
    const heroBox = hero?.getBoundingClientRect();
    const animations = [
      // First the choice: the other doors and the name go out, the chosen slit stays.
      ...others.map((element) =>
        element.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: CHOOSE,
          easing: FADE,
          fill,
        }),
      ),
      view.animate([{ clipPath: fromSlit }, { clipPath: toScreen }], {
        duration: OPEN,
        delay: CHOOSE,
        easing: OPENING,
        fill,
      }),
      // Only the content fades in: the page's background shows in the opening at once.
      ...[...view.children].map((element) =>
        element.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 400,
          delay: CHOOSE + 220,
          easing: SETTLE,
          fill,
        }),
      ),
      gate.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 300,
        delay: CHOOSE,
        easing: FADE,
        fill,
      }),
      // The slit becomes the two edges of the opening.
      ...[slit, ...chosen.querySelectorAll<HTMLElement>("[data-jamb]")].map(
        (element) =>
          element.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 100,
            delay: CHOOSE,
            fill,
          }),
      ),
      left.animate(
        [
          {
            left: `${s.left}px`,
            top: `${s.top}px`,
            height: `${s.height}px`,
            width: "2px",
          },
          // Lands exactly on the rail, at its width.
          {
            left: `${r.left}px`,
            top: `${r.top}px`,
            height: `${r.height}px`,
            width: `${r.width}px`,
          },
        ],
        { duration: OPEN, delay: CHOOSE, easing: OPENING, fill },
      ),
      // Once on the rail, the line hands over to it.
      left.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 250,
        delay: CHOOSE + 450,
        fill,
      }),
      right.animate(
        [
          { left: `${s.right}px`, top: `${s.top}px`, height: `${s.height}px` },
          { left: `${width}px`, top: "0px", height: `${height}px` },
        ],
        { duration: OPEN, delay: CHOOSE, easing: OPENING, fill },
      ),
      right.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 250,
        delay: CHOOSE + 300,
        fill,
      }),
    ];
    if (hero && heroBox) {
      // Settles towards the middle of the screen, where the eye is, not the middle of its own block.
      const origin = `${width / 2 - heroBox.left}px ${height * 0.4 - heroBox.top}px`;
      animations.push(
        hero.animate(
          [
            { scale: 0.96, transformOrigin: origin },
            { scale: 1, transformOrigin: origin },
          ],
          { duration: 400, delay: CHOOSE + 220, easing: SETTLE, fill },
        ),
      );
    }
    if (direction === "leaving") {
      animations.forEach((animation) => animation.reverse());
    }
    Promise.all(animations.map((animation) => animation.finished)).then(
      endPassage,
      // Cancelled on unmount: the screen has already moved on.
      () => {},
    );
    function finishAll() {
      animations.forEach((animation) => animation.finish());
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        finishAll();
      }
    }
    // A hidden tab pauses animations: end it rather than leave the screen half open.
    function handleVisibility() {
      if (document.hidden) {
        finishAll();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", finishAll);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", finishAll);
      document.removeEventListener("visibilitychange", handleVisibility);
      animations.forEach((animation) => animation.cancel());
    };
    // Runs once per passage: DoorSwitch mounts a new one for each.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    // The two edges of the opening, in the chosen door's color.
    <div data-door={door} aria-hidden="true">
      <span
        ref={leftRef}
        className="fixed z-50 w-0.5 bg-accent shadow-[0_0_14px_2px_var(--accent)]"
      />
      <span
        ref={rightRef}
        className="fixed z-50 w-0.5 bg-accent shadow-[0_0_14px_2px_var(--accent)]"
      />
    </div>
  );
}
