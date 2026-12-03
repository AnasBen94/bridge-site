"use client";

import { AgentStar } from "@/components/brand";
import BlurFade from "@/components/magicui/blur-fade";
import Section, { G } from "@/components/section";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

/* Exemples de messages de l’agent commercial IA (pas des témoignages). */
const messages = [
  { time: "07:58", text: "Bonjour Sophie, trois prospects ont répondu cette nuit." },
  { time: "18:30", text: "Votre agenda de demain : deux visites, un appel. Tout est confirmé." },
  { time: "11:12", text: "Le compte rendu du rendez-vous Martin est prêt. Je l’envoie ?" },
  { time: "09:00", text: "Relance envoyée aux douze contacts sans réponse." },
  { time: "14:25", text: "Devis n° 0142 préparé à partir de votre modèle." },
  { time: "16:03", text: "Acompte reçu : la facture est marquée réglée." },
];

export default function Daily() {
  return (
    <Section
      id="au-quotidien"
      title="Au quotidien"
      subtitle={["Il vous tient", <G key="g">au courant</G>]}
      description="Réponses de prospects, comptes rendus, devis, paiements : vous recevez l’essentiel au bon moment, sans rien chercher."
    >
      <Carousel opts={{ align: "start", loop: true }} className="mt-12">
        <div className="relative mx-auto max-w-6xl">
          <CarouselContent>
            {messages.map((m, index) => (
              <CarouselItem key={m.time} className="basis-[85%] pb-10 pt-1 sm:basis-1/2 lg:basis-1/3">
                <BlurFade delay={0.08 * (index % 3)} inView>
                  <figure className="h-full rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(10,10,10,0.3)]">
                    <figcaption className="flex items-center justify-between text-xs text-neutral-500">
                      <span className="flex items-center gap-2 font-medium text-neutral-700">
                        <AgentStar className="size-5" />
                        Agent commercial
                      </span>
                      <span className="tabular-nums">{m.time}</span>
                    </figcaption>
                    <p className="mt-4 text-lg font-medium leading-snug text-neutral-900">{m.text}</p>
                  </figure>
                </BlurFade>
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
        <div className="mt-2 flex justify-center gap-3">
          <CarouselPrevious className="static translate-y-0" />
          <CarouselNext className="static translate-y-0" />
        </div>
      </Carousel>
    </Section>
  );
}
