import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { localeAlternates } from "@/lib/metadata";

// Last substantive update per route, including the localized metadata refresh.
// Keep these independent of build and request times.
const routes = [
  { path: "", lastModified: "2026-12-30" },
  { path: "start", lastModified: "2026-12-30" },
  { path: "privacy", lastModified: "2026-12-30" },
  { path: "privacy-choices", lastModified: "2026-12-30" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    routes.map(({ path, lastModified }) => {
      const { canonical, languages } = localeAlternates(locale, path);
      return {
        url: canonical,
        alternates: { languages },
        lastModified,
        changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
        priority: path === "" ? 1 : 0.5,
      };
    }),
  );
}
