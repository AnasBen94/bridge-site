import { siteConfig } from "@/lib/config";
import { localizeHref, type Lang } from "@/lib/i18n";
import { type ClassValue, clsx } from "clsx";
import { Metadata } from "next";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function constructMetadata({
  title = siteConfig.title,
  description = siteConfig.description,
  path = "/",
  lang = "fr",
  ...props
}: {
  title?: string;
  description?: string;
  /** Adresse française de la page ; l’adresse anglaise en est déduite. */
  path?: string;
  lang?: Lang;
  [key: string]: Metadata[keyof Metadata];
}): Metadata {
  const url = localizeHref(path, lang);
  return {
    title,
    description,
    keywords: siteConfig.keywords,
    alternates: {
      canonical: url,
      languages: { fr: path, en: localizeHref(path, "en"), "x-default": path },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.siteName,
      type: "website",
      locale: lang === "en" ? "en_US" : "fr_FR",
      alternateLocale: lang === "en" ? "fr_FR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    // Logo en dégradé sur fond blanc : onglets Safari/Chrome, résultats Google, écran d’accueil iPhone.
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/assets/img/favicon-w-16.png", type: "image/png", sizes: "16x16" },
        { url: "/assets/img/favicon-w-32.png", type: "image/png", sizes: "32x32" },
        { url: "/assets/img/favicon-w-48.png", type: "image/png", sizes: "48x48" },
        { url: "/assets/img/favicon-w-96.png", type: "image/png", sizes: "96x96" },
        { url: "/assets/img/icon-w-192.png", type: "image/png", sizes: "192x192" },
      ],
      apple: [{ url: "/assets/img/apple-touch-icon-w.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/manifest.webmanifest",
    metadataBase: new URL(siteConfig.url),
    authors: [{ name: siteConfig.siteName, url: siteConfig.url }],
    ...props,
  };
}
