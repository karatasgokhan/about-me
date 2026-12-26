import type { ReactNode } from "react";
import type { Dictionary } from "@/content/dictionary";
import { person, type Locale } from "@/content/profile";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";

/** The home page's two columns for the other pages: a sticky intro on the left, content on the right. */
export function PageShell({
  locale,
  rss = false,
  paths,
  intro,
  children,
  t,
}: {
  locale: Locale;
  /** Adds the feed link next to the blog link */
  rss?: boolean;
  /** Where the language switch leads */
  paths: Record<Locale, string>;
  intro: ReactNode;
  children: ReactNode;
  t: Dictionary;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:flex lg:justify-between lg:gap-12">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:bg-ink focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-paper"
      >
        {t.skip}
      </a>
      <header className="pt-8 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[40%] lg:flex-col lg:py-12">
        <div className="flex items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
            <li>
              <a href={`/${locale}`} className="link font-medium">
                {person.name}
              </a>
            </li>
            <li>
              <a href={`/${locale}/blog`} className="link">
                {t.blog.heading}
              </a>
            </li>
            {rss && (
              <li>
                <a href={`/${locale}/blog/rss.xml`} className="link">
                  RSS
                </a>
              </li>
            )}
          </ul>
          <div className="flex items-center gap-2">
            <LanguageSwitch locale={locale} label={t.masthead.language} paths={paths} />
            <ThemeToggle labels={t.theme} />
          </div>
        </div>
        <div className="mt-10 flex min-h-0 flex-col lg:mt-14">{intro}</div>
      </header>
      <div className="pb-10 pt-12 lg:w-[54%] lg:py-24">
        <main id="main">{children}</main>
        <footer className="mt-20 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-rule pt-5 font-mono text-xs text-mute">
          <span>
            © {new Date().getFullYear()} {person.name}
          </span>
          <span>{t.contact.footer}</span>
        </footer>
      </div>
    </div>
  );
}
