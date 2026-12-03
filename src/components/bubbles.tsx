"use client";

/* Bulles transparentes en arrière-plan : elles flottent doucement et s’écartent
   quand la souris (ou le doigt) s’approche, puis reviennent à leur place.
   Une seule boucle d’animation, active seulement quand le bloc est à l’écran. */

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

export type Bubble = {
  /** Position du centre, en % de la largeur et de la hauteur du bloc. */
  x: number;
  y: number;
  /** Diamètre en pixels (réduit automatiquement sur mobile). */
  s: number;
  /** Masquée sur mobile, pour ne pas passer derrière le texte. */
  desk?: boolean;
};

export default function Bubbles({ items, className }: { items: Bubble[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(box.children) as HTMLElement[];
    const state = items.map((b, i) => ({
      px: 0,
      py: 0,
      vx: 0,
      vy: 0,
      phase: i * 1.7,
      speed: 0.22 + (i % 5) * 0.05,
      amp: 5 + b.s / 14,
    }));

    let mx = -1e5;
    let my = -1e5;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onLeave = () => {
      mx = -1e5;
      my = -1e5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let running = false;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const t = (now - t0) / 1000;
      const r = box.getBoundingClientRect();
      const scale = window.innerWidth < 640 ? 0.6 : 1;
      for (let i = 0; i < els.length; i++) {
        const b = items[i];
        const s = state[i];
        const size = b.s * scale;
        // flottement lent
        let tx = Math.sin(t * s.speed + s.phase) * s.amp;
        let ty = Math.cos(t * s.speed * 0.8 + s.phase) * s.amp * 1.4;
        // la bulle s’écarte du pointeur
        const cx = r.left + (b.x / 100) * r.width + s.px;
        const cy = r.top + (b.y / 100) * r.height + s.py;
        const dx = cx - mx;
        const dy = cy - my;
        const dist = Math.hypot(dx, dy) || 1;
        const reach = size / 2 + 130;
        if (dist < reach) {
          const f = (reach - dist) / reach;
          tx += (dx / dist) * f * 110;
          ty += (dy / dist) * f * 110;
        }
        // ressort amorti vers la cible
        s.vx = (s.vx + (tx - s.px) * 0.05) * 0.84;
        s.vy = (s.vy + (ty - s.py) * 0.05) * 0.84;
        s.px += s.vx;
        s.py += s.vy;
        els[i].style.transform = `translate3d(${s.px.toFixed(1)}px, ${s.py.toFixed(1)}px, 0)`;
      }
    };
    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver((entries) => (entries[0]?.isIntersecting ? start() : stop()));
    io.observe(box);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [items]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {items.map((b, i) => (
        <span
          key={i}
          className={cn("bubble absolute", b.desk && "max-sm:hidden")}
          style={{ left: `${b.x}%`, top: `${b.y}%`, ["--bs" as string]: `${b.s}px` }}
        />
      ))}
    </div>
  );
}
