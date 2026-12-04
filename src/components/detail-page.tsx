import { GIcon } from "@/components/brand";
import BlurFade from "@/components/magicui/blur-fade";
import { Rise } from "@/components/motion-bits";
import Section, { Eyebrow, G } from "@/components/section";
import CTA from "@/components/sections/cta";
import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { AgentPipeline, TradePanel } from "@/components/visuals";
import { siteConfig } from "@/lib/config";
import { DETAIL_PAGES, type DetailPage } from "@/lib/metiers";
import { cn } from "@/lib/utils";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

/* Gabarit des pages métiers et de la page agent commercial : même langage visuel que
   l’accueil (verre, dégradé par touches, titres qui montent ligne par ligne). */

const BASE = "https://bridge-agency.eu";

/* Titre sur deux lignes : la première en noir, la seconde en dégradé (comme l’accueil). */
const twoTone = (lines: string[]) => lines.map((l, i) => (i === lines.length - 1 && i > 0 ? <G key={i}>{l}</G> : l));

function JsonLd({ page }: { page: DetailPage }) {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.serviceType,
      serviceType: page.serviceType,
      description: page.meta.description,
      url: `${BASE}${page.path}`,
      provider: { "@id": `${BASE}/#organization` },
      areaServed: { "@type": "Country", name: "France" },
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: page.minPrice,
          priceCurrency: "EUR",
          valueAddedTaxIncluded: false,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: page.short, item: `${BASE}${page.path}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function DetailPageView({ page }: { page: DetailPage }) {
  const founding = siteConfig.offer.foundingSpots > 0;
  const others = Object.values(DETAIL_PAGES).filter((p) => p.path !== page.path);

  return (
    <>
      <Header />
      <main id="contenu">
        <JsonLd page={page} />

        {/* Accueil de la page */}
        <section>
          <div className="container mx-auto max-w-7xl px-5 pb-14 pt-8 md:pb-24 md:pt-14">
            <nav aria-label="Fil d’Ariane" className="text-sm text-neutral-500">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-neutral-950">
                    Accueil
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>{page.group}</li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-neutral-900">
                  {page.short}
                </li>
              </ol>
            </nav>

            <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
              <div>
                <Eyebrow>{page.eyebrow}</Eyebrow>
                <Rise
                  as="h1"
                  lines={twoTone(page.h1)}
                  className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
                />
                <BlurFade delay={0.15}>
                  <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">{page.lead}</p>
                </BlurFade>
                <BlurFade delay={0.25}>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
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
                    <Link
                      href="/#tarifs"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "lg lg-sm chip-brand h-12 rounded-full px-6 text-base"
                      )}
                    >
                      Voir les tarifs
                    </Link>
                  </div>
                  <p className="mt-5 text-sm text-neutral-500">
                    {page.group === "Métiers"
                      ? "Audit offert · En service en 14\u00a0jours · Satisfait ou remboursé"
                      : "Audit offert · Satisfait ou remboursé · Prix écrit dans le devis"}
                  </p>
                </BlurFade>
              </div>
              <BlurFade delay={0.3}>
                {page.visual.kind === "agent" ? (
                  <AgentPipeline />
                ) : (
                  <TradePanel title={page.visual.title} rows={page.visual.rows} />
                )}
              </BlurFade>
            </div>
          </div>
        </section>

        {/* Le constat */}
        <Section title="Le constat" subtitle={twoTone(page.pains.subtitle)}>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {page.pains.items.map((p, i) => (
              <li key={p.title}>
                <BlurFade inView delay={0.08 * i} className="h-full">
                  <div className="lg h-full rounded-2xl p-6">
                    <p className="text-brand w-fit text-sm font-bold tabular-nums">0{i + 1}</p>
                    <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 leading-7 text-neutral-600">{p.text}</p>
                  </div>
                </BlurFade>
              </li>
            ))}
          </ul>
        </Section>

        {/* Ce que nous automatisons */}
        <Section title="Automatisations" subtitle={twoTone(page.automations.subtitle)}>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.automations.items.map((a, i) => (
              <li key={a.title}>
                <BlurFade inView delay={0.06 * i} className="h-full">
                  <div className="lg h-full rounded-2xl p-6">
                    <GIcon icon={a.icon} className="size-7" />
                    <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                    <p className="mt-2 leading-7 text-neutral-600">{a.text}</p>
                  </div>
                </BlurFade>
              </li>
            ))}
          </ul>
        </Section>

        {/* Exemple de déroulé */}
        <Section title="Exemple de déroulé" subtitle={twoTone(page.example.subtitle)}>
          <ol className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {page.example.steps.map((s, i) => (
              <li key={s.title}>
                <BlurFade inView delay={0.1 * i} className="border-t border-neutral-300 pt-4">
                  <p className="text-brand w-fit text-lg font-bold tabular-nums">0{i + 1}</p>
                  <p className="mt-1 font-semibold">{s.title}</p>
                  <p className="mt-1 leading-7 text-neutral-600">{s.text}</p>
                </BlurFade>
              </li>
            ))}
          </ol>
          <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-neutral-600">
            <GIcon icon={ShieldCheck} className="size-5" />
            Par défaut, chaque message attend votre validation avant de partir.
          </p>
        </Section>

        {/* Outils et prix */}
        <Section>
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <BlurFade inView className="h-full">
              <div className="lg h-full rounded-3xl p-7 md:p-9">
                <Eyebrow>Vos outils</Eyebrow>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">Pas besoin d’en changer</h2>
                <p className="mt-3 max-w-xl leading-7 text-neutral-600">
                  Nous partons de ce que vous utilisez déjà. Si un outil dispose d’une API ou permet des exports, il
                  peut en général être connecté.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {page.tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-neutral-200 bg-white/70 px-3.5 py-1.5 text-sm text-neutral-700"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </BlurFade>
            <BlurFade inView delay={0.1} className="h-full">
              <div className="lg ring-brand flex h-full flex-col rounded-3xl p-7 md:p-9">
                <Eyebrow>Prix</Eyebrow>
                <p className="mt-4 text-sm text-neutral-500">à partir de</p>
                <p className="text-4xl font-semibold tracking-tight md:text-5xl">
                  {founding && page.price.founding ? page.price.founding : page.price.amount}
                </p>
                {founding && page.price.founding && (
                  <p className="mt-1 text-sm text-neutral-500">
                    au lieu de <s>{page.price.amount}</s> · prix fondateur, {siteConfig.offer.foundingSpots} places
                  </p>
                )}
                <ul className="mt-4 space-y-1.5 text-neutral-600">
                  {page.price.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <Link
                  href="/#tarifs"
                  className="group mt-auto inline-flex items-center gap-1.5 pt-6 font-medium text-neutral-950"
                >
                  Voir tous les tarifs
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </BlurFade>
          </div>
        </Section>

        {/* Questions */}
        <Section title="FAQ" subtitle={["Vos questions,", <G key="g">nos réponses</G>]}>
          <div className="mx-auto my-8 md:max-w-[800px]">
            <Accordion type="single" collapsible className="flex w-full flex-col space-y-2">
              {page.faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question} className="lg w-full overflow-hidden rounded-2xl">
                  <AccordionTrigger className="px-5 py-5 text-left text-base font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-5 pb-5 text-[15px] leading-7 text-neutral-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>

        {/* Autres pages */}
        <section aria-labelledby="autres-titre">
          <div className="container mx-auto max-w-7xl px-5 pb-16 text-center">
            <h2 id="autres-titre" className="text-sm font-semibold text-neutral-500">
              Voir aussi
            </h2>
            <ul className="mt-5 flex flex-wrap justify-center gap-2">
              {others.map((o) => (
                <li key={o.path}>
                  <Link
                    href={o.path}
                    className="lg lg-sm chip-brand group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium"
                  >
                    {o.short}
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-neutral-600">Nous travaillons aussi avec le commerce en ligne et les écoles privées.</p>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
