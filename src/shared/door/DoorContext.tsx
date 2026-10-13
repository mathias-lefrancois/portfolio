"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type RefObject,
  type ReactNode,
} from "react";
import type { DoorId } from "@/shared/data/types";
import { siteContent } from "@/shared/data/siteContent";
import { doorTitle } from "@/shared/door/doorTitle";
import { prefersReducedMotion } from "@/shared/lib/motion";

// Active door, shared by the header, the gate and the views,
// and where the passage between the gate and a page stands.

// gate -> entering -> page -> leaving -> gate. During entering and leaving, both screens are shown.
// page -> switching -> page: another door's page replaces this one, halfway through its animation.
export type Phase = "gate" | "entering" | "page" | "leaving" | "switching";

type DoorContextValue = {
  door: DoorId | null; // the page shown or being entered; null on the gate
  phase: Phase;
  nextDoor: DoorId | null; // the door a switch is heading to
  setDoor: (door: DoorId | null) => void;
  swapDoor: () => void; // called by the switch halfway: the next door's page replaces this one
  endPassage: () => void; // called by the passage once its animation is over
  targetRef: RefObject<string | null>; // one-shot scroll target for "see details"
};

const DoorContext = createContext<DoorContextValue | null>(null);

// One address per door, so search engines can read each page: /recruiter, /dev, /curious.
function doorPath(door: DoorId | null): string {
  return door === null ? "/" : `/${door}`;
}

function doorFromPath(path: string): DoorId | null {
  const id = path.replace(/\/$/, "").slice(1);
  return siteContent.doors.find((door) => door.id === id)?.id ?? null;
}

type DoorProviderProps = {
  initialDoor: DoorId | null; // the door whose address was loaded
  children: ReactNode;
};

export function DoorProvider({ initialDoor, children }: DoorProviderProps) {
  const targetRef = useRef<string | null>(null);
  const [door, setDoor] = useState<DoorId | null>(initialDoor);
  const [phase, setPhase] = useState<Phase>(
    initialDoor === null ? "gate" : "page",
  );
  const [nextDoor, setNextDoor] = useState<DoorId | null>(null);
  // Read by the Back listener, which is set up once and would otherwise see the first phase only.
  const phaseRef = useRef<Phase>(phase);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  // Lets CSS tint the whole page with the door color; the tab title follows the address.
  useEffect(() => {
    if (door === null) {
      delete document.documentElement.dataset.door;
    } else {
      document.documentElement.dataset.door = door;
    }
    document.title = doorTitle(door);
  }, [door]);
  // The one place that moves between screens; history follows every move.
  function changeDoor(newDoor: DoorId | null) {
    // A request during a passage is dropped: it lasts under a second, a second click works.
    if (newDoor === door || (phase !== "gate" && phase !== "page")) {
      return;
    }
    // Only the address changes: Next.js keeps the page as it is.
    history.pushState(null, "", doorPath(newDoor));
    if (phase === "gate") {
      setDoor(newDoor);
      setPhase("entering");
    } else if (newDoor === null) {
      // The page stays shown while it closes back into its slit.
      setPhase("leaving");
    } else if (prefersReducedMotion()) {
      setDoor(newDoor);
    } else {
      setNextDoor(newDoor);
      setPhase("switching");
    }
  }
  function swapDoor() {
    if (phase === "switching" && nextDoor !== null) {
      setDoor(nextDoor);
    }
  }
  function endPassage() {
    if (phase === "entering") {
      setPhase("page");
    } else if (phase === "leaving") {
      setDoor(null);
      setPhase("gate");
    } else if (phase === "switching") {
      setNextDoor(null);
      setPhase("page");
    }
  }
  useEffect(() => {
    history.scrollRestoration = "manual";
    // Back cannot be dropped: history has already moved. Idle, it plays the passage;
    // during one, the passage ends at once and the screen follows.
    function popLastDoor() {
      const target = doorFromPath(location.pathname);
      const current = phaseRef.current;
      if (current === "page" && target === null) {
        setPhase("leaving");
      } else if (current === "gate" && target !== null) {
        setDoor(target);
        setPhase("entering");
      } else {
        setDoor(target);
        setNextDoor(null);
        setPhase(target === null ? "gate" : "page");
      }
    }
    window.addEventListener("popstate", popLastDoor);
    return () => {
      window.removeEventListener("popstate", popLastDoor);
    };
  }, []);
  return (
    <DoorContext
      value={{
        door,
        phase,
        nextDoor,
        setDoor: changeDoor,
        swapDoor,
        endPassage,
        targetRef,
      }}
    >
      {children}
    </DoorContext>
  );
}

export function useDoor() {
  const value = useContext(DoorContext);
  if (value === null) {
    throw new Error("useDoor() needs to be used inside DoorProvider.");
  }
  return value;
}
