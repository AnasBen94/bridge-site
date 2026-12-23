"use client";

import { useI18n } from "@/components/lang";
import Section, { G } from "@/components/section";
import {
  MiniAgenda,
  MiniAssistant,
  MiniCrm,
  MiniQuote,
  MiniReport,
  MiniScenario,
} from "@/components/visuals";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const services = [
  {
    tag: "Automatisation",
    title: "Plus rien à recopier",
    description: "Chaque demande reçue devient une fiche complète dans votre CRM.",
    className: "",
    content: <MiniCrm />,
  },
  {
    tag: "Agent IA",
    title: "Des devis prêts à envoyer",
    description: "Rédigés d’après vos tarifs, ils n’attendent plus que votre validation.",
    className: "",
    content: <MiniQuote />,
  },
  {
    tag: "Assistant IA",
    title: "Une réponse à chaque client",
    description: "Un assistant répond sur votre site, par e-mail ou sur WhatsApp, selon vos consignes et à toute heure.",
    className: "md:row-span-2",
    content: <MiniAssistant />,
  },
  {
    tag: "Agenda",
    title: "Des rendez-vous pris sans vous",
    description: "Le client réserve lui-même son créneau, rappel compris.",
    className: "md:col-span-2",
    content: <MiniAgenda />,
  },
  {
    tag: "Reporting",
    title: "Vos chiffres chaque lundi",
    description: "Demandes, devis, chiffre d’affaires : le bilan de la semaine, sans tableur à remplir.",
    className: "",
    content: <MiniReport />,
  },
  {
    tag: "Intégrations",
    title: "Vos outils enfin reliés",
    description: "Gmail, HubSpot, Sheets, Pennylane… L’information circule d’elle-même d’un outil à l’autre.",
    className: "md:col-span-2",
    content: <MiniScenario />,
  },
];

export default function Services() {
  const { t } = useI18n();
  return (
    <Section
      id="services"
      title={t("Services")}
      subtitle={[t("Ce que l’IA fait"), <G key="g">{t("à votre place")}</G>]}
      description={t("Adopter l’IA ne signifie pas tout bouleverser : nous commençons par ce qui vous coûte le plus de temps.")}
    >
      <div className="mx-auto mt-14 grid max-w-sm grid-cols-1 gap-5 md:max-w-6xl md:grid-cols-3">
        {services.map((s, index) => (
          <motion.article
            key={s.title}
            className={cn(
              "lg group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1",
              s.className
            )}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100, damping: 30, delay: index * 0.08 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold">{t(s.title)}</h3>
            <p className="mt-2 leading-7 text-neutral-600">{t(s.description)}</p>
            <div className="mt-6 flex flex-1 items-end">
              <div className="w-full select-none transition-transform duration-300 group-hover:-translate-y-1.5">
                {s.content}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-center gap-3 text-center">
        <a
          href={siteConfig.links.audit}
          target="_blank"
          rel="noopener"
          className={cn(buttonVariants({ variant: "default" }), "btn-brand h-12 rounded-full px-7 text-base font-medium")}
        >
          {t("Réserver mon audit offert")}
        </a>
        <p className="text-sm text-neutral-600">{t("Nous identifions ce qui vous fera gagner le plus de temps.")}</p>
      </div>
    </Section>
  );
}
