import { GIcon } from "@/components/brand";
import BlurFade from "@/components/magicui/blur-fade";
import Section, { G } from "@/components/section";
import { Card, CardContent } from "@/components/ui/card";
import { BellRing, Copy, FileClock } from "lucide-react";
import Link from "next/link";

const problems = [
  {
    title: "Relances oubliées",
    description:
      "Un devis sans réponse, un client qui attend un rappel. La relance passe après l’urgence du jour, puis on l’oublie.",
    icon: BellRing,
  },
  {
    title: "Devis qui traînent",
    description:
      "Chaque devis se refait à la main, souvent le soir. Pendant ce temps, le client compare ailleurs.",
    icon: FileClock,
  },
  {
    title: "Infos recopiées partout",
    description:
      "Le même nom, le même e-mail, saisis dans trois outils. Une faute de frappe, et le suivi se perd.",
    icon: Copy,
  },
];

export default function Problem() {
  return (
    <Section
      id="pourquoi"
      title="Pourquoi Bridge"
      subtitle={[
        "Relances oubliées, devis qui traînent, infos recopiées partout.",
        <G key="g">Bridge les automatise, dans vos outils actuels.</G>,
      ]}
      description="Plus l’activité grandit, plus ces tâches vous prennent de temps."
    >
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {problems.map((problem, index) => (
          <BlurFade key={problem.title} delay={0.2 + index * 0.2} inView>
            <Card className="border-none bg-background shadow-none">
              <CardContent className="space-y-4 p-6">
                <GIcon icon={problem.icon} className="size-9" strokeWidth={2.25} />
                <h3 className="text-xl font-semibold">{problem.title}</h3>
                <p className="leading-7 text-neutral-600">{problem.description}</p>
              </CardContent>
            </Card>
          </BlurFade>
        ))}
      </div>
      <BlurFade delay={0.8} inView>
        <p className="mx-auto mt-10 max-w-2xl text-balance text-center text-neutral-600">
          Du premier appel au suivi, vous parlez à la personne qui construit vos automatisations.{" "}
          <Link href="/#exemple" className="font-medium text-neutral-900 underline underline-offset-4">
            Voir un exemple
          </Link>
        </p>
      </BlurFade>
    </Section>
  );
}
