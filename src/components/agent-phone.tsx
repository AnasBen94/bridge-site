"use client";

/* iPhone de l’agent commercial (section « Agent commercial IA » de l’accueil) : un iPhone récent (titane naturel, Dynamic Island)
   affichant l’écran verrouillé d’iOS 26 — fond d’écran bleu à vagues, heure en verre, notifications
   en verre liquide qui arrivent une par une. Exemples de messages, pas des témoignages. */

import { useI18n } from "@/components/lang";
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

/* Verre liquide (iOS 26) posé sur le fond d’écran : voile blanc translucide, fond flouté, arête claire et ombre douce. */
const glass: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(255,255,255,0.24), rgba(255,255,255,0.13))",
  WebkitBackdropFilter: "blur(20px) saturate(1.6)",
  backdropFilter: "blur(20px) saturate(1.6)",
  boxShadow:
    "inset 1px 1px 0 rgba(255,255,255,0.5), inset -1px -1px 0 rgba(255,255,255,0.18), 0 0 0 0.5px rgba(255,255,255,0.22), 0 12px 28px -16px rgba(0,15,40,0.45)",
};

/* Date du jour au format de l’écran verrouillé (« Ven. 4 déc. »), calculée chez le visiteur. */
function useLockDate() {
  const { lang } = useI18n();
  const [label, setLabel] = useState("");
  useEffect(() => {
    const d = new Date();
    if (lang === "en") {
      // Format anglais de l’écran verrouillé : « Fri Dec 4 ».
      const part = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", o).format(d);
      setLabel(`${part({ weekday: "short" })} ${part({ month: "short" })} ${d.getDate()}`);
      return;
    }
    const wd = new Intl.DateTimeFormat("fr-FR", { weekday: "short" }).format(d);
    const mo = new Intl.DateTimeFormat("fr-FR", { month: "short" }).format(d);
    setLabel(`${wd.charAt(0).toUpperCase()}${wd.slice(1)} ${d.getDate()} ${mo}`);
  }, [lang]);
  return label;
}

function StatusBar() {
  // Écran verrouillé : pas d’heure à gauche, Wi-Fi et batterie (avec pourcentage) à droite de la Dynamic Island, petit trait dessous.
  return (
    <div className="absolute right-[22px] top-[17px] z-20 flex flex-col items-center text-white" aria-hidden="true">
      <span className="flex items-center gap-[6px]">
        {/* Wi-Fi façon iOS : deux arcs épais et un secteur plein. */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M1.6 4.6a9.05 9.05 0 0 1 12.8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4.1 7.1a5.5 5.5 0 0 1 7.8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 11.4 5.9 9.3a3 3 0 0 1 4.2 0Z" fill="currentColor" stroke="currentColor" strokeWidth="0.8" strokeLinejoin="round" />
        </svg>
        {/* Batterie iOS 26 avec le pourcentage dans l’icône. */}
        <svg width="27" height="13" viewBox="0 0 27 13">
          <defs>
            <clipPath id="phone-batt">
              <rect x="0" y="0" width="24" height="13" rx="4.2" />
            </clipPath>
          </defs>
          <g clipPath="url(#phone-batt)">
            <rect x="0" y="0" width="24" height="13" fill="currentColor" fillOpacity="0.4" />
            <rect x="0" y="0" width="19" height="13" fill="currentColor" />
          </g>
          <path d="M25.3 4.6c.9.3 1.4 1 1.4 1.9s-.5 1.6-1.4 1.9Z" fill="currentColor" fillOpacity="0.4" />
          <text
            x="11.2"
            y="9.9"
            textAnchor="middle"
            fontSize="9.6"
            fontWeight="700"
            letterSpacing="-0.2"
            fill="#0b1420"
            style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif" }}
          >
            79
          </text>
        </svg>
      </span>
      <span className="mt-[5px] h-[3px] w-[34px] rounded-full bg-white/45" />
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
          <div
            className="relative aspect-[9/19.5] overflow-hidden rounded-[50px] bg-[#1d5f8f] bg-cover bg-center"
            style={{ backgroundImage: "url(/assets/img/agent-phone-wallpaper.webp)" }}
          >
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
    <span className="grid size-[46px] place-items-center rounded-full text-white" style={glass} aria-hidden="true">
      {children}
    </span>
  );
}

export default function AgentPhone() {
  const { t } = useI18n();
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
          <p className="h-[22px] text-[16px] font-semibold text-white/90">{date}</p>
          <p
            className="mt-0.5 text-[78px] font-bold leading-[0.95] tracking-[-0.02em] sm:text-[84px]"
            style={{
              backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(220,236,250,0.5) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              filter:
                "drop-shadow(0 1px 0 rgba(255,255,255,0.55)) drop-shadow(0 -0.5px 0 rgba(0,30,60,0.25)) drop-shadow(0 8px 18px rgba(0,20,50,0.3))",
            }}
          >
            09:41
          </p>
        </div>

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
                className="relative flex cursor-default items-start gap-2 rounded-[22px] px-2.5 py-2.5 text-white hover:z-10 sm:gap-2.5 sm:px-3"
                style={glass as MotionStyle}
              >
                {/* icône de l’app */}
                <span className="mt-0.5 grid size-8 shrink-0 sm:size-[34px] place-items-center overflow-hidden rounded-[9px] bg-white shadow-[0_1px_3px_rgba(0,20,50,0.25)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/img/icon-w-192.png" alt="" width={34} height={34} className="size-full" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="truncate text-[12.5px] font-semibold leading-tight sm:text-[13px]">{t("Agent commercial")}</span>
                    <span className="ml-auto shrink-0 text-[10.5px] leading-tight text-white/65 sm:text-[11px]">{t(m.ago)}</span>
                  </div>
                  <p className="mt-px line-clamp-2 text-[12.5px] leading-snug text-white/95">{t(m.text)}</p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* lampe torche et appareil photo */}
        <div className="absolute inset-x-[22px] bottom-[30px] flex justify-between">
          <RoundGlassButton>
            <svg width="14" height="22" viewBox="0 0 14 22" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M2 1.5A1.5 1.5 0 0 1 3.5 0h7A1.5 1.5 0 0 1 12 1.5V4c0 .8-.3 1.5-.8 2.1L10 7.6V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7.6L2.8 6.1A3.2 3.2 0 0 1 2 4V1.5ZM8.4 12a1.4 1.4 0 1 0-2.8 0 1.4 1.4 0 0 0 2.8 0Z"
              />
            </svg>
          </RoundGlassButton>
          <RoundGlassButton>
            <svg width="22" height="18" viewBox="0 0 22 18" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M7.6 0h6.8c.6 0 1.1.3 1.4.8L17 3h2.5A2.5 2.5 0 0 1 22 5.5v10a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 0 15.5v-10A2.5 2.5 0 0 1 2.5 3H5L6.2.8C6.5.3 7 0 7.6 0ZM15.6 10a4.6 4.6 0 1 0-9.2 0 4.6 4.6 0 0 0 9.2 0Z"
              />
              <circle cx="11" cy="10" r="3" />
            </svg>
          </RoundGlassButton>
        </div>
        <span className="absolute bottom-2 left-1/2 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-white" />
      </Phone>
    </div>
  );
}
