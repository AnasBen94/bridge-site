import { localizeHref } from "@/lib/i18n";
import { PAGES } from "@/lib/nav";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://bridge-agency.eu";
  const lastModified = new Date("2026-12-23");
  const pages = [
    { path: "/", priority: 1 },
    ...Object.values(PAGES).map((path) => ({ path, priority: 0.8 })),
    { path: "/mentions-legales", priority: 0.2 },
  ];
  // Chaque page existe en français et en anglais ; les deux versions se citent l’une l’autre.
  return pages.flatMap(({ path, priority }) => {
    const languages = { fr: `${base}${path}`, en: `${base}${localizeHref(path, "en")}` };
    return [languages.fr, languages.en].map((url) => ({ url, lastModified, priority, alternates: { languages } }));
  });
}
