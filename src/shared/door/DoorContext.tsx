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

// Active door, shared by the header, the gate and the views.

type DoorContextValue = {
  door: DoorId | null; // null: gate shown
  setDoor: (door: DoorId | null) => void;
  targetRef: RefObject<string | null>; // one-shot scroll target for "see details"
};

const DoorContext = createContext<DoorContextValue | null>(null);

export function DoorProvider({ children }: { children: ReactNode }) {
  const targetRef = useRef<string | null>(null);
  const [door, setDoor] = useState<DoorId | null>(null);
  // Lets CSS tint the whole page with the door color.
  useEffect(() => {
    if (door === null) {
      delete document.documentElement.dataset.door;
    } else {
      document.documentElement.dataset.door = door;
    }
  }, [door]);
  function changeDoor(newDoor: DoorId | null) {
    if (newDoor === door) {
      return;
    }
    setDoor(newDoor);
    history.pushState({ door: newDoor }, "");
  }
  useEffect(() => {
    history.scrollRestoration = "manual";
    // Keep Next.js router keys (__NA): without them, Back reloads the page.
    history.replaceState({ ...history.state, door: null }, "");
    function popLastDoor(event: PopStateEvent) {
      setDoor(event.state?.door ?? null);
    }
    window.addEventListener("popstate", popLastDoor);
    return () => {
      window.removeEventListener("popstate", popLastDoor);
    };
  }, []);
  return (
    <DoorContext value={{ door, setDoor: changeDoor, targetRef }}>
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
