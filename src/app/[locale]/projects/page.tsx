import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { ProjectList } from "@/components/ProjectList";
import { getDictionary } from "@/content/dictionary";
import { isLocale, person } from "@/content/profile";
import { projects } from "@/content/projects";

type Params = Promise<{ locale: string }>;

const paths = { en: "/en/projects", tr: "/tr/projects" };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { heading, intro } = getDictionary(locale).projects;
  const title = `${heading} · ${person.name}`;
  const images = [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: person.name }];

  return {
    title,
    description: intro,
    alternates: {
      canonical: paths[locale],
      languages: { ...paths, "x-default": paths.en },
    },
    openGraph: {
      type: "website",
      title,
      description: intro,
      url: paths[locale],
      siteName: person.name,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title, description: intro, images },
  };
}

export default async function ProjectsPage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  const intro = (
    <>
      <h1 className="display text-[2.75rem] font-bold leading-none sm:text-6xl">{t.projects.heading}</h1>
      <p className="mt-6 max-w-[24ch] font-serif text-[1.75rem] italic leading-[1.2] sm:text-[2rem]">
        {t.projects.intro}
      </p>
    </>
  );

  return (
    <PageShell locale={locale} paths={paths} intro={intro} t={t}>
      <ProjectList locale={locale} projects={projects} heading="h2" detailed t={t.projects} />
    </PageShell>
  );
}
