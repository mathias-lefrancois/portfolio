"use client";

import { useDoor } from "@/shared/door/DoorContext";
import { DoorGate } from "@/features/gate/DoorGate";
import { siteContent } from "@/shared/data/siteContent";
import { DoorView } from "@/app/DoorView";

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
  // Keyed: each door mounts fresh, so its sections read the arrival target.
  return <DoorView key={activeDoor.id} door={activeDoor} />;
}
