import { N8N_PATH } from "@/components/brand";
import Marquee from "@/components/magicui/marquee";
import { Eyebrow } from "@/components/section";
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

function N8nIcon(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={props.className}>
      <path d={N8N_PATH} />
    </svg>
  );
}

const tools: { name: string; icon?: IconType | typeof N8nIcon }[] = [
  { name: "Gmail", icon: SiGmail },
  { name: "Outlook" },
  { name: "HubSpot", icon: SiHubspot },
  { name: "Notion", icon: SiNotion },
  { name: "Google Sheets", icon: SiGooglesheets },
  { name: "WhatsApp", icon: SiWhatsapp },
  { name: "Pennylane" },
  { name: "Qonto" },
  { name: "Make", icon: SiMake },
  { name: "n8n", icon: N8nIcon },
  { name: "Zapier", icon: SiZapier },
];

export default function Tools() {
  return (
    <section id="outils" aria-label="Outils reliés">
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="flex justify-center">
          <Eyebrow>18+ outils déjà reliés</Eyebrow>
        </div>
        <div className="relative mt-6">
          <Marquee className="max-w-full [--duration:45s]" pauseOnHover>
            {tools.map((tool) => (
              <span
                key={tool.name}
                className="flex items-center gap-2 px-4 text-lg font-semibold text-neutral-400 transition-colors hover:text-neutral-900"
              >
                {tool.icon ? <tool.icon className="size-5" aria-hidden="true" /> : null}
                {tool.name}
              </span>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 h-full w-1/4 bg-gradient-to-r from-background" />
          <div className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/4 bg-gradient-to-l from-background" />
        </div>
      </div>
    </section>
  );
}
