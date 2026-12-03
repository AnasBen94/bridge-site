"use client";

import Section from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function PricingSection() {
  return (
    <Section
      id="tarifs"
      title="Tarifs"
      subtitle={
        <>
          Vous connaissez le prix
          <br className="hidden sm:block" /> avant de vous engager
        </>
      }
      description="Chaque projet est chiffré après l’audit. Le montant est écrit dans le devis et ne change pas sans votre accord."
    >
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.pricing.map((plan, index) => {
          const button = (
            <span
              className={cn(
                buttonVariants({ variant: plan.isPopular ? "default" : "outline" }),
                "h-11 w-full rounded-full text-base font-semibold",
                plan.isPopular && "btn-brand"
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
                "relative flex flex-col rounded-2xl p-6 text-center",
                plan.isPopular ? "ring-brand shadow-[0_24px_60px_-30px_rgba(4,203,252,0.55)]" : "border border-border bg-background"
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
                <span className="text-4xl font-bold tracking-tight text-foreground xl:text-5xl">{plan.price}</span>
                {plan.period && (
                  <span className="text-sm font-semibold tracking-wide text-neutral-500">{plan.period}</span>
                )}
              </p>
              <p className="h-5 text-xs leading-5 text-neutral-500">{plan.note}</p>
              <p className="mt-4 text-sm leading-6 text-neutral-600 lg:min-h-[4.5rem]">{plan.description}</p>

              <hr className="my-5 w-full" />
              <ul className="mb-6 flex flex-1 flex-col gap-2 text-left text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="mr-2 mt-0.5 size-4 shrink-0" color="url(#bridge-ic)" strokeWidth={2.5} aria-hidden="true" />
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
        <ShieldCheck
          className="mr-1.5 inline-block size-5 -translate-y-px align-middle"
          color="url(#bridge-ic)"
          strokeWidth={2.25}
          aria-hidden="true"
        />
        Prix hors taxes, TVA de 20&nbsp;% en sus. Une nouvelle automatisation est chiffrée à part. Bridge est assurée en
        RC&nbsp;Pro auprès de Hiscox.
      </p>
    </Section>
  );
}
