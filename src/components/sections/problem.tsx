"use client";

import Section, { G } from "@/components/section";
import { cn } from "@/lib/utils";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/* Chaque tâche pénible est barrée, puis remplacée par ce que fait l’automatisation. */
const rows = [
  { pain: "Relances oubliées", done: "Relance envoyée automatiquement" },
  { pain: "Devis qui traînent", done: "Devis rédigé, prêt à valider" },
  { pain: "Infos recopiées partout", done: "Fiche client créée sans ressaisie" },
];

function Row({ pain, done, index }: { pain: string; done: string; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const on = seen || !!reduce;
  const d = reduce ? 0 : 0.15 * index;

  return (
    <li
      ref={ref}
      className="grid items-center gap-3 py-7 md:grid-cols-[1fr_auto_1fr] md:gap-8 md:py-9"
    >
      <span className="relative w-fit">
        <motion.span
          className="text-2xl font-semibold tracking-tight md:text-4xl"
          initial={false}
          animate={{ color: on ? "#a3a3a3" : "#0a0a0a" }}
          transition={{ duration: 0.5, delay: d + 0.45 }}
        >
          {pain}
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="absolute left-0 right-0 top-1/2 h-[3px] origin-left -translate-y-1/2 rounded-full bg-brand"
          initial={{ scaleX: reduce ? 1 : 0 }}
          animate={{ scaleX: on ? 1 : 0 }}
          transition={{ duration: 0.7, ease, delay: d }}
        />
      </span>
      <ArrowRight
        aria-hidden="true"
        className="hidden size-6 md:block"
        color="url(#bridge-ic)"
        strokeWidth={2.25}
      />
      <motion.span
        className="flex items-center gap-2.5 text-lg font-medium text-neutral-900 md:justify-self-end md:text-xl"
        initial={{ opacity: reduce ? 1 : 0, x: reduce ? 0 : -12 }}
        animate={on ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.6, ease, delay: d + 0.6 }}
      >
        <CheckCircle2 aria-hidden="true" className="size-6 shrink-0" color="url(#bridge-ic)" strokeWidth={2.25} />
        {done}
      </motion.span>
    </li>
  );
}

export default function Problem() {
  return (
    <Section
      id="pourquoi"
      title="Pourquoi Bridge"
      subtitle={[
        "Relances oubliées, devis qui traînent, infos recopiées partout.",
        <G key="g">Bridge les automatise, dans vos outils actuels.</G>,
      ]}
      description="Plus l’activité grandit, plus ces tâches vous prennent de temps."
    >
      <ul className={cn("mx-auto mt-12 max-w-5xl divide-y divide-neutral-200 border-y border-neutral-200")}>
        {rows.map((r, i) => (
          <Row key={r.pain} pain={r.pain} done={r.done} index={i} />
        ))}
      </ul>
      <p className="mx-auto mt-10 max-w-2xl text-balance text-center text-neutral-600">
        Du premier appel au suivi, vous parlez à la personne qui construit vos automatisations.{" "}
        <Link href="/#exemple" className="font-medium text-neutral-900 underline underline-offset-4">
          Voir un exemple
        </Link>
      </p>
    </Section>
  );
}
