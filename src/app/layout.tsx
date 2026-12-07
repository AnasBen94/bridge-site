import SiteBackground from "@/components/site-background";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";

import { BrandDefs } from "@/components/brand";
import Milo from "@/components/milo";
import MotionProvider from "@/components/motion-provider";
import { siteConfig } from "@/lib/config";
import { constructMetadata } from "@/lib/utils";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = constructMetadata({});

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Nom du site dans les résultats Google : « Bridge Agency » (données WebSite de la page d’accueil).
const website = {
  "@type": "WebSite",
  "@id": "https://bridge-agency.eu/#website",
  name: "Bridge Agency",
  alternateName: ["Bridge Agency IA", "Bridge", "Bridge agence IA", "bridge-agency.eu"],
  url: "https://bridge-agency.eu/",
  inLanguage: "fr-FR",
  publisher: { "@id": "https://bridge-agency.eu/#organization" },
};

const organization = {
  "@type": "ProfessionalService",
  "@id": "https://bridge-agency.eu/#organization",
  name: "Bridge Agency",
  alternateName: ["Bridge Agency IA", "Bridge", "Agence Bridge"],
  legalName: "Bridge SASU",
  logo: "https://bridge-agency.eu/assets/img/icon-w-512.png",
  description:
    "Bridge Agency, agence d'automatisation IA. Automatisation de processus, agents IA et chatbots, agent commercial IA (prospection, devis, factures, comptes rendus), intégration CRM et reporting automatisé.",
  url: "https://bridge-agency.eu",
  image: "https://bridge-agency.eu/opengraph-image",
  email: siteConfig.links.email,
  telephone: "+33187667913",
  vatID: "FR87107183667",
  founder: { "@type": "Person", name: "Anas Benabdallah" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "52 rue Jean-Baptiste Baudin",
    postalCode: "94800",
    addressLocality: "Villejuif",
    addressRegion: "Île-de-France",
    addressCountry: "FR",
  },
  areaServed: ["Paris", "Île-de-France", "France"],
  sameAs: ["https://www.linkedin.com/company/agence-bridge"],
  knowsAbout: [
    "Automatisation de processus",
    "Agents IA",
    "Chatbots",
    "Prospection B2B automatisée",
    "Devis et factures automatiques",
    "Intégration CRM",
    "Reporting automatisé",
    "Make",
    "n8n",
    "Zapier",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen w-full overflow-x-clip font-sans antialiased">
        <SiteBackground />
        <BrandDefs />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:shadow"
        >
          Aller au contenu
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [website, organization] }),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
        <Milo />
      </body>
    </html>
  );
}
