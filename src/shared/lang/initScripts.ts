// Inline <head> scripts: plain strings, run before React.

// Hide the page until the language is applied; 3 s fallback if JS fails.
export const LANG_INIT_SCRIPT = `document.documentElement.classList.add("lang-pending"); setTimeout(() => document.documentElement.classList.remove("lang-pending"), 3000)`;
// Same rules as detectTheme, copied: no bundle is loaded yet.
export const THEME_INIT_SCRIPT = `var stored = localStorage.getItem("theme"); var dark = window.matchMedia("(prefers-color-scheme: dark)").matches; var theme;
    if(stored === "light" || stored === "dark"){theme = stored;} else{theme = dark ? "dark" : "light";} document.documentElement.dataset.theme = theme;`;
