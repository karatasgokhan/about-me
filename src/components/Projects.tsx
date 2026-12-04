import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/profile";
import { projectLinks, type Project } from "@/content/projects";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Projects({
  locale,
  projects,
  t,
}: {
  locale: Locale;
  projects: Project[];
  t: Dictionary["projects"];
}) {
  return (
    <Section id="projects" heading={t.heading}>
      {projects.length === 0 && (
        <p className="flex items-baseline gap-3 text-mute">
          <span aria-hidden="true" className="inline-block size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-signal" />
          {t.soon}
        </p>
      )}
      {projects.length > 0 && (
        <ul className="group/list space-y-10">
          {projects.map((project) => {
            const { repoUrl, liveUrl } = projectLinks(project);
            const links = [
              { label: t.source, href: repoUrl },
              { label: t.live, href: liveUrl },
            ].filter((link) => link.href);

            return (
              <li
                key={project.id}
                className="group relative transition-opacity duration-300 lg:group-hover/list:opacity-50 lg:hover:opacity-100!"
              >
                <span
                  aria-hidden="true"
                  className="absolute -inset-x-5 -inset-y-4 hidden rounded-lg transition-colors duration-300 lg:block lg:group-hover:bg-surface"
                />
                <article className="relative">
                  <header className="flex items-baseline gap-3">
                    <h3 className="font-medium">{project.title[locale]}</h3>
                    <span aria-hidden="true" className="leader" />
                    <p className="shrink-0 font-mono text-xs text-mute">
                      <span className={project.status === "live" ? "text-plus" : "text-accent"}>
                        {t.status[project.status]}
                      </span>
                      {project.visibility === "private" && <> · {t.privateNote}</>}
                    </p>
                  </header>

                  <p className="mt-2 text-[0.9688rem]">{project.problem[locale]}</p>

                  <ul className="mt-3 space-y-1 text-[0.9375rem] text-mute">
                    {project.architecture[locale].map((point) => (
                      <li key={point} className="grid grid-cols-[1.25rem_minmax(0,1fr)]">
                        <span aria-hidden="true" className="text-signal">
                          –
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <Tags items={project.stack} />

                  {links.length > 0 && (
                    <p className="mt-4 flex flex-wrap gap-x-5 text-[0.9375rem] font-medium">
                      {links.map((link) => (
                        <a key={link.label} href={link.href} className="link">
                          {link.label}{" "}
                          <span aria-hidden="true" className="arrow">
                            ↗
                          </span>
                        </a>
                      ))}
                    </p>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
