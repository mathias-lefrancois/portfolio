"use client";

import type { Door } from "@/shared/data/types";
import { useLang } from "@/shared/lang/LanguageContext";
import { useDoor } from "@/shared/door/DoorContext";
import "@/features/gate/gate.css";

// One door of the gate: the whole door is the button.

type GateDoorProps = {
  door: Door;
};

export function GateDoor({ door }: GateDoorProps) {
  const { setDoor } = useDoor();
  const { lang } = useLang();
  return (
    <button
      type="button"
      data-door={door.id}
      onClick={() => setDoor(door.id)}
      // outline-accent, not outline-focus: --focus is resolved on :root, before this data-door.
      className="gate-door cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-accent"
    >
      {/* The corridor in a 160 x 262 doorway, stretched to the door: vanishing point at (80, 150).
          Ceiling, two walls, floor, back wall: brighter as they near the light at the far end. */}
      <svg
        className="gate-room"
        viewBox="0 0 160 262"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon fill-opacity="0.16" points="0,0 160,0 112,90 48,90" />
        <polygon fill-opacity="0.32" points="0,0 48,90 48,194.8 0,262" />
        <polygon fill-opacity="0.32" points="160,0 112,90 112,194.8 160,262" />
        <polygon fill-opacity="0.6" points="0,262 160,262 112,194.8 48,194.8" />
        <polygon fill-opacity="0.95" points="48,90 112,90 112,194.8 48,194.8" />
      </svg>
      <span data-leaf className="gate-leaf" aria-hidden="true" />
      <span data-jamb className="gate-jamb" aria-hidden="true" />
      <span data-slit className="gate-slit" aria-hidden="true" />
      <span className="gate-fan" aria-hidden="true" />
      <span className="gate-label">
        <span className="block text-[15px] font-medium sm:text-[clamp(17px,1.7vw,22px)]">
          {door.name[lang]}
        </span>
        <span className="mt-1 hidden text-sm text-front-muted sm:block">
          {door.sub[lang]}
        </span>
      </span>
    </button>
  );
}
