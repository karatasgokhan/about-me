import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/profile";
import { tagLabels } from "@/content/tags";
import { formatDate, postPath, type Post } from "@/lib/blog";
import { Tags } from "./Tags";

/** Posts as rows, in the same shape as the experience list. The whole row opens the post. */
export function PostList({
  locale,
  posts,
  heading: Heading,
  t,
}: {
  locale: Locale;
  posts: Post[];
  heading: "h2" | "h3";
  t: Dictionary["blog"];
}) {
  return (
    <ul className="group/list space-y-10">
      {posts.map((post) => (
        <li
          key={post.slug}
          data-tags={post.tags.join(" ")}
          className="group relative isolate grid gap-x-6 gap-y-1 transition-opacity duration-300 sm:grid-cols-[8.5rem_minmax(0,1fr)] lg:group-hover/list:opacity-50 lg:hover:opacity-100!"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-x-5 -inset-y-4 -z-10 hidden rounded-lg transition-colors duration-300 lg:block lg:group-hover:bg-surface"
          />
          <p className="pt-[0.35em] font-mono text-xs text-mute">
            <time dateTime={post.date}>{formatDate(locale, post.date)}</time>
            <span className="mx-2 sm:hidden">·</span>
            <span className="sm:mt-1 sm:block">{t.readingTime.replace("{n}", String(post.readingTime))}</span>
          </p>
          <div>
            <Heading className="font-medium leading-snug">
              <a href={postPath(locale, post.slug)} className="link entry-link">
                {post.title}
              </a>
              {post.draft && <span className="ml-2 font-mono text-xs font-normal text-accent">{t.draft}</span>}
            </Heading>
            <p className="mt-2 text-[0.9688rem]">{post.description}</p>
            <Tags items={post.tags.map((tag) => tagLabels[locale][tag])} />
          </div>
        </li>
      ))}
    </ul>
  );
}
