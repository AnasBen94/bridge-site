"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import React, { forwardRef, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type AccordionItemProps = {
  children: React.ReactNode;
  className?: string;
} & Accordion.AccordionItemProps;

const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ children, className, ...props }, forwardedRef) => (
    <Accordion.Item
      className={cn("mt-px overflow-hidden focus-within:relative focus-within:z-10", className)}
      {...props}
      ref={forwardedRef}
    >
      {children}
    </Accordion.Item>
  )
);
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = forwardRef<HTMLButtonElement, { children: React.ReactNode; className?: string }>(
  ({ children, className, ...props }, forwardedRef) => (
    <Accordion.Header className="flex">
      <Accordion.Trigger
        className={cn(
          "group flex flex-1 cursor-pointer flex-col items-start gap-1.5 px-5 text-left outline-none",
          className
        )}
        {...props}
        ref={forwardedRef}
      >
        {children}
      </Accordion.Trigger>
    </Accordion.Header>
  )
);
AccordionTrigger.displayName = "AccordionTrigger";

export type FeaturesDataProps = {
  id: number;
  title: string;
  content: string;
  visual: React.ReactNode;
  icon?: React.ReactNode;
};

export type FeaturesProps = {
  collapseDelay?: number;
  data: FeaturesDataProps[];
};

export default function Features({ collapseDelay = 5000, data = [] }: FeaturesProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [paused, setPaused] = useState(false);
  const carouselRef = useRef<HTMLUListElement>(null);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    const timer = setTimeout(() => setCurrentIndex(isInView ? 0 : -1), 100);
    return () => clearTimeout(timer);
  }, [isInView]);

  useEffect(() => {
    if (currentIndex < 0 || paused || reduce) return;
    const timer = setTimeout(() => setCurrentIndex((i) => (i + 1) % data.length), collapseDelay);
    return () => clearTimeout(timer);
  }, [collapseDelay, currentIndex, data.length, paused, reduce]);

  const select = (index: number) => {
    setCurrentIndex(index);
    setPaused(true);
  };

  const active = data[Math.max(currentIndex, 0)];

  return (
    <div ref={ref} className="mx-auto max-w-6xl">
      <div className="mx-auto my-12 grid h-full items-center gap-10 lg:grid-cols-2">
        <div className="order-1 hidden lg:order-[0] lg:flex">
          <Accordion.Root
            type="single"
            value={`item-${currentIndex}`}
            onValueChange={(value) => value && select(Number(value.split("-")[1]))}
          >
            {data.map((item, index) => (
              <AccordionItem key={item.id} className="relative mb-8 last:mb-0" value={`item-${index}`}>
                <div className="absolute bottom-0 left-0 top-0 h-full w-0.5 overflow-hidden rounded-lg bg-neutral-200">
                  <div
                    className={cn(
                      "absolute left-0 top-0 w-full origin-top bg-gradient-to-b from-brand-from to-brand-to ease-linear",
                      currentIndex === index ? "h-full" : "h-0",
                      currentIndex === index && (paused || reduce) ? "transition-none" : "transition-all"
                    )}
                    style={{
                      transitionDuration: currentIndex === index && !paused && !reduce ? `${collapseDelay}ms` : "0s",
                    }}
                  />
                </div>
                <div className="relative flex items-center">
                  <div className="mx-2 flex size-12 shrink-0 items-center justify-center sm:mx-5">
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-full text-sm font-bold tabular-nums transition-colors duration-500",
                        currentIndex === index ? "bg-brand text-neutral-900" : "bg-neutral-100 text-neutral-500"
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <AccordionTrigger className="pl-0">
                    <span
                      className={cn(
                        "text-xl font-semibold transition-colors",
                        currentIndex === index ? "text-neutral-900" : "text-neutral-500"
                      )}
                    >
                      {item.title}
                    </span>
                    <span className="text-[15px] leading-6 text-neutral-600">{item.content}</span>
                  </AccordionTrigger>
                </div>
              </AccordionItem>
            ))}
          </Accordion.Root>
        </div>

        <div className="relative h-[440px] w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={active?.id}
              className="absolute inset-0 flex items-center"
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {active?.visual}
            </motion.div>
          </AnimatePresence>
        </div>

        <ul
          ref={carouselRef}
          className="no-scrollbar flex snap-x snap-mandatory flex-nowrap gap-3 overflow-x-auto pb-2 lg:hidden"
        >
          {data.map((item, index) => (
            <li key={item.id} className="w-[78%] max-w-72 shrink-0 snap-center">
              <button
                type="button"
                onClick={() => select(index)}
                aria-pressed={currentIndex === index}
                className="relative grid h-full w-full items-start gap-1 py-4 text-left"
              >
                <span className="absolute left-0 right-0 top-0 h-0.5 overflow-hidden rounded-lg bg-neutral-200">
                  <span
                    className={cn(
                      "absolute left-0 top-0 h-full bg-gradient-to-r from-brand-from to-brand-to ease-linear",
                      currentIndex === index ? "w-full" : "w-0",
                      paused || reduce ? "transition-none" : "transition-all"
                    )}
                    style={{
                      transitionDuration: currentIndex === index && !paused && !reduce ? `${collapseDelay}ms` : "0s",
                    }}
                  />
                </span>
                <span className="text-lg font-semibold">{item.title}</span>
                <span className="text-sm leading-6 text-neutral-600">{item.content}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
