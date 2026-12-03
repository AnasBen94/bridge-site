"use client";

/* Petites animations reprises de la version précédente :
   titres qui montent ligne par ligne, compteur qui part de 000. */

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { createElement, ReactNode, useEffect, useRef, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

export function Rise({
  lines,
  as = "h2",
  className,
  delay = 0,
}: {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  return createElement(
    as,
    { ref, className },
    lines.map((line, i) => (
      <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
        <motion.span
          className="block"
          initial={{ y: reduce ? 0 : "108%" }}
          animate={inView || reduce ? { y: 0 } : undefined}
          transition={{ duration: 0.9, ease, delay: delay + i * 0.09 }}
        >
          {line}
        </motion.span>
      </span>
    ))
  );
}

export function CountUp({ to, pad = 3, className }: { to: number; pad?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.8,
      ease,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className={className} aria-label={String(to)}>
      {String(value).padStart(pad, "0")}
    </span>
  );
}
