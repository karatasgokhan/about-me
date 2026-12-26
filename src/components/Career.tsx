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
      <ol className="space-y-10">
        {rows.map((entry) => {
          const copy = t.entries[entry.id];
          return (
            <li key={entry.id} className="grid gap-x-6 gap-y-1 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <p className="pt-[0.35em] font-mono text-xs text-mute">
                {formatPeriod(locale, entry.start, entry.end, entry.paused ? t.paused : t.ongoing, entry.yearsOnly)}
              </p>
              <div>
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
