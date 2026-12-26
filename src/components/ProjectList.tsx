import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/profile";
import { projectLinks, type Project } from "@/content/projects";
import { getPost, postPath } from "@/lib/blog";
import { Screenshot } from "./Screenshot";
import { Tags } from "./Tags";

/**
 * Project entries. `detailed` adds the screenshot and how each one is built.
 *
 * A click anywhere on an entry follows its main link: on the home page the
 * title, which leads to the entry on the projects page; there, the article, or
 * the source while there is no article. An entry with no link does not react.
 */
export function ProjectList({
  locale,
  projects,
  heading: Heading,
  detailed = false,
  t,
}: {
  locale: Locale;
  projects: Project[];
  heading: "h2" | "h3";
  detailed?: boolean;
  t: Dictionary["projects"];
}) {
  if (projects.length === 0) {
    return (
      <p className="flex items-baseline gap-3 text-mute">
        <span aria-hidden="true" className="inline-block size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-signal" />
        {t.soon}
      </p>
    );
  }

  return (
    <ul className={`group/list ${detailed ? "space-y-14" : "space-y-10"}`}>
      {projects.map((project, index) => {
        const { repoUrl, liveUrl } = projectLinks(project);
        const articleUrl =
          project.post && getPost(locale, project.post) ? postPath(locale, project.post) : undefined;
        const links = [
          { label: t.source, href: repoUrl },
          { label: t.live, href: liveUrl },
          { label: t.article, href: articleUrl },
        ].filter((link) => link.href);
        const mainUrl = detailed ? (articleUrl ?? repoUrl ?? liveUrl) : `/${locale}/projects#${project.id}`;
        const withScreenshot = detailed && project.screenshot;

        return (
          <li
            key={project.id}
            id={detailed ? project.id : undefined}
            data-clickable={mainUrl ? "" : undefined}
            className="group relative isolate scroll-mt-16 transition-opacity duration-300 lg:scroll-mt-24 lg:group-has-[[data-clickable]:hover]/list:opacity-50 lg:data-clickable:hover:opacity-100!"
          >
            {mainUrl && (
              <span
                aria-hidden="true"
                className="absolute -inset-x-5 -inset-y-4 -z-10 hidden rounded-lg transition-colors duration-300 lg:block lg:group-hover:bg-surface"
              />
            )}
            <article>
              <header className="flex items-baseline gap-3">
                <Heading className="font-medium">
                  {detailed ? (
                    project.title[locale]
                  ) : (
                    <a href={mainUrl} className="link entry-link">
                      {project.title[locale]}
                    </a>
                  )}
                </Heading>
                <span aria-hidden="true" className="leader" />
                <p className="shrink-0 font-mono text-xs text-mute">
                  <span className={project.status === "live" ? "text-plus" : "text-accent"}>
                    {t.status[project.status]}
                  </span>
                  {project.visibility === "private" && <> · {t.privateNote}</>}
                </p>
              </header>

              <div className={withScreenshot ? "sm:flex sm:items-start sm:gap-6" : undefined}>
                <p className="mt-2 flex-1 text-[0.9688rem]">{project.problem[locale]}</p>
                {withScreenshot && (
                  <Screenshot
                    locale={locale}
                    project={project}
                    priority={index === 0}
                    sizes="(min-width: 640px) 208px, 100vw"
                    className="mt-4 w-full rounded-lg sm:mt-3 sm:w-52 sm:shrink-0"
                  />
                )}
              </div>

              {detailed && (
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
              )}

              <Tags items={project.stack} />

              {links.length > 0 && (
                <p className="mt-4 flex flex-wrap gap-x-5 text-[0.9375rem] font-medium">
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      aria-label={`${link.label}: ${project.title[locale]}`}
                      className={`link ${detailed && link.href === mainUrl ? "entry-link" : "relative z-10"}`}
                    >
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
  );
}
