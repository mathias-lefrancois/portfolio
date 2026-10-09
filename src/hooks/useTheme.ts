import { useSyncExternalStore, useEffect } from "react";
import type { Theme } from "@/shared/data/types";
import { detectTheme } from "@/lib/detectTheme";

// Theme from storage and system preference; no Provider needed.

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function getTheme(): Theme {
  const localTheme: string | null = localStorage.getItem(STORAGE_KEY);
  const prefersDark: boolean = window.matchMedia(DARK_QUERY).matches;
  return detectTheme(localTheme, prefersDark);
}

// Static build: no browser to ask.
function getServerTheme(): Theme {
  return "light";
}

// Re-read on system change, another tab, or setTheme.
function subscribe(callback: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener("change", callback);
  window.addEventListener("storage", callback);
  window.addEventListener("themechange", callback);
  return () => {
    media.removeEventListener("change", callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener("themechange", callback);
  };
}

export function useTheme() {
  const currentTheme = useSyncExternalStore(
    subscribe,
    getTheme,
    getServerTheme,
  );
  useEffect(() => {
    // getTheme(), not currentTheme: during hydration it is still the server value.
    document.documentElement.dataset.theme = getTheme();
  }, [currentTheme]);
  return currentTheme;
}

export function setTheme(newTheme: Theme): void {
  localStorage.setItem(STORAGE_KEY, newTheme);
  // "storage" never fires in the same tab, hence a custom event.
  window.dispatchEvent(new Event("themechange"));
}
