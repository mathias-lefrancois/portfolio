"use client";
import { useDoor } from "@/contexts/DoorContext";
import { siteContent } from "@/data/siteContent";

export function HomeButton() {
  const { setDoor } = useDoor();
  return (
    <button
      onClick={() => setDoor(null)}
      className="cursor-pointer font-medium focus-visible:outline-2 focus-visible:outline-focus"
    >
      {siteContent.profile.name}
    </button>
  );
}
