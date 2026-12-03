import { Eyebrow } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import WaveBackdrop from "@/components/wave-backdrop";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export default function CtaSection() {
  return (
    <section id="cta" aria-labelledby="cta-title">
      <div className="container mx-auto max-w-7xl px-5 pb-20">
        {/* Fond en vagues animées, carte en verre dépoli au centre. */}
        <div className="relative isolate overflow-hidden rounded-[30px] px-3 py-12 sm:rounded-[44px] sm:px-6 sm:py-20">
          <WaveBackdrop className="inset-0 -z-10" />
          <div className="glass relative mx-auto max-w-2xl rounded-[26px] px-6 py-12 text-center sm:rounded-[36px] sm:py-16">
            <div className="flex justify-center">
              <Eyebrow className="text-neutral-700">Audit offert, sans engagement</Eyebrow>
            </div>
            <h2 id="cta-title" className="mt-5 text-5xl font-semibold tracking-tight md:text-7xl">
              Parlons-en
            </h2>
            <div className="mt-10 flex justify-center">
              <a
                href={siteConfig.links.audit}
                target="_blank"
                rel="noopener"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "btn-brand btn-pop h-12 rounded-full px-7 text-base font-semibold"
                )}
              >
                Réserver mon audit offert
              </a>
            </div>
            <p className="mt-6 text-sm text-neutral-800">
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
      </div>
    </section>
  );
}
