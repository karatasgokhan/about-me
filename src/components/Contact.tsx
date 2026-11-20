import type { Dictionary } from "@/content/dictionary";
import { person } from "@/content/profile";
import { Section } from "./Section";

export function Contact({ year, t }: { year: number; t: Dictionary["contact"] }) {
  const { email, linkedin, github } = person.links;
  const links = [
    { label: "LinkedIn", href: linkedin },
    { label: "GitHub", href: github },
  ].filter((link) => link.href);

  return (
    <footer className="mt-20 lg:mt-28">
      <Section id="contact" heading={t.heading}>
        <p>{t.body}</p>
        {email && (
          <p className="mt-4">
            <a
              href={`mailto:${email}`}
              className="link break-all font-serif text-2xl italic sm:text-[1.75rem]"
            >
              {email}
            </a>
          </p>
        )}
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="link">
                {link.label}{" "}
                <span aria-hidden="true" className="arrow">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <p className="mt-20 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-rule pt-5 font-mono text-xs text-mute">
        <span>
          © {year} {person.name}
        </span>
        <span>{t.footer}</span>
      </p>
    </footer>
  );
}
