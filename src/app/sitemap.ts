import type { MetadataRoute } from "next";
import { locales, siteUrl } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((code) => [code, `${siteUrl}/${code}`]));
  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    alternates: { languages },
  }));
}
