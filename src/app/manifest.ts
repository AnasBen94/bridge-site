import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bridge Agency · Agence d’automatisation IA",
    short_name: "Bridge",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/assets/img/icon-w-192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/img/icon-w-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
