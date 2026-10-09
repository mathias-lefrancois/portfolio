// Inline <head> script: a plain string, run before React.

// Hide the page until the language is applied; 3 s fallback if JS fails.
export const LANG_INIT_SCRIPT = `document.documentElement.classList.add("lang-pending"); setTimeout(() => document.documentElement.classList.remove("lang-pending"), 3000)`;
