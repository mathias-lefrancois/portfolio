"use client";

import { useDoor } from "@/contexts/DoorContext";
import { DoorGate } from "@/components/DoorGate";
import { siteContent } from "@/data/siteContent";
import { DoorView } from "@/components/DoorView";

export function DoorSwitch() {
  const { door } = useDoor();
  if (door === null) {
    return <DoorGate />;
  }
  const activeDoor = siteContent.doors.find((item) => {
    return item.id === door;
  });
  if (activeDoor === undefined) {
    return <DoorGate />;
  }
  return <DoorView door={activeDoor} />;
}
