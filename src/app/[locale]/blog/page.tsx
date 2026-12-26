import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { PostList } from "@/components/PostList";
import { getDictionary } from "@/content/dictionary";
import { isLocale, person } from "@/content/profile";
import { tagLabels, tags } from "@/content/tags";
import { getPosts } from "@/lib/blog";
import "./blog.css";

type Params = Promise<{ locale: string }>;

const paths = { en: "/en/blog", tr: "/tr/blog" };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { blog } = getDictionary(locale);
  const title = `${blog.heading} · ${person.name}`;
  const images = [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: person.name }];

  return {
    title,
    description: blog.intro,
    alternates: {
      canonical: paths[locale],
      languages: { ...paths, "x-default": paths.en },
      types: { "application/rss+xml": `${paths[locale]}/rss.xml` },
    },
    openGraph: {
      type: "website",
      title,
      description: blog.intro,
      url: paths[locale],
      siteName: person.name,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title, description: blog.intro, images },
  };
}

export default async function BlogPage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  const posts = getPosts(locale);
  const usedTags = tags.filter((tag) => posts.some((post) => post.tags.includes(tag)));

  const intro = (
    <>
      <h1 className="display text-[2.75rem] font-bold leading-none sm:text-6xl">{t.blog.heading}</h1>
      <p className="mt-6 max-w-[24ch] font-serif text-[1.75rem] italic leading-[1.2] sm:text-[2rem]">{t.blog.intro}</p>
      {usedTags.length > 0 && (
        // Plain radios; blog.css hides the rows that do not match, so the filter needs no JavaScript.
        <fieldset className="mt-10">
          <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-mute">{t.blog.filter}</legend>
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {["all" as const, ...usedTags].map((tag) => (
              <label key={tag} className="tag-filter">
                <input
                  type="radio"
                  name="tag"
                  value={tag}
                  defaultChecked={tag === "all"}
                  autoComplete="off"
                  className="sr-only"
                />
                {tag === "all" ? t.blog.allTags : tagLabels[locale][tag]}
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </>
  );

  return (
    <PageShell locale={locale} rss paths={paths} intro={intro} t={t}>
      {posts.length > 0 ? (
        <PostList locale={locale} posts={posts} heading="h2" t={t.blog} />
      ) : (
        <p className="flex items-baseline gap-3 text-mute">
          <span aria-hidden="true" className="inline-block size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-signal" />
          {t.blog.empty}
        </p>
      )}
    </PageShell>
  );
}
