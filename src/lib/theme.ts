/** Theme constants shared by the server layout and the client toggle. */

export type Theme = "light" | "dark";

/** Page background per theme; keep in sync with --color-paper in globals.css. */
export const themeColors: Record<Theme, string> = { light: "#f6f4ee", dark: "#131311" };

/**
 * Runs in <head> before first paint, so the page never flashes the wrong theme.
 * It also adds the theme-color meta tag, which the toggle keeps up to date.
 */
export const themeScript = `(function(){try{var c=${JSON.stringify(themeColors)},t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;var m=document.createElement("meta");m.name="theme-color";m.content=c[t];document.head.appendChild(m)}catch(e){}})()`;
