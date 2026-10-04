"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { DoorId } from "@/data/types";

type DoorContextValue = {
  door: DoorId | null;
  setDoor: (door: DoorId | null) => void;
};

const DoorContext = createContext<DoorContextValue | null>(null);

export function DoorProvider({ children }: { children: ReactNode }) {
  const [door, setDoor] = useState<DoorId | null>(null);
  return <DoorContext value={{ door, setDoor }}>{children}</DoorContext>;
}

export function useDoor() {
  const value = useContext(DoorContext);
  if (value === null) {
    throw new Error("useDoor() needs to be used inside DoorProvider.");
  }
  return value;
}
