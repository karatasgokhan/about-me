import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { isLocale, locales, person } from "@/content/profile";
import { tagLabels } from "@/content/tags";
import { formatDate, getPost, getPosts } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = person.name;
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getPosts(locale).map(({ slug }) => ({ locale, slug })));
}

/** Share card for a post, in the colours of the site's own card. */
export default async function PostImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const post = isLocale(locale) && getPost(locale, slug);
  if (!post) notFound();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#131311",
          color: "#ece9e0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 28, color: "#9a968a" }}>
          <div style={{ width: 64, height: 2, background: "#ff5a2b" }} />
          {post.tags.map((tag) => tagLabels[post.locale][tag]).join(" · ")}
        </div>
        <div
          style={{
            display: "block",
            fontSize: post.title.length > 70 ? 60 : 76,
            fontWeight: 700,
            letterSpacing: -2,
            lineHeight: 1.1,
            lineClamp: 4,
          }}
        >
          {post.title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#9a968a" }}>
          <span style={{ color: "#ece9e0" }}>{person.name}</span>
          <span>{`gokhankaratas.com · ${formatDate(post.locale, post.date)}`}</span>
        </div>
      </div>
    ),
    size,
  );
}
