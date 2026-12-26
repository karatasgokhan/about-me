"use client";

import { useEffect, useState } from "react";

export type SectionLink = {
  id: string;
  label: string;
  /** Leads to another page instead of the section itself */
  href?: string;
  /** Indented, for second-level headings */
  nested?: boolean;
};

/** In-page nav that marks the section currently in view. */
export function SectionNav({
  sections,
  label,
  prose = false,
}: {
  sections: SectionLink[];
  label: string;
  /** Sentence-case labels, for headings of a post */
  prose?: boolean;
}) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const update = () => {
      const page = document.documentElement;
      // The last section is often too short to reach the reading line, so the
      // bottom of the page always counts as being in it.
      const atBottom = window.innerHeight + window.scrollY >= page.scrollHeight - 2;
      let current = sections[0]?.id;
      if (atBottom) {
        current = sections[sections.length - 1]?.id;
      } else {
        // The current section is the last one whose top has passed a line a third down the viewport.
        const line = window.innerHeight * 0.35;
        for (const section of sections) {
          const element = document.getElementById(section.id);
          if (element && element.getBoundingClientRect().top <= line) current = section.id;
        }
      }
      // React skips the re-render when the value is unchanged, so this is cheap per scroll event.
      setActive(current);
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul>
        {sections.map((section) => {
          const current = section.id === active;
          return (
            <li key={section.id}>
              <a
                href={section.href ?? `#${section.id}`}
                aria-current={current ? "true" : undefined}
                className={`nav-link flex items-center gap-4 transition-colors hover:text-ink ${
                  prose ? "py-1.5 text-sm leading-snug" : "py-2.5 text-xs font-semibold uppercase tracking-[0.15em]"
                } ${section.nested ? "pl-6" : ""} ${current ? "text-ink" : "text-mute"}`}
              >
                <span aria-hidden="true" className="nav-line" />
                {section.label}
                {section.href && (
                  <span aria-hidden="true" className="arrow -ml-2">
                    ↗
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
