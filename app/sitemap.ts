import type { MetadataRoute } from "next";
import { locales, siteUrl } from "./_lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [l, `${siteUrl}/${l}`]),
  );
  return locales.map((l) => ({
    url: `${siteUrl}/${l}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
