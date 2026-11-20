"use client";

import type { MouseEvent } from "react";
import { locales, type Locale } from "@/content/profile";

/**
 * Language links that keep the reader at the section they were looking at.
 *
 * These are plain links on purpose: each language has its own <html> element,
 * so a full page load is what lets the theme script in <head> run again.
 * A client-side transition would drop the chosen theme.
 */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  function keepSection(event: MouseEvent<HTMLAnchorElement>, code: Locale) {
    const { hash } = window.location;
    if (!hash || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.location.assign(`/${code}${hash}`);
  }

  return (
    <nav aria-label={label} className="font-mono text-xs uppercase">
      <ul className="flex">
        {locales.map((code) => {
          const active = code === locale;
          return (
            <li key={code}>
              <a
                href={`/${code}`}
                hrefLang={code}
                lang={code}
                aria-current={active ? "page" : undefined}
                onClick={(event) => keepSection(event, code)}
                className={`block rounded-md px-2 py-2 transition-colors ${
                  active ? "text-ink" : "text-mute hover:bg-surface hover:text-ink"
                }`}
              >
                {code}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
