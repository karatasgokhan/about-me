import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/profile";
import { projectLinks, projects } from "@/content/projects";
import { Screenshot } from "./Screenshot";

/** Points readers of a post to its demo: the project whose `post` is this slug. Renders nothing without one. */
export function PostDemo({ locale, slug, t }: { locale: Locale; slug: string; t: Dictionary["blog"]["demo"] }) {
  const project = projects.find((item) => item.post === slug);
  if (!project) return null;

  const { repoUrl, liveUrl } = projectLinks(project);
  const links = [
    { label: t.open, href: liveUrl },
    { label: t.code, href: repoUrl },
  ].filter((link) => link.href);
  if (links.length === 0) return null;

  return (
    <aside
      aria-labelledby="post_demo"
      className="mb-10 flex items-center gap-4 rounded-lg border border-rule p-4 sm:gap-5"
    >
      <Screenshot
        locale={locale}
        project={project}
        priority
        sizes="(min-width: 640px) 144px, 96px"
        className="w-24 shrink-0 rounded-md sm:w-36"
      />
      <div className="text-[0.9375rem] leading-normal">
        <p id="post_demo" className="font-medium">
          {t.heading.replace("{title}", project.title[locale])}
        </p>
        <p className="mt-1 text-mute">{t.body}</p>
        <p className="mt-2 flex flex-wrap gap-x-5 font-medium">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="link">
              {link.label}{" "}
              <span aria-hidden="true" className="arrow">
                ↗
              </span>
            </a>
          ))}
        </p>
      </div>
    </aside>
  );
}
