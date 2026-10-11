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
