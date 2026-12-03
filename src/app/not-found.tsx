import { BridgeLogo } from "@/components/brand";
import { Eyebrow } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable · Bridge",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-10 text-center">
      <div className="grid justify-items-center gap-5">
        <BridgeLogo className="h-14" gradientId="logo-404" />
        <Eyebrow>Erreur 404</Eyebrow>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Cette page n’existe plus</h1>
        <p className="max-w-md text-neutral-600">
          Le site a été réorganisé : tout se trouve désormais sur la page d’accueil.
        </p>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "default" }), "btn-brand h-12 rounded-full px-7 text-base font-semibold")}
        >
          Retour à l’accueil
        </Link>
      </div>
    </main>
  );
}
