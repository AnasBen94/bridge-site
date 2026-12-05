import Features from "@/components/features-vertical";
import BlurFade from "@/components/magicui/blur-fade";
import { CountUp } from "@/components/motion-bits";
import Section, { G } from "@/components/section";
import { StepAppointment, StepNewRequest, StepQuestions, StepQuote } from "@/components/visuals";
import { PAGES } from "@/lib/nav";
import Link from "next/link";

const data = [
  {
    id: 1,
    title: "La demande est enregistrée",
    content: "Sitôt le formulaire envoyé, la fiche client s’inscrit dans votre CRM.",
    visual: <StepNewRequest />,
  },
  {
    id: 2,
    title: "Le devis part",
    content: "Rédigé par l’IA d’après vos tarifs, il part dès votre validation.",
    visual: <StepQuote />,
  },
  {
    id: 3,
    title: "Le client obtient sa réponse",
    content: "Ses questions trouvent une réponse immédiate, à toute heure.",
    visual: <StepQuestions />,
  },
  {
    id: 4,
    title: "Le rendez-vous est pris",
    content: "Le créneau est réservé ; confirmation et rappel suivent automatiquement.",
    visual: <StepAppointment />,
  },
];

const trades = [
  { label: "Auto-écoles", href: PAGES.autoEcole },
  { label: "Agences immobilières", href: PAGES.immobilier },
  { label: "Artisans et BTP", href: PAGES.artisans },
  { label: "Cabinets comptables", href: PAGES.comptable },
];

export default function HowItWorks() {
  return (
    <Section
      id="exemple"
      title="Exemple : Atelier Durand, artisan"
      subtitle={["Une demande arrive.", <G key="g">Tout le reste suit.</G>]}
    >
      <Features data={data} collapseDelay={5000} />
      <BlurFade inView>
        <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-2xl border border-neutral-200 p-6 sm:p-8 md:grid-cols-[auto_1fr]">
          <div>
            <p className="text-5xl font-semibold tracking-tight md:text-6xl">
              <CountUp to={312} className="text-brand tabular-nums" /> heures
            </p>
            <p className="mt-1 text-neutral-600">gagnées par an</p>
          </div>
          <div className="md:border-l md:border-neutral-200 md:pl-8">
            <p className="text-neutral-600">
              6 heures rendues chaque semaine à l’équipe, soit près de 8 semaines de travail par an.
            </p>
            <p className="mt-4 font-medium">Et pour votre métier&nbsp;?</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {trades.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="lg lg-sm chip-brand inline-block rounded-full px-3.5 py-1.5 text-sm font-medium"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </BlurFade>
    </Section>
  );
}
