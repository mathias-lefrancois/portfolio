"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { siteContent } from "@/shared/data/siteContent";
import { GateDoor } from "@/features/gate/GateDoor";
import { playIntro } from "@/features/gate/intro";
import { useLang } from "@/shared/lang/LanguageContext";
import { useDoor } from "@/shared/door/DoorContext";
import type { DoorId } from "@/shared/data/types";
import { LangToggle } from "@/shared/lang/LangToggle";
import { prefersReducedMotion } from "@/shared/lib/motion";

// Landing screen: the name, the question and the three doors.

// Once per page load: a return to the gate skips it, a reload plays it again.
// Module scope outlives the gate's unmounts, and a reload starts it over.
let introPlayed = false;

type DoorGateProps = {
  behind?: boolean; // under a page during a passage: fixed, out of reach
};

export function DoorGate({ behind = false }: DoorGateProps) {
  const { lang } = useLang();
  const { door } = useDoor();
  const gateRef = useRef<HTMLElement>(null);
  // The door a page is closing back into: it gets the focus once the gate is live again.
  const returnToRef = useRef<DoorId | null>(null);
  useEffect(() => {
    if (behind) {
      returnToRef.current = door;
      return;
    }
    const returnTo = returnToRef.current;
    if (returnTo !== null) {
      returnToRef.current = null;
      gateRef.current
        ?.querySelector<HTMLElement>(`[data-door="${returnTo}"]`)
        ?.focus();
    }
  }, [behind, door]);
  const animationsRef = useRef<Animation[]>([]);
  const [introRunning, setIntroRunning] = useState<boolean>(false);
  // Reached from a door's own address, the gate first appears behind the closing page: no intro then.
  const [mountedBehind] = useState<boolean>(behind);
  // Before paint: the first frame already shows the intro's starting state, never its end.
  useLayoutEffect(() => {
    const gate = gateRef.current;
    if (gate === null || prefersReducedMotion() || introPlayed) {
      return;
    }
    if (mountedBehind) {
      introPlayed = true;
      return;
    }
    const animations = playIntro(gate);
    if (animations.length === 0) {
      return;
    }
    animationsRef.current = animations;
    // Held until the fonts are in, so the name never changes typeface mid-animation.
    animations.forEach((animation) => animation.pause());
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) {
        animations.forEach((animation) => animation.play());
      }
    });
    // Seen once it has played to its end, skipped or not.
    Promise.all(animations.map((animation) => animation.finished)).then(
      () => {
        introPlayed = true;
        setIntroRunning(false);
      },
      // Cancelled on unmount: nothing to record.
      () => {},
    );
    setIntroRunning(true);
    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
    };
  }, [mountedBehind]);
  function skipIntro() {
    animationsRef.current.forEach((animation) => animation.finish());
  }
  useEffect(() => {
    if (!introRunning) {
      return;
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        skipIntro();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [introRunning]);
  return (
    // Always black, whatever the page background.
    <main
      ref={gateRef}
      data-gate
      inert={behind}
      // During the intro, a click anywhere ends it instead of opening a door.
      onClick={introRunning ? skipIntro : undefined}
      className={`${behind ? "fixed inset-0 z-30" : "relative"} h-dvh overflow-clip bg-black`}
    >
      <div className="absolute top-3.5 right-3 z-10 sm:right-8">
        <LangToggle />
      </div>
      {/* Phone: below the language switch, which would cover the name. */}
      <div className="absolute inset-x-0 top-16 px-4 text-center sm:top-[clamp(18px,5vh,50px)]">
        <h1
          data-intro="name"
          className="text-[clamp(38px,6vw,92px)] leading-none font-extralight tracking-tight"
        >
          {siteContent.profile.name}
        </h1>
        <p data-intro="prompt" className="mt-3 text-front-muted">
          {siteContent.ui.gate.prompt[lang]}
        </p>
      </div>
      <div
        // Out of reach while the intro plays: the first click or key ends it.
        inert={introRunning}
        className="absolute inset-x-0 top-[34svh] bottom-0 flex justify-center gap-[clamp(36px,14vw,220px)] sm:top-[27svh]"
      >
        {siteContent.doors.map((door) => (
          <GateDoor key={door.id} door={door} />
        ))}
      </div>
      {introRunning && (
        <button
          type="button"
          onClick={skipIntro}
          className="line-button absolute bottom-6 left-1/2 z-10 -translate-x-1/2 cursor-pointer text-sm text-front-muted"
        >
          {siteContent.ui.skipIntro[lang]}
        </button>
      )}
    </main>
  );
}
