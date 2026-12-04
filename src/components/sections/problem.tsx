"use client";

import Section, { G } from "@/components/section";
import { cn } from "@/lib/utils";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { GIcon } from "@/components/brand";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

/* Chaque tâche pénible est barrée, puis remplacée par ce que fait l’automatisation. */
const rows = [
  { pain: "Messages sans réponse", done: "Chaque client a sa réponse, même le soir" },
  { pain: "Relances oubliées", done: "Chaque client relancé à temps" },
  { pain: "Devis qui traînent", done: "Devis rédigé, prêt à valider" },
  { pain: "Infos recopiées partout", done: "Fiche client créée toute seule" },
];

/* Animation liée au défilement : le trait se trace au rythme du scroll (et se défait
   si l’on remonte), chaque lettre passe au gris au moment où le trait la traverse,
   puis la phrase « faite » glisse en place avec sa coche. */
function Row({ pain, done }: { pain: string; done: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "start 0.42"] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 26, mass: 0.35 });

  // Trait : découpé de droite à gauche pour garder le dégradé cyan → menthe intact.
  const cut = useTransform(p, [0.04, 0.62], [100, 0]);
  const clip = useMotionTemplate`inset(-4px ${cut}% -4px 0 round 999px)`;
  // Bout du trait : petite lueur qui suit la pointe pendant le tracé.
  const tipLeft = useMotionTemplate`${useTransform(cut, (c) => 100 - c)}%`;
  const tipOpacity = useTransform(p, [0.04, 0.1, 0.56, 0.64], [0, 1, 1, 0]);
  // Texte : passe au gris exactement là où le trait est passé.
  const edge = useTransform(p, [0.04, 0.62], [-8, 100]);
  const fill = useMotionTemplate`linear-gradient(90deg, #a3a3a3 ${edge}%, #0a0a0a calc(${edge}% + 8%))`;
  const painX = useTransform(p, [0.55, 0.75, 1], [0, -3, 0]);
  // Phrase « faite » : arrive une fois le trait terminé.
  const doneOpacity = useTransform(p, [0.58, 0.9], [0, 1]);
  const doneX = useTransform(p, [0.58, 0.95], [-18, 0]);
  const tick = useTransform(p, [0.62, 0.84, 1], [0.3, 1.15, 1]);

  return (
    <li
      ref={ref}
      className="grid items-center gap-3 py-7 md:grid-cols-[1fr_auto_1fr] md:gap-8 md:py-9"
    >
      <motion.span className="relative w-fit" style={reduce ? undefined : { x: painX }}>
        <motion.span
          className="bg-clip-text text-2xl font-semibold tracking-tight text-transparent md:text-4xl"
          style={{ backgroundImage: reduce ? "linear-gradient(#a3a3a3, #a3a3a3)" : fill }}
        >
          {pain}
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="absolute -left-1 -right-1 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-brand md:h-1"
          style={reduce ? undefined : { clipPath: clip }}
        />
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-to blur-[3px]"
            style={{ left: tipLeft, opacity: tipOpacity }}
          />
        )}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="hidden md:block"
        style={reduce ? undefined : { opacity: doneOpacity }}
      >
        <ArrowRight className="size-6" color="url(#bridge-ic)" strokeWidth={2.25} />
      </motion.span>
      <motion.span
        className="flex items-center gap-2.5 text-lg font-medium text-neutral-900 md:justify-self-end md:text-xl"
        style={reduce ? undefined : { opacity: doneOpacity, x: doneX }}
      >
        <motion.span className="inline-flex" style={reduce ? undefined : { scale: tick }}>
          <GIcon icon={CheckCircle2} className="size-6" />
        </motion.span>
        {done}
      </motion.span>
    </li>
  );
}

export default function Problem() {
  return (
    <Section
      id="pourquoi"
      title="Pourquoi maintenant"
      subtitle={[
        "Les entreprises qui adoptent l’IA prennent de l’avance.",
        <G key="g">Celles qui attendent prennent du retard.</G>,
      ]}
      description="Chaque message sans réponse, chaque relance oubliée, chaque devis qui traîne vous coûte des clients. Pendant ce temps, d’autres confient déjà ces tâches à l’IA. Bridge vous équipe, dans vos outils actuels."
    >
      <ul className={cn("mx-auto mt-12 max-w-5xl divide-y divide-neutral-200 border-y border-neutral-200")}>
        {rows.map((r) => (
          <Row key={r.pain} pain={r.pain} done={r.done} />
        ))}
      </ul>
      <p className="mx-auto mt-10 max-w-2xl text-balance text-center text-neutral-600">
        Pas de commercial ni de hotline : du premier appel au suivi, vous parlez à la personne qui construit vos
        automatisations.{" "}
        <Link href="/#exemple" className="font-medium text-neutral-900 underline underline-offset-4">
          Voir un exemple
        </Link>
      </p>
    </Section>
  );
}
