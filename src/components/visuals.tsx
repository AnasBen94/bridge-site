"use client";

/* Visuels produit codés (aucune photo) : fenêtres au style macOS uniquement.
   Les noms et montants sont des exemples génériques, sans référence à Bridge. */

import { useI18n } from "@/components/lang";
import { AgentStar, MacWindow } from "@/components/brand";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Bell,
  CalendarCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  FileText,
  Inbox,
  LayoutGrid,
  Mail,
  MessageCircle,
  Send,
  UserPlus,
  Workflow,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

function Dot({ className }: { className?: string }) {
  return <span className={cn("inline-block size-2 rounded-full bg-brand", className)} />;
}

function Toggle({ on = true }: { on?: boolean }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors",
        on ? "bg-neutral-900" : "bg-neutral-300"
      )}
    >
      <span
        className={cn(
          "absolute size-3 rounded-full bg-white shadow transition-transform",
          on ? "translate-x-3.5" : "translate-x-0.5"
        )}
      />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Accueil : tableau de bord des automatisations                        */
/* ------------------------------------------------------------------ */

const FEED = [
  { icon: Inbox, title: "Nouvelle demande", detail: "Mme Lefèvre · formulaire du site" },
  { icon: UserPlus, title: "Fiche client créée", detail: "Ajoutée au CRM, sans ressaisie" },
  { icon: FileText, title: "Devis n° 0142 préparé", detail: "En attente de votre validation" },
  { icon: CalendarCheck, title: "Rendez-vous confirmé", detail: "Jeudi 10 h · rappel programmé" },
  { icon: Send, title: "Relance envoyée", detail: "12 contacts sans réponse" },
  { icon: BarChart3, title: "Rapport du lundi prêt", detail: "Vos chiffres de la semaine" },
];
const AGO = ["à l’instant", "il y a 3 min", "il y a 8 min", "il y a 14 min"];

export function HeroDashboard() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [start, setStart] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const t = setInterval(() => setStart((s) => (s + FEED.length - 1) % FEED.length), 2800);
    return () => clearInterval(t);
  }, [reduce, inView]);

  const visible = Array.from({ length: 4 }, (_, i) => {
    const idx = (start + i) % FEED.length;
    return { ...FEED[idx], key: idx };
  });

  const nav = [
    { icon: LayoutGrid, label: "Vue d’ensemble", active: true },
    { icon: Inbox, label: "Demandes" },
    { icon: FileText, label: "Devis" },
    { icon: CalendarDays, label: "Agenda" },
    { icon: BarChart3, label: "Rapports" },
  ];

  return (
    <div ref={ref}>
      <MacWindow title={t("Automatisations")} lift={false} bodyClassName="flex text-left">
        <aside className="hidden w-52 shrink-0 border-r border-white/60 bg-white/30 p-3 md:block">
          <p className="px-2 pb-2 pt-1 text-[11px] font-medium uppercase tracking-wider text-neutral-400">
            Atelier Durand
          </p>
          <ul className="space-y-0.5">
            {nav.map((n) => (
              <li
                key={n.label}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px]",
                  n.active ? "bg-white font-medium text-neutral-900 shadow-sm" : "text-neutral-500"
                )}
              >
                <n.icon className="size-4" strokeWidth={2} />
                {t(n.label)}
              </li>
            ))}
          </ul>
        </aside>
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold sm:text-base">{t("Cette semaine")}</p>
            <span className="flex items-center gap-1.5 text-xs text-neutral-500">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
                <Dot className="relative" />
              </span>
              {t("En service")}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
            {[
              ["Demandes traitées", "24"],
              ["Devis préparés", "9"],
              ["Heures gagnées", "6 h"],
            ].map(([label, value]) => (
              <div key={label} className="lg-inner rounded-lg p-2.5 sm:p-3">
                <p className="text-[10px] leading-tight text-neutral-500 sm:text-xs">{t(label)}</p>
                <p className="mt-1 text-lg font-semibold tracking-tight sm:text-2xl">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-[1.35fr_1fr]">
            <div className="lg-inner rounded-lg p-3">
              <p className="mb-2 text-xs font-medium text-neutral-500">{t("Activité")}</p>
              <ul className="relative h-[184px] overflow-hidden">
                <AnimatePresence initial={false}>
                  {visible.map((item, i) => (
                    <motion.li
                      key={item.key}
                      layout
                      initial={{ opacity: 0, y: -14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="flex items-start gap-2.5 border-b border-neutral-100 py-2 last:border-0"
                    >
                      <item.icon className="mt-0.5 size-4 text-neutral-700" strokeWidth={2} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium">{t(item.title)}</p>
                        <p className="truncate text-xs text-neutral-500">{t(item.detail)}</p>
                      </div>
                      <span className="shrink-0 text-[11px] text-neutral-400">{t(AGO[i])}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
            <div className="hidden lg-inner rounded-lg p-3 sm:block">
              <p className="mb-2 text-xs font-medium text-neutral-500">{t("Automatisations actives")}</p>
              <ul className="space-y-2.5">
                {["Demandes → CRM", "Devis préparés", "Relances", "Rendez-vous", "Rapport du lundi"].map((a) => (
                  <li key={a} className="flex items-center justify-between gap-2 text-[13px]">
                    <span className="truncate">{t(a)}</span>
                    <Toggle />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </MacWindow>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Exemple · Atelier Durand (4 étapes)                                  */
/* ------------------------------------------------------------------ */

export function StepNewRequest() {
  const { t } = useI18n();
  return (
    <MacWindow title={t("CRM · Contacts")} className="w-full" bodyClassName="p-5 text-left">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">{t("Nouvelle fiche")}</p>
        <span className="rounded-full bg-white/75 px-2 py-0.5 text-[11px] font-medium text-neutral-600">
          {t("Créée automatiquement")}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-neutral-900 text-sm font-semibold text-white">
          CL
        </span>
        <div>
          <p className="font-semibold">Claire Lefèvre</p>
          <p className="text-sm text-neutral-500">{t("Particulier · Vitry-sur-Seine")}</p>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
        {[
          ["Source", "Formulaire du site"],
          ["Besoin", "Rénovation salle de bains"],
          ["Statut", "Nouveau"],
          ["Suivi", "Devis à préparer"],
        ].map(([k, v]) => (
          <div key={k} className="lg-inner rounded-lg p-2.5">
            <dt className="text-[11px] text-neutral-500">{t(k)}</dt>
            <dd className="mt-0.5 font-medium">{t(v)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 flex items-center gap-2 text-xs text-neutral-500">
        <CheckCircle2 className="size-4 text-neutral-900" /> {t("Aucune ressaisie : tout vient du formulaire.")}
      </p>
    </MacWindow>
  );
}

export function StepQuote() {
  const { t } = useI18n();
  const lines = [
    ["Dépose et évacuation", "480,00 €"],
    ["Fourniture et pose de la douche", "2 150,00 €"],
    ["Carrelage mural (18 m²)", "1 260,00 €"],
  ];
  return (
    <MacWindow title={t("Devis n° 0142")} className="w-full" bodyClassName="p-5 text-left">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold">Atelier Durand</p>
          <p className="text-xs text-neutral-500">{t("Pour : Claire Lefèvre")}</p>
        </div>
        <span className="rounded-full bg-white/75 px-2 py-0.5 text-[11px] font-medium text-neutral-600">
          {t("À valider")}
        </span>
      </div>
      <ul className="mt-4 divide-y divide-neutral-100 text-sm">
        {lines.map(([l, p]) => (
          <li key={l} className="flex justify-between gap-4 py-2">
            <span className="text-neutral-700">{t(l)}</span>
            <span className="shrink-0 tabular-nums">{t(p)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2 space-y-1 border-t border-neutral-200 pt-3 text-sm">
        <p className="flex justify-between text-neutral-500"><span>{t("Total HT")}</span><span className="tabular-nums">{t("3 890,00 €")}</span></p>
        <p className="flex justify-between text-neutral-500"><span>{t("TVA 20 %")}</span><span className="tabular-nums">{t("778,00 €")}</span></p>
        <p className="flex justify-between font-semibold"><span>{t("Total TTC")}</span><span className="tabular-nums">{t("4 668,00 €")}</span></p>
      </div>
      <div className="mt-4 flex gap-2">
        <span className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium">{t("Modifier")}</span>
        <span className="rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white">{t("Valider et envoyer")}</span>
      </div>
    </MacWindow>
  );
}

export function StepQuestions() {
  const { t } = useI18n();
  return (
    <MacWindow title={t("Messages")} className="w-full" bodyClassName="space-y-3 p-5 text-left text-sm">
      <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-white/75 px-3.5 py-2.5">
        {t("Bonsoir, vous intervenez à Vitry-sur-Seine\u00a0?")}
      </div>
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-neutral-900 px-3.5 py-2.5 text-white">
        {t("Bonsoir, oui, nous intervenons à Vitry-sur-Seine. Voulez-vous un créneau pour une visite et un devis sur place\u00a0?")}
      </div>
      <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-white/75 px-3.5 py-2.5">
        {t("Oui, plutôt en fin de semaine.")}
      </div>
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-neutral-900 px-3.5 py-2.5 text-white">
        {t("Jeudi 10 h ou vendredi 14 h\u00a0: lequel vous convient\u00a0?")}
      </div>
      <p className="pt-1 text-center text-[11px] text-neutral-400">{t("Réponse envoyée selon vos règles")}</p>
    </MacWindow>
  );
}

export function StepAppointment() {
  const { t } = useI18n();
  const days = ["Lun", "Mar", "Mer", "Jeu", "Ven"];
  return (
    <MacWindow title={t("Agenda")} className="w-full" bodyClassName="p-5 text-left">
      <div className="grid grid-cols-5 gap-1.5 text-center text-[11px] text-neutral-500">
        {days.map((d) => (
          <span key={d}>{t(d)}</span>
        ))}
      </div>
      <div className="mt-2 grid h-40 grid-cols-5 gap-1.5">
        {days.map((d, i) => (
          <div key={d} className="relative rounded-md bg-white/50">
            {i === 0 && <span className="absolute inset-x-1 top-3 h-8 rounded bg-neutral-200/80" />}
            {i === 1 && <span className="absolute inset-x-1 top-16 h-10 rounded bg-neutral-200/80" />}
            {i === 3 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: 0.2 }}
                className="ring-brand absolute inset-x-1 top-6 grid h-14 place-items-center rounded text-[10px] font-semibold leading-tight text-neutral-900"
              >
                {t("Visite")}
                <br />
                {t("10 h")}
              </motion.span>
            )}
            {i === 4 && <span className="absolute inset-x-1 top-24 h-8 rounded bg-neutral-200/80" />}
          </div>
        ))}
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        <li className="flex items-center gap-2"><Check className="size-4" /> {t("Créneau réservé : jeudi 10 h")}</li>
        <li className="flex items-center gap-2"><Mail className="size-4" /> {t("Confirmation envoyée")}</li>
        <li className="flex items-center gap-2"><Bell className="size-4" /> {t("Rappel programmé la veille")}</li>
      </ul>
    </MacWindow>
  );
}

/* ------------------------------------------------------------------ */
/* Services : petits aperçus                                            */
/* ------------------------------------------------------------------ */

export function MiniCrm() {
  const { t } = useI18n();
  const rows = [
    ["Claire Lefèvre", "Formulaire du site", true],
    ["Marc Dubois", "E-mail", false],
    ["Sarah Martin", "Formulaire du site", false],
  ] as const;
  return (
    <MacWindow title={t("Contacts")} bodyClassName="p-3 text-left">
      <ul className="divide-y divide-neutral-100 text-[13px]">
        {rows.map(([n, s, isNew]) => (
          <li key={n} className="flex items-center justify-between gap-2 py-2">
            <span className="font-medium">{n}</span>
            <span className="flex items-center gap-2 text-neutral-500">
              {t(s)}
              {isNew && <span className="rounded-full bg-neutral-900 px-1.5 py-0.5 text-[10px] text-white">{t("Nouveau")}</span>}
            </span>
          </li>
        ))}
      </ul>
    </MacWindow>
  );
}

export function MiniQuote() {
  const { t } = useI18n();
  return (
    <MacWindow title={t("Devis")} bodyClassName="p-3 text-left text-[13px]">
      <p className="font-semibold">{t("Devis n° 0142")}</p>
      <div className="mt-2 space-y-1.5">
        <span className="block h-2 w-11/12 rounded bg-neutral-100" />
        <span className="block h-2 w-9/12 rounded bg-neutral-100" />
        <span className="block h-2 w-10/12 rounded bg-neutral-100" />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-semibold tabular-nums">{t("4 668,00 € TTC")}</span>
        <span className="rounded-full bg-neutral-900 px-2.5 py-1 text-[11px] text-white">{t("Valider")}</span>
      </div>
    </MacWindow>
  );
}

export function MiniAssistant() {
  const { t } = useI18n();
  return (
    <MacWindow title={t("Assistant clients")} bodyClassName="space-y-2.5 p-3 text-left text-[13px]">
      <div className="flex gap-1.5 text-[11px]">
        {["Site", "E-mail", "WhatsApp"].map((c, i) => (
          <span
            key={c}
            className={cn(
              "rounded-full border px-2 py-0.5",
              i === 0 ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 text-neutral-600"
            )}
          >
            {t(c)}
          </span>
        ))}
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/75 px-3 py-2">{t("Vous êtes ouverts samedi\u00a0?")}</div>
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-neutral-900 px-3 py-2 text-white">
        {t("Oui, de 9 h à 13 h. Je vous réserve un créneau\u00a0?")}
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/75 px-3 py-2">{t("Avec plaisir, 10 h.")}</div>
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-neutral-900 px-3 py-2 text-white">
        {t("C’est noté pour samedi 10 h. Vous recevez la confirmation par e-mail.")}
      </div>
    </MacWindow>
  );
}

export function MiniAgenda() {
  const { t } = useI18n();
  const slots = ["9 h", "10 h", "11 h", "14 h", "15 h", "16 h"];
  return (
    <MacWindow title={t("Prise de rendez-vous")} bodyClassName="p-3 text-left text-[13px]">
      <p className="text-neutral-500">{t("Jeudi")}</p>
      <div className="mt-2 grid grid-cols-6 gap-1.5">
        {slots.map((s) => (
          <span
            key={s}
            className={cn(
              "rounded-md border py-1.5 text-center text-xs",
              s === "10 h" ? "ring-brand font-semibold" : "border-neutral-200 text-neutral-500"
            )}
          >
            {t(s)}
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-600">
        <span className="flex items-center gap-1.5"><Check className="size-3.5" /> {t("Confirmation envoyée")}</span>
        <span className="flex items-center gap-1.5"><Bell className="size-3.5" /> {t("Rappel programmé")}</span>
      </div>
    </MacWindow>
  );
}

export function MiniReport() {
  const { t } = useI18n();
  const bars = [38, 52, 45, 64, 58, 72, 80];
  return (
    <MacWindow title={t("Rapport du lundi")} bodyClassName="p-3 text-left text-[13px]">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-neutral-500">{t("Demandes traitées")}</p>
          <p className="text-xl font-semibold">24</p>
        </div>
        <div className="flex h-14 items-end gap-1">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 4 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: i * 0.05 }}
              className={cn("w-3 rounded-sm", i === bars.length - 1 ? "bg-brand" : "bg-neutral-200")}
            />
          ))}
        </div>
      </div>
    </MacWindow>
  );
}

export function MiniScenario() {
  const { t } = useI18n();
  const steps = ["Gmail", "HubSpot", "Google Sheets", "Pennylane"];
  return (
    <MacWindow title={t("Scénario")} bodyClassName="p-3 text-left text-[13px]">
      <div className="flex flex-wrap items-center gap-1.5">
        {steps.map((s, i) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className="lg-inner rounded-md px-2 py-1 font-medium">{s}</span>
            {i < steps.length - 1 && <span className="text-neutral-400">→</span>}
          </span>
        ))}
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-neutral-500">
        <Workflow className="size-3.5" /> {t("Déclenché à chaque nouvelle facture")}
      </p>
    </MacWindow>
  );
}

/* ------------------------------------------------------------------ */
/* Métiers                                                              */
/* ------------------------------------------------------------------ */

export function TradePanel({
  title,
  rows,
}: {
  title: string;
  rows: { name: string; detail: string }[];
}) {
  const { t } = useI18n();
  return (
    <MacWindow title={title} lift={false} bodyClassName="p-4 text-left sm:p-6">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold">{t("Automatisations")}</p>
        <span className="flex items-center gap-1.5 text-xs text-neutral-500">
          <Dot /> {rows.length} {t("en service")}
        </span>
      </div>
      <ul className="divide-y divide-neutral-100">
        {rows.map((r, i) => (
          <motion.li
            key={r.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease, delay: 0.08 * i }}
            className="flex items-center justify-between gap-4 py-3.5"
          >
            <div className="min-w-0">
              <p className="font-medium">{r.name}</p>
              <p className="text-sm text-neutral-500">{r.detail}</p>
            </div>
            <Toggle />
          </motion.li>
        ))}
      </ul>
    </MacWindow>
  );
}

/* ------------------------------------------------------------------ */
/* Agent commercial : suivi des prospects                               */
/* ------------------------------------------------------------------ */

export function AgentPipeline() {
  const { t } = useI18n();
  const cols = [
    { name: "Repérés", count: 24, cards: ["Agence Roussel", "Cabinet Morel"] },
    { name: "Contactés", count: 12, cards: ["Auto-école du Parc", "Garage Petit"] },
    { name: "Rendez-vous", count: 3, cards: ["Agence Belair"] },
    { name: "Devis", count: 2, cards: ["Cabinet Laurent"] },
  ];
  return (
    <MacWindow title={t("Agent commercial · Prospects")} bodyClassName="p-4 text-left">
      <div className="mb-3 flex items-center gap-2 text-sm">
        <AgentStar className="size-5" />
        <span className="font-semibold">{t("Cette semaine")}</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {cols.map((c, ci) => (
          <div key={c.name} className="rounded-lg bg-white/35 p-2">
            <p className="mb-2 flex items-center justify-between px-1 text-xs font-medium text-neutral-500">
              {t(c.name)}
              <span className="tabular-nums text-neutral-900">{c.count}</span>
            </p>
            <div className="space-y-1.5">
              {c.cards.map((card, i) => (
                <motion.div
                  key={card}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, ease, delay: 0.1 * ci + 0.05 * i }}
                  className="lg-inner rounded-md px-2 py-1.5 text-[12px] font-medium"
                >
                  {card}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 lg-inner rounded-lg px-3 py-2 text-xs text-neutral-600">
        <MessageCircle className="size-4 text-neutral-900" />
        {t("Réponse de l’Auto-école du Parc : « Oui, appelez-moi jeudi. »")}
      </div>
    </MacWindow>
  );
}
