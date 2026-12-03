import { BorderBeam } from "@/components/magicui/border-beam";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section id="cta" aria-labelledby="cta-title">
      <div className="container mx-auto max-w-7xl px-5 pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-16 text-center sm:py-20">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
            Audit offert, sans engagement
          </p>
          <h2 id="cta-title" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Parlons-en
          </h2>
          <div className="mt-8 flex justify-center">
            <a
              href={siteConfig.links.audit}
              target="_blank"
              rel="noopener"
              className={cn(
                buttonVariants({ variant: "default" }),
                "btn-brand h-12 rounded-full px-7 text-base font-semibold"
              )}
            >
              Réserver mon audit offert
              <ArrowRight className="size-4" />
            </a>
          </div>
          <p className="mt-6 text-sm text-neutral-600">
            <a href={`mailto:${siteConfig.links.email}`} className="hover:underline">
              {siteConfig.links.email}
            </a>
            {" · "}
            <a href={siteConfig.links.phoneHref} className="hover:underline">
              {siteConfig.links.phone}
            </a>
          </p>
          <BorderBeam size={300} duration={14} borderWidth={1.5} colorFrom="#04cbfc" colorTo="#86fba6" />
        </div>
      </div>
    </section>
  );
}
