import { getDictionary } from "@/content/dictionary";
import { isLocale, locales, person, siteUrl } from "@/content/profile";
import { tagLabels } from "@/content/tags";
import { getPublishedPosts, postPath } from "@/lib/blog";
import { escapeHtml } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response(null, { status: 404 });

  const { blog } = getDictionary(locale);
  const items = getPublishedPosts(locale).map((post) => {
    const url = `${siteUrl}${postPath(locale, post.slug)}`;
    return `    <item>
      <title>${escapeHtml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeHtml(post.description)}</description>
${post.tags.map((tag) => `      <category>${escapeHtml(tagLabels[locale][tag])}</category>`).join("\n")}
    </item>
`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(`${person.name} · ${blog.heading}`)}</title>
    <link>${siteUrl}/${locale}/blog</link>
    <description>${escapeHtml(blog.intro)}</description>
    <language>${locale}</language>
    <atom:link href="${siteUrl}/${locale}/blog/rss.xml" rel="self" type="application/rss+xml"/>
${items.join("")}  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
