import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/profile";
import type { Post } from "@/lib/blog";
import { PostList } from "./PostList";
import { Section } from "./Section";

/** The newest posts on the home page. Renders nothing until there is one. */
export function LatestPosts({ locale, posts, t }: { locale: Locale; posts: Post[]; t: Dictionary["blog"] }) {
  if (posts.length === 0) return null;
  return (
    <Section id="blog" heading={t.heading}>
      <PostList locale={locale} posts={posts} heading="h3" t={t} />
      <p className="mt-10">
        <a href={`/${locale}/blog`} className="link font-medium">
          {t.all}{" "}
          <span aria-hidden="true" className="arrow">
            ↗
          </span>
        </a>
      </p>
    </Section>
  );
}
