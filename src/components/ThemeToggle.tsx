"use client";

import { useTheme, setTheme } from "@/hooks/useTheme";
import { THEMES } from "@/data/types";
import { Sun, Moon, LucideIcon } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { useLang } from "@/contexts/LanguageContext";
import { Theme } from "@/data/types";

const THEME_ICONS: Record<Theme, LucideIcon> = {
  light: Sun,
  dark: Moon,
};

export function ThemeToggle() {
  const theme = useTheme();
  const { lang } = useLang();
  return THEMES.map((code) => {
    const Icon = THEME_ICONS[code];
    return (
      <button
        aria-label={siteContent.ui.theme[code][lang]}
        aria-pressed={code === theme}
        onClick={() => setTheme(code)}
        key={code}
      >
        <Icon aria-hidden="true" />
      </button>
    );
  });
}
