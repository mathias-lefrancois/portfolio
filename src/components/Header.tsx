import { LangToggle } from "@/components/LangToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { HomeButton } from "@/components/HomeButton";
import { DoorToggle } from "@/components/DoorToggle";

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
