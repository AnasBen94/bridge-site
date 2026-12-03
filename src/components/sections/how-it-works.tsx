import { GIcon } from "@/components/brand";
import Features from "@/components/features-vertical";
import BlurFade from "@/components/magicui/blur-fade";
import { CountUp } from "@/components/motion-bits";
import Section from "@/components/section";
import { StepAppointment, StepNewRequest, StepQuestions, StepQuote } from "@/components/visuals";
import { CalendarCheck, FileText, Inbox, MessagesSquare } from "lucide-react";
import Link from "next/link";

const data = [
  {
    id: 1,
    title: "Nouvelle demande",
    content: "Le formulaire de votre site crée la fiche client dans votre CRM.",
    visual: <StepNewRequest />,
    icon: <GIcon icon={Inbox} className="size-7" />,
  },
  {
    id: 2,
    title: "Devis envoyé",
    content: "L’IA rédige le devis. Vous le validez, il part.",
    visual: <StepQuote />,
    icon: <GIcon icon={FileText} className="size-7" />,
  },
  {
    id: 3,
    title: "Questions des clients",
    content: "Les questions courantes reçoivent une réponse, même le soir.",
    visual: <StepQuestions />,
    icon: <GIcon icon={MessagesSquare} className="size-7" />,
  },
  {
    id: 4,
    title: "Rendez-vous calé",
    content: "Le créneau est réservé et la confirmation envoyée.",
    visual: <StepAppointment />,
    icon: <GIcon icon={CalendarCheck} className="size-7" />,
  },
];

const trades = ["Auto-écoles", "Agences immobilières", "Artisans et BTP", "Cabinets"];

export default function HowItWorks() {
  return (
    <Section
      id="exemple"
      title="Exemple · Atelier Durand, artisan"
      subtitle={["Une demande arrive.", <span key="m" className="text-neutral-400">Tout le reste suit.</span>]}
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
            <p className="text-neutral-600">Exemple : 6 heures par semaine rendues à l’équipe.</p>
            <p className="mt-4 font-medium">Et pour votre métier&nbsp;?</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {trades.map((t) => (
                <li key={t}>
                  <Link
                    href="/#metiers"
                    className="chip-brand inline-block rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-sm font-medium"
                  >
                    {t}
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
