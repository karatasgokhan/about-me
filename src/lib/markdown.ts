import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import hljs from "highlight.js/lib/common";
import { imageSize } from "image-size";
import { Marked, type Token } from "marked";

export type TocEntry = { id: string; label: string; nested: boolean };

export type RenderedMarkdown = {
  html: string;
  toc: TocEntry[];
  /** Every link that stays on this site, for the broken-link check. */
  internalLinks: string[];
  errors: string[];
};

export const publicDir = join(process.cwd(), "public");

export const escapeHtml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

/** "Çerez nasıl çalışır?" -> "cerez-nasil-calisir" */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

function plainText(tokens: Token[]): string {
  return tokens
    .map((token) => ("tokens" in token && token.tokens ? plainText(token.tokens) : "text" in token ? token.text : ""))
    .join("");
}

/**
 * Renders a post body. Raw HTML is never recognised: with both HTML tokenizers
 * off it falls through to plain text, which marked escapes.
 */
export function renderMarkdown(source: string, slug: string): RenderedMarkdown {
  const toc: TocEntry[] = [];
  const internalLinks: string[] = [];
  const errors: string[] = [];
  const usedIds = new Set<string>();

  const marked = new Marked({
    tokenizer: {
      html: () => undefined,
      tag: () => undefined,
    },
    renderer: {
      heading({ tokens, depth }) {
        const label = plainText(tokens);
        if (depth === 1) errors.push(`"# ${label}": the title is the page's h1, start headings at "##"`);

        const base = slugify(label) || "section";
        let id = base;
        for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`;
        usedIds.add(id);

        if (depth === 2 || depth === 3) toc.push({ id, label, nested: depth === 3 });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },

      code({ text, lang }) {
        const language = lang?.split(/\s/)[0];
        const known = language && hljs.getLanguage(language);
        const code = known ? hljs.highlight(text, { language }).value : escapeHtml(text);
        // Focusable, so that keyboard users can scroll long lines.
        return `<pre tabindex="0"><code>${code}</code></pre>\n`;
      },

      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const attrs = `href="${escapeHtml(href)}"${title ? ` title="${escapeHtml(title)}"` : ""}`;

        if (/^https?:\/\//i.test(href)) {
          return `<a ${attrs} rel="noopener noreferrer">${text}</a>`;
        }
        if (/^#|^\/(?![/\\])/.test(href)) internalLinks.push(href);
        else if (!/^mailto:/i.test(href)) {
          errors.push(`link "${href}": use https://…, mailto:…, #heading or a path starting with "/"`);
        }
        return `<a ${attrs}>${text}</a>`;
      },

      image({ href, title, text }) {
        const folder = `/blog/${slug}/`;
        const name = href.slice(folder.length);
        const file = join(publicDir, "blog", slug, name);

        if (!href.startsWith(folder) || !/^[\w-]+\.(png|jpe?g|webp|avif|gif)$/.test(name)) {
          errors.push(`image "${href}": must be a png, jpg, webp, avif or gif at ${folder}<name>`);
          return "";
        }
        if (!existsSync(file)) {
          errors.push(`image "${href}": public${href} does not exist`);
          return "";
        }
        if (!text) errors.push(`image "${href}": alt text is missing`);

        // Known dimensions keep the page from shifting while the image loads.
        const { width, height } = imageSize(readFileSync(file));
        return `<img src="${href}" alt="${escapeHtml(text)}"${
          title ? ` title="${escapeHtml(title)}"` : ""
        } width="${width}" height="${height}" loading="lazy" decoding="async">`;
      },
    },
  });

  const html = marked.parse(source, { async: false });
  return { html, toc, internalLinks, errors };
}
