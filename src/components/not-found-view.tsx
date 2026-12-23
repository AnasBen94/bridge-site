import { GIcon } from "@/components/brand";
import { Eyebrow } from "@/components/section";
import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import { buttonVariants } from "@/components/ui/button";
import type { Lang } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

/* Raccourcis proposés : services, les quatre métiers et le contact. */
const SHORTCUTS = [
  "Automatisations",
  "Agent commercial IA",
  "Tarifs",
  "Contact",
  "Agences immobilières",
  "Artisans et BTP",
  "Auto-écoles",
  "Cabinets comptables",
];
const allItems = NAV.flatMap((g) => g.items);
const shortcuts = SHORTCUTS.flatMap((title) => allItems.filter((i) => i.title === title));

export default function NotFoundView({ lang = "fr" }: { lang?: Lang }) {
  const { t, l } = getI18n(lang);
  return (
    <>
      <Header />
      <main id="contenu">
        <section aria-labelledby="titre-404" className="px-5 pb-16 pt-16 md:pb-24 md:pt-24">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p
              aria-hidden="true"
              className="text-brand select-none text-[7.5rem] font-semibold leading-none tracking-[-0.06em] sm:text-[10rem] md:text-[12rem]"
            >
              404
            </p>
            <div className="mt-4">
              <Eyebrow>{t("Page introuvable")}</Eyebrow>
            </div>
            <h1
              id="titre-404"
              className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
            >
              {t("Cette page n’existe pas")}
            </h1>
            <p className="mt-5 max-w-md text-balance text-lg leading-8 text-neutral-600">
              {t("Le lien est peut-être erroné, ou la page a changé d’adresse.")}
            </p>
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={l("/")}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "btn-brand h-12 w-full rounded-full px-7 text-base font-medium sm:w-auto"
                )}
              >
                {t("Retour à l’accueil")}
              </Link>
              <Link
                href={l("/#contact")}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "lg lg-sm h-12 w-full rounded-full px-7 text-base sm:w-auto"
                )}
              >
                {t("Nous écrire")}
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-5xl md:mt-20">
            <p className="text-center text-sm font-medium text-neutral-500">{t("Ou poursuivez par ici")}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {shortcuts.map((item) => (
                <li key={item.title}>
                  <Link
                    href={l(item.href)}
                    className="lg group flex h-full flex-col rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-0.5 sm:p-5"
                  >
                    <GIcon icon={item.icon} className="size-6" />
                    <span className="mt-3 flex items-center gap-1 font-semibold leading-snug">
                      {t(item.title)}
                      <ArrowRight className="size-3.5 shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </span>
                    <span className="mt-1 hidden text-sm leading-6 text-neutral-600 sm:block">{t(item.description)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
