// Traduction côté serveur (sections sans « use client ») : le dictionnaire complet reste sur le serveur.
import { EN_PAGES, EN_UI } from "@/lib/en";
import { localizeHref, makeT, type Lang } from "@/lib/i18n";

const ALL = { ...EN_UI, ...EN_PAGES };

export function getI18n(lang: Lang) {
  return { lang, t: makeT(lang, ALL), l: (href: string) => localizeHref(href, lang) };
}
