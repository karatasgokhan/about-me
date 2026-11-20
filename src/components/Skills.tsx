import type { Dictionary } from "@/content/dictionary";
import { Section } from "./Section";

export function Skills({ t }: { t: Dictionary["skills"] }) {
  return (
    <Section id="skills" heading={t.heading}>
      <ul>
        {t.items.map((item) => (
          <li
            key={item.title}
            className="group -mx-3 items-baseline gap-3 rounded-md px-3 py-1.5 transition-colors hover:bg-surface sm:flex"
          >
            <span>{item.title}</span>
            <span aria-hidden="true" className="leader hidden sm:block" />
            <span className="block shrink-0 font-mono text-xs text-mute transition-colors group-hover:text-accent">
              {item.where}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
