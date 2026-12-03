"use client";

import GlassStage from "@/components/glass-stage";
import { BorderBeam } from "@/components/magicui/border-beam";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type CardDataProps = {
  id: number;
  title: string;
  content: string;
  visual: React.ReactNode;
  icon?: React.ReactNode;
};

export type FeaturesProps = {
  collapseDelay?: number;
  data: CardDataProps[];
};

export default function Features({
  collapseDelay = 6000,
  data = [],
}: FeaturesProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    const timer = setTimeout(() => setCurrentIndex(isInView ? 0 : -1), 100);
    return () => clearTimeout(timer);
  }, [isInView]);

  useEffect(() => {
    if (currentIndex < 0 || paused || reduce) return;
    const timer = setTimeout(
      () => setCurrentIndex((i) => (i + 1) % data.length),
      collapseDelay,
    );
    return () => clearTimeout(timer);
  }, [collapseDelay, currentIndex, data.length, paused, reduce]);

  const select = (index: number) => {
    setCurrentIndex(index);
    setPaused(true);
  };

  const active = data[Math.max(currentIndex, 0)];

  return (
    <div ref={ref} className="mx-auto max-w-6xl">
      <div
        role="tablist"
        aria-label="Métiers"
        className="grid grid-cols-2 gap-x-4 gap-y-6 py-8 md:grid-cols-4 md:gap-x-8"
      >
        {data.map((item, index) => {
          const selected = Math.max(currentIndex, 0) === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`metier-tab-${index}`}
              aria-selected={selected}
              aria-controls="metier-panel"
              onClick={() => select(index)}
              className="relative flex flex-col items-center pt-5 text-center"
            >
              <span className="absolute left-0 right-0 top-0 h-0.5 w-full overflow-hidden rounded-lg bg-neutral-200">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-full bg-gradient-to-r from-brand-from to-brand-to ease-linear",
                    currentIndex === index ? "w-full" : "w-0",
                    paused || reduce ? "transition-none" : "transition-all",
                  )}
                  style={{
                    transitionDuration:
                      currentIndex === index && !paused && !reduce
                        ? `${collapseDelay}ms`
                        : "0s",
                  }}
                />
              </span>
              <span className="flex size-14 items-center justify-center">
                {item.icon}
              </span>
              <span
                className={cn(
                  "my-2 text-base font-semibold transition-colors md:text-lg",
                  selected ? "text-neutral-900" : "text-neutral-500",
                )}
              >
                {item.title}
              </span>
              <span className="hidden text-sm leading-6 text-neutral-600 md:block">
                {item.content}
              </span>
            </button>
          );
        })}
      </div>

      <GlassStage>
        <div
          id="metier-panel"
          role="tabpanel"
          aria-labelledby={`metier-tab-${Math.max(currentIndex, 0)}`}
          className="window-lift relative overflow-hidden rounded-xl"
        >
          <p className="mb-4 text-center text-sm text-neutral-600 md:hidden">
            {active?.content}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={active?.id}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {active?.visual}
            </motion.div>
          </AnimatePresence>
          <BorderBeam
            size={320}
            duration={12}
            delay={6}
            borderWidth={1.5}
            colorFrom="#04cbfc"
            colorTo="#86fba6"
          />
        </div>
      </GlassStage>
    </div>
  );
}
