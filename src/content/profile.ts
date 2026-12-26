/** Language-independent facts. Source of truth: the LinkedIn profile. */

export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Canonical origin. Override with NEXT_PUBLIC_SITE_URL for previews. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gokhankaratas.com";

export const person = {
  name: "Gökhan Karataş",
  /** 3:2 photo under /public (1240×826), shown at the top of About. Leave empty to hide it. */
  photo: "/profile.jpg",
  /** Leave a link empty to hide it. */
  links: {
    email: "gokhankaratas650@gmail.com",
    linkedin: "https://www.linkedin.com/in/gokhan-karatas/",
    github: "https://github.com/karatasgokhan",
  },
} as const;

/** Home page sections in order. Each id is also its key in the dictionary. */
export const homeSections = ["about", "career", "projects", "blog", "skills", "contact"] as const;

export type EntryId = "bsc" | "gulenayva" | "msc" | "atez" | "vodafone";

export type Entry = {
  id: EntryId;
  kind: "work" | "edu";
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", or null while ongoing */
  end: string | null;
  /** Show years only (the source gives no months) */
  yearsOnly?: boolean;
  /** On hold rather than ongoing (end stays null) */
  paused?: boolean;
  stack: string[];
};

/** Chronological; the page shows them newest first. */
export const entries: Entry[] = [
  { id: "bsc", kind: "edu", start: "2014-09", end: "2018-06", yearsOnly: true, stack: [] },
  {
    id: "gulenayva",
    kind: "work",
    start: "2018-05",
    end: "2021-02",
    stack: ["HTML", "CSS", "Sass", "JavaScript", "React", "Redux"],
  },
  { id: "msc", kind: "edu", start: "2020-09", end: null, yearsOnly: true, paused: true, stack: [] },
  {
    id: "atez",
    kind: "work",
    start: "2021-02",
    end: "2022-09",
    stack: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Ant Design",
      "Carbon",
      "Jest",
      "Cypress",
      "Puppeteer",
    ],
  },
  {
    id: "vodafone",
    kind: "work",
    start: "2022-09",
    end: null,
    stack: [
      "React",
      "Next.js",
      "SSR",
      "NestJS",
      "Vue.js",
      "TimescaleDB",
      "Redis",
      "Ollama",
      "LiteLLM",
      "styled-components",
      "Jest",
    ],
  },
];

export const careerStart = "2018-05";
