import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/profile";
import type { Project } from "@/content/projects";
import { ProjectList } from "./ProjectList";
import { Section } from "./Section";

/** The first few projects on the home page, in short. */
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
      <ProjectList locale={locale} projects={projects} heading="h3" t={t} />
      {projects.length > 0 && (
        <p className="mt-10">
          <a href={`/${locale}/projects`} className="link font-medium">
            {t.all}{" "}
            <span aria-hidden="true" className="arrow">
              ↗
            </span>
          </a>
        </p>
      )}
    </Section>
  );
}
