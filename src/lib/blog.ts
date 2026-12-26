import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { homeSections, isLocale, locales, siteUrl, type Locale } from "@/content/profile";
import { isTag, tags, type Tag } from "@/content/tags";
import { publicDir, renderMarkdown, type TocEntry } from "./markdown";

export type Source = { title: string; url: string };

type FrontMatter = {
  title: string;
  description: string;
  /** "YYYY-MM-DD" */
  date: string;
  updated?: string;
  tags: Tag[];
  sources: Source[];
  draft: boolean;
};

export type Post = FrontMatter & {
  slug: string;
  locale: Locale;
  html: string;
  toc: TocEntry[];
  /** Whole minutes, at least 1 */
  readingTime: number;
};

const contentDir = join(process.cwd(), "content/blog");
const fields = ["title", "description", "date", "updated", "tags", "sources", "draft"];
const wordsPerMinute = 200;

const isText = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";

/** Rejects impossible days too: "2026-02-30" would roll over to March. */
function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

const isWebUrl = (value: unknown) => typeof value === "string" && /^https?:\/\//i.test(value) && URL.canParse(value);

function checkFrontMatter(data: Record<string, unknown>): string[] {
  const errors: string[] = [];

  for (const key of Object.keys(data)) {
    if (!fields.includes(key)) errors.push(`unknown field "${key}" (allowed: ${fields.join(", ")})`);
  }
  for (const key of fields) {
    if (key !== "updated" && data[key] == null) errors.push(`"${key}" is missing`);
  }

  for (const key of ["title", "description"]) {
    if (data[key] != null && !isText(data[key])) errors.push(`"${key}" must be non-empty text`);
  }
  for (const key of ["date", "updated"]) {
    if (data[key] != null && !isDate(data[key])) {
      errors.push(`"${key}" must be a real date as YYYY-MM-DD, got "${data[key]}"`);
    }
  }
  if (isDate(data.date) && isDate(data.updated) && data.updated < data.date) {
    errors.push(`"updated" (${data.updated}) is before "date" (${data.date})`);
  }
  if (data.draft != null && typeof data.draft !== "boolean") errors.push(`"draft" must be true or false`);

  if (data.tags != null) {
    if (!Array.isArray(data.tags) || data.tags.length === 0) {
      errors.push(`"tags" must list at least one of: ${tags.join(", ")}`);
    } else {
      for (const tag of data.tags) {
        if (!isTag(tag)) errors.push(`invalid tag "${tag}" (allowed: ${tags.join(", ")})`);
      }
      if (new Set(data.tags).size < data.tags.length) errors.push(`"tags" repeats a tag`);
    }
  }
  if (data.sources != null) {
    if (!Array.isArray(data.sources)) {
      errors.push(`"sources" must be a list (use [] when there are none)`);
    } else {
      data.sources.forEach((source, i) => {
        if (!isText(source?.title) || !isWebUrl(source?.url)) {
          errors.push(`source ${i + 1} needs a "title" and an http(s) "url"`);
        }
      });
    }
  }
  return errors;
}

/** Reads and checks every post, drafts included. Throws one error that lists every problem. */
function loadPosts(): Post[] {
  const posts: Post[] = [];
  const linksToCheck: { file: string; post: Post; href: string }[] = [];
  const errors: string[] = [];
  const visible = (dir: string) => readdirSync(dir).filter((name) => !name.startsWith("."));

  for (const slug of existsSync(contentDir) ? visible(contentDir) : []) {
    const folder = `content/blog/${slug}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || !statSync(join(contentDir, slug)).isDirectory()) {
      errors.push(`${folder}: must be a folder named with a-z, 0-9 and single hyphens`);
      continue;
    }

    const names = visible(join(contentDir, slug));
    if (names.length === 0) errors.push(`${folder}: has no tr.md or en.md`);

    for (const name of names) {
      const file = `${folder}/${name}`;
      const fail = (message: string) => errors.push(`${file}: ${message}`);

      const locale = name.replace(/\.md$/, "");
      if (!name.endsWith(".md") || !isLocale(locale)) {
        fail(`unexpected file, only ${locales.map((code) => `${code}.md`).join(" and ")} belong here`);
        continue;
      }

      const text = readFileSync(join(contentDir, slug, name), "utf8").replaceAll("\r\n", "\n");
      const match = /^---\n([\s\S]*?)\n---(?:\n([\s\S]*))?$/.exec(text);
      if (!match) {
        fail(`must start with front matter between two "---" lines`);
        continue;
      }

      let data: unknown;
      try {
        data = parse(match[1]);
      } catch (error) {
        fail(`front matter is not valid YAML: ${(error as Error).message}`);
        continue;
      }
      if (typeof data !== "object" || data === null || Array.isArray(data)) {
        fail("front matter must be a list of fields");
        continue;
      }

      const body = match[2] ?? "";
      if (!body.trim()) fail("the post has no text");
      checkFrontMatter(data as Record<string, unknown>).forEach(fail);

      const { html, toc, internalLinks, errors: bodyErrors } = renderMarkdown(body, slug);
      bodyErrors.forEach(fail);

      const words = body.split(/\s+/).filter(Boolean).length;
      const post: Post = {
        ...(data as FrontMatter),
        slug,
        locale,
        html,
        toc,
        readingTime: Math.max(1, Math.round(words / wordsPerMinute)),
      };
      posts.push(post);
      internalLinks.forEach((href) => linksToCheck.push({ file, post, href }));
    }
  }

  for (const { file, post, href } of linksToCheck) {
    const problem = checkInternalLink(href, post, posts);
    if (problem) errors.push(`${file}: broken link "${href}": ${problem}`);
  }

  if (errors.length > 0) {
    throw new Error(`Blog content has ${errors.length} problem(s):\n${errors.map((e) => `  - ${e}`).join("\n")}\n`);
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/** Returns what is wrong with a link that stays on this site, or undefined if it works. */
function checkInternalLink(href: string, from: Post, posts: Post[]): string | undefined {
  const base = `${siteUrl}/${from.locale}/blog/${from.slug}`;
  if (!URL.canParse(href, base)) return "not a valid address";
  const url = new URL(href, base);
  let path: string;
  let hash: string;
  try {
    path = decodeURIComponent(url.pathname);
    hash = decodeURIComponent(url.hash.slice(1));
  } catch {
    return "not a valid address";
  }

  const [, locale, section, slug, ...rest] = path.split("/");
  if (isLocale(locale)) {
    if (!section && path === `/${locale}`) {
      return !hash || homeSections.some((id) => id === hash) ? undefined : `the home page has no section "${hash}"`;
    }
    if ([`/${locale}/projects`, `/${locale}/blog`, `/${locale}/blog/rss.xml`].includes(path)) {
      return hash ? "this page has no headings to link to" : undefined;
    }
    const target = section === "blog" && rest.length === 0
      ? posts.find((post) => post.slug === slug && post.locale === locale)
      : undefined;
    if (!target) return "there is no such page";
    if (target.draft && !from.draft) return "the target is still a draft";
    if (hash && !target.toc.some((entry) => entry.id === hash)) return `the post has no heading "${hash}"`;
    return undefined;
  }

  const file = join(publicDir, path);
  return existsSync(file) && statSync(file).isFile() ? undefined : "there is no such page or file";
}

let cache: Post[] | undefined;

/** Content is fixed once built; in development it is read again on every request. */
function allPosts(): Post[] {
  if (process.env.NODE_ENV !== "production") return loadPosts();
  return (cache ??= loadPosts());
}

/** Posts in one language, newest first. Drafts never leave development. */
export function getPosts(locale: Locale): Post[] {
  const showDrafts = process.env.NODE_ENV === "development";
  return allPosts().filter((post) => post.locale === locale && (showDrafts || !post.draft));
}

/** For feeds and the sitemap, which leave drafts out even in development. */
export const getPublishedPosts = (locale: Locale) => getPosts(locale).filter((post) => !post.draft);

export const getPost = (locale: Locale, slug: string) => getPosts(locale).find((post) => post.slug === slug);

/** Languages this post can be read in. */
export const postLocales = (slug: string) => locales.filter((locale) => getPost(locale, slug));

export const postPath = (locale: Locale, slug: string) => `/${locale}/blog/${slug}`;

/** hreflang map for a post, covering only the languages it exists in. */
export function postAlternates(slug: string): Record<string, string> {
  const available = postLocales(slug);
  const fallback = available.includes("en") ? "en" : available[0];
  return {
    ...Object.fromEntries(available.map((locale) => [locale, `${siteUrl}${postPath(locale, slug)}`])),
    "x-default": `${siteUrl}${postPath(fallback, slug)}`,
  };
}

export function formatDate(locale: Locale, date: string): string {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}
