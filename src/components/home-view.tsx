import Agent from "@/components/sections/agent";
import Commitments from "@/components/sections/commitments";
import Contact from "@/components/sections/contact";
import CTA from "@/components/sections/cta";
import FAQ from "@/components/sections/faq";
import Metiers from "@/components/sections/features";
import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import HowItWorks from "@/components/sections/how-it-works";
import Pricing from "@/components/sections/pricing";
import Problem from "@/components/sections/problem";
import Services from "@/components/sections/solution";
import Tools from "@/components/sections/tools";
import type { Lang } from "@/lib/i18n";

/* Page d’accueil, dans la langue demandée. Les sections client lisent la langue du LangProvider. */
export default function HomeView({ lang = "fr" }: { lang?: Lang }) {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Tools lang={lang} />
        <Problem />
        <HowItWorks lang={lang} />
        <Services />
        <Metiers lang={lang} />
        <Agent lang={lang} />
        <Pricing />
        <Commitments lang={lang} />
        <FAQ lang={lang} />
        <Contact />
        <CTA />
      </main>
      <Footer lang={lang} />
    </>
  );
}
