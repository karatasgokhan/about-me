import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/profile";
import { projectLinks, type Project } from "@/content/projects";
import { getPost, postPath } from "@/lib/blog";
import { publicDir } from "@/lib/markdown";
import { Tags } from "./Tags";

/** Project entries. `detailed` adds the screenshot and how each one is built. */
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
        const links = [
          { label: t.source, href: repoUrl },
          { label: t.live, href: liveUrl },
          { label: t.article, href: project.post && getPost(locale, project.post) && postPath(locale, project.post) },
        ].filter((link) => link.href);
        const screenshot = detailed ? project.screenshot : undefined;
        const src = `/projects/${project.id}.webp`;
        if (screenshot && !existsSync(join(publicDir, src))) {
          throw new Error(`src/content/projects.ts: "${project.id}" has a screenshot, but public${src} does not exist`);
        }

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
                <Heading className="font-medium">{project.title[locale]}</Heading>
                <span aria-hidden="true" className="leader" />
                <p className="shrink-0 font-mono text-xs text-mute">
                  <span className={project.status === "live" ? "text-plus" : "text-accent"}>
                    {t.status[project.status]}
                  </span>
                  {project.visibility === "private" && <> · {t.privateNote}</>}
                </p>
              </header>

              <div className={screenshot && "sm:flex sm:items-start sm:gap-6"}>
                <p className="mt-2 flex-1 text-[0.9688rem]">{project.problem[locale]}</p>
                {screenshot && (
                  <Image
                    src={src}
                    alt={screenshot.alt[locale]}
                    width={640}
                    height={480}
                    priority={index === 0}
                    sizes="(min-width: 640px) 208px, 100vw"
                    className="mt-4 aspect-[4/3] w-full rounded-lg object-cover object-top ring-1 ring-rule sm:mt-3 sm:w-52 sm:shrink-0"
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
                      className="link"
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
