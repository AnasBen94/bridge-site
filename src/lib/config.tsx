// Contenu du site Bridge : un seul endroit pour les textes, liens et prix.

export const BLUR_FADE_DELAY = 0.15;

export const AUDIT_URL = "https://meetings-eu1.hubspot.com/anas-ben-abdallah";

export const siteConfig = {
  name: "Bridge",
  title: "Bridge · Agence d’automatisation IA pour TPE, PME et indépendants",
  description:
    "Bridge installe des agents IA qui répondent à vos clients, prospectent et préparent vos devis, directement dans vos outils. Audit offert, prix fixé d’avance, garantie après mise en service.",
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

  header: [
    {
      trigger: "Services",
      content: {
        main: {
          title: "Des automatisations taillées pour vous",
          description:
            "Nous commençons par ce qui vous prend le plus de temps. Le reste suit quand vous êtes prêt.",
          href: "/#services",
        },
        items: [
          {
            href: "/#services",
            title: "Demandes → CRM",
            description: "Chaque demande du site devient une fiche client.",
          },
          {
            href: "/#services",
            title: "Devis préparés",
            description: "L’IA rédige le devis à partir de vos tarifs.",
          },
          {
            href: "/#services",
            title: "Assistant clients",
            description: "Il répond sur votre site, par e-mail ou sur WhatsApp.",
          },
        ],
      },
    },
    {
      trigger: "Métiers",
      content: {
        items: [
          {
            href: "/#metiers",
            title: "Agences immobilières",
            description: "Demandes de visite, acquéreurs, propriétaires.",
          },
          {
            href: "/#metiers",
            title: "Auto-écoles",
            description: "Inscriptions, leçons reprogrammées, pièces.",
          },
          {
            href: "/#metiers",
            title: "Artisans et BTP",
            description: "Devis, relances, factures de fin de chantier.",
          },
          {
            href: "/#metiers",
            title: "Cabinets",
            description: "Comptables et avocats : pièces, e-mails, échéances.",
          },
        ],
      },
    },
    { href: "/#agent", label: "Agent commercial" },
    { href: "/#tarifs", label: "Tarifs" },
    { href: "/#faq", label: "FAQ" },
  ],

  // Prix hors taxes, « à partir de ».
  pricing: [
    {
      name: "Audit",
      price: "Offert",
      prefix: "",
      period: "",
      note: "sans engagement",
      description:
        "Nous repérons ensemble ce qui vaut la peine d’être automatisé. Vous gardez le plan d’action.",
      features: [
        "Vos tâches passées en revue",
        "Les priorités à automatiser",
        "Un plan d’action que vous gardez",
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
        "Une automatisation dans vos outils, testée avec vous avant la mise en service.",
      features: [
        "Prix écrit dans le devis",
        "Testée avec vous avant la mise en service",
        "Garantie après la mise en service",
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
        "Il répond à vos clients et agit dans votre messagerie et votre CRM.",
      features: [
        "Sur votre site, par e-mail ou sur WhatsApp",
        "Il suit vos règles",
        "Les questions courantes traitées, même le soir",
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
      question: "Faut-il changer d’outils ?",
      answer:
        "Non. Nous partons de ce que vous utilisez déjà : messagerie, agenda, CRM, logiciel de devis ou de facturation, tableurs. Si un outil dispose d’une API ou permet des exports, il peut en général être connecté.",
    },
    {
      question: "Faut-il des compétences techniques ?",
      answer:
        "Aucune. Nous construisons, testons et mettons en service. À la livraison, nous vous montrons comment tout fonctionne.",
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
      question: "Combien de temps prend un projet ?",
      answer:
        "Pour un premier projet type, comptez deux à trois semaines entre l’audit et la mise en service. Le délai exact est confirmé après l’audit.",
    },
    {
      question: "Que se passe-t-il en cas de panne ?",
      answer:
        "Pendant la garantie qui suit la mise en service, nous corrigeons sans frais. Ensuite, le suivi mensuel prend le relais si vous l’avez choisi.",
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
        { href: "/#agent", text: "Agent commercial IA" },
        { href: "/#tarifs", text: "Tarifs" },
      ],
    },
    {
      title: "Métiers",
      links: [
        { href: "/#metiers", text: "Agences immobilières" },
        { href: "/#metiers", text: "Auto-écoles" },
        { href: "/#metiers", text: "Artisans et BTP" },
        { href: "/#metiers", text: "Cabinets" },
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
