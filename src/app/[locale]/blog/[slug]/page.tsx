import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { PostDemo } from "@/components/PostDemo";
import { SectionNav } from "@/components/SectionNav";
import { Tags } from "@/components/Tags";
import { getDictionary } from "@/content/dictionary";
import { isLocale, person, siteUrl, type Locale } from "@/content/profile";
import { tagLabels } from "@/content/tags";
import { formatDate, getPost, getPosts, postAlternates, postPath, type Post } from "@/lib/blog";
import "../blog.css";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

/** Heading ids never contain "_", so this one cannot collide with them. */
const sourcesId = "post_sources";

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return isLocale(params.locale) ? getPosts(params.locale).map(({ slug }) => ({ slug })) : [];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = isLocale(locale) && getPost(locale, slug);
  if (!post) return {};
  const { title, description } = post;

  return {
    title: `${title} · ${person.name}`,
    description,
    alternates: {
      canonical: postPath(post.locale, slug),
      languages: postAlternates(slug),
      types: { "application/rss+xml": `/${locale}/blog/rss.xml` },
    },
    // The share image comes from opengraph-image.tsx next to this file.
    openGraph: {
      type: "article",
      title,
      description,
      url: postPath(post.locale, slug),
      siteName: person.name,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [person.name],
      tags: post.tags.map((tag) => tagLabels[post.locale][tag]),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

function jsonLd(post: Post): string {
  const url = `${siteUrl}${postPath(post.locale, post.slug)}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: post.locale,
    keywords: post.tags.map((tag) => tagLabels[post.locale][tag]),
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: {
      "@type": "Person",
      name: person.name,
      url: `${siteUrl}/${post.locale}`,
      sameAs: [person.links.linkedin, person.links.github],
    },
    // "<" could close the script element early.
  }).replaceAll("<", "\\u003c");
}

export default async function PostPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const post = getPost(locale, slug);
  if (!post) notFound();

  const t = getDictionary(locale);
  const posts = getPosts(locale);
  const index = posts.findIndex((other) => other.slug === slug);
  const neighbours = [
    { label: t.blog.older, post: posts[index + 1] },
    { label: t.blog.newer, post: posts[index - 1] },
  ].filter((item) => item.post);

  // A language without this post leads to its list instead of a missing page.
  const pathFor = (code: Locale) => (getPost(code, slug) ? postPath(code, slug) : `/${code}/blog`);
  const toc = [
    ...post.toc,
    ...(post.sources.length > 0 ? [{ id: sourcesId, label: t.blog.sources, nested: false }] : []),
  ];

  const intro = (
    <>
      <h1 className="display text-4xl font-bold leading-[1.05] text-balance sm:text-5xl lg:text-[2.75rem]">
        {post.title}
      </h1>
      <p className="mt-5 font-mono text-xs text-mute">
        <time dateTime={post.date}>{formatDate(locale, post.date)}</time>
        {post.updated && (
          <>
            {" · "}
            {t.blog.updated} <time dateTime={post.updated}>{formatDate(locale, post.updated)}</time>
          </>
        )}
        {" · "}
        {t.blog.readingTime.replace("{n}", String(post.readingTime))}
        {post.draft && <span className="text-accent"> · {t.blog.draft}</span>}
      </p>
      <Tags items={post.tags.map((tag) => tagLabels[locale][tag])} />

      {toc.length > 0 && (
        <>
          <div className="mt-10 hidden min-h-0 overflow-y-auto lg:block">
            <SectionNav sections={toc} label={t.blog.toc} prose />
          </div>
          <details className="mt-8 rounded-lg border border-rule px-4 py-3 lg:hidden">
            <summary className="cursor-pointer text-sm font-medium">{t.blog.toc}</summary>
            <ul className="mt-3 space-y-2 text-[0.9375rem]">
              {toc.map((entry) => (
                <li key={entry.id} className={entry.nested ? "pl-4" : undefined}>
                  <a href={`#${entry.id}`} className="link">
                    {entry.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </>
      )}
    </>
  );

  return (
    <PageShell locale={locale} rss paths={{ en: pathFor("en"), tr: pathFor("tr") }} intro={intro} t={t}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(post) }} />
      <PostDemo locale={locale} slug={slug} t={t.blog.demo} />
      {/* Safe: renderMarkdown escapes raw HTML and the build rejects other URL schemes. */}
      <article className="post" dangerouslySetInnerHTML={{ __html: post.html }} />

      {post.sources.length > 0 && (
        <section aria-labelledby={sourcesId} className="mt-16">
          <h2
            id={sourcesId}
            className="mb-5 flex scroll-mt-24 items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-mute"
          >
            <span aria-hidden="true" className="h-px w-5 bg-signal" />
            {t.blog.sources}
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-[0.9375rem] marker:font-mono marker:text-xs marker:text-mute">
            {post.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} rel="noopener noreferrer" className="link">
                  {source.title}{" "}
                  <span aria-hidden="true" className="arrow">
                    ↗
                  </span>
                </a>
                <span className="block font-mono text-xs text-mute">{new URL(source.url).hostname}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {neighbours.length > 0 && (
        <nav aria-label={t.blog.more} className="mt-16 grid gap-4 sm:grid-cols-2">
          {neighbours.map((item) => (
            <a
              key={item.label}
              href={postPath(locale, item.post.slug)}
              className="rounded-lg border border-rule p-5 transition-colors hover:bg-surface"
            >
              <span className="block font-mono text-xs text-mute">{item.label}</span>
              <span className="mt-1 block font-medium leading-snug">{item.post.title}</span>
            </a>
          ))}
        </nav>
      )}
    </PageShell>
  );
}
