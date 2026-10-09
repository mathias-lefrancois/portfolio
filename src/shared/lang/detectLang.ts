import type { Lang } from "@/shared/data/types";

// Saved choice, else browser language, else English.
export function detectLang(stored: string | null, browserLang: string): Lang {
  if (stored === "fr" || stored === "en") {
    return stored;
  } else if (browserLang.startsWith("fr")) {
    return "fr";
  }
  return "en";
}
