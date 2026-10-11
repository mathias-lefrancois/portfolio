"use client";

import { useDoor } from "@/shared/door/DoorContext";
import { DoorGate } from "@/features/gate/DoorGate";
import { Passage } from "@/features/passage/Passage";
import { Swap } from "@/features/passage/Swap";
import { siteContent } from "@/shared/data/siteContent";
import { DoorView } from "@/app/DoorView";

// Gate, then a door's view; during a passage, both, the view over the gate.

export function DoorSwitch() {
  const { door, phase, nextDoor } = useDoor();
  const activeDoor = siteContent.doors.find((item) => item.id === door);
  const inPassage = phase === "entering" || phase === "leaving";
  // Unknown id: fall back to the gate.
  if (activeDoor === undefined) {
    return <DoorGate />;
  }
  return (
    <>
      {(phase === "gate" || inPassage) && <DoorGate behind={inPassage} />}
      {/* Keyed: each door mounts fresh, so its sections read the arrival target. */}
      {phase !== "gate" && <DoorView key={activeDoor.id} door={activeDoor} />}
      {/* Keyed by direction: each passage is a fresh one. */}
      {inPassage && (
        <Passage key={phase} door={activeDoor.id} direction={phase} />
      )}
      {phase === "switching" && nextDoor !== null && (
        <Swap nextDoor={nextDoor} />
      )}
    </>
  );
}
