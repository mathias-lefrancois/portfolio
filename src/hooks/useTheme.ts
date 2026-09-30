import { useSyncExternalStore, useEffect } from "react";
import type { Theme } from "@/data/types";
import { detectTheme } from "@/lib/detectTheme";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function getTheme(): Theme {
  const localTheme: string | null = localStorage.getItem(STORAGE_KEY);
  const prefersDark: boolean = window.matchMedia(DARK_QUERY).matches;
  return detectTheme(localTheme, prefersDark);
}

function getServerTheme(): Theme {
  return "light";
}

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
    document.documentElement.dataset.theme = currentTheme;
  }, [currentTheme]);
  return currentTheme;
}

export function setTheme(newTheme: Theme): void {
  localStorage.setItem(STORAGE_KEY, newTheme);
  window.dispatchEvent(new Event("themechange"));
}
