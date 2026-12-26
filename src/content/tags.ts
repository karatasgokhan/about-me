import type { Locale } from "./profile";

/** The only tags a post may use. The filter rules in blog.css list the same ids. */
export const tags = ["guvenlik", "ihlal", "geo", "performans", "yapay-zeka"] as const;
export type Tag = (typeof tags)[number];

export const isTag = (value: unknown): value is Tag => (tags as readonly unknown[]).includes(value);

export const tagLabels: Record<Locale, Record<Tag, string>> = {
  en: {
    guvenlik: "Security",
    ihlal: "Data breaches",
    geo: "GEO",
    performans: "Performance",
    "yapay-zeka": "AI",
  },
  tr: {
    guvenlik: "Güvenlik",
    ihlal: "Veri ihlali",
    geo: "GEO",
    performans: "Performans",
    "yapay-zeka": "Yapay Zeka",
  },
};
