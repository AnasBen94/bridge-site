import type { Lang } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { OpenMiloButton } from "@/components/milo";
import Section, { G } from "@/components/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/lib/config";

export default function FAQ({ lang = "fr" }: { lang?: Lang }) {
  const { t } = getI18n(lang);
  const faqs = siteConfig.faqs.map((f) => ({ question: t(f.question), answer: t(f.answer) }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <Section id="faq" title="FAQ" subtitle={[t("Vos questions,"), <G key="g">{t("nos réponses")}</G>]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto my-12 md:max-w-[800px]">
        <Accordion
          type="single"
          collapsible
          className="flex w-full flex-col items-center justify-center space-y-2"
        >
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.question}
              value={faq.question}
              className="lg w-full overflow-hidden rounded-2xl"
            >
              <AccordionTrigger className="px-5 py-5 text-base font-medium hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-5 pb-5 text-[15px] leading-7 text-neutral-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <p className="text-center text-[15px] tracking-tight text-neutral-700">
        {lang === "en" ? (
          <>
            Another question? Ask <OpenMiloButton>Milo</OpenMiloButton>, the site’s assistant, or email us at{" "}
          </>
        ) : (
          <>
            Une autre question&nbsp;? Posez-la à <OpenMiloButton>Milo</OpenMiloButton>, l’assistant du site, ou
            écrivez-nous à{" "}
          </>
        )}
        <a href={`mailto:${siteConfig.links.email}`} className="font-medium underline underline-offset-4">
          {siteConfig.links.email}
        </a>
        .
      </p>
    </Section>
  );
}
