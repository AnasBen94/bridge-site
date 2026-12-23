// Langues du site : le français est la langue source (racine), l’anglais vit sous /en.
// Les textes restent écrits en français dans les composants ; t("texte français") donne l’anglais (src/lib/en.ts).

export type Lang = "fr" | "en";
export type Dict = Record<string, string>;
export type T = (fr: string) => string;

/** Adresse française → adresse anglaise. */
const ROUTES: Record<string, string> = {
  "/": "/en",
  "/automatisation-ia-immobilier": "/en/ai-automation-real-estate",
  "/automatisation-ia-artisans": "/en/ai-automation-construction",
  "/automatisation-ia-auto-ecole": "/en/ai-automation-driving-schools",
  "/automatisation-ia-cabinet-comptable": "/en/ai-automation-accounting-firms",
  "/agent-commercial-ia": "/en/ai-sales-agent",
  "/mentions-legales": "/en/legal-notice",
};
const REVERSE = Object.fromEntries(Object.entries(ROUTES).map(([fr, en]) => [en, fr]));

/** Lien interne (écrit en français) dans la langue demandée, ancre comprise. */
export function localizeHref(href: string, lang: Lang): string {
  if (lang === "fr" || !href.startsWith("/")) return href;
  const [path, hash] = href.split("#");
  const target = ROUTES[path] ?? path;
  return hash ? `${target}#${hash}` : target;
}

/** Page française équivalente (les composants comparent toujours les adresses françaises). */
export function toFrPath(path: string): string {
  return REVERSE[path] ?? (path.startsWith("/en/") ? "/" : path);
}

/** La même page dans l’autre langue (l’accueil si elle n’existe pas). */
export function switchPath(path: string, to: Lang): string {
  const fr = toFrPath(path);
  return ROUTES[fr] ? localizeHref(fr, to) : localizeHref("/", to);
}

/** Espaces insécables et trait d’union insécable ignorés dans les clés du dictionnaire. */
const norm = (s: string) => s.replace(/[\u00a0\u202f]/g, " ").replace(/\u2011/g, "-");

export function makeT(lang: Lang, dict: Dict): T {
  if (lang === "fr") return (s) => s;
  return (s) => {
    const hit = dict[norm(s)];
    if (hit === undefined && process.env.NODE_ENV !== "production") console.warn(`[i18n] à traduire : ${s}`);
    return hit ?? s;
  };
}
