import { LangToggle } from "@/shared/lang/LangToggle";
import { HomeButton } from "@/features/header/HomeButton";
import { DoorToggle } from "@/features/header/DoorToggle";
import { CvButton } from "@/features/header/CvButton";

// Sticky header: home, CV, door switch and language.

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-back px-3 py-3 sm:px-4 md:px-8">
      <HomeButton />
      <div className="flex items-center gap-1 sm:gap-2">
        <CvButton />
        <DoorToggle />
        <LangToggle />
      </div>
    </header>
  );
}
