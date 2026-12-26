import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { Career } from "@/components/Career";
import { Contact } from "@/components/Contact";
import { LatestPosts } from "@/components/LatestPosts";
import { Projects } from "@/components/Projects";
import { Sidebar } from "@/components/Sidebar";
import { Skills } from "@/components/Skills";
import { getDictionary } from "@/content/dictionary";
import { careerStart, homeSections, isLocale } from "@/content/profile";
import { projects } from "@/content/projects";
import { getPosts } from "@/lib/blog";
import { toYM, wholeYearsBetween } from "@/lib/timeline";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  // The page is statically generated, so "now" is the time of the last build.
  const today = new Date();
  const years = wholeYearsBetween(careerStart, toYM(today));

  const sections = homeSections.map((id) => ({
    id,
    label: t[id].heading,
    href: id === "blog" ? `/${locale}/blog` : undefined,
  }));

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
          <Projects locale={locale} projects={projects.slice(0, 3)} t={t.projects} />
          <LatestPosts locale={locale} posts={getPosts(locale).slice(0, 3)} t={t.blog} />
          <Skills t={t.skills} />
        </main>
        <Contact year={today.getFullYear()} t={t.contact} />
      </div>
    </div>
  );
}
