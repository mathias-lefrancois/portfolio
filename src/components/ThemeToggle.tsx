"use client";

import { useTheme, setTheme } from "@/hooks/useTheme";
import { THEMES } from "@/data/types";

export function ThemeToggle() {
  const theme = useTheme();
  return (
    <div>
      {THEMES.map((code) => (
        <button
          aria-pressed={code === theme}
          onClick={() => setTheme(code)}
          key={code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
