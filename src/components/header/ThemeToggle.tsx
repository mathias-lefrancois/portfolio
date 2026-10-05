"use client";

import { useTheme, setTheme } from "@/hooks/useTheme";
import { THEMES, type Theme } from "@/data/types";
import { Sun, Moon, type LucideIcon } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { useLang } from "@/contexts/LanguageContext";
import { ToggleGroup } from "@/components/ui/ToggleGroup";

// Light / dark switch.

const THEME_ICONS: Record<Theme, LucideIcon> = {
  light: Sun,
  dark: Moon,
};

export function ThemeToggle() {
  const theme = useTheme();
  const { lang } = useLang();
  const options = THEMES.map((code) => {
    const Icon = THEME_ICONS[code];
    return {
      value: code,
      label: siteContent.ui.theme[code][lang],
      content: <Icon className="size-4" aria-hidden="true" />,
    };
  });
  return <ToggleGroup options={options} value={theme} onChange={setTheme} />;
}
