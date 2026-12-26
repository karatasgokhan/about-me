import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { Locale } from "@/content/profile";
import type { Project } from "@/content/projects";
import { publicDir } from "@/lib/markdown";

/** A project's screenshot as a 4:3 crop from the top. Renders nothing if it has none; a missing file fails the build. */
export function Screenshot({
  locale,
  project,
  priority = false,
  sizes,
  className,
}: {
  locale: Locale;
  project: Project;
  priority?: boolean;
  sizes: string;
  className: string;
}) {
  if (!project.screenshot) return null;
  const src = `/projects/${project.id}.webp`;
  if (!existsSync(join(publicDir, src))) {
    throw new Error(`src/content/projects.ts: "${project.id}" has a screenshot, but public${src} does not exist`);
  }
  return (
    <Image
      src={src}
      alt={project.screenshot.alt[locale]}
      width={640}
      height={480}
      priority={priority}
      sizes={sizes}
      className={`aspect-[4/3] object-cover object-top ring-1 ring-rule ${className}`}
    />
  );
}
