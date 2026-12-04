"use client";

import { motion } from "framer-motion";

import { BorderBeam } from "@/components/magicui/border-beam";
import { buttonVariants } from "@/components/ui/button";
import { GlassLayer } from "@/components/liquid-glass";
import { HeroDashboard } from "@/components/visuals";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import Link from "next/link";

const ease = [0.16, 1, 0.3, 1] as const;

/* Pastille : l’offre clients fondateurs (rareté réelle), ou l’intitulé de l’agence quand
   les places sont prises. */
function HeroPill() {
  const { foundingSpots, foundingDiscount } = siteConfig.offer;
  const founding = foundingSpots > 0;
  return (
    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
      <Link
        href={founding ? "/#offre-fondateurs" : "/#services"}
        className="lg lg-sm lg-liquid relative isolate flex w-auto items-center gap-2 whitespace-pre rounded-full px-3 py-1 text-xs font-medium text-neutral-700 sm:text-sm"
      >
        <GlassLayer depth={8} chromaticAberration={2} tint={0.4} />
        <span className="inline-block size-2 rounded-full bg-brand" aria-hidden="true" />
        {founding
          ? `Clients fondateurs : −${foundingDiscount}\u00a0%, ${foundingSpots} places`
          : "Agence d’automatisation IA"}
      </Link>
    </motion.div>
  );
}

function HeroTitles() {
  return (
    <div className="flex w-full max-w-4xl flex-col space-y-6 overflow-hidden pt-8">
      <motion.h1
        className="text-center text-[2.7rem] font-semibold leading-[1.04] tracking-[-0.035em] text-foreground sm:text-6xl md:text-7xl lg:text-[5.4rem]"
        initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        transition={{ duration: 1, ease }}
      >
        {["L’IA", "n’est", "plus", "une", "option."].map((text, index) => (
          <motion.span
            key={index}
            className={cn("inline-block px-1 text-balance md:px-2", index >= 3 && "text-brand")}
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
        Pour les TPE, PME et indépendants : votre première automatisation IA en service en 14 jours, dans les
        outils que vous utilisez déjà. Si elle ne fait pas ce que promet le devis, vous êtes remboursé.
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
            "btn-brand h-12 w-full rounded-full px-7 text-base font-medium sm:w-auto"
          )}
        >
          Réserver mon audit offert
        </a>
        <Link
          href="/#services"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "lg lg-sm lg-liquid relative isolate h-12 w-full rounded-full px-7 text-base sm:w-auto"
          )}
        >
          <GlassLayer depth={12} strength={110} chromaticAberration={2} tint={0.35} />
          Voir nos services
        </Link>
      </motion.div>
      <motion.p
        className="mt-5 text-sm text-neutral-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
      >
        Audit offert · En service en 14 jours · Satisfait ou remboursé
      </motion.p>
    </>
  );
}

function HeroImage() {
  return (
    <motion.div
      className="relative isolate mx-auto mt-14 flex w-full max-w-5xl items-center justify-center [mask-image:linear-gradient(to_bottom,#000_58%,transparent_96%)]"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 1, ease }}
    >
      <div className="window-lift relative w-full rounded-2xl">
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
      </div>
    </section>
  );
}
