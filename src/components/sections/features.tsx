import { GIcon } from "@/components/brand";
import Features from "@/components/features-horizontal";
import Section, { G } from "@/components/section";
import { TradePanel } from "@/components/visuals";
import { METIER_LINKS } from "@/lib/nav";
import { ArrowRight, Car, HardHat, House, Scale } from "lucide-react";
import Link from "next/link";

const data = [
  {
    id: 1,
    title: "Agences immobilières",
    content: "Demandes de visite traitées, acquéreurs qualifiés, propriétaires relancés.",
    icon: <GIcon icon={House} className="size-8" />,
    visual: (
      <TradePanel
        title="Agence immobilière"
        rows={[
          { name: "Demandes de visite traitées", detail: "Demande reçue, créneaux proposés, visite confirmée" },
          { name: "Acquéreurs qualifiés", detail: "Budget, secteur et délai notés sur la fiche" },
          { name: "Propriétaires relancés", detail: "Un point régulier envoyé sur leur bien" },
        ]}
      />
    ),
  },
  {
    id: 2,
    title: "Auto-écoles",
    content: "Inscriptions traitées, leçons annulées reprogrammées, pièces manquantes réclamées.",
    icon: <GIcon icon={Car} className="size-8" />,
    visual: (
      <TradePanel
        title="Auto-école"
        rows={[
          { name: "Inscriptions traitées", detail: "Dossier créé, pièces demandées, élève prévenu" },
          { name: "Leçons annulées reprogrammées", detail: "Le créneau libéré est proposé à un autre élève" },
          { name: "Pièces manquantes réclamées", detail: "Relance jusqu’à réception du document" },
        ]}
      />
    ),
  },
  {
    id: 3,
    title: "Artisans et BTP",
    content: "Devis préparés, devis relancés, factures de fin de chantier.",
    icon: <GIcon icon={HardHat} className="size-8" />,
    visual: (
      <TradePanel
        title="Artisan"
        rows={[
          { name: "Devis préparés", detail: "À partir de la demande et de vos tarifs" },
          { name: "Devis relancés", detail: "Relance quand le client n’a pas répondu" },
          { name: "Factures de fin de chantier", detail: "Préparées à partir du devis accepté" },
        ]}
      />
    ),
  },
  {
    id: 4,
    title: "Cabinets comptables et d’avocats",
    content: "Pièces manquantes réclamées, e-mails classés par dossier, échéances rappelées.",
    icon: <GIcon icon={Scale} className="size-8" />,
    visual: (
      <TradePanel
        title="Cabinet comptable ou d’avocats"
        rows={[
          { name: "Pièces manquantes réclamées", detail: "Liste envoyée au client, relance automatique" },
          { name: "E-mails classés par dossier", detail: "Chaque e-mail rangé dans le bon dossier" },
          { name: "Échéances rappelées", detail: "Un rappel avant chaque date clé" },
        ]}
      />
    ),
  },
];

export default function Metiers() {
  return (
    <Section id="metiers" title="Métiers" subtitle={["À chaque métier,", <G key="g">ses automatisations</G>]}>
      <Features collapseDelay={6000} data={data} />
      <ul className="mt-10 flex flex-wrap justify-center gap-2">
        {METIER_LINKS.map((m) => (
          <li key={m.href}>
            <Link
              href={m.href}
              className="lg lg-sm chip-brand group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium"
            >
              {m.title}
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-neutral-600">
        Votre métier n’est pas dans la liste ? Nous travaillons aussi avec le commerce en ligne, les écoles privées et
        les commerces de proximité.
      </p>
    </Section>
  );
}
