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
import type { DoorId } from "@/data/types";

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
  return (
    <DoorContext value={{ door, setDoor, targetRef }}>{children}</DoorContext>
  );
}

export function useDoor() {
  const value = useContext(DoorContext);
  if (value === null) {
    throw new Error("useDoor() needs to be used inside DoorProvider.");
  }
  return value;
}
