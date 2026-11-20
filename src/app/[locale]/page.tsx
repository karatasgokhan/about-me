import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { Career } from "@/components/Career";
import { Contact } from "@/components/Contact";
import { Projects } from "@/components/Projects";
import { Sidebar } from "@/components/Sidebar";
import { Skills } from "@/components/Skills";
import { getDictionary } from "@/content/dictionary";
import { careerStart, isLocale } from "@/content/profile";
import { projects } from "@/content/projects";
import { toYM, wholeYearsBetween } from "@/lib/timeline";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  // The page is statically generated, so "now" is the time of the last build.
  const today = new Date();
  const years = wholeYearsBetween(careerStart, toYM(today));
  const showProjects = projects.length > 0;

  const sections = [
    { id: "about", label: t.about.heading },
    { id: "career", label: t.career.heading },
    ...(showProjects ? [{ id: "projects", label: t.projects.heading }] : []),
    { id: "skills", label: t.skills.heading },
    { id: "contact", label: t.contact.heading },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:flex lg:justify-between lg:gap-12">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:bg-ink focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-paper"
      >
        {t.skip}
      </a>
      <Sidebar locale={locale} sections={sections} t={t} />
      <div className="pb-10 pt-16 lg:w-[54%] lg:py-24">
        <main id="main">
          <About years={years} t={t.about} />
          <Career locale={locale} t={t.career} />
          {showProjects && <Projects locale={locale} projects={projects} t={t.projects} />}
          <Skills t={t.skills} />
        </main>
        <Contact year={today.getFullYear()} t={t.contact} />
      </div>
    </div>
  );
}
