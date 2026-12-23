import { Eyebrow } from "@/components/section";
import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import type { Lang } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { LEGAL_HTML, LEGAL_UPDATED } from "@/lib/legal";
import { LEGAL_HTML_EN, LEGAL_UPDATED_EN } from "@/lib/legal-en";

export default function LegalView({ lang = "fr" }: { lang?: Lang }) {
  const { t } = getI18n(lang);
  const en = lang === "en";
  return (
    <>
      <Header />
      <main id="contenu" className="container mx-auto max-w-3xl px-5 py-16 md:py-24">
        <Eyebrow>Bridge</Eyebrow>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{t("Mentions légales")}</h1>
        <p className="mt-3 text-neutral-500">{en ? <>Last updated: {LEGAL_UPDATED_EN}</> : <>Dernière mise à jour&nbsp;: {LEGAL_UPDATED}</>}</p>
        <div
          className="mt-10 space-y-10 text-[15px] leading-7 text-neutral-700 [&_a]:font-medium [&_a]:text-neutral-900 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-neutral-900 [&_p+p]:mt-3 [&_strong]:font-semibold [&_strong]:text-neutral-900"
          dangerouslySetInnerHTML={{ __html: en ? LEGAL_HTML_EN : LEGAL_HTML }}
        />
      </main>
      <Footer lang={lang} />
    </>
  );
}
