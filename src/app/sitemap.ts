import type { MetadataRoute } from "next";
import { locales, siteUrl } from "@/content/profile";
import { getPublishedPosts, postAlternates, postPath } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((code) => [code, `${siteUrl}/${code}`]));
  const home = locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    alternates: { languages },
  }));

  const projectLanguages = Object.fromEntries(locales.map((code) => [code, `${siteUrl}/${code}/projects`]));
  const projects = locales.map((locale) => ({
    url: `${siteUrl}/${locale}/projects`,
    alternates: { languages: projectLanguages },
  }));

  const blog = locales.flatMap((locale) => {
    const posts = getPublishedPosts(locale);
    if (posts.length === 0) return [];
    return [
      {
        url: `${siteUrl}/${locale}/blog`,
        lastModified: posts.map((post) => post.updated ?? post.date).sort().at(-1),
      },
      ...posts.map((post) => ({
        url: `${siteUrl}${postPath(locale, post.slug)}`,
        lastModified: post.updated ?? post.date,
        alternates: { languages: postAlternates(post.slug) },
      })),
    ];
  });

  return [...home, ...projects, ...blog];
}
