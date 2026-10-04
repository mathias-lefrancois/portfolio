import { LangToggle } from "@/components/header/LangToggle";
import { ThemeToggle } from "@/components/header/ThemeToggle";
import { HomeButton } from "@/components/header/HomeButton";
import { DoorToggle } from "@/components/header/DoorToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-back px-4 py-3 md:px-8">
      <HomeButton />
      <div className="flex items-center gap-2">
        <DoorToggle />
        <LangToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
