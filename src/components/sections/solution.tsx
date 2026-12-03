"use client";

import Section from "@/components/section";
import {
  MiniAgenda,
  MiniAssistant,
  MiniCrm,
  MiniQuote,
  MiniReport,
  MiniScenario,
} from "@/components/visuals";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const services = [
  {
    tag: "Automatisation",
    title: "Demandes → CRM",
    description: "Chaque demande du site devient une fiche client, sans rien recopier.",
    className: "",
    content: <MiniCrm />,
  },
  {
    tag: "Agent IA",
    title: "Devis préparés",
    description: "L’IA rédige le devis à partir de vos tarifs. Vous validez, il part.",
    className: "",
    content: <MiniQuote />,
  },
  {
    tag: "Assistant IA",
    title: "Assistant clients",
    description: "Il répond sur votre site, par e-mail ou sur WhatsApp, avec vos règles.",
    className: "md:row-span-2",
    content: <MiniAssistant />,
  },
  {
    tag: "Agenda",
    title: "Rendez-vous calés",
    description: "Le créneau est réservé, la confirmation envoyée, le rappel programmé.",
    className: "md:col-span-2",
    content: <MiniAgenda />,
  },
  {
    tag: "Reporting",
    title: "Rapports du lundi",
    description: "Vos chiffres de la semaine sont prêts le lundi matin.",
    className: "",
    content: <MiniReport />,
  },
  {
    tag: "Intégrations",
    title: "Scénarios sur mesure",
    description: "Vos outils reliés entre eux : Gmail, HubSpot, Sheets, Pennylane…",
    className: "md:col-span-2",
    content: <MiniScenario />,
  },
];

export default function Services() {
  return (
    <Section
      id="services"
      title="Services"
      subtitle="Des automatisations taillées pour vous"
      description="Inutile de tout automatiser d’un coup. Nous commençons par ce qui vous prend le plus de temps, et le reste suit quand vous êtes prêt."
      className="bg-neutral-100/70"
    >
      <div className="mx-auto mt-14 grid max-w-sm grid-cols-1 gap-5 md:max-w-6xl md:grid-cols-3">
        {services.map((s, index) => (
          <motion.article
            key={s.title}
            className={cn(
              "group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200/70 bg-white p-6 transition-shadow duration-500 hover:shadow-[0_20px_50px_-30px_rgba(10,10,10,0.35)]",
              s.className
            )}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100, damping: 30, delay: index * 0.08 }}
            viewport={{ once: true }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">{s.tag}</p>
            <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 leading-7 text-neutral-600">{s.description}</p>
            <div className="mt-6 flex flex-1 items-end">
              <div className="w-full select-none transition-transform duration-300 group-hover:-translate-y-1.5">
                {s.content}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
