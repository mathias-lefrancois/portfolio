"use client";
import { useDoor } from "@/shared/door/DoorContext";
import { siteContent } from "@/shared/data/siteContent";
import { useLang } from "@/shared/lang/LanguageContext";

// Name as home button: back to the gate.

export function HomeButton() {
  const { setDoor } = useDoor();
  const { lang } = useLang();
  return (
    <button
      onClick={() => setDoor(null)}
      // Starts with the visible name, as WCAG "label in name" requires.
      aria-label={`${siteContent.profile.name}, ${siteContent.ui.home[lang]}`}
      className="min-w-0 cursor-pointer truncate py-1.5 text-[17px] leading-none font-medium hover:text-accent focus-visible:outline-2 focus-visible:outline-focus md:text-xl"
    >
      {siteContent.profile.name}
    </button>
  );
}
