import { siteContent } from "@/data/siteContent";
import { LangToggle } from "@/components/LangToggle";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  return (
    <header>
      <span>{siteContent.profile.name}</span>
      <div>
        <LangToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
