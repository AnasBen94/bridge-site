// Contenu du site Bridge : un seul endroit pour les textes, liens et prix.

import { PAGES } from "@/lib/nav";

export const BLUR_FADE_DELAY = 0.15;

export const AUDIT_URL = "https://meetings-eu1.hubspot.com/anas-ben-abdallah";

/* Places restantes au tarif fondateur : à baisser à chaque client fondateur (0 = offre masquée). */
const FOUNDING_SPOTS: number = 5;

export const siteConfig = {
  name: "Bridge",
  title: "Bridge · Agence d’automatisation IA pour TPE, PME et indépendants",
  description:
    "Votre première automatisation IA en service en 14 jours, dans vos outils. Satisfait ou remboursé. Audit offert, et −30 % pour nos 5 clients fondateurs.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://bridge-agency.eu",
  keywords: [
    "agence automatisation IA",
    "agent IA",
    "chatbot",
    "automatisation TPE PME",
    "agent commercial IA",
    "intégration CRM",
    "Villejuif",
    "Île-de-France",
  ],
  links: {
    audit: AUDIT_URL,
    email: "contact@bridge-agency.eu",
    phone: "01 87 66 79 13",
    phoneHref: "tel:+33187667913",
    linkedin: "https://www.linkedin.com/company/agence-bridge/",
  },
  legal: {
    company: "Bridge SASU",
    rcs: "RCS Créteil 107 183 667",
  },

  // Offre (méthode Hormozi) : garantie, délai et rareté réels, à tenir.
  // foundingSpots : places restantes au tarif fondateur, à baisser à chaque client fondateur.
  offer: {
    foundingSpots: FOUNDING_SPOTS,
    foundingDiscount: 30,
    delayDays: 14,
  },

  // Prix hors taxes, « à partir de ». foundingPrice : prix fondateur (−30 % sur la mise en place).
  pricing: [
    {
      name: "Audit",
      price: "Offert",
      prefix: "",
      period: "",
      note: "sans engagement",
      foundingPrice: "",
      description:
        "Nous repérons ce qui vous fait perdre le plus de temps et ce que l’IA peut prendre en charge.",
      features: [
        "Vos tâches passées en revue",
        "Ce qui rapporte le plus à automatiser",
        "Un plan d’action à garder, même sans suite",
      ],
      buttonText: "Réserver",
      href: AUDIT_URL,
      external: true,
      isPopular: false,
    },
    {
      name: "Projet sur mesure",
      price: "1 500 €",
      foundingPrice: "1 050 €",
      prefix: "à partir de",
      period: "HT",
      note: "",
      description:
        "Votre première automatisation en service en 14 jours, dans les outils que vous utilisez déjà.",
      features: [
        "Prix écrit dans le devis",
        "En service en 14 jours",
        "Testée avec vous avant la mise en service",
        "Satisfait ou remboursé",
      ],
      buttonText: "En parler",
      href: "/#contact",
      external: false,
      isPopular: false,
    },
    {
      name: "Assistant IA",
      price: "2 500 €",
      foundingPrice: "1 750 €",
      prefix: "à partir de",
      period: "HT",
      note: "",
      description:
        "Il répond à vos clients tout de suite, même le soir, et agit dans votre messagerie et votre CRM.",
      features: [
        "Sur votre site, par e-mail ou sur WhatsApp",
        "Il suit vos règles et vous passe la main",
        "Satisfait ou remboursé",
      ],
      buttonText: "Réserver mon audit",
      href: AUDIT_URL,
      external: true,
      isPopular: true,
    },
    {
      name: "Suivi mensuel",
      price: "190 €",
      foundingPrice: "",
      prefix: "à partir de",
      period: "HT / mois",
      note: "",
      description: "Surveillance, corrections et petits ajustements.",
      features: ["Surveillance", "Corrections", "Petits ajustements"],
      buttonText: "En parler",
      href: "/#contact",
      external: false,
      isPopular: false,
    },
  ],

  faqs: [
    {
      question: "Et si ça ne marche pas ?",
      answer:
        "Vous êtes remboursé. Si l’automatisation ne fait pas ce qui est écrit dans le devis, nous vous remboursons la mise en place. Les conditions sont précisées dans le devis.",
    },
    {
      question: "Combien ça coûte ?",
      answer:
        `Un projet sur mesure démarre à 1 500 € HT et un assistant IA à 2 500 € HT${FOUNDING_SPOTS > 0 ? ", avec −30 % sur la mise en place pour nos 5 clients fondateurs" : ""}. Le prix exact est écrit dans le devis, après l’audit offert, et il ne change pas sans votre accord.`,
    },
    {
      question: "En combien de temps est-ce en place ?",
      answer:
        "Votre première automatisation est en service 14 jours après la validation du devis. Pour un projet plus large, la suite est planifiée avec vous et les délais sont écrits dans le devis.",
    },
    {
      question: "Faut-il changer d’outils ?",
      answer:
        "Non. Nous partons de ce que vous utilisez déjà : messagerie, agenda, CRM, logiciel de devis ou de facturation, tableurs. Si un outil dispose d’une API ou permet des exports, il peut en général être connecté.",
    },
    {
      question: "Faut-il des compétences techniques ?",
      answer:
        "Aucune. Nous construisons, testons et mettons en service. Vous n’avez rien à apprendre : à la livraison, nous vous montrons comment tout fonctionne.",
    },
    {
      question: "Qu’est-ce que l’offre clients fondateurs ?",
      answer:
        "Nos 5 premiers clients bénéficient de −30 % sur la mise en place. En échange, nous leur demandons un témoignage une fois l’automatisation en service. L’offre s’arrête quand les 5 places sont prises.",
    },
    {
      question: "L’agent envoie-t-il des messages sans mon accord ?",
      answer:
        "Seulement si vous le décidez. Par défaut, chaque message attend votre validation. Vous pouvez ensuite autoriser l’envoi automatique, tâche par tâche.",
    },
    {
      question: "Qui a accès à mes comptes et à mes données ?",
      answer:
        "Nous n’accédons qu’à ce dont le projet a besoin, par des accès dédiés que vous contrôlez et pouvez retirer à tout moment. Chaque accès est documenté.",
    },
    {
      question: "Que se passe-t-il en cas de panne ?",
      answer:
        "Le suivi mensuel prend le relais si vous l’avez choisi : surveillance, corrections et petits ajustements. Sinon, nous intervenons sur devis.",
    },
  ],

  contactNeeds: [
    "Répondre plus vite à mes clients",
    "Automatiser des tâches administratives",
    "Trouver de nouveaux clients avec l’agent commercial IA",
    "Organiser ou connecter mon CRM",
    "Je ne sais pas encore par où commencer",
  ],

  footer: [
    {
      title: "Services",
      links: [
        { href: "/#services", text: "Automatisations" },
        { href: "/#services", text: "Assistant IA" },
        { href: PAGES.agent, text: "Agent commercial IA" },
        { href: "/#tarifs", text: "Tarifs" },
      ],
    },
    {
      title: "Métiers",
      links: [
        { href: PAGES.immobilier, text: "Agences immobilières" },
        { href: PAGES.artisans, text: "Artisans et BTP" },
        { href: PAGES.autoEcole, text: "Auto-écoles" },
        { href: PAGES.comptable, text: "Cabinets comptables" },
      ],
    },
    {
      title: "Bridge",
      links: [
        { href: "/#engagements", text: "Nos engagements" },
        { href: "/#faq", text: "FAQ" },
        { href: "/#contact", text: "Contact" },
        { href: "/mentions-legales", text: "Mentions légales" },
      ],
    },
  ],
};

export type SiteConfig = typeof siteConfig;
