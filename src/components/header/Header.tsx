import { LangToggle } from "@/components/header/LangToggle";
import { ThemeToggle } from "@/components/header/ThemeToggle";
import { HomeButton } from "@/components/header/HomeButton";
import { DoorToggle } from "@/components/header/DoorToggle";
import { CvButton } from "@/components/header/CvButton";

// Sticky header: home, CV, door switch, language and theme.

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-back px-3 py-3 sm:px-4 md:px-8">
      <HomeButton />
      <div className="flex items-center gap-1 sm:gap-2">
        <CvButton />
        <DoorToggle />
        <LangToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
