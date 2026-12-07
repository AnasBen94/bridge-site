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
  price: { amount: string; lines: string[] };
  faqs: { question: string; answer: string }[];
};

const projectPrice = {
  amount: `1${nb}500${nb}€ HT`,
  lines: [
    `Projet sur mesure, en service sous 7${nb}jours ouvrés. Assistant IA dès 2${nb}500${nb}€ HT.`,
    `Satisfait ou remboursé. Suivi mensuel en option, dès 190${nb}€ HT par mois.`,
  ],
};

const priceAnswer =
  `Comptez à partir de 1${nb}500${nb}€ HT pour un projet sur mesure et 2${nb}500${nb}€ HT pour un assistant IA` +
  `. Le prix exact est fixé au devis, après l’audit offert ; la mise en place vous est remboursée si l’automatisation ne tient pas ses engagements.`;

export const DETAIL_PAGES: Record<keyof typeof PAGES, DetailPage> = {
  immobilier: {
    path: PAGES.immobilier,
    short: "Agences immobilières",
    group: "Métiers",
    meta: {
      title: "Automatisation IA pour agences immobilières · Bridge Agency",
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
    lead: "Portails, site, téléphone : les demandes affluent, souvent le soir et le week-end. Nos automatisations y répondent, qualifient et relancent à votre place.",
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
          text: "Une demande du samedi soir, traitée le lundi : entre-temps, l’acquéreur a visité ailleurs.",
        },
        {
          title: "Des visites mal ciblées",
          text: "Sans budget, secteur ni délai connus, vous faites visiter des biens qui ne conviennent pas.",
        },
        {
          title: "Des propriétaires sans nouvelles",
          text: "Un vendeur laissé sans nouvelles finit par appeler, ou par confier son bien à une autre agence.",
        },
      ],
    },
    automations: {
      subtitle: ["Ce que nous automatisons", "dans votre agence"],
      items: [
        {
          icon: Inbox,
          title: "Demandes centralisées",
          text: "Portails, site, e-mails : toutes les demandes convergent au même endroit, fiche acquéreur déjà créée.",
        },
        {
          icon: MessageCircle,
          title: "Réponse immédiate",
          text: "L’assistant répond sur-le-champ, même le soir, et propose vos créneaux de visite.",
        },
        {
          icon: UserCheck,
          title: "Acquéreurs qualifiés",
          text: "Budget, secteur, financement et délai figurent sur la fiche avant la visite.",
        },
        {
          icon: CalendarCheck,
          title: "Visites confirmées",
          text: "Créneau réservé dans l’agenda du négociateur, confirmation envoyée, rappel programmé.",
        },
        {
          icon: FileText,
          title: "Points aux propriétaires",
          text: "Visites, retours des acquéreurs, prochaines étapes : un point régulier, sans rien rédiger.",
        },
        {
          icon: Bell,
          title: "Acquéreurs prévenus",
          text: "Dès qu’un nouveau bien correspond à leur recherche, ils en sont avertis.",
        },
      ],
    },
    example: {
      subtitle: ["Une demande à 21 h,", "une visite le lendemain"],
      steps: [
        { title: "La demande arrive", text: "Un acquéreur écrit depuis un portail, un soir, pour un T3." },
        { title: "L’assistant répond", text: "Il pose les bonnes questions : budget, financement, date d’emménagement." },
        { title: "La visite est calée", text: "Il propose vos créneaux libres ; le rendez-vous rejoint l’agenda du négociateur." },
        { title: "Vous prenez le relais", text: "La fiche est complète dans votre CRM : il ne reste qu’à faire visiter." },
      ],
    },
    tools: ["Portails d’annonces", "Logiciel de transaction", "Site de l’agence", "Messagerie", "Agenda", "WhatsApp", "CRM"],
    price: projectPrice,
    faqs: [
      {
        question: "Peut-on récupérer les demandes des portails d’annonces ?",
        answer:
          "Dans la plupart des cas, oui : nous les acheminons vers votre CRM ou votre logiciel de transaction. Nous le vérifions lors de l’audit.",
      },
      {
        question: "L’assistant répond-il à la place des négociateurs ?",
        answer:
          "Il traite les questions courantes et propose des créneaux, selon vos consignes. Toute demande hors de ce cadre est transmise au négociateur concerné.",
      },
      {
        question: "Faut-il changer de logiciel de transaction ?",
        answer:
          "Non. Nous partons de vos outils actuels : tout logiciel doté d’une API ou d’exports peut, en général, être connecté.",
      },
      { question: "Quel budget prévoir pour une agence ?", answer: priceAnswer },
    ],
  },

  artisans: {
    path: PAGES.artisans,
    short: "Artisans et BTP",
    group: "Métiers",
    meta: {
      title: "Automatisation IA pour artisans et entreprises du BTP · Bridge Agency",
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
    lead: "Vos journées appartiennent aux chantiers, vos soirées aux devis. Nous automatisons l’administratif : demandes, devis, relances et factures.",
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
          text: "Après le chantier restent les devis. Plus ils tardent, plus le client compare.",
        },
        {
          title: "Des devis sans réponse",
          text: "Faute de temps pour relancer, des chantiers se perdent pour un simple rappel.",
        },
        {
          title: "Des appels manqués",
          text: "Sur un toit ou sous un évier, impossible de décrocher : le client appelle le suivant.",
        },
      ],
    },
    automations: {
      subtitle: ["Ce que nous automatisons", "pour votre entreprise"],
      items: [
        {
          icon: Inbox,
          title: "Demandes rangées",
          text: "Site, e-mail ou message : chaque demande devient une fiche client, photos et détails du chantier compris.",
        },
        {
          icon: FileText,
          title: "Devis préparés",
          text: "Rédigés d’après la demande et votre grille tarifaire, ils partent dès votre validation.",
        },
        {
          icon: Send,
          title: "Relances automatiques",
          text: "Sans réponse du client, une relance courtoise part à la date choisie.",
        },
        {
          icon: CalendarCheck,
          title: "Visites techniques calées",
          text: "Le client choisit un créneau libre ; confirmation et rappel suivent d’eux-mêmes.",
        },
        {
          icon: ReceiptEuro,
          title: "Factures préparées",
          text: "Acompte, situation ou solde : chaque facture découle du devis accepté.",
        },
        {
          icon: MessageCircle,
          title: "Réponses pendant le chantier",
          text: "Quand vous ne pouvez pas décrocher, un assistant répond aux questions courantes et note les coordonnées.",
        },
      ],
    },
    example: {
      subtitle: ["Une demande arrive.", "Le devis est prêt."],
      steps: [
        { title: "La demande arrive", text: "Un client décrit une salle de bains à refaire et joint trois photos." },
        { title: "Le devis est prêt", text: "Il est rédigé à partir de vos tarifs et attend votre validation." },
        { title: "Le client est relancé", text: "S’il ne répond pas, une relance part à la date prévue." },
        { title: "La facture suit", text: "Chantier terminé : la facture est établie d’après le devis accepté." },
      ],
    },
    tools: ["Logiciel de devis et factures", "Site internet", "Messagerie", "Agenda", "WhatsApp", "Tableurs"],
    price: projectPrice,
    faqs: [
      {
        question: "L’IA envoie-t-elle des devis sans mon accord ?",
        answer:
          "Non. Par défaut, chaque devis attend votre validation ; certains envois, comme les relances, peuvent ensuite être automatisés.",
      },
      {
        question: "Je fais mes devis sur un logiciel. Faut-il en changer ?",
        answer:
          "Non. Si votre logiciel dispose d’une API ou d’exports, il peut en général être connecté ; à défaut, nous travaillons à partir de vos modèles.",
      },
      {
        question: "Est-ce utile quand on travaille seul ?",
        answer:
          "D’autant plus : seul, chaque heure d’administratif est une heure de moins sur les chantiers. Nous commençons par la tâche la plus chronophage.",
      },
      { question: "Quel budget prévoir ?", answer: priceAnswer },
    ],
  },

  autoEcole: {
    path: PAGES.autoEcole,
    short: "Auto-écoles",
    group: "Métiers",
    meta: {
      title: "Automatisation IA pour auto-écoles · Bridge Agency",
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
    lead: "Inscriptions, dossiers incomplets, annulations de dernière minute : le secrétariat ne s’arrête jamais. Nous l’automatisons, pour que l’équipe se consacre aux élèves.",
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
          text: "Il manque toujours une pièce, et les relances se font à la main, élève par élève.",
        },
        {
          title: "Des leçons annulées au dernier moment",
          text: "Le créneau reste vide alors que d’autres élèves attendent une place.",
        },
        {
          title: "Les mêmes questions toute la journée",
          text: "Tarifs, forfaits, code, financement : le téléphone sonne en pleine leçon.",
        },
      ],
    },
    automations: {
      subtitle: ["Ce que nous automatisons", "dans votre auto-école"],
      items: [
        {
          icon: ClipboardCheck,
          title: "Inscriptions traitées",
          text: "Dossier créé, liste des pièces envoyée à l’élève : vous êtes prévenu dès que tout est reçu.",
        },
        {
          icon: FileText,
          title: "Pièces manquantes réclamées",
          text: "L’élève est relancé jusqu’à réception, sans que personne n’ait à y penser.",
        },
        {
          icon: CalendarClock,
          title: "Leçons reprogrammées",
          text: "Chaque créneau libéré est aussitôt proposé aux élèves en attente.",
        },
        {
          icon: Bell,
          title: "Rappels de leçons",
          text: "La veille, chaque élève reçoit l’heure et le lieu de rendez-vous.",
        },
        {
          icon: MessageCircle,
          title: "Questions courantes",
          text: "Tarifs, forfaits, financement : l’assistant répond sur votre site et par message, d’après vos informations.",
        },
        {
          icon: BarChart3,
          title: "Suivi des élèves",
          text: "Heures effectuées, examens à venir : un point clair chaque semaine pour l’équipe.",
        },
      ],
    },
    example: {
      subtitle: ["Une leçon annulée,", "un créneau rempli"],
      steps: [
        { title: "Un élève annule", text: "La veille, il annule sa leçon de 14 h." },
        { title: "Le créneau est proposé", text: "Les élèves en attente sont avertis du créneau libre." },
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
          "Souvent, oui, s’il dispose d’une API ou d’exports ; nous le vérifions lors de l’audit. À défaut, nous travaillons à partir de votre agenda et de vos tableurs.",
      },
      {
        question: "Les élèves savent-ils qu’ils parlent à un assistant ?",
        answer:
          "Oui. L’assistant se présente comme tel et passe la main à l’équipe dès qu’une question dépasse son cadre.",
      },
      {
        question: "Qui a accès aux données des élèves ?",
        answer:
          "Nous n’accédons qu’au strict nécessaire, par des accès dédiés, documentés et révocables à tout moment.",
      },
      { question: "Quel budget prévoir ?", answer: priceAnswer },
    ],
  },

  comptable: {
    path: PAGES.comptable,
    short: "Cabinets comptables",
    group: "Métiers",
    meta: {
      title: "Automatisation IA pour cabinets comptables · Bridge Agency",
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
    lead: "Relances de pièces, tri des e-mails, suivi des échéances : nous automatisons ces tâches pour rendre à vos collaborateurs le temps du conseil.",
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
          text: "Relevés, factures, justificatifs : chaque client doit être relancé, souvent plusieurs fois.",
        },
        {
          title: "Des boîtes mail qui débordent",
          text: "Les e-mails arrivent en vrac, et leur classement mobilise toute l’équipe.",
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
          text: "Chaque e-mail rejoint le bon dossier client, résumé et pièces jointes compris.",
        },
        {
          icon: CalendarClock,
          title: "Échéances rappelées",
          text: "Un rappel précède chaque date clé, adressé au client comme au collaborateur en charge.",
        },
        {
          icon: MessageCircle,
          title: "Questions courantes",
          text: "Un assistant traite les demandes simples et transmet le reste au bon collaborateur.",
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
        { title: "Les pièces arrivent", text: "Rangées dans son dossier, elles sont signalées au collaborateur." },
        { title: "Le dossier est prêt", text: "Sans relance manuelle, et sans pièce égarée." },
      ],
    },
    tools: ["Logiciel de production", "Outil de collecte de pièces", "Messagerie", "Gestion documentaire", "Agenda", "Tableurs"],
    price: projectPrice,
    faqs: [
      {
        question: "Pouvez-vous vous connecter à notre logiciel comptable ?",
        answer:
          "Souvent, oui, s’il dispose d’une API ou d’exports. Nous le vérifions lors de l’audit.",
      },
      {
        question: "L’IA touche-t-elle à la comptabilité de nos clients ?",
        answer:
          "Non. Nous automatisons ce qui entoure la production : collecte des pièces, tri des e-mails, rappels. La production et sa validation restent entre les mains de vos collaborateurs.",
      },
      {
        question: "Et pour un cabinet d’avocats ?",
        answer:
          "Les besoins sont proches : pièces à réclamer, e-mails à classer, échéances à surveiller. Parlons-en lors de l’audit.",
      },
      { question: "Quel budget prévoir ?", answer: priceAnswer },
    ],
  },

  agent: {
    path: PAGES.agent,
    short: "Agent commercial IA",
    group: "Services",
    meta: {
      title: "Agent commercial IA : prospection, devis et factures · Bridge Agency",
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
    lead: "Il prospecte dans vos secteurs, relance, puis rédige comptes rendus, devis et factures d’après vos modèles. Vous gardez la main à chaque étape.",
    visual: { kind: "agent" },
    pains: {
      subtitle: ["Pourquoi la prospection", "passe toujours après"],
      items: [
        {
          title: "Pas le temps de prospecter",
          text: "Entre les clients actuels et l’administratif, plus de temps pour trouver les suivants.",
        },
        {
          title: "Des relances oubliées",
          text: "Un prospect intéressé, faute de relance, finit par signer ailleurs.",
        },
        {
          title: "Des devis qui traînent",
          text: "Après le rendez-vous viennent le compte rendu, puis le devis. Et les jours passent.",
        },
      ],
    },
    automations: {
      subtitle: ["Ce que fait", "l’agent commercial"],
      items: [
        {
          icon: Search,
          title: "Prospects repérés",
          text: "Il cible les entreprises des secteurs et de la zone que vous choisissez, et retient les plus pertinentes.",
        },
        {
          icon: Send,
          title: "Premiers e-mails et relances",
          text: "Un message adapté à chaque entreprise, puis des relances à votre ton et à votre rythme.",
        },
        {
          icon: FileText,
          title: "Comptes rendus",
          text: "Après chaque rendez-vous, décisions, actions et e-mail de suivi sont prêts à relire.",
        },
        {
          icon: FileCheck,
          title: "Devis à votre modèle",
          text: "Vos notes deviennent un devis, avec votre mise en page et vos tarifs.",
        },
        {
          icon: ReceiptEuro,
          title: "Factures",
          text: "Acompte, solde ou totalité : chaque facture découle du devis accepté.",
        },
        {
          icon: LayoutGrid,
          title: "Suivi dans votre CRM",
          text: "Chaque prospect progresse dans votre CRM : repéré, contacté, rendez-vous, devis.",
        },
      ],
    },
    example: {
      subtitle: ["Du choix de la cible", "au devis envoyé"],
      steps: [
        { title: "Vous choisissez la cible", text: "Par exemple : les agences immobilières de votre région." },
        { title: "Il écrit et relance", text: "Chaque message attend votre validation, sauf envoi automatique autorisé." },
        { title: "Un prospect répond", text: "Le rendez-vous est calé dans votre agenda." },
        { title: "Le devis suit", text: "Le compte rendu et le devis sont prêts pour votre relecture." },
      ],
    },
    tools: ["Votre CRM", "Votre messagerie", "Votre agenda", "Vos modèles de devis", "Vos modèles de factures"],
    price: {
      amount: `1${nb}900${nb}€ HT`,
      lines: [`Mise en place, puis 290${nb}€ HT par mois.`, "Satisfait ou remboursé. Prix exact fixé au devis."],
    },
    faqs: [
      {
        question: "Les e-mails partent-ils sans mon accord ?",
        answer:
          "Jamais par défaut : chaque message attend votre validation. Vous pouvez ensuite autoriser l’envoi automatique, tâche par tâche.",
      },
      {
        question: "D’où viennent les prospects ?",
        answer:
          "De sources publiques, dans les secteurs et la zone que vous choisissez. Chaque prospect est évalué avant tout contact, pour n’écrire qu’à ceux qui présentent un réel intérêt.",
      },
      {
        question: "Mon adresse e-mail risque-t-elle d’être pénalisée ?",
        answer:
          "Nous pouvons envoyer depuis un domaine dédié à la prospection, avec une montée en volume progressive, afin de préserver votre adresse principale.",
      },
      {
        question: "Quel budget prévoir ?",
        answer:
          `Comptez à partir de 1${nb}900${nb}€ HT de mise en place, puis 290${nb}€ HT par mois` +
          `. Le prix exact est fixé au devis, après l’audit offert ; si l’agent ne tient pas ses engagements, la mise en place vous est remboursée.`,
      },
    ],
  },
};
