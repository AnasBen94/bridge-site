"use client";

import Section, { Eyebrow, G } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { GIcon } from "@/components/brand";
import { Check, ShieldCheck } from "lucide-react";
import Link from "next/link";

/* Offre clients fondateurs (méthode Hormozi : rareté réelle, remise contre un témoignage).
   Disparaît d’elle-même quand siteConfig.offer.foundingSpots passe à 0. */
function FoundingOffer() {
  const { foundingSpots, foundingDiscount } = siteConfig.offer;
  return (
    <motion.div
      id="offre-fondateurs"
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="lg ring-brand mt-12 flex scroll-mt-28 flex-col items-center gap-6 rounded-3xl p-6 text-center md:flex-row md:p-8 md:text-left"
    >
      <div className="flex-1">
        <Eyebrow>Offre clients fondateurs</Eyebrow>
        <p className="mt-3 text-balance text-2xl font-semibold tracking-tight md:text-3xl">
          −{foundingDiscount}&nbsp;% sur la mise en place <G>pour nos 5 premiers clients</G>
        </p>
        <p className="mt-2 max-w-xl text-neutral-600">
          En échange, nous vous demandons un témoignage une fois l’automatisation en service. Même garantie, même
          délai de 14 jours.
        </p>
      </div>
      <div className="shrink-0">
        <p className="text-6xl font-bold tracking-tight">{foundingSpots}</p>
        <p className="text-sm font-medium text-neutral-500">{foundingSpots > 1 ? "places restantes" : "place restante"}</p>
      </div>
    </motion.div>
  );
}

export default function PricingSection() {
  const founding = siteConfig.offer.foundingSpots > 0;
  return (
    <Section
      id="tarifs"
      title="Tarifs"
      subtitle={["Vous connaissez le prix", <G key="g">avant de vous engager</G>]}
      description="Chaque projet est chiffré après l’audit et le prix est écrit dans le devis. Votre première automatisation tourne en 14 jours. Si elle ne fait pas ce qui est promis, vous êtes remboursé."
    >
      {founding && <FoundingOffer />}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.pricing.map((plan, index) => {
          const button = (
            <span
              className={cn(
                buttonVariants({ variant: plan.isPopular ? "default" : "outline" }),
                "h-11 w-full rounded-full text-base font-medium",
                plan.isPopular ? "btn-brand" : "lg lg-sm"
              )}
            >
              {plan.buttonText}
            </span>
          );
          return (
            <motion.div
              key={plan.name}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, type: "spring", stiffness: 100, damping: 30, delay: 0.1 * index }}
              className={cn(
                "relative flex flex-col rounded-3xl p-6 text-center",
                plan.isPopular ? "lg ring-brand" : "lg"
              )}
            >
              {plan.isPopular && (
                <div className="absolute right-0 top-0 rounded-bl-xl rounded-tr-2xl bg-brand px-2.5 py-0.5 text-xs font-semibold text-neutral-900">
                  Le plus demandé
                </div>
              )}
              <p className="text-base font-semibold text-neutral-600">{plan.name}</p>
              <p className="mt-6 h-5 text-xs text-neutral-500">{plan.prefix}</p>
              <p className="flex items-baseline justify-center gap-x-1.5">
                <span className="text-4xl font-bold tracking-tight text-foreground xl:text-5xl">
                  {founding && plan.foundingPrice ? plan.foundingPrice : plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm font-semibold tracking-wide text-neutral-500">{plan.period}</span>
                )}
              </p>
              <p className="h-5 text-xs leading-5 text-neutral-500">
                {founding && plan.foundingPrice ? (
                  <>
                    au lieu de <s>{plan.price}</s> · prix fondateur
                  </>
                ) : (
                  plan.note
                )}
              </p>
              <p className="mt-4 text-sm leading-6 text-neutral-600 lg:min-h-[4.5rem]">{plan.description}</p>

              <hr className="my-5 w-full" />
              <ul className="mb-6 flex flex-1 flex-col gap-2 text-left text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <GIcon icon={Check} className="mr-2 mt-0.5 size-4" strokeWidth={2.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.external ? (
                <a href={plan.href} target="_blank" rel="noopener" className="mt-auto block">
                  {button}
                </a>
              ) : (
                <Link href={plan.href} className="mt-auto block">
                  {button}
                </Link>
              )}
            </motion.div>
          );
        })}
      </div>
      <p className="mx-auto mt-10 max-w-3xl text-balance text-center text-sm leading-6 text-neutral-600">
        <GIcon icon={ShieldCheck} className="mr-1.5 size-5 -translate-y-px align-middle" />
        Satisfait ou remboursé&nbsp;: si l’automatisation ne fait pas ce qui est écrit dans le devis, la mise en place
        vous est remboursée. Prix hors taxes, TVA de 20&nbsp;% en sus. Une nouvelle automatisation est chiffrée à part.
        Bridge est assurée en RC&nbsp;Pro auprès de Hiscox.
      </p>
    </Section>
  );
}
