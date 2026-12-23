"use client";

import { localizeHref, makeT, switchPath, type Dict, type Lang, type T } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { createContext, useContext, useMemo } from "react";

type I18n = { lang: Lang; t: T; l: (href: string) => string };
const Ctx = createContext<I18n>({ lang: "fr", t: (s) => s, l: (h) => h });

/* Langue de la page pour les composants client (fournie par la mise en page /, ou /en). */
export function LangProvider({ lang, dict, children }: { lang: Lang; dict: Dict; children: React.ReactNode }) {
  const value = useMemo<I18n>(
    () => ({ lang, t: makeT(lang, dict), l: (href) => localizeHref(href, lang) }),
    [lang, dict]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);

/* Lien vers la même page dans l’autre langue. Balise <a> : chaque langue a sa propre balise <html lang>. */
export function LangSwitch({ className, full = false }: { className?: string; full?: boolean }) {
  const { lang } = useI18n();
  const to: Lang = lang === "fr" ? "en" : "fr";
  const name = to === "en" ? "English" : "Français";
  return (
    <a
      href={switchPath(usePathname() || "/", to)}
      hrefLang={to}
      lang={to}
      aria-label={full ? undefined : name}
      className={cn("text-neutral-600 transition-colors hover:text-neutral-950", className)}
    >
      {full ? name : to.toUpperCase()}
    </a>
  );
}
