import type { Theme } from "@/shared/data/types";

// Saved choice, else system preference, else light.
export function detectTheme(
  stored: string | null,
  prefersDark: boolean,
): Theme {
  if (stored === "light" || stored === "dark") {
    return stored;
  } else if (prefersDark) {
    return "dark";
  }
  return "light";
}
