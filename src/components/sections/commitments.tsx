import { GIcon } from "@/components/brand";
import { Rise } from "@/components/motion-bits";
import { Eyebrow, G } from "@/components/section";
import { BadgeCheck, CalendarCheck, KeyRound, ReceiptEuro, UserCheck, Wrench } from "lucide-react";

const items = [
  {
    icon: BadgeCheck,
    title: "Satisfait ou remboursé",
    text: "Si l’automatisation ne fait pas ce qui est écrit dans le devis, nous vous remboursons la mise en place.",
  },
  {
    icon: CalendarCheck,
    title: "En service en 14 jours",
    text: "Votre première automatisation tourne 14 jours après la validation du devis.",
  },
  {
    icon: ReceiptEuro,
    title: "Prix fixé d’avance",
    text: "Le prix est écrit dans le devis avant de commencer. Il ne change pas sans votre accord.",
  },
  {
    icon: UserCheck,
    title: "Rien ne part sans vous",
    text: "Par défaut, chaque message attend votre validation. Vous autorisez l’envoi automatique tâche par tâche.",
  },
  {
    icon: Wrench,
    title: "Vos outils restent les vôtres",
    text: "Nous partons de ce que vous utilisez déjà, sans migration forcée.",
  },
  {
    icon: KeyRound,
    title: "Des accès que vous contrôlez",
    text: "Nous n’accédons qu’à ce dont le projet a besoin, par des accès dédiés que vous pouvez retirer à tout moment.",
  },
];

export default function Commitments() {
  return (
    <section id="engagements">
      <div className="container mx-auto grid max-w-7xl gap-12 px-5 py-16 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Nos engagements</Eyebrow>
          <Rise
            lines={["Ce sur quoi", <G key="g">vous pouvez compter</G>]}
            className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          />
          <p className="mt-6 max-w-md text-lg leading-8 text-neutral-600">
            Vous ne prenez aucun risque : si l’automatisation ne fait pas ce qui est promis, vous êtes remboursé. Bridge
            est aussi assurée en RC&nbsp;Pro auprès de Hiscox, y compris pour le développement et l’intégration de
            logiciels.
          </p>
        </div>
        <ul className="divide-y divide-neutral-300/70 border-y border-neutral-300/70">
          {items.map((item) => (
            <li key={item.title} className="grid grid-cols-[auto_1fr] gap-x-5 py-7">
              <GIcon icon={item.icon} className="mt-0.5 size-7" />
              <div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 leading-7 text-neutral-600">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
