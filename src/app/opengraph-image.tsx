// Image d’aperçu (WhatsApp, LinkedIn…) générée au build : fond blanc, logo officiel, texte noir.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const alt = "Bridge · Agence d’automatisation IA pour TPE, PME et indépendants";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const root = process.cwd();
  const [logo, semibold, regular] = await Promise.all([
    readFile(join(root, "public/assets/img/bridge-logo-grad.svg")),
    readFile(join(root, "node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff")),
    readFile(join(root, "node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff")),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "72px 80px",
          fontFamily: "Poppins",
          color: "#0a0a0a",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={177} height={120} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2 }}>
            L’IA n’est plus une option.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, fontWeight: 400, color: "#5c5c5c" }}>
            Votre première automatisation en service sous 7 jours ouvrés. Satisfait ou remboursé.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 26, color: "#5c5c5c" }}>bridge-agency.eu</div>
          <div
            style={{
              display: "flex",
              padding: "14px 30px",
              borderRadius: 999,
              fontSize: 26,
              fontWeight: 600,
              backgroundImage: "linear-gradient(90deg, #04cbfc, #86fba6)",
            }}
          >
            Audit offert
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Poppins", data: semibold, weight: 600, style: "normal" },
        { name: "Poppins", data: regular, weight: 400, style: "normal" },
      ],
    }
  );
}
