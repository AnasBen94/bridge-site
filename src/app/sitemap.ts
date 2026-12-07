import { PAGES } from "@/lib/nav";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://bridge-agency.eu";
  const lastModified = new Date("2026-12-07");
  return [
    { url: `${base}/`, lastModified, priority: 1 },
    ...Object.values(PAGES).map((p) => ({ url: `${base}${p}`, lastModified, priority: 0.8 })),
    { url: `${base}/mentions-legales`, lastModified, priority: 0.2 },
  ];
}
