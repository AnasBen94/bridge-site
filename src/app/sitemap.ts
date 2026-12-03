import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://bridge-agency.eu";
  const lastModified = new Date("2026-12-03");
  return [
    { url: `${base}/`, lastModified },
    { url: `${base}/mentions-legales`, lastModified },
  ];
}
