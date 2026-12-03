import BlurFade from "@/components/magicui/blur-fade";
import { Rise } from "@/components/motion-bits";
import Section, { Eyebrow, G } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { AgentPipeline } from "@/components/visuals";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  { n: "01", title: "Trouver des clients", text: "Il repère, note, écrit et relance." },
  { n: "02", title: "Rédiger le compte rendu", text: "Décisions, actions, e-mail de suivi." },
  { n: "03", title: "Préparer le devis", text: "Vos notes, mises à votre modèle." },
  { n: "04", title: "Facturer", text: "Acompte, solde ou totalité." },
];

export default function Agent() {
  return (
    <Section id="agent" className="bg-neutral-100/70">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>Agent commercial IA</Eyebrow>
          <Rise
            lines={["Du premier e\u2011mail", <G key="g">à la facture</G>]}
            className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          />
          <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
            Il cherche des entreprises dans vos secteurs, leur écrit, les relance, puis rédige vos comptes rendus, vos
            devis et vos factures à partir de vos modèles.
          </p>
          <p className="mt-6 text-neutral-900">
            Mise en place à partir de <strong className="font-semibold">1&nbsp;900&nbsp;€&nbsp;HT</strong>, puis{" "}
            <strong className="font-semibold">290&nbsp;€&nbsp;HT par mois</strong>.
          </p>
          <Link
            href="/#contact"
            className={cn(
              buttonVariants({ variant: "default" }),
              "btn-brand mt-8 h-12 rounded-full px-7 text-base font-semibold"
            )}
          >
            Demander une démonstration
            <ArrowRight className="size-4" />
          </Link>
          <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {steps.map((s, i) => (
              <li key={s.n}>
                <BlurFade delay={0.1 + i * 0.1} inView className="border-t border-neutral-300 pt-4">
                  <p className="text-brand text-lg font-bold tabular-nums">{s.n}</p>
                  <p className="mt-1 font-semibold">{s.title}</p>
                  <p className="text-sm leading-6 text-neutral-600">{s.text}</p>
                </BlurFade>
              </li>
            ))}
          </ol>
        </div>
        <BlurFade inView delay={0.2}>
          <AgentPipeline />
        </BlurFade>
      </div>
    </Section>
  );
}
