import type { Lang } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import BlurFade from "@/components/magicui/blur-fade";
import { Rise } from "@/components/motion-bits";
import Section, { Eyebrow, G } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import AgentPhone from "@/components/agent-phone";
import { PAGES } from "@/lib/nav";
import { cn } from "@/lib/utils";
import Link from "next/link";

const steps = [
  { n: "01", title: "Trouver des clients", text: "Repérer, qualifier, écrire, relancer." },
  { n: "02", title: "Rédiger le compte rendu", text: "Décisions, actions, e-mail de suivi." },
  { n: "03", title: "Préparer le devis", text: "Vos notes, à votre modèle." },
  { n: "04", title: "Facturer", text: "Acompte, solde ou totalité." },
];

export default function Agent({ lang = "fr" }: { lang?: Lang }) {
  const { t, l } = getI18n(lang);
  return (
    <Section id="agent">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>{t("Agent commercial IA")}</Eyebrow>
          <Rise
            lines={[t("Du premier e\u2011mail"), <G key="g">{t("à la facture")}</G>]}
            className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          />
          <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
            {t("Des clients trouvés, relancés et facturés, sans y consacrer vos soirées. Vous validez chaque étape.")}
          </p>
          <p className="mt-6 text-neutral-900">
            {lang === "en" ? (
              <>
                Setup from <strong className="font-semibold">€1,900</strong>, then{" "}
                <strong className="font-semibold">€290 per month</strong>, excl. VAT.
              </>
            ) : (
              <>
                Mise en place à partir de <strong className="font-semibold">1&nbsp;900&nbsp;€&nbsp;HT</strong>
                , puis <strong className="font-semibold">290&nbsp;€&nbsp;HT par mois</strong>.
              </>
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={l("/#contact")}
              className={cn(
                buttonVariants({ variant: "default" }),
                "btn-brand h-12 rounded-full px-7 text-base font-medium"
              )}
            >
              {t("Demander une démonstration")}
            </Link>
            <Link
              href={l(PAGES.agent)}
              className={cn(buttonVariants({ variant: "outline" }), "lg lg-sm chip-brand h-12 rounded-full px-6 text-base")}
            >
              {t("En savoir plus")}
            </Link>
          </div>
          <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {steps.map((s, i) => (
              <li key={s.n}>
                <BlurFade delay={0.1 + i * 0.1} inView className="border-t border-neutral-300 pt-4">
                  <p className="text-brand w-fit text-lg font-bold tabular-nums">{s.n}</p>
                  <p className="mt-1 font-semibold">{t(s.title)}</p>
                  <p className="text-sm leading-6 text-neutral-600">{t(s.text)}</p>
                </BlurFade>
              </li>
            ))}
          </ol>
        </div>
        <BlurFade inView delay={0.2}>
          <AgentPhone />
          <p className="mx-auto mt-6 max-w-sm text-center text-sm leading-6 text-neutral-500">
            {t("Réponses, comptes rendus, devis, paiements : l’essentiel vous parvient au bon moment.")}
          </p>
        </BlurFade>
      </div>
    </Section>
  );
}
