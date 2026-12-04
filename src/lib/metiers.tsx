// Pages dédiées (référencement) : quatre métiers et l’agent commercial IA.
// Les exemples sont des déroulés types, pas des cas clients.

import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bell,
  CalendarCheck,
  CalendarClock,
  ClipboardCheck,
  FileCheck,
  FileText,
  Inbox,
  LayoutGrid,
  MessageCircle,
  ReceiptEuro,
  Search,
  Send,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import { PAGES } from "@/lib/nav";

const nb = " ";

export type DetailPage = {
  path: string;
  /** Libellé court (fil d’Ariane, liens « autres métiers »). */
  short: string;
  group: "Métiers" | "Services";
  meta: { title: string; description: string; keywords: string[] };
  serviceType: string;
  minPrice: number;
  eyebrow: string;
  h1: string[];
  lead: string;
  visual: { kind: "trade"; title: string; rows: { name: string; detail: string }[] } | { kind: "agent" };
  pains: { subtitle: string[]; items: { title: string; text: string }[] };
  automations: { subtitle: string[]; items: { icon: LucideIcon; title: string; text: string }[] };
  example: { subtitle: string[]; steps: { title: string; text: string }[] };
  tools: string[];
  /** founding : prix fondateur, affiché tant qu’il reste des places. */
  price: { amount: string; founding?: string; lines: string[] };
  faqs: { question: string; answer: string }[];
};

const founding = siteConfig.offer.foundingSpots > 0;
const pct = `−${siteConfig.offer.foundingDiscount}${nb}%`;

const projectPrice = {
  amount: `1${nb}500${nb}€ HT`,
  founding: `1${nb}050${nb}€ HT`,
  lines: [
    `Projet sur mesure, en service en 14${nb}jours. Assistant IA à partir de 2${nb}500${nb}€ HT.`,
    `Satisfait ou remboursé. Suivi mensuel en option, à partir de 190${nb}€ HT par mois.`,
  ],
};

const priceAnswer =
  `Un projet sur mesure démarre à 1${nb}500${nb}€ HT et un assistant IA à 2${nb}500${nb}€ HT` +
  (founding ? `, avec ${pct} sur la mise en place pour nos 5 clients fondateurs` : "") +
  `. Le prix exact est écrit dans le devis, après l’audit offert. Si l’automatisation ne fait pas ce qui est promis, la mise en place vous est remboursée.`;

export const DETAIL_PAGES: Record<keyof typeof PAGES, DetailPage> = {
  immobilier: {
    path: PAGES.immobilier,
    short: "Agences immobilières",
    group: "Métiers",
    meta: {
      title: "Automatisation IA pour agences immobilières · Bridge",
      description:
        "Demandes de visite traitées, acquéreurs qualifiés, propriétaires tenus informés : Bridge automatise le suivi de votre agence immobilière, dans vos outils. Audit offert.",
      keywords: [
        "automatisation agence immobilière",
        "IA immobilier",
        "chatbot agence immobilière",
        "qualification acquéreurs",
        "CRM immobilier",
        "agent IA immobilier",
      ],
    },
    serviceType: "Automatisation IA pour agences immobilières",
    minPrice: 1500,
    eyebrow: "Agences immobilières",
    h1: ["L’automatisation IA", "pour les agences immobilières"],
    lead: "Les demandes arrivent par les portails, le site et le téléphone, souvent le soir et le week-end. Nous mettons en place des automatisations qui répondent, qualifient et relancent pour vous, dans les outils que vous utilisez déjà.",
    visual: {
      kind: "trade",
      title: "Agence immobilière",
      rows: [
        { name: "Demandes de visite traitées", detail: "Demande reçue, créneaux proposés, visite confirmée" },
        { name: "Acquéreurs qualifiés", detail: "Budget, secteur et délai notés sur la fiche" },
        { name: "Propriétaires informés", detail: "Un point régulier envoyé sur leur bien" },
        { name: "Acquéreurs prévenus", detail: "Un nouveau bien correspond à leur recherche" },
      ],
    },
    pains: {
      subtitle: ["Ce qui vous fait", "perdre des ventes"],
      items: [
        {
          title: "Des demandes qui attendent",
          text: "Une demande reçue le samedi soir est souvent traitée le lundi. Entre-temps, l’acquéreur a visité ailleurs.",
        },
        {
          title: "Des visites mal ciblées",
          text: "Sans budget, secteur ni délai notés, vous faites visiter des biens qui ne correspondent pas.",
        },
        {
          title: "Des propriétaires sans nouvelles",
          text: "Un vendeur qui n’entend plus parler de son bien finit par appeler, ou par aller voir une autre agence.",
        },
      ],
    },
    automations: {
      subtitle: ["Ce que nous automatisons", "dans votre agence"],
      items: [
        {
          icon: Inbox,
          title: "Demandes centralisées",
          text: "Portails, site, e-mails : chaque demande arrive au même endroit, avec la fiche de l’acquéreur déjà créée.",
        },
        {
          icon: MessageCircle,
          title: "Réponse immédiate",
          text: "L’assistant répond tout de suite, même le soir, et propose vos créneaux de visite.",
        },
        {
          icon: UserCheck,
          title: "Acquéreurs qualifiés",
          text: "Budget, secteur, financement et délai sont notés sur la fiche avant la visite.",
        },
        {
          icon: CalendarCheck,
          title: "Visites confirmées",
          text: "Le créneau est réservé dans l’agenda du négociateur, la confirmation envoyée, le rappel programmé.",
        },
        {
          icon: FileText,
          title: "Points aux propriétaires",
          text: "Visites faites, retours des acquéreurs, prochaines étapes : un point régulier, sans le rédiger à la main.",
        },
        {
          icon: Bell,
          title: "Acquéreurs prévenus",
          text: "Quand un nouveau bien correspond à leur recherche, ils reçoivent un message.",
        },
      ],
    },
    example: {
      subtitle: ["Une demande à 21 h,", "une visite le lendemain"],
      steps: [
        { title: "La demande arrive", text: "Un acquéreur écrit depuis un portail, un soir, pour un T3." },
        { title: "L’assistant répond", text: "Il pose les bonnes questions : budget, financement, date d’emménagement." },
        { title: "La visite est calée", text: "Il propose vos créneaux libres. Le rendez-vous s’ajoute à l’agenda du négociateur." },
        { title: "Vous prenez le relais", text: "La fiche est complète dans votre CRM. Il ne reste qu’à faire visiter." },
      ],
    },
    tools: ["Portails d’annonces", "Logiciel de transaction", "Site de l’agence", "Messagerie", "Agenda", "WhatsApp", "CRM"],
    price: projectPrice,
    faqs: [
      {
        question: "Peut-on récupérer les demandes des portails d’annonces ?",
        answer:
          "Dans la plupart des cas, oui. Les demandes arrivent par e-mail ou par l’outil du portail, et nous les rangeons dans votre CRM ou votre logiciel de transaction. Nous le vérifions pendant l’audit.",
      },
      {
        question: "L’assistant répond-il à la place des négociateurs ?",
        answer:
          "Il répond aux questions courantes et propose des créneaux, avec vos règles. Dès qu’une demande sort de ce cadre, il la transmet au négociateur concerné.",
      },
      {
        question: "Faut-il changer de logiciel de transaction ?",
        answer:
          "Non. Nous partons de vos outils actuels. Si votre logiciel dispose d’une API ou permet des exports, il peut en général être connecté.",
      },
      { question: "Combien ça coûte pour une agence ?", answer: priceAnswer },
    ],
  },

  artisans: {
    path: PAGES.artisans,
    short: "Artisans et BTP",
    group: "Métiers",
    meta: {
      title: "Automatisation IA pour artisans et entreprises du BTP · Bridge",
      description:
        "Devis préparés à partir de vos tarifs, relances des devis sans réponse, factures de fin de chantier : Bridge automatise l’administratif des artisans. Audit offert.",
      keywords: [
        "automatisation artisan",
        "IA BTP",
        "devis automatique artisan",
        "relance devis",
        "facturation chantier",
        "logiciel devis IA",
      ],
    },
    serviceType: "Automatisation IA pour artisans et entreprises du BTP",
    minPrice: 1500,
    eyebrow: "Artisans et BTP",
    h1: ["L’automatisation IA", "pour les artisans et le BTP"],
    lead: "Vous passez vos journées sur les chantiers et vos soirées sur les devis. Nous automatisons la partie administrative : demandes, devis, relances et factures, à partir de vos tarifs et de vos modèles.",
    visual: {
      kind: "trade",
      title: "Artisan",
      rows: [
        { name: "Demandes rangées", detail: "Fiche client créée avec les photos du chantier" },
        { name: "Devis préparés", detail: "À partir de la demande et de vos tarifs" },
        { name: "Devis relancés", detail: "Relance quand le client n’a pas répondu" },
        { name: "Factures de fin de chantier", detail: "Préparées à partir du devis accepté" },
      ],
    },
    pains: {
      subtitle: ["Ce qui vous prend", "vos soirées"],
      items: [
        {
          title: "Les devis du soir",
          text: "Après la journée de chantier, il reste les devis à rédiger. Plus ils tardent, plus le client compare.",
        },
        {
          title: "Des devis sans réponse",
          text: "Personne n’a le temps de relancer. Des chantiers se perdent faute d’un simple rappel.",
        },
        {
          title: "Des appels manqués",
          text: "Sur un toit ou sous un évier, impossible de décrocher. Le client appelle l’entreprise suivante.",
        },
      ],
    },
    automations: {
      subtitle: ["Ce que nous automatisons", "pour votre entreprise"],
      items: [
        {
          icon: Inbox,
          title: "Demandes rangées",
          text: "Site, e-mail ou message : chaque demande devient une fiche client, avec les photos et les détails du chantier.",
        },
        {
          icon: FileText,
          title: "Devis préparés",
          text: "L’IA rédige le devis à partir de la demande et de votre grille de tarifs. Vous relisez, vous validez, il part.",
        },
        {
          icon: Send,
          title: "Relances automatiques",
          text: "Quand un client ne répond pas, il est relancé poliment, à la date que vous avez choisie.",
        },
        {
          icon: CalendarCheck,
          title: "Visites techniques calées",
          text: "Le client choisit un créneau libre. La confirmation et le rappel partent seuls.",
        },
        {
          icon: ReceiptEuro,
          title: "Factures préparées",
          text: "Acompte, situation ou solde : la facture est préparée à partir du devis accepté.",
        },
        {
          icon: MessageCircle,
          title: "Réponses pendant le chantier",
          text: "Un assistant répond aux questions courantes et note les coordonnées quand vous ne pouvez pas décrocher.",
        },
      ],
    },
    example: {
      subtitle: ["Une demande arrive.", "Le devis est prêt."],
      steps: [
        { title: "La demande arrive", text: "Un client décrit une salle de bains à refaire et joint trois photos." },
        { title: "Le devis est prêt", text: "Il est rédigé à partir de vos tarifs et attend votre validation." },
        { title: "Le client est relancé", text: "S’il ne répond pas, une relance part à la date prévue." },
        { title: "La facture suit", text: "Devis accepté, chantier terminé : la facture est préparée à partir du devis." },
      ],
    },
    tools: ["Logiciel de devis et factures", "Site internet", "Messagerie", "Agenda", "WhatsApp", "Tableurs"],
    price: projectPrice,
    faqs: [
      {
        question: "L’IA envoie-t-elle des devis sans mon accord ?",
        answer:
          "Non. Par défaut, chaque devis attend votre validation. Vous pouvez ensuite autoriser certains envois automatiques, comme les relances.",
      },
      {
        question: "Je fais mes devis sur un logiciel. Faut-il en changer ?",
        answer:
          "Non. Nous partons de votre logiciel actuel. S’il dispose d’une API ou permet des exports, il peut en général être connecté. Sinon, nous partons de vos modèles.",
      },
      {
        question: "Est-ce utile quand on travaille seul ?",
        answer:
          "Oui. Quand on est seul, chaque heure passée sur l’administratif est une heure de moins sur les chantiers. Nous commençons par la tâche qui vous en prend le plus.",
      },
      { question: "Combien ça coûte ?", answer: priceAnswer },
    ],
  },

  autoEcole: {
    path: PAGES.autoEcole,
    short: "Auto-écoles",
    group: "Métiers",
    meta: {
      title: "Automatisation IA pour auto-écoles · Bridge",
      description:
        "Inscriptions traitées, leçons annulées reprogrammées, pièces manquantes réclamées : Bridge automatise le secrétariat de votre auto-école. Audit offert.",
      keywords: [
        "automatisation auto-école",
        "IA auto-école",
        "logiciel auto-école automatisation",
        "chatbot auto-école",
        "gestion planning auto-école",
        "inscription auto-école",
      ],
    },
    serviceType: "Automatisation IA pour auto-écoles",
    minPrice: 1500,
    eyebrow: "Auto-écoles",
    h1: ["L’automatisation IA", "pour les auto-écoles"],
    lead: "Entre les leçons, le secrétariat ne s’arrête jamais : inscriptions, dossiers incomplets, annulations de dernière minute. Nous automatisons ces tâches dans vos outils, pour que l’équipe se concentre sur les élèves.",
    visual: {
      kind: "trade",
      title: "Auto-école",
      rows: [
        { name: "Inscriptions traitées", detail: "Dossier créé, pièces demandées, élève prévenu" },
        { name: "Leçons annulées reprogrammées", detail: "Le créneau libéré est proposé à un autre élève" },
        { name: "Pièces manquantes réclamées", detail: "Relance jusqu’à réception du document" },
        { name: "Rappels de leçons", detail: "La veille, avec l’heure et le lieu" },
      ],
    },
    pains: {
      subtitle: ["Ce qui occupe", "votre secrétariat"],
      items: [
        {
          title: "Des dossiers incomplets",
          text: "Il manque toujours une pièce. Les relances se font à la main, élève par élève.",
        },
        {
          title: "Des leçons annulées au dernier moment",
          text: "Le créneau reste vide alors que d’autres élèves attendent une place.",
        },
        {
          title: "Les mêmes questions toute la journée",
          text: "Tarifs, forfaits, code, financement : le téléphone sonne pendant les leçons.",
        },
      ],
    },
    automations: {
      subtitle: ["Ce que nous automatisons", "dans votre auto-école"],
      items: [
        {
          icon: ClipboardCheck,
          title: "Inscriptions traitées",
          text: "Le dossier est créé, la liste des pièces envoyée à l’élève, et vous êtes prévenu quand tout est reçu.",
        },
        {
          icon: FileText,
          title: "Pièces manquantes réclamées",
          text: "L’élève est relancé jusqu’à réception du document, sans que personne n’y pense.",
        },
        {
          icon: CalendarClock,
          title: "Leçons reprogrammées",
          text: "Quand une leçon est annulée, le créneau libéré est proposé aux élèves en attente.",
        },
        {
          icon: Bell,
          title: "Rappels de leçons",
          text: "La veille, chaque élève reçoit un rappel avec l’heure et le lieu de rendez-vous.",
        },
        {
          icon: MessageCircle,
          title: "Questions courantes",
          text: "Tarifs, forfaits, financement : l’assistant répond sur votre site et par message, avec vos informations.",
        },
        {
          icon: BarChart3,
          title: "Suivi des élèves",
          text: "Heures effectuées, examens à venir : un point clair pour l’équipe chaque semaine.",
        },
      ],
    },
    example: {
      subtitle: ["Une leçon annulée,", "un créneau rempli"],
      steps: [
        { title: "Un élève annule", text: "Il prévient la veille qu’il ne pourra pas venir à sa leçon de 14 h." },
        { title: "Le créneau est proposé", text: "Les élèves en attente reçoivent un message avec le créneau libre." },
        { title: "Un élève le prend", text: "Le planning est mis à jour et le moniteur est prévenu." },
        { title: "Le rappel part", text: "La veille, l’élève reçoit l’heure et le lieu de rendez-vous." },
      ],
    },
    tools: ["Logiciel de gestion d’auto-école", "Agenda des moniteurs", "Site internet", "Messagerie", "WhatsApp", "Tableurs"],
    price: projectPrice,
    faqs: [
      {
        question: "Pouvez-vous vous connecter à notre logiciel de planning ?",
        answer:
          "Souvent, oui, s’il dispose d’une API ou permet des exports. Nous le vérifions pendant l’audit. Sinon, nous travaillons à partir de votre agenda et de vos tableurs.",
      },
      {
        question: "Les élèves savent-ils qu’ils parlent à un assistant ?",
        answer:
          "Oui. L’assistant se présente comme tel et passe la main à l’équipe dès qu’une question sort de son cadre.",
      },
      {
        question: "Qui a accès aux données des élèves ?",
        answer:
          "Nous n’accédons qu’à ce dont le projet a besoin, par des accès dédiés que vous contrôlez et pouvez retirer à tout moment. Chaque accès est documenté.",
      },
      { question: "Combien ça coûte ?", answer: priceAnswer },
    ],
  },

  comptable: {
    path: PAGES.comptable,
    short: "Cabinets comptables",
    group: "Métiers",
    meta: {
      title: "Automatisation IA pour cabinets comptables · Bridge",
      description:
        "Pièces manquantes réclamées, e-mails classés par dossier, échéances rappelées : Bridge automatise les tâches répétitives de votre cabinet comptable. Audit offert.",
      keywords: [
        "automatisation cabinet comptable",
        "IA expert-comptable",
        "relance pièces comptables",
        "tri e-mails cabinet",
        "rappel échéances fiscales",
        "automatisation cabinet d’avocats",
      ],
    },
    serviceType: "Automatisation IA pour cabinets comptables",
    minPrice: 1500,
    eyebrow: "Cabinets comptables",
    h1: ["L’automatisation IA", "pour les cabinets comptables"],
    lead: "Une bonne partie de la semaine part dans les relances de pièces, le tri des e-mails et le suivi des échéances. Nous automatisons ces tâches dans vos outils, pour que vos collaborateurs passent plus de temps sur le conseil.",
    visual: {
      kind: "trade",
      title: "Cabinet comptable",
      rows: [
        { name: "Pièces manquantes réclamées", detail: "Liste envoyée au client, relance automatique" },
        { name: "E-mails classés par dossier", detail: "Chaque e-mail rangé dans le bon dossier" },
        { name: "Échéances rappelées", detail: "Un rappel avant chaque date clé" },
        { name: "Point du lundi", detail: "Dossiers en retard et pièces attendues" },
      ],
    },
    pains: {
      subtitle: ["Ce qui ralentit", "vos collaborateurs"],
      items: [
        {
          title: "Des pièces qui n’arrivent pas",
          text: "Relevés, factures, justificatifs : il faut relancer chaque client, souvent plusieurs fois.",
        },
        {
          title: "Des boîtes mail qui débordent",
          text: "Les e-mails des clients arrivent en vrac. Les ranger dans le bon dossier prend du temps à toute l’équipe.",
        },
        {
          title: "Des échéances à surveiller",
          text: "TVA, bilans, déclarations : une date oubliée coûte cher, au client comme au cabinet.",
        },
      ],
    },
    automations: {
      subtitle: ["Ce que nous automatisons", "dans votre cabinet"],
      items: [
        {
          icon: FileText,
          title: "Pièces manquantes réclamées",
          text: "Chaque client reçoit la liste de ce qui manque, puis une relance jusqu’à réception.",
        },
        {
          icon: Inbox,
          title: "E-mails classés par dossier",
          text: "Chaque e-mail est rangé dans le bon dossier client, avec un résumé et ses pièces jointes.",
        },
        {
          icon: CalendarClock,
          title: "Échéances rappelées",
          text: "Un rappel part avant chaque date clé, au client et au collaborateur en charge.",
        },
        {
          icon: MessageCircle,
          title: "Questions courantes",
          text: "Un assistant répond aux demandes simples des clients et transmet le reste au bon collaborateur.",
        },
        {
          icon: UserPlus,
          title: "Nouveaux clients accueillis",
          text: "Lettre de mission, liste des documents, accès : chaque arrivée suit le même parcours.",
        },
        {
          icon: BarChart3,
          title: "Point du lundi",
          text: "Dossiers en retard, pièces attendues, échéances de la semaine : tout est prêt le lundi matin.",
        },
      ],
    },
    example: {
      subtitle: ["Une échéance approche.", "Les pièces arrivent."],
      steps: [
        { title: "La date approche", text: "La déclaration de TVA d’un client est due dans dix jours." },
        { title: "La liste part", text: "Le client reçoit la liste des pièces qu’il reste à envoyer." },
        { title: "Les pièces arrivent", text: "Elles sont rangées dans son dossier et le collaborateur est prévenu." },
        { title: "Le dossier est prêt", text: "Personne n’a relancé à la main, aucune pièce ne s’est perdue dans une boîte mail." },
      ],
    },
    tools: ["Logiciel de production", "Outil de collecte de pièces", "Messagerie", "Gestion documentaire", "Agenda", "Tableurs"],
    price: projectPrice,
    faqs: [
      {
        question: "Pouvez-vous vous connecter à notre logiciel comptable ?",
        answer:
          "Souvent, oui. S’il dispose d’une API ou permet des exports, il peut en général être connecté. Nous le vérifions pendant l’audit.",
      },
      {
        question: "L’IA touche-t-elle à la comptabilité de nos clients ?",
        answer:
          "Non. Nous automatisons les tâches autour de la production : collecte des pièces, tri des e-mails, rappels. La production et la validation restent entre les mains de vos collaborateurs.",
      },
      {
        question: "Et pour un cabinet d’avocats ?",
        answer:
          "Les besoins se ressemblent : pièces à réclamer, e-mails à classer par dossier, échéances à surveiller. Parlons-en pendant l’audit.",
      },
      { question: "Combien ça coûte ?", answer: priceAnswer },
    ],
  },

  agent: {
    path: PAGES.agent,
    short: "Agent commercial IA",
    group: "Services",
    meta: {
      title: "Agent commercial IA : prospection, devis et factures · Bridge",
      description: `Un agent IA qui trouve des entreprises dans vos secteurs, leur écrit, les relance, puis prépare vos comptes rendus, devis et factures. À partir de 1${nb}900${nb}€ HT.`,
      keywords: [
        "agent commercial IA",
        "prospection automatisée",
        "prospection B2B IA",
        "devis automatique",
        "compte rendu automatique",
        "agent IA entreprise",
      ],
    },
    serviceType: "Agent commercial IA",
    minPrice: 1900,
    eyebrow: "Agent commercial IA",
    h1: ["Un agent commercial IA,", "du premier e‑mail à la facture"],
    lead: "Il cherche des entreprises dans vos secteurs, leur écrit, les relance, puis rédige vos comptes rendus, vos devis et vos factures à partir de vos modèles. Vous gardez la main à chaque étape.",
    visual: { kind: "agent" },
    pains: {
      subtitle: ["Pourquoi la prospection", "passe toujours après"],
      items: [
        {
          title: "Pas le temps de prospecter",
          text: "Entre les clients en cours et l’administratif, il ne reste plus de temps pour trouver les suivants.",
        },
        {
          title: "Des relances oubliées",
          text: "Un prospect intéressé qui n’est pas relancé finit par signer ailleurs.",
        },
        {
          title: "Des devis qui traînent",
          text: "Après le rendez-vous, il faut écrire le compte rendu, puis le devis. Les jours passent.",
        },
      ],
    },
    automations: {
      subtitle: ["Ce que fait", "l’agent commercial"],
      items: [
        {
          icon: Search,
          title: "Prospects repérés",
          text: "Il cherche des entreprises dans les secteurs et la zone que vous choisissez, et note les plus pertinentes.",
        },
        {
          icon: Send,
          title: "Premiers e-mails et relances",
          text: "Il écrit un message adapté à chaque entreprise, puis relance avec votre ton et à votre rythme.",
        },
        {
          icon: FileText,
          title: "Comptes rendus",
          text: "Après chaque rendez-vous : décisions, actions à mener et e-mail de suivi prêts à relire.",
        },
        {
          icon: FileCheck,
          title: "Devis à votre modèle",
          text: "Vos notes deviennent un devis, avec votre mise en page et vos tarifs.",
        },
        {
          icon: ReceiptEuro,
          title: "Factures",
          text: "Acompte, solde ou totalité : la facture est préparée à partir du devis accepté.",
        },
        {
          icon: LayoutGrid,
          title: "Suivi dans votre CRM",
          text: "Chaque prospect avance dans votre CRM : repéré, contacté, rendez-vous, devis.",
        },
      ],
    },
    example: {
      subtitle: ["Du choix de la cible", "au devis envoyé"],
      steps: [
        { title: "Vous choisissez la cible", text: "Par exemple : les agences immobilières de votre région." },
        { title: "Il écrit et relance", text: "Chaque message attend votre validation, tant que vous n’autorisez pas l’envoi automatique." },
        { title: "Un prospect répond", text: "Le rendez-vous est calé dans votre agenda." },
        { title: "Le devis suit", text: "Le compte rendu et le devis sont prêts pour votre relecture." },
      ],
    },
    tools: ["Votre CRM", "Votre messagerie", "Votre agenda", "Vos modèles de devis", "Vos modèles de factures"],
    price: {
      amount: `1${nb}900${nb}€ HT`,
      founding: `1${nb}330${nb}€ HT`,
      lines: [`Mise en place, puis 290${nb}€ HT par mois.`, "Satisfait ou remboursé. Le prix exact est écrit dans le devis."],
    },
    faqs: [
      {
        question: "Les e-mails partent-ils sans mon accord ?",
        answer:
          "Seulement si vous le décidez. Par défaut, chaque message attend votre validation. Vous pouvez ensuite autoriser l’envoi automatique, tâche par tâche.",
      },
      {
        question: "D’où viennent les prospects ?",
        answer:
          "De sources publiques sur les entreprises, dans les secteurs et la zone que vous choisissez. Chaque prospect est noté avant d’être contacté, pour n’écrire qu’à ceux qui ont un vrai intérêt.",
      },
      {
        question: "Mon adresse e-mail risque-t-elle d’être pénalisée ?",
        answer:
          "Nous pouvons envoyer depuis un domaine dédié à la prospection, avec un volume qui augmente progressivement, pour protéger votre adresse principale.",
      },
      {
        question: "Combien ça coûte ?",
        answer:
          `La mise en place démarre à 1${nb}900${nb}€ HT` +
          (founding ? ` (1${nb}330${nb}€ HT pour nos 5 clients fondateurs)` : "") +
          `, puis 290${nb}€ HT par mois. Le prix exact est écrit dans le devis, après l’audit offert. Si l’agent ne fait pas ce qui est promis, la mise en place vous est remboursée.`,
      },
    ],
  },
};
