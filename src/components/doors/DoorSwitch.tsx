"use client";

import { useDoor } from "@/contexts/DoorContext";
import { DoorGate } from "@/components/doors/DoorGate";
import { siteContent } from "@/data/siteContent";
import { DoorView } from "@/components/doors/DoorView";

// Gate until a door is chosen, then that door's view.

export function DoorSwitch() {
  const { door } = useDoor();
  if (door === null) {
    return <DoorGate />;
  }
  const activeDoor = siteContent.doors.find((item) => {
    return item.id === door;
  });
  // Unknown id: fall back to the gate.
  if (activeDoor === undefined) {
    return <DoorGate />;
  }
  return <DoorView door={activeDoor} />;
}
