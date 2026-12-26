# about-me

About site and blog for Gökhan Karataş, in English (`/en`) and Turkish (`/tr`).

Next.js 15 (App Router, statically generated), React 19, TypeScript, Tailwind CSS v4. Sticky identity column on the left, content on the right, light and dark themes. No UI or animation libraries.

## Commands

```bash
yarn dev        # http://localhost:3000
yarn build
yarn lint
yarn typecheck
```

## Where things live

| Path | What |
| --- | --- |
| `src/content/profile.ts` | Facts: dates, stack, contact links, optional photo |
| `src/content/dictionary.ts` | All copy, in both languages |
| `src/content/projects.ts` | Side projects, with copy in both languages. An empty list shows a "coming soon" note. How to add one: below |
| `src/components/Sidebar.tsx` | Name, role, tagline, section nav, links, language and theme controls |
| `src/components/ThemeToggle.tsx` | Light/dark toggle |
| `src/lib/theme.ts` | Theme colours and the no-flash script used in the layout |
| `src/app/[locale]/opengraph-image.tsx` | Share card per language |
| `src/app/sitemap.ts`, `src/app/robots.ts` | Sitemap and robots |
| `src/components/About.tsx` | Intro paragraph and the before/after list |
| `src/components/Career.tsx` | Experience and education, newest first |
| `src/components/Projects.tsx` | The first three projects on the home page, in short |
| `src/components/ProjectList.tsx` | Project entries: status, problem, stack, links; with screenshot and architecture on the projects page |
| `src/components/PostDemo.tsx` | The box on a post that leads to its demo, taken from `projects.ts` |
| `src/components/PageShell.tsx` | The two-column layout of the projects and blog pages |
| `src/app/[locale]/projects/` | The page with all projects |
| `src/components/Skills.tsx` | What I have done, and where |
| `src/components/Contact.tsx` | Contact links and footer |
| `content/blog/<slug>/{tr,en}.md` | Blog posts. How to add one: `docs/blog-yayinlama.md` |
| `src/lib/blog.ts` | Reads and validates posts; a bad post fails the build |
| `src/lib/markdown.ts` | Markdown to HTML, with raw HTML disabled |
| `src/content/tags.ts` | The allowed blog tags and their names |
| `src/app/[locale]/blog/` | Post list, post pages, share images and RSS |
| `src/app/globals.css` | Design tokens for both themes, link, nav and toggle styles |
| `docs/design-references.md` | Notes on the reference sites and what was taken from each |

## Adding a project

1. Add an entry to `src/content/projects.ts`, with its text in both languages. The list order is the display order: public projects first. The home page shows the first three.
2. For a screenshot, save it as `public/projects/<id>.webp`, at least 640 px wide if possible, and set `screenshot.alt` in both languages. The page shows a 4:3 crop from the top. Without `screenshot` the entry is text only.
3. For the "Source" and "Live" links, set `visibility: "public"` with `repoUrl` and/or `liveUrl`. For the "Article" link, set `post` to the slug of its blog post; it appears once that post is published, and the post gets a box that leads to the demo.

## Notes

Blog dependencies, all without dependencies of their own and none sent to the browser: `marked` (markdown), `highlight.js` (code colours), `yaml` (front matter), `image-size` (image dimensions, to avoid layout shift).

Durations ("8 years") are computed at build time, so rebuild occasionally.

The canonical origin defaults to `https://gokhankaratas.com`; set `NEXT_PUBLIC_SITE_URL` to override it. `/` redirects to `/tr` for Turkish browsers and to `/en` otherwise.
