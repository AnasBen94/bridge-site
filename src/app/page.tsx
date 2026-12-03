import Agent from "@/components/sections/agent";
import Commitments from "@/components/sections/commitments";
import Contact from "@/components/sections/contact";
import CTA from "@/components/sections/cta";
import Daily from "@/components/sections/daily";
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

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Tools />
        <Problem />
        <HowItWorks />
        <Services />
        <Metiers />
        <Agent />
        <Daily />
        <Pricing />
        <Commitments />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
