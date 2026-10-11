"use client";

import { useLayoutEffect, useRef } from "react";
import type { DoorId } from "@/shared/data/types";
import { useDoor } from "@/shared/door/DoorContext";

// From one door's page to another's: a line of the new door's color sweeps under the header,
// the page fades out, the new one replaces it and fades in, then the line fades.

const SWEEP = "cubic-bezier(0.87, 0, 0.13, 1)";

type SwapProps = {
  nextDoor: DoorId;
};

export function Swap({ nextDoor }: SwapProps) {
  const { door, swapDoor, endPassage } = useDoor();
  const lineRef = useRef<HTMLSpanElement>(null);
  const lineAnimations = useRef<Animation[]>([]);
  const swapped = door === nextDoor;
  // First half: the line sweeps, the current page fades out, then the swap.
  useLayoutEffect(() => {
    const line = lineRef.current;
    const view = document.querySelector<HTMLElement>("[data-view]");
    if (line === null || view === null) {
      swapDoor();
      return;
    }
    // A clip, not a scale: a scaled line would squash its glow.
    const sweep = line.animate(
      [
        { clipPath: "inset(-20px 100% -20px 0)" },
        { clipPath: "inset(-20px 0 -20px 0)" },
      ],
      { duration: 550, easing: SWEEP, fill: "forwards" },
    );
    lineAnimations.current = [sweep];
    const fadeOut = view.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 250,
      delay: 100,
      fill: "forwards",
    });
    fadeOut.finished.then(swapDoor, () => {});
    return () => {
      sweep.cancel();
      fadeOut.cancel();
    };
    // Runs once per switch: DoorSwitch mounts a new one for each.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Second half, once the new page is in: it fades in, the line fades out.
  useLayoutEffect(() => {
    if (!swapped) {
      return;
    }
    const line = lineRef.current;
    const view = document.querySelector<HTMLElement>("[data-view]");
    if (line === null || view === null) {
      endPassage();
      return;
    }
    const fadeIn = view.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 500,
      fill: "backwards",
    });
    const lineOut = line.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 400,
      fill: "forwards",
    });
    const all = [fadeIn, lineOut, ...lineAnimations.current];
    Promise.all(all.map((animation) => animation.finished)).then(
      endPassage,
      () => {},
    );
    // A hidden tab pauses animations: end it rather than stay half faded.
    function handleVisibility() {
      if (document.hidden) {
        all.forEach((animation) => animation.finish());
      }
    }
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      fadeIn.cancel();
      lineOut.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swapped]);
  return (
    // Just under the header, in the color of the door being entered.
    <div data-door={nextDoor} aria-hidden="true">
      <span
        ref={lineRef}
        className="fixed inset-x-0 top-[calc(var(--header-h)-1px)] z-50 h-0.5 bg-accent shadow-[0_0_14px_1px_var(--accent)]"
      />
    </div>
  );
}
