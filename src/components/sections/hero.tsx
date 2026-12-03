"use client";

import { motion } from "framer-motion";

import { BorderBeam } from "@/components/magicui/border-beam";
import { buttonVariants } from "@/components/ui/button";
import { HeroDashboard } from "@/components/visuals";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const ease = [0.16, 1, 0.3, 1] as const;

function HeroPill() {
  return (
    <motion.p
      className="flex w-auto items-center gap-2 whitespace-pre rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-700 sm:text-sm"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease }}
    >
      <span className="inline-block size-2 rounded-full bg-brand" aria-hidden="true" />
      Agence d’automatisation IA · Villejuif
    </motion.p>
  );
}

function HeroTitles() {
  return (
    <div className="flex w-full max-w-3xl flex-col space-y-5 overflow-hidden pt-8">
      <motion.h1
        className="text-center text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl md:text-7xl"
        initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        transition={{ duration: 1, ease }}
      >
        {["Vos", "tâches", "tournent", "toutes", "seules."].map((text, index) => (
          <motion.span
            key={index}
            className="inline-block px-1 text-balance md:px-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.15, ease }}
          >
            {text}
          </motion.span>
        ))}
      </motion.h1>
      <motion.p
        className="mx-auto max-w-xl text-balance text-center text-lg leading-8 text-neutral-600 sm:text-xl sm:leading-9"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease }}
      >
        Nous transformons vos tâches en automatisations fiables, dans les logiciels que vous utilisez déjà. Pour les
        TPE, PME et indépendants.
      </motion.p>
    </div>
  );
}

function HeroCTA() {
  return (
    <>
      <motion.div
        className="mx-auto mt-8 flex w-full max-w-2xl flex-col items-center justify-center gap-3 sm:flex-row"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease }}
      >
        <a
          href={siteConfig.links.audit}
          target="_blank"
          rel="noopener"
          className={cn(
            buttonVariants({ variant: "default" }),
            "btn-brand h-12 w-full rounded-full px-7 text-base font-semibold sm:w-auto"
          )}
        >
          Réserver mon audit offert
          <ArrowRight className="size-4" />
        </a>
        <Link
          href="/#services"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-12 w-full rounded-full px-7 text-base sm:w-auto"
          )}
        >
          Voir nos services
        </Link>
      </motion.div>
      <motion.p
        className="mt-5 text-sm text-neutral-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
      >
        Audit offert, sans engagement. Prix fixé d’avance.
      </motion.p>
    </>
  );
}

function HeroImage() {
  return (
    <motion.div
      className="relative isolate mx-auto mt-14 flex w-full max-w-5xl items-center justify-center"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 1, ease }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(1100px,130vw)] rounded-full opacity-[0.22] blur-[100px] will-change-transform motion-safe:animate-[halo-spin_24s_linear_infinite] motion-reduce:-translate-x-1/2 motion-reduce:-translate-y-1/2"
        style={{ background: "conic-gradient(from 0deg, #04cbfc, #86fba6, #04cbfc, #86fba6, #04cbfc)" }}
      />
      <div className="relative w-full rounded-xl">
        <HeroDashboard />
        <BorderBeam size={260} duration={14} delay={2} borderWidth={1.5} colorFrom="#04cbfc" colorTo="#86fba6" />
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="hero" aria-label="Accueil" className="overflow-x-clip">
      <div className="relative flex w-full flex-col items-center justify-start px-4 pt-16 sm:px-6 sm:pt-20 md:pt-24 lg:px-8">
        <HeroPill />
        <HeroTitles />
        <HeroCTA />
        <HeroImage />
        <div className="pointer-events-none absolute inset-x-0 -bottom-12 h-1/4 bg-gradient-to-t from-background via-background to-transparent" />
      </div>
    </section>
  );
}
