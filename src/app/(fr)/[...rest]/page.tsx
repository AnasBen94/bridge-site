// Toute adresse inconnue : page 404 dans la bonne langue (deux mises en page racines, donc pas de 404 commune).
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Page introuvable · Bridge Agency", robots: { index: false }, alternates: {} };

export default function Unknown() {
  notFound();
}
