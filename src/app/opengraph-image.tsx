// Image d’aperçu (français) : dessin dans src/lib/og-image.tsx.
import { renderOgImage } from "@/lib/og-image";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const alt = "Bridge Agency · Agence d’automatisation IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage("fr");
}
