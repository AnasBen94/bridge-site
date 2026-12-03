// Navigation du site : une seule source pour le menu (ordinateur et mobile) et le pied de page.

import type { LucideIcon } from "lucide-react";
import {
  BadgeEuro,
  Bot,
  Car,
  HardHat,
  House,
  Mail,
  MessageCircleQuestion,
  Scale,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

export const PAGES = {
  immobilier: "/automatisation-ia-immobilier",
  artisans: "/automatisation-ia-artisans",
  autoEcole: "/automatisation-ia-auto-ecole",
  comptable: "/automatisation-ia-cabinet-comptable",
  agent: "/agent-commercial-ia",
} as const;

export type NavItem = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const NAV: NavGroup[] = [
  {
    label: "Services",
    items: [
      {
        href: "/#services",
        title: "Automatisations",
        description: "Vos tâches répétitives, faites toutes seules.",
        icon: Workflow,
      },
      {
        href: "/#services",
        title: "Assistant IA",
        description: "Il répond sur votre site, par e-mail ou sur WhatsApp.",
        icon: Bot,
      },
      {
        href: PAGES.agent,
        title: "Agent commercial IA",
        description: "Prospection, comptes rendus, devis et factures.",
        icon: Sparkles,
      },
      {
        href: "/#tarifs",
        title: "Tarifs",
        description: "Des prix de départ, puis un prix écrit dans le devis.",
        icon: BadgeEuro,
      },
    ],
  },
  {
    label: "Métiers",
    items: [
      {
        href: PAGES.immobilier,
        title: "Agences immobilières",
        description: "Demandes de visite, acquéreurs, propriétaires.",
        icon: House,
      },
      {
        href: PAGES.artisans,
        title: "Artisans et BTP",
        description: "Devis, relances, factures de fin de chantier.",
        icon: HardHat,
      },
      {
        href: PAGES.autoEcole,
        title: "Auto-écoles",
        description: "Inscriptions, leçons reprogrammées, pièces.",
        icon: Car,
      },
      {
        href: PAGES.comptable,
        title: "Cabinets comptables",
        description: "Pièces réclamées, e-mails classés, échéances.",
        icon: Scale,
      },
    ],
  },
  {
    label: "Bridge",
    items: [
      {
        href: "/#engagements",
        title: "Nos engagements",
        description: "Ce que nous vous garantissons, par écrit.",
        icon: ShieldCheck,
      },
      {
        href: "/#faq",
        title: "FAQ",
        description: "Les réponses aux questions qu’on nous pose.",
        icon: MessageCircleQuestion,
      },
      {
        href: "/#contact",
        title: "Contact",
        description: "Écrivez-nous ou appelez-nous.",
        icon: Mail,
      },
    ],
  },
];

export const METIER_LINKS = NAV[1].items;
