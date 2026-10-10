import { LangToggle } from "@/shared/lang/LangToggle";
import { HomeButton } from "@/features/header/HomeButton";
import { DoorToggle } from "@/features/header/DoorToggle";
import { CvButton } from "@/features/header/CvButton";

// Sticky header: home, door switch, CV and language.

export function Header() {
  return (
    // Fades into the page instead of a border: no box (R3).
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-3 bg-linear-to-b from-back from-55% to-transparent px-4 md:h-18 md:px-[clamp(16px,3vw,36px)]">
      <HomeButton />
      <div className="flex items-center gap-1.5 md:gap-3">
        <DoorToggle />
        <CvButton />
        <div className="ml-1 pl-2.5 shadow-[inset_1px_0_var(--border-strong)]">
          <LangToggle />
        </div>
      </div>
    </header>
  );
}
