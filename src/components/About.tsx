import Image from "next/image";
import type { Dictionary } from "@/content/dictionary";
import { person } from "@/content/profile";
import { Section } from "./Section";

export function About({ years, t }: { years: number; t: Dictionary["about"] }) {
  return (
    <Section id="about" heading={t.heading}>
      {person.photo && (
        <Image
          src={person.photo}
          alt={person.name}
          width={1240}
          height={826}
          priority
          sizes="(min-width: 1024px) 600px, 100vw"
          className="mb-8 aspect-[3/2] w-full rounded-xl object-cover ring-1 ring-rule"
        />
      )}
      <p className="text-lg leading-relaxed">{t.body.replace("{years}", String(years))}</p>
      <p className="mt-4 text-mute">{t.personal}</p>

      <figure className="mt-8 rounded-lg border border-rule p-5">
        <figcaption className="font-mono text-xs text-mute">{t.diffTitle}</figcaption>
        <ul className="mt-3 space-y-1.5 font-mono text-[0.8125rem]">
          {t.diff.map((line) => (
            <li
              key={line.after}
              className="grid gap-x-3 sm:grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)]"
            >
              <del className="text-mute decoration-mute/60">
                <span className="sr-only">{t.removed} </span>
                {line.before}
              </del>
              <span aria-hidden="true" className="hidden text-signal sm:block">
                →
              </span>
              <ins>
                <span className="sr-only">{t.added} </span>
                <span aria-hidden="true" className="text-signal sm:hidden">
                  →{" "}
                </span>
                {line.after}
              </ins>
            </li>
          ))}
        </ul>
      </figure>
    </Section>
  );
}
