import type { Lang } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { N8N_PATH } from "@/components/brand";
import Marquee from "@/components/magicui/marquee";
import { Eyebrow } from "@/components/section";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiGmail,
  SiGooglesheets,
  SiHubspot,
  SiMake,
  SiNotion,
  SiWhatsapp,
  SiZapier,
} from "react-icons/si";

function N8nIcon(props: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={props.className}
      style={props.style}
    >
      <path d={N8N_PATH} />
    </svg>
  );
}

type Tool = {
  name: string;
  icon?: IconType | typeof N8nIcon;
  /** Logo fourni sous forme d'image (déjà en couleurs). */
  image?: string;
  /** Couleur officielle de la marque, appliquée au logo. */
  color?: string;
};

const tools: Tool[] = [
  { name: "Gmail", icon: SiGmail, color: "#EA4335" },
  { name: "Outlook", image: "/assets/logos/outlook.png" },
  { name: "HubSpot", icon: SiHubspot, color: "#FF7A59" },
  { name: "Notion", icon: SiNotion, color: "#000000" },
  { name: "Google Sheets", icon: SiGooglesheets, color: "#34A853" },
  { name: "WhatsApp", icon: SiWhatsapp, color: "#25D366" },
  { name: "Pennylane", image: "/assets/logos/pennylane.png" },
  { name: "Qonto", image: "/assets/logos/qonto.png" },
  { name: "Make", icon: SiMake, color: "#6D00CC" },
  { name: "n8n", icon: N8nIcon, color: "#EA4B71" },
  { name: "Zapier", icon: SiZapier, color: "#FF4F00" },
];

export default function Tools({ lang = "fr" }: { lang?: Lang }) {
  const { t } = getI18n(lang);
  return (
    <section id="outils" aria-label={t("Outils reliés")}>
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="flex justify-center">
          <Eyebrow>{t("Fonctionne avec les outils que vous utilisez déjà")}</Eyebrow>
        </div>
        <div className="relative mt-6 [mask-image:linear-gradient(to_right,transparent,#000_22%,#000_78%,transparent)]">
          <Marquee className="max-w-full [--duration:45s]" pauseOnHover>
            {tools.map((tool) => (
              <span
                key={tool.name}
                className="flex items-center gap-2 px-4 text-lg font-semibold text-neutral-800"
              >
                {tool.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={tool.image}
                    alt=""
                    aria-hidden="true"
                    width={21}
                    height={20}
                    loading="lazy"
                    className="h-5 w-auto"
                  />
                ) : tool.icon ? (
                  <tool.icon
                    className="size-5 shrink-0"
                    aria-hidden="true"
                    style={tool.color ? { color: tool.color } : undefined}
                  />
                ) : null}
                {tool.name}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
