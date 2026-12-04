"use client";

import InkCanvas from "@/components/ink-canvas";
import { Eyebrow } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { useRef } from "react";

export default function CtaSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  return (
    <section id="cta" aria-labelledby="cta-title">
      <div className="container mx-auto max-w-7xl px-5 pb-20">
        <div className="relative isolate overflow-hidden lg rounded-3xl px-6 py-16 text-center sm:py-20">
          <InkCanvas anchorRef={titleRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
          <div className="flex justify-center">
            <Eyebrow className="text-neutral-600">Audit offert, sans engagement</Eyebrow>
          </div>
          <h2 ref={titleRef} id="cta-title" className="mt-5 text-5xl font-semibold tracking-tight md:text-7xl">
            Prenez de l’avance
          </h2>
          <div className="mt-12 flex justify-center">
            <a
              href={siteConfig.links.audit}
              target="_blank"
              rel="noopener"
              className={cn(
                buttonVariants({ variant: "default" }),
                "btn-brand h-12 rounded-full px-7 text-base font-medium"
              )}
            >
              Réserver mon audit offert
            </a>
          </div>
          {siteConfig.offer.foundingSpots > 0 && (
            <p className="mt-5 text-sm font-medium text-neutral-700">
              Plus que {siteConfig.offer.foundingSpots} places au tarif fondateur (−{siteConfig.offer.foundingDiscount}&nbsp;%).
            </p>
          )}
          <p className="mt-6 text-sm text-neutral-600">
            <a href={`mailto:${siteConfig.links.email}`} className="hover:underline">
              {siteConfig.links.email}
            </a>
            {" · "}
            <a href={siteConfig.links.phoneHref} className="hover:underline">
              {siteConfig.links.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
