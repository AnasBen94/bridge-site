// Contenu du site Bridge : un seul endroit pour les textes, liens et prix.

import { PAGES } from "@/lib/nav";

export const BLUR_FADE_DELAY = 0.15;

export const AUDIT_URL = "https://meetings-eu1.hubspot.com/anas-ben-abdallah";

export const siteConfig = {
  name: "Bridge",
  siteName: "Bridge Agency",
  title: "Bridge Agency · Agence d’automatisation IA",
  description:
    "Votre première automatisation IA en service sous 7 jours ouvrés, dans vos outils. Satisfait ou remboursé. Audit offert, sans engagement.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://bridge-agency.eu",
  keywords: [
    "Bridge Agency",
    "Bridge Agency IA",
    "Bridge agence IA",
    "agence automatisation IA",
    "agent IA",
    "chatbot",
    "automatisation des entreprises",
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

  // Offre (méthode Hormozi) : garantie et délai réels, à tenir.
  offer: {
    delayDays: 7, // jours ouvrés
  },

  // Prix hors taxes, « à partir de ».
  pricing: [
    {
      name: "Audit",
      price: "Offert",
      prefix: "",
      period: "",
      note: "sans engagement",
      description:
        "Nous identifions ce que l’IA peut reprendre de votre quotidien.",
      features: [
        "Vos tâches passées en revue",
        "Les priorités les plus rentables",
        "Un plan d’action à conserver, quoi qu’il arrive",
      ],
      buttonText: "Réserver",
      href: AUDIT_URL,
      external: true,
      isPopular: false,
    },
    {
      name: "Projet sur mesure",
      price: "1 500 €",
      prefix: "à partir de",
      period: "HT",
      note: "",
      description:
        "Une première automatisation en service sous 7 jours ouvrés, dans vos outils.",
      features: [
        "Prix inscrit au devis",
        "En service sous 7 jours ouvrés",
        "Testée avec vous avant le lancement",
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
      prefix: "à partir de",
      period: "HT",
      note: "",
      description:
        "Il répond à vos clients à toute heure et agit dans votre messagerie comme dans votre CRM.",
      features: [
        "Sur votre site, par e-mail ou sur WhatsApp",
        "Fidèle à vos consignes, il vous passe la main",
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
      question: "Et si cela ne fonctionne pas ?",
      answer:
        "Vous êtes remboursé : si l’automatisation ne fait pas ce que prévoit le devis, la mise en place vous est remboursée, selon les conditions qui y figurent.",
    },
    {
      question: "Quels sont vos tarifs ?",
      answer:
        `Comptez à partir de 1 500 € HT pour un projet sur mesure et 2 500 € HT pour un assistant IA. Le prix exact, fixé au devis après l’audit offert, ne change pas sans votre accord.`,
    },
    {
      question: "Quels sont les délais ?",
      answer:
        "Votre première automatisation est mise en service sous 7 jours ouvrés après la validation du devis. Pour un projet plus vaste, le calendrier est fixé avec vous, dans le devis.",
    },
    {
      question: "Faut-il changer d’outils ?",
      answer:
        "Non. Nous partons de l’existant : messagerie, agenda, CRM, logiciels de devis ou de facturation, tableurs. Tout outil doté d’une API ou d’exports peut, en général, être connecté.",
    },
    {
      question: "Faut-il des compétences techniques ?",
      answer:
        "Aucune. Nous concevons, testons et mettons en service ; à la livraison, nous vous montrons simplement comment tout fonctionne.",
    },
    {
      question: "L’agent envoie-t-il des messages sans mon accord ?",
      answer:
        "Jamais par défaut : chaque message attend votre validation. Vous pouvez ensuite autoriser l’envoi automatique, tâche par tâche.",
    },
    {
      question: "Qui a accès à mes comptes et à mes données ?",
      answer:
        "Nous n’accédons qu’au strict nécessaire, par des accès dédiés, documentés et révocables à tout moment.",
    },
    {
      question: "Que se passe-t-il en cas de panne ?",
      answer:
        "Si vous avez choisi le suivi mensuel, il prend le relais : surveillance, corrections, ajustements. À défaut, nous intervenons sur devis.",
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
