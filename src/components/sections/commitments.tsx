import { GIcon } from "@/components/brand";
import BlurFade from "@/components/magicui/blur-fade";
import Section, { G } from "@/components/section";
import { BadgeCheck, KeyRound, Receipt, UserCheck, Wrench } from "lucide-react";

const items = [
  {
    icon: Receipt,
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
  {
    icon: BadgeCheck,
    title: "Garantie incluse",
    text: "Après la mise en service, ce qui coince est corrigé sans frais pendant la garantie.",
  },
];

export default function Commitments() {
  return (
    <Section
      id="engagements"
      title="Nos engagements"
      subtitle={["Ce sur quoi", <G key="g">vous pouvez compter</G>]}
      className="bg-neutral-100/70"
    >
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {items.map((item, index) => (
          <BlurFade
            key={item.title}
            delay={0.08 * index}
            inView
            className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}
          >
            <div className="h-full rounded-2xl border border-neutral-200/70 bg-white p-6">
              <GIcon icon={item.icon} className="size-8" />
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 leading-7 text-neutral-600">{item.text}</p>
            </div>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}
