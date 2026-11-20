import type { Locale } from "./profile";

export type Localized<T> = Record<Locale, T>;

export type ProjectStatus = "building" | "live" | "internal";

export type Project = {
  id: string;
  /** Private projects never render links, even if the URLs are filled in. */
  visibility: "private" | "public";
  status: ProjectStatus;
  title: Localized<string>;
  /** One short paragraph: what hurts without this project. */
  problem: Localized<string>;
  /** Two to four bullet points on how it is built. */
  architecture: Localized<string[]>;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
};

/**
 * Shown in this order. While the list is empty the section and its nav link
 * are not rendered at all.
 *
 * To open a project up later: set `visibility: "public"` and add `repoUrl`
 * and/or `liveUrl`. The "Source" and "Live" links appear on their own.
 */
export const projects: Project[] = [
  // PLACEHOLDER: sample entry so the section can be reviewed. Replace before going live.
  {
    id: "sample",
    visibility: "private",
    status: "building",
    title: { en: "Sample project", tr: "Örnek proje" },
    problem: {
      en: "Placeholder text. One short paragraph goes here on what is hard or slow without this project, and who feels it.",
      tr: "Yer tutucu metin. Buraya, bu proje olmadan neyin zor ya da yavaş olduğunu ve bunu kimin yaşadığını anlatan kısa bir paragraf gelecek.",
    },
    architecture: {
      en: [
        "How the frontend is structured (placeholder)",
        "How the API and data layer are built (placeholder)",
        "How it is tested and deployed (placeholder)",
      ],
      tr: [
        "Frontend'in nasıl kurulduğu (yer tutucu)",
        "API ve veri katmanının nasıl kurulduğu (yer tutucu)",
        "Nasıl test edilip yayına alındığı (yer tutucu)",
      ],
    },
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
  },
];

export const projectLinks = (project: Project) =>
  project.visibility === "public"
    ? { repoUrl: project.repoUrl, liveUrl: project.liveUrl }
    : { repoUrl: undefined, liveUrl: undefined };
