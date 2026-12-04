import BlurFade from "@/components/magicui/blur-fade";
import { Rise } from "@/components/motion-bits";
import Section, { Eyebrow, G } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import AgentPhone from "@/components/agent-phone";
import { siteConfig } from "@/lib/config";
import { PAGES } from "@/lib/nav";
import { cn } from "@/lib/utils";
import Link from "next/link";

const steps = [
  { n: "01", title: "Trouver des clients", text: "Il repère, note, écrit et relance." },
  { n: "02", title: "Rédiger le compte rendu", text: "Décisions, actions, e-mail de suivi." },
  { n: "03", title: "Préparer le devis", text: "Vos notes, mises à votre modèle." },
  { n: "04", title: "Facturer", text: "Acompte, solde ou totalité." },
];

export default function Agent() {
  return (
    <Section id="agent">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>Agent commercial IA</Eyebrow>
          <Rise
            lines={["Du premier e\u2011mail", <G key="g">à la facture</G>]}
            className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          />
          <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
            Des clients trouvés, relancés et facturés, sans y passer vos soirées. L’agent cherche des entreprises dans vos
            secteurs, leur écrit, les relance, puis rédige vos comptes rendus, vos devis et vos factures à partir de vos
            modèles. Vous validez chaque étape.
          </p>
          <p className="mt-6 text-neutral-900">
            Mise en place à partir de{" "}
            {siteConfig.offer.foundingSpots > 0 ? (
              <>
                <strong className="font-semibold">1&nbsp;330&nbsp;€&nbsp;HT</strong>{" "}
                <span className="text-neutral-500">
                  au lieu de <s>1&nbsp;900&nbsp;€</s> pour nos clients fondateurs
                </span>
              </>
            ) : (
              <strong className="font-semibold">1&nbsp;900&nbsp;€&nbsp;HT</strong>
            )}
            , puis <strong className="font-semibold">290&nbsp;€&nbsp;HT par mois</strong>.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className={cn(
                buttonVariants({ variant: "default" }),
                "btn-brand h-12 rounded-full px-7 text-base font-medium"
              )}
            >
              Demander une démonstration
            </Link>
            <Link
              href={PAGES.agent}
              className={cn(buttonVariants({ variant: "outline" }), "lg lg-sm chip-brand h-12 rounded-full px-6 text-base")}
            >
              En savoir plus
            </Link>
          </div>
          <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {steps.map((s, i) => (
              <li key={s.n}>
                <BlurFade delay={0.1 + i * 0.1} inView className="border-t border-neutral-300 pt-4">
                  <p className="text-brand w-fit text-lg font-bold tabular-nums">{s.n}</p>
                  <p className="mt-1 font-semibold">{s.title}</p>
                  <p className="text-sm leading-6 text-neutral-600">{s.text}</p>
                </BlurFade>
              </li>
            ))}
          </ol>
        </div>
        <BlurFade inView delay={0.2}>
          <AgentPhone />
          <p className="mx-auto mt-6 max-w-sm text-center text-sm leading-6 text-neutral-500">
            Réponses de prospects, comptes rendus, devis, paiements : vous recevez l’essentiel au bon moment.
          </p>
        </BlurFade>
      </div>
    </Section>
  );
}
