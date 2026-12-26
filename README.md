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
| `src/content/projects.ts` | Side projects, with copy in both languages. An empty list shows a "coming soon" note |
| `src/components/Sidebar.tsx` | Name, role, tagline, section nav, links, language and theme controls |
| `src/components/ThemeToggle.tsx` | Light/dark toggle |
| `src/lib/theme.ts` | Theme colours and the no-flash script used in the layout |
| `src/app/[locale]/opengraph-image.tsx` | Share card per language |
| `src/app/sitemap.ts`, `src/app/robots.ts` | Sitemap and robots |
| `src/components/About.tsx` | Intro paragraph and the before/after list |
| `src/components/Career.tsx` | Experience and education, newest first |
| `src/components/Projects.tsx` | Project entries: status, problem, architecture, stack |
| `src/components/Skills.tsx` | What I have done, and where |
| `src/components/Contact.tsx` | Contact links and footer |
| `content/blog/<slug>/{tr,en}.md` | Blog posts. How to add one: `docs/blog-yayinlama.md` |
| `src/lib/blog.ts` | Reads and validates posts; a bad post fails the build |
| `src/lib/markdown.ts` | Markdown to HTML, with raw HTML disabled |
| `src/content/tags.ts` | The allowed blog tags and their names |
| `src/app/[locale]/blog/` | Post list, post pages, share images and RSS |
| `src/app/globals.css` | Design tokens for both themes, link, nav and toggle styles |
| `docs/design-references.md` | Notes on the reference sites and what was taken from each |

Blog dependencies, all without dependencies of their own and none sent to the browser: `marked` (markdown), `highlight.js` (code colours), `yaml` (front matter), `image-size` (image dimensions, to avoid layout shift).

Durations ("8 years") are computed at build time, so rebuild occasionally.

The canonical origin defaults to `https://gokhankaratas.com`; set `NEXT_PUBLIC_SITE_URL` to override it. `/` redirects to `/tr` for Turkish browsers and to `/en` otherwise.
