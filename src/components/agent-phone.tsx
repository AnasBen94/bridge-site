"use client";

/* iPhone de l’agent commercial (section « Agent commercial IA » de l’accueil) : un iPhone récent (titane naturel, Dynamic Island)
   affichant l’écran verrouillé d’iOS 26 — fond blanc avec le logo bridge en entier, heure en verre, notifications en verre
   liquide neutre qui arrivent une par une. Exemples de messages, pas des témoignages. */

import { AnimatePresence, motion, useInView, useReducedMotion, type MotionStyle } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const messages = [
  "Bonjour Sophie, trois prospects ont répondu cette nuit.",
  "Agenda de demain : deux visites, un appel. Tout est confirmé.",
  "Le compte rendu Martin est prêt. Je l’envoie ?",
  "Relance envoyée aux douze contacts sans réponse.",
  "Devis n° 0142 préparé à partir de votre modèle.",
  "Acompte reçu : la facture est marquée réglée.",
];
const AGO = ["maintenant", "il y a 4 min", "il y a 12 min", "il y a 25 min"];
const VISIBLE = 3;
const ease = [0.16, 1, 0.3, 1] as const;

/* Verre liquide clair (iOS 26) posé sur un fond blanc : voile gris très léger, arête blanche, filet fin et ombre douce. */
const glass: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(246,247,249,0.72), rgba(236,238,241,0.6))",
  WebkitBackdropFilter: "blur(18px) saturate(1.8)",
  backdropFilter: "blur(18px) saturate(1.8)",
  boxShadow:
    "inset 1px 1px 0 rgba(255,255,255,0.95), inset -1px -1px 0 rgba(255,255,255,0.6), 0 0 0 0.5px rgba(0,0,0,0.08), 0 10px 26px -16px rgba(0,0,0,0.28)",
};

/* Date du jour au format de l’écran verrouillé (« Ven. 4 déc. »), calculée chez le visiteur. */
function useLockDate() {
  const [label, setLabel] = useState("");
  useEffect(() => {
    const d = new Date();
    const wd = new Intl.DateTimeFormat("fr-FR", { weekday: "short" }).format(d);
    const mo = new Intl.DateTimeFormat("fr-FR", { month: "short" }).format(d);
    setLabel(`${wd.charAt(0).toUpperCase()}${wd.slice(1)} ${d.getDate()} ${mo}`);
  }, []);
  return label;
}

function StatusBar() {
  // Écran verrouillé : pas d’heure à gauche, réseau / Wi-Fi / batterie à droite de la Dynamic Island, petit trait dessous.
  return (
    <div className="absolute right-[22px] top-[17px] z-20 flex flex-col items-center text-neutral-950" aria-hidden="true">
      <span className="flex items-center gap-[5px]">
        <svg width="16" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
          <path d="M7.5 2.2c2.2 0 4.2.9 5.7 2.3l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.4l1.1 1.1a8 8 0 0 1 5.7-2.3Zm0 3.2c1.3 0 2.5.5 3.4 1.4l1.1-1.1a6.4 6.4 0 0 0-9 0l1.1 1.1c.9-.9 2.1-1.4 3.4-1.4Zm0 3.2c-.4 0-.8.2-1.1.5l1.1 1.1 1.1-1.1c-.3-.3-.7-.5-1.1-.5Z" />
        </svg>
        <span className="relative flex h-[11px] w-[23px] items-center rounded-[3.5px] border border-neutral-950/40 p-[1.5px]">
          <span className="h-full w-full rounded-[2px] bg-neutral-950" />
          <span className="absolute -right-[3px] top-1/2 h-[4px] w-[1.5px] -translate-y-1/2 rounded-r-sm bg-neutral-950/40" />
        </span>
      </span>
      <span className="mt-[5px] h-[3px] w-[34px] rounded-full bg-neutral-950/20" />
    </div>
  );
}

function Phone({ children }: { children: React.ReactNode }) {
  const titanium = "linear-gradient(135deg, #f2f0ed 0%, #c8c5c0 24%, #e7e4e0 46%, #b2afaa 72%, #dddad5 100%)";
  return (
    <div className="relative mx-auto w-[300px] sm:w-[320px]">
      {/* boutons latéraux en titane naturel */}
      <span className="absolute -left-[3px] top-[112px] h-7 w-[3px] rounded-l" style={{ background: titanium }} />
      <span className="absolute -left-[3px] top-[160px] h-12 w-[3px] rounded-l" style={{ background: titanium }} />
      <span className="absolute -left-[3px] top-[220px] h-12 w-[3px] rounded-l" style={{ background: titanium }} />
      <span className="absolute -right-[3px] top-[190px] h-[72px] w-[3px] rounded-r" style={{ background: titanium }} />
      <div
        className="rounded-[58px] p-[3px] shadow-[0_40px_90px_-34px_rgba(10,20,30,0.45),0_0_0_0.5px_rgba(0,0,0,0.12)]"
        style={{ background: titanium }}
      >
        <div className="rounded-[55px] bg-black p-[5px]">
          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[50px] bg-white">
            {/* Dynamic Island */}
            <span className="absolute left-1/2 top-[11px] z-10 h-[28px] w-[92px] -translate-x-1/2 rounded-full bg-black">
              <span className="absolute right-[10px] top-1/2 size-[9px] -translate-y-1/2 rounded-full bg-[#10131c] ring-1 ring-[#1d2433]" />
            </span>
            <StatusBar />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function RoundGlassButton({ children }: { children: React.ReactNode }) {
  return (
    <span className="grid size-[46px] place-items-center rounded-full text-neutral-900" style={glass} aria-hidden="true">
      {children}
    </span>
  );
}

export default function AgentPhone() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.4 });
  const [count, setCount] = useState(reduce ? VISIBLE : 1);
  const date = useLockDate();

  useEffect(() => {
    if (reduce || !inView) return;
    const t = setInterval(() => setCount((c) => c + 1), 2600);
    return () => clearInterval(t);
  }, [reduce, inView]);

  // Les plus récentes en haut : on affiche les 3 dernières arrivées.
  const shown = Array.from({ length: Math.min(VISIBLE, count) }, (_, i) => {
    const n = count - 1 - i;
    return { key: n, text: messages[n % messages.length], ago: AGO[i] };
  });

  return (
    <div ref={ref} className="relative isolate">
      <Phone>
        {/* date et heure en verre (iOS 26) */}
        <div className="absolute inset-x-0 top-[9%] text-center">
          <p className="h-[22px] text-[16px] font-semibold text-neutral-700">{date}</p>
          <p
            className="mt-0.5 text-[78px] font-bold leading-[0.95] tracking-[-0.02em] sm:text-[84px]"
            style={{
              backgroundImage: "linear-gradient(180deg, rgba(214,219,224,0.98) 0%, rgba(178,186,194,0.92) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              filter:
                "drop-shadow(0 1px 0 rgba(255,255,255,1)) drop-shadow(0 -0.5px 0 rgba(90,100,110,0.35)) drop-shadow(0 10px 18px rgba(0,0,0,0.12))",
            }}
          >
            09:41
          </p>
        </div>

        {/* fond d’écran : logo bridge entier sur fond blanc */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/img/bridge-logo-grad.svg"
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 top-[27.5%] w-[42%] -translate-x-1/2 select-none"
          draggable={false}
        />

        <ul className="absolute inset-x-2.5 top-[44.5%] space-y-2" aria-live="polite">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((m, i) => (
              <motion.li
                key={m.key}
                layout={!reduce}
                initial={{ opacity: 0, y: -24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={reduce ? undefined : { scale: 1.03 }}
                transition={{ duration: 0.55, ease }}
                className="relative flex cursor-default items-start gap-2 rounded-[22px] px-2.5 py-2.5 text-neutral-950 hover:z-10 sm:gap-2.5 sm:px-3"
                style={glass as MotionStyle}
              >
                {/* icône de l’app */}
                <span className="mt-0.5 grid size-8 shrink-0 sm:size-[34px] place-items-center overflow-hidden rounded-[9px] bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.1)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/img/icon-w-192.png" alt="" width={34} height={34} className="size-full" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="truncate text-[12.5px] font-semibold leading-tight sm:text-[13px]">Agent commercial</span>
                    <span className="ml-auto shrink-0 text-[10.5px] leading-tight text-neutral-500 sm:text-[11px]">{m.ago}</span>
                  </div>
                  <p className="mt-px line-clamp-2 text-[12.5px] leading-snug text-neutral-800">{m.text}</p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* lampe torche et appareil photo */}
        <div className="absolute inset-x-[22px] bottom-[30px] flex justify-between">
          <RoundGlassButton>
            <svg width="14" height="22" viewBox="0 0 14 22" fill="currentColor">
              <path d="M2 1.5A1.5 1.5 0 0 1 3.5 0h7A1.5 1.5 0 0 1 12 1.5V4c0 .8-.3 1.5-.8 2.1L10 7.6V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7.6L2.8 6.1A3.2 3.2 0 0 1 2 4V1.5Z" />
              <circle cx="7" cy="12" r="1.4" fill="#eef0f3" />
            </svg>
          </RoundGlassButton>
          <RoundGlassButton>
            <svg width="22" height="18" viewBox="0 0 22 18" fill="currentColor">
              <path d="M7.6 0h6.8c.6 0 1.1.3 1.4.8L17 3h2.5A2.5 2.5 0 0 1 22 5.5v10a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 0 15.5v-10A2.5 2.5 0 0 1 2.5 3H5L6.2.8C6.5.3 7 0 7.6 0Z" />
              <circle cx="11" cy="10" r="4.6" fill="#eef0f3" />
              <circle cx="11" cy="10" r="3" />
            </svg>
          </RoundGlassButton>
        </div>
        <span className="absolute bottom-2 left-1/2 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-neutral-950" />
      </Phone>
    </div>
  );
}
