import type { Theme } from "@/data/types";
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
