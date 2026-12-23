import type { Lang } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { GIcon } from "@/components/brand";
import { Rise } from "@/components/motion-bits";
import { Eyebrow, G } from "@/components/section";
import { BadgeCheck, CalendarCheck, KeyRound, ReceiptEuro, UserCheck, Wrench } from "lucide-react";

const items = [
  {
    icon: BadgeCheck,
    title: "Satisfait ou remboursé",
    text: "Si l’automatisation ne tient pas les engagements du devis, la mise en place vous est remboursée.",
  },
  {
    icon: CalendarCheck,
    title: "Mise en service sous 7 jours ouvrés",
    text: "Votre première automatisation est mise en service sous 7 jours ouvrés après la validation du devis.",
  },
  {
    icon: ReceiptEuro,
    title: "Prix fixé d’avance",
    text: "Inscrit au devis avant tout démarrage, il ne change jamais sans votre accord.",
  },
  {
    icon: UserCheck,
    title: "Rien ne part sans vous",
    text: "Par défaut, chaque envoi attend votre feu vert. L’envoi automatique s’active tâche par tâche.",
  },
  {
    icon: Wrench,
    title: "Vos outils restent les vôtres",
    text: "Nous partons de l’existant, sans migration imposée.",
  },
  {
    icon: KeyRound,
    title: "Des accès que vous contrôlez",
    text: "Des accès dédiés, limités au strict nécessaire et révocables à tout moment.",
  },
];

export default function Commitments({ lang = "fr" }: { lang?: Lang }) {
  const { t } = getI18n(lang);
  return (
    <section id="engagements">
      <div className="container mx-auto grid max-w-7xl gap-12 px-5 py-16 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{t("Nos engagements")}</Eyebrow>
          <Rise
            lines={[t("Ce sur quoi"), <G key="g">{t("vous pouvez compter")}</G>]}
            className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          />
          <p className="mt-6 max-w-md text-lg leading-8 text-neutral-600">
            {lang === "en" ? (
              <>
                You take no risk: every commitment is in writing, and Bridge holds professional liability insurance with
                Hiscox.
              </>
            ) : (
              <>
                Vous ne prenez aucun risque : chaque engagement est écrit, et Bridge est assurée en RC&nbsp;Pro auprès de
                Hiscox.
              </>
            )}
          </p>
        </div>
        <ul className="divide-y divide-neutral-300/70 border-y border-neutral-300/70">
          {items.map((item) => (
            <li key={item.title} className="grid grid-cols-[auto_1fr] gap-x-5 py-7">
              <GIcon icon={item.icon} className="mt-0.5 size-7" />
              <div>
                <h3 className="text-xl font-semibold">{t(item.title)}</h3>
                <p className="mt-2 leading-7 text-neutral-600">{t(item.text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
