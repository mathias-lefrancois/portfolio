import { LangToggle } from "@/shared/lang/LangToggle";
import { HomeButton } from "@/features/header/HomeButton";
import { DoorToggle } from "@/features/header/DoorToggle";
import { CvButton } from "@/features/header/CvButton";

// Sticky header: home, door switch, CV and language.

export function Header() {
  return (
    // Wide screens: fades into the page (R3). Narrower, it is solid: the contents bar sticks right under it.
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-3 bg-back px-4 wide:bg-transparent wide:bg-linear-to-b wide:from-back wide:from-55% wide:to-transparent md:h-18 md:px-[clamp(16px,3vw,36px)]">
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
