import type { Lang, T } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { GIcon } from "@/components/brand";
import Features from "@/components/features-horizontal";
import Section, { G } from "@/components/section";
import { TradePanel } from "@/components/visuals";
import { METIER_LINKS } from "@/lib/nav";
import { ArrowRight, Car, HardHat, House, Scale } from "lucide-react";
import Link from "next/link";

const getData = (t: T) => [
  {
    id: 1,
    title: t("Agences immobilières"),
    content: t("Demandes de visite traitées, acquéreurs qualifiés, propriétaires relancés."),
    icon: <GIcon icon={House} className="size-8" />,
    visual: (
      <TradePanel
        title={t("Agence immobilière")}
        rows={[
          { name: t("Demandes de visite traitées"), detail: t("Demande reçue, créneaux proposés, visite confirmée") },
          { name: t("Acquéreurs qualifiés"), detail: t("Budget, secteur et délai notés sur la fiche") },
          { name: t("Propriétaires relancés"), detail: t("Un point régulier envoyé sur leur bien") },
        ]}
      />
    ),
  },
  {
    id: 2,
    title: t("Auto-écoles"),
    content: t("Inscriptions traitées, leçons annulées reprogrammées, pièces manquantes réclamées."),
    icon: <GIcon icon={Car} className="size-8" />,
    visual: (
      <TradePanel
        title={t("Auto-école")}
        rows={[
          { name: t("Inscriptions traitées"), detail: t("Dossier créé, pièces demandées, élève prévenu") },
          { name: t("Leçons annulées reprogrammées"), detail: t("Le créneau libéré est proposé à un autre élève") },
          { name: t("Pièces manquantes réclamées"), detail: t("Relance jusqu’à réception du document") },
        ]}
      />
    ),
  },
  {
    id: 3,
    title: t("Artisans et BTP"),
    content: t("Devis préparés, devis relancés, factures de fin de chantier."),
    icon: <GIcon icon={HardHat} className="size-8" />,
    visual: (
      <TradePanel
        title={t("Artisan")}
        rows={[
          { name: t("Devis préparés"), detail: t("À partir de la demande et de vos tarifs") },
          { name: t("Devis relancés"), detail: t("Relance quand le client n’a pas répondu") },
          { name: t("Factures de fin de chantier"), detail: t("Préparées à partir du devis accepté") },
        ]}
      />
    ),
  },
  {
    id: 4,
    title: t("Cabinets comptables et d’avocats"),
    content: t("Pièces manquantes réclamées, e-mails classés par dossier, échéances rappelées."),
    icon: <GIcon icon={Scale} className="size-8" />,
    visual: (
      <TradePanel
        title={t("Cabinet comptable ou d’avocats")}
        rows={[
          { name: t("Pièces manquantes réclamées"), detail: t("Liste envoyée au client, relance automatique") },
          { name: t("E-mails classés par dossier"), detail: t("Chaque e-mail rangé dans le bon dossier") },
          { name: t("Échéances rappelées"), detail: t("Un rappel avant chaque date clé") },
        ]}
      />
    ),
  },
];

export default function Metiers({ lang = "fr" }: { lang?: Lang }) {
  const { t, l } = getI18n(lang);
  return (
    <Section id="metiers" title={t("Métiers")} subtitle={[t("À chaque métier,"), <G key="g">{t("ses automatisations")}</G>]}>
      <Features collapseDelay={6000} data={getData(t)} />
      <ul className="mt-10 flex flex-wrap justify-center gap-2">
        {METIER_LINKS.map((m) => (
          <li key={m.href}>
            <Link
              href={l(m.href)}
              className="lg lg-sm chip-brand group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium"
            >
              {t(m.title)}
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-neutral-600">
        {t("Votre métier n’y figure pas ? Nous accompagnons aussi e-commerces, écoles privées et commerces de proximité.")}
      </p>
    </Section>
  );
}
