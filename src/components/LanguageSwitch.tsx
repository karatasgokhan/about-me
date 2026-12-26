import { locales, type Locale } from "@/content/profile";

/**
 * Language links. keepPlaceScript finds them by hreflang and keeps the reader's place.
 *
 * These are plain links on purpose: each language has its own <html> element,
 * so a full page load is what lets the theme script in <head> run again.
 * A client-side transition would drop the chosen theme.
 */
export function LanguageSwitch({
  locale,
  label,
  paths,
}: {
  locale: Locale;
  label: string;
  /** Where each language leads. Defaults to the home pages. */
  paths?: Record<Locale, string>;
}) {
  return (
    <nav aria-label={label} className="font-mono text-xs uppercase">
      <ul className="flex">
        {locales.map((code) => {
          const active = code === locale;
          return (
            <li key={code}>
              <a
                href={paths?.[code] ?? `/${code}`}
                hrefLang={code}
                lang={code}
                aria-current={active ? "page" : undefined}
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
