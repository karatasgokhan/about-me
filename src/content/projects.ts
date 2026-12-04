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
 * Shown in this order. While the list is empty the section shows a short
 * "coming soon" note instead.
 *
 * To open a project up later: set `visibility: "public"` and add `repoUrl`
 * and/or `liveUrl`. The "Source" and "Live" links appear on their own.
 */
export const projects: Project[] = [];

export const projectLinks = (project: Project) =>
  project.visibility === "public"
    ? { repoUrl: project.repoUrl, liveUrl: project.liveUrl }
    : { repoUrl: undefined, liveUrl: undefined };
