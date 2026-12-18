import type { Dictionary } from "@/content/dictionary";
import { entries, person, type Locale } from "@/content/profile";
import { formatPeriod } from "@/lib/timeline";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Career({ locale, t }: { locale: Locale; t: Dictionary["career"] }) {
  // Newest first: the current role is what most readers came for.
  const rows = [...entries].reverse();

  return (
    <Section id="career" heading={t.heading}>
      {/* Hovering one entry lifts it and dims the rest. */}
      <ol className="group/list space-y-10">
        {rows.map((entry) => {
          const copy = t.entries[entry.id];
          return (
            <li
              key={entry.id}
              className="group relative grid gap-x-6 gap-y-1 transition-opacity duration-300 sm:grid-cols-[8.5rem_minmax(0,1fr)] lg:group-hover/list:opacity-50 lg:hover:opacity-100!"
            >
              <span
                aria-hidden="true"
                className="absolute -inset-x-5 -inset-y-4 hidden rounded-lg transition-colors duration-300 lg:block lg:group-hover:bg-surface"
              />
              <p className="relative pt-[0.35em] font-mono text-xs text-mute">
                {formatPeriod(locale, entry.start, entry.end, entry.paused ? t.paused : t.ongoing, entry.yearsOnly)}
              </p>
              <div className="relative">
                <h3 className="font-medium leading-snug">
                  {copy.role}
                  {entry.end === null && !entry.paused && (
                    <span
                      aria-hidden="true"
                      className="ml-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-signal"
                    />
                  )}
                </h3>
                <p className="text-mute">{copy.org}</p>
                <p className="mt-2 text-[0.9688rem]">{copy.summary}</p>
                <Tags items={entry.stack} />
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-10">
        <a href={person.links.linkedin} className="link font-medium">
          {t.more}{" "}
          <span aria-hidden="true" className="arrow">
            ↗
          </span>
        </a>
      </p>
    </Section>
  );
}
