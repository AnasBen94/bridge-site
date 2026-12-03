"use client";

/* Fond en vagues animées (dégradé cyan → menthe de Bridge + rubans translucides),
   posé derrière les panneaux en verre. L’animation se met en pause hors de l’écran. */

import { cn } from "@/lib/utils";
import { useEffect, useId, useRef } from "react";

export default function WaveBackdrop({ className, veil = false }: { className?: string; veil?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("waves-paused", !e?.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={cn("waves pointer-events-none overflow-hidden", className)}>
      <span className="waves-light" />
      <svg className="wave wave-c" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <path
          fill="rgba(255,255,255,0.16)"
          d="M1700,-120 L1700,470 C1530,560 1400,430 1290,330 C1170,220 1180,60 1300,-120 Z"
        />
      </svg>
      <svg className="wave wave-a" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`wa-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#wa-${uid})`}
          d="M-120,150 C120,40 250,330 520,280 C790,230 830,70 1080,150 C1330,230 1280,450 1030,510 C780,570 650,440 430,540 C210,640 40,580 -120,660 Z"
        />
      </svg>
      <svg className="wave wave-b" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`wb-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.14" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#wb-${uid})`}
          d="M-120,790 C170,650 320,840 580,720 C840,600 780,440 1020,460 C1260,480 1320,720 1720,650 L1720,1020 L-120,1020 Z"
        />
      </svg>
      {/* voile blanc léger en haut, pour garder le texte bien lisible */}
      {veil ? <span className="waves-veil" /> : null}
    </div>
  );
}
