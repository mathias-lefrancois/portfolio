"use client";

import { useDoor } from "@/contexts/DoorContext";
import { DoorGate } from "@/components/DoorGate";

export function DoorSwitch() {
  const { door } = useDoor();
  if (door === null) {
    return <DoorGate />;
  }
  return <section>{door}</section>;
}
