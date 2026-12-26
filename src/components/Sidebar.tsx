import type { Dictionary } from "@/content/dictionary";
import { person, type Locale } from "@/content/profile";
import { LanguageSwitch } from "./LanguageSwitch";
import { SectionNav, type SectionLink } from "./SectionNav";
import { ThemeToggle } from "./ThemeToggle";

/** "I make frontends *faster*, and…" -> the starred word gets the accent underline. */
function Tagline({ text }: { text: string }) {
  const parts = text.split(/\*(.+?)\*/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="mark">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Identity, section nav and controls. Sticks to the left on wide screens. */
export function Sidebar({
  locale,
  sections,
  t,
}: {
  locale: Locale;
  sections: SectionLink[];
  t: Dictionary;
}) {
  const { email, linkedin, github } = person.links;
  const links = [
    // The section nav is hidden on small screens, so the blog link lives here instead.
    { label: t.blog.heading, href: `/${locale}/blog`, className: "lg:hidden" },
    { label: t.contact.email, href: email && `mailto:${email}` },
    { label: "GitHub", href: github },
    { label: "LinkedIn", href: linkedin },
  ].filter((link) => link.href);

  return (
    <header className="flex flex-col pt-8 lg:sticky lg:top-0 lg:h-screen lg:w-[40%] lg:justify-between lg:py-24 lg:[@media(max-height:780px)]:py-12">
      <div>
        <h1 className="display text-[2.75rem] font-bold leading-none sm:text-6xl">{person.name}</h1>
        <p className="mt-4 text-lg font-medium">
          {t.masthead.role} <span className="font-normal text-mute">· {t.masthead.place}</span>
        </p>
        <p className="mt-6 max-w-[20ch] font-serif text-[1.75rem] italic leading-[1.2] sm:text-[2rem]">
          <Tagline text={t.intro.tagline} />
        </p>

        <div className="mt-14 lg:[@media(max-height:780px)]:mt-8">
          <SectionNav sections={sections} label={t.nav} />
        </div>
      </div>

      <div className="order-first mb-10 flex items-center justify-between gap-4 lg:order-none lg:mb-0">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
          {links.map((link) => (
            <li key={link.label} className={link.className}>
              <a href={link.href} className="link">
                {link.label}{" "}
                <span aria-hidden="true" className="arrow">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} label={t.masthead.language} />
          <ThemeToggle labels={t.theme} />
        </div>
      </div>
    </header>
  );
}
