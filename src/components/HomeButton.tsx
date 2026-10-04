"use client";
import { useDoor } from "@/contexts/DoorContext";
import { siteContent } from "@/data/siteContent";

export function HomeButton() {
  const { setDoor } = useDoor();
  return (
    <button
      onClick={() => setDoor(null)}
      className="cursor-pointer font-medium"
    >
      {siteContent.profile.name}
    </button>
  );
}
