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
    content: "Le client remplit le formulaire. Sa fiche est créée dans votre CRM, sans rien recopier.",
    visual: <StepNewRequest />,
  },
  {
    id: 2,
    title: "Le devis part",
    content: "L’IA le rédige à partir de vos tarifs. Vous le validez, il part.",
    visual: <StepQuote />,
  },
  {
    id: 3,
    title: "Le client a sa réponse",
    content: "Ses questions reçoivent une réponse tout de suite, même le soir.",
    visual: <StepQuestions />,
  },
  {
    id: 4,
    title: "Le rendez-vous est pris",
    content: "Le créneau est réservé. La confirmation et le rappel partent tout seuls.",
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
              Exemple : 6 heures par semaine rendues à l’équipe, soit près de 8 semaines de travail par an.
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
