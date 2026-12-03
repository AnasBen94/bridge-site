"use client";

/* Au quotidien : un iPhone récent (Dynamic Island) où les messages de l’agent commercial
   arrivent un par un sur l’écran verrouillé. Exemples de messages, pas des témoignages. */

import Section from "@/components/section";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const messages = [
  "Bonjour Sophie, trois prospects ont répondu cette nuit.",
  "Votre agenda de demain : deux visites, un appel. Tout est confirmé.",
  "Le compte rendu du rendez-vous Martin est prêt. Je l’envoie ?",
  "Relance envoyée aux douze contacts sans réponse.",
  "Devis n° 0142 préparé à partir de votre modèle.",
  "Acompte reçu : la facture est marquée réglée.",
];
const AGO = ["maintenant", "il y a 4 min", "il y a 12 min", "il y a 25 min"];
const ease = [0.16, 1, 0.3, 1] as const;


function StatusBar() {
  return (
    // Comme sur un vrai iPhone : l’heure à gauche de la Dynamic Island, les icônes à droite, jamais dessous.
    <div className="absolute inset-x-0 top-[11px] z-20 grid h-[30px] grid-cols-[1fr_112px_1fr] items-center text-[13px] font-semibold text-white">
      <span className="justify-self-center pl-2">9:41</span>
      <span aria-hidden="true" />
      <span className="flex items-center gap-1 justify-self-center pr-2" aria-hidden="true">
        <svg width="15" height="10" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="14" height="10" viewBox="0 0 15 11" fill="currentColor">
          <path d="M7.5 2.2c2.2 0 4.2.9 5.7 2.3l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.4l1.1 1.1a8 8 0 0 1 5.7-2.3Zm0 3.2c1.3 0 2.5.5 3.4 1.4l1.1-1.1a6.4 6.4 0 0 0-9 0l1.1 1.1c.9-.9 2.1-1.4 3.4-1.4Zm0 3.2c-.4 0-.8.2-1.1.5l1.1 1.1 1.1-1.1c-.3-.3-.7-.5-1.1-.5Z" />
        </svg>
        <span className="relative flex h-[10px] w-[21px] items-center rounded-[3px] border border-white/60 p-[1.5px]">
          <span className="h-full w-[75%] rounded-[1.5px] bg-white" />
        </span>
      </span>
    </div>
  );
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-[300px] sm:w-[320px]">
      {/* boutons latéraux */}
      <span className="absolute -left-[3px] top-[120px] h-8 w-[3px] rounded-l bg-neutral-700" />
      <span className="absolute -left-[3px] top-[170px] h-14 w-[3px] rounded-l bg-neutral-700" />
      <span className="absolute -right-[3px] top-[180px] h-20 w-[3px] rounded-r bg-neutral-700" />
      <div className="rounded-[56px] bg-neutral-900 p-[11px] shadow-[0_40px_90px_-30px_rgba(4,40,60,0.55)] ring-1 ring-neutral-700">
        <div
          className="relative aspect-[9/19.5] overflow-hidden rounded-[46px]"
          style={{
            background:
              "radial-gradient(120% 70% at 15% 0%, rgba(4,203,252,0.55), transparent 60%), radial-gradient(110% 60% at 100% 100%, rgba(134,251,166,0.45), transparent 62%), #04141b",
          }}
        >
          <span className="absolute left-1/2 top-[11px] z-10 h-[30px] w-[100px] -translate-x-1/2 rounded-full bg-black" />
          <StatusBar />
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Daily() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.4 });
  const [count, setCount] = useState(reduce ? 4 : 1);

  useEffect(() => {
    if (reduce || !inView) return;
    const t = setInterval(() => setCount((c) => c + 1), 2600);
    return () => clearInterval(t);
  }, [reduce, inView]);

  // Les plus récents en haut : on affiche les 4 derniers arrivés.
  const shown = Array.from({ length: Math.min(4, count) }, (_, i) => {
    const n = count - 1 - i;
    return { key: n, text: messages[n % messages.length], ago: AGO[i] };
  });

  return (
    <Section
      id="au-quotidien"
      title="Au quotidien"
      subtitle="Il vous tient au courant"
      description="Réponses de prospects, comptes rendus, devis, paiements : vous recevez l’essentiel au bon moment, sans rien chercher."
    >
      <div ref={ref} className="relative isolate mt-12">
        {/* Plaque de verre dépoli derrière l’iPhone, avec la lueur dessous. */}
        <div
          aria-hidden="true"
          className="glass-glow pointer-events-none absolute left-1/2 top-[34%] -z-10 h-[46%] w-[min(620px,86vw)] -translate-x-1/2 opacity-70"
        />
        <div
          aria-hidden="true"
          className="glass pointer-events-none absolute left-1/2 top-[30%] -z-10 h-[54%] w-[min(660px,92vw)] -translate-x-1/2 rounded-[36px]"
        />
        <Phone>
          <div className="pt-[68px] text-center text-white">
            <p className="text-sm font-medium text-white/80">Jeudi</p>
            <p className="text-[64px] font-semibold leading-none tracking-tight">9:41</p>
          </div>
          <ul className="absolute inset-x-3 top-[190px] space-y-2" aria-live="polite">
            <AnimatePresence initial={false}>
              {shown.map((m, i) => (
                <motion.li
                  key={m.key}
                  layout={!reduce}
                  initial={{ opacity: 0, y: -24, scale: 0.96 }}
                  animate={{ opacity: i === 3 ? 0.6 : 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={reduce ? undefined : { scale: 1.06 }}
                  transition={{ duration: 0.55, ease }}
                  className={cn(
                    "group/notif relative cursor-default rounded-[20px] px-3.5 py-3 text-white backdrop-blur-xl hover:z-10",
                    i === 0 ? "notif-glow" : ""
                  )}
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(4,203,252,0.32), rgba(134,251,166,0.24)) padding-box, linear-gradient(rgba(5,30,38,0.8), rgba(5,30,38,0.8)) padding-box, linear-gradient(135deg, rgba(4,203,252,0.9), rgba(134,251,166,0.8)) border-box",
                    border: "1px solid transparent",
                  }}
                >
                  <div className="flex items-center gap-2 text-[11px] text-white/75">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/assets/img/favicon.svg" alt="" width={20} height={20} className="size-5 rounded-[6px]" />
                    <span className="font-semibold text-white/90">Agent commercial</span>
                    <span className="ml-auto">{m.ago}</span>
                  </div>
                  <p className="mt-1.5 text-[14px] font-medium leading-snug transition-[text-shadow] duration-300 group-hover/notif:[text-shadow:0_0_14px_rgba(134,251,166,0.95)]">
                    {m.text}
                  </p>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <span className="absolute bottom-2.5 left-1/2 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-white/80" />
        </Phone>
      </div>
    </Section>
  );
}
