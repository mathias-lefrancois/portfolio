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

// Active door, shared by the header, the gate and the views,
// and where the passage between the gate and a page stands.

// gate -> entering -> page -> leaving -> gate. During entering and leaving, both screens are shown.
export type Phase = "gate" | "entering" | "page" | "leaving";

type DoorContextValue = {
  door: DoorId | null; // the page shown or being entered; null on the gate
  phase: Phase;
  setDoor: (door: DoorId | null) => void;
  endPassage: () => void; // called by the passage once its animation is over
  targetRef: RefObject<string | null>; // one-shot scroll target for "see details"
};

const DoorContext = createContext<DoorContextValue | null>(null);

export function DoorProvider({ children }: { children: ReactNode }) {
  const targetRef = useRef<string | null>(null);
  const [door, setDoor] = useState<DoorId | null>(null);
  const [phase, setPhase] = useState<Phase>("gate");
  // Read by the Back listener, which is set up once and would otherwise see the first phase only.
  const phaseRef = useRef<Phase>(phase);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  // Lets CSS tint the whole page with the door color.
  useEffect(() => {
    if (door === null) {
      delete document.documentElement.dataset.door;
    } else {
      document.documentElement.dataset.door = door;
    }
  }, [door]);
  // The one place that moves between screens; history follows every move.
  function changeDoor(newDoor: DoorId | null) {
    // A request during a passage is dropped: it lasts under a second, a second click works.
    if (newDoor === door || phase === "entering" || phase === "leaving") {
      return;
    }
    history.pushState({ door: newDoor }, "");
    if (phase === "gate") {
      setDoor(newDoor);
      setPhase("entering");
    } else if (newDoor === null) {
      // The page stays shown while it closes back into its slit.
      setPhase("leaving");
    } else {
      setDoor(newDoor);
    }
  }
  function endPassage() {
    if (phase === "entering") {
      setPhase("page");
    } else if (phase === "leaving") {
      setDoor(null);
      setPhase("gate");
    }
  }
  useEffect(() => {
    history.scrollRestoration = "manual";
    // Keep Next.js router keys (__NA): without them, Back reloads the page.
    history.replaceState({ ...history.state, door: null }, "");
    // Back cannot be dropped: history has already moved. Idle, it plays the passage;
    // during one, the passage ends at once and the screen follows.
    function popLastDoor(event: PopStateEvent) {
      const target: DoorId | null = event.state?.door ?? null;
      const current = phaseRef.current;
      if (current === "page" && target === null) {
        setPhase("leaving");
      } else if (current === "gate" && target !== null) {
        setDoor(target);
        setPhase("entering");
      } else {
        setDoor(target);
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
      value={{ door, phase, setDoor: changeDoor, endPassage, targetRef }}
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
