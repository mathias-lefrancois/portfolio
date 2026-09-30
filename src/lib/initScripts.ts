export const LANG_INIT_SCRIPT = `document.documentElement.classList.add("lang-pending"); setTimeout(() => document.documentElement.classList.remove("lang-pending"), 3000)`;
export const THEME_INIT_SCRIPT = `var stored = localStorage.getItem("theme"); var dark = window.matchMedia("(prefers-color-scheme: dark)").matches; var theme;
    if(stored === "light" || stored === "dark"){theme = stored;} else{theme = dark ? "dark" : "light";} document.documentElement.dataset.theme = theme;`;
