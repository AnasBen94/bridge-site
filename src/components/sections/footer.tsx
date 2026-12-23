import { LangSwitch } from "@/components/lang";
import type { Lang } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { BridgeLogo } from "@/components/brand";
import { siteConfig } from "@/lib/config";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function Footer({ lang = "fr" }: { lang?: Lang }) {
  const { t, l } = getI18n(lang);
  return (
    <footer className="border-t border-neutral-100">
      <div className="mx-auto max-w-6xl px-5 pb-0 pt-16 sm:px-10">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href={l("/")} aria-label={t("Bridge Agency, retour à l’accueil")} className="inline-flex">
              <BridgeLogo className="h-12" gradientId="logo-footer" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-neutral-600">
              {t("Bridge Agency, agence d’automatisation IA.")}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm">
              <li>
                <a href={`mailto:${siteConfig.links.email}`} className="text-neutral-700 hover:text-neutral-950">
                  {siteConfig.links.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.links.phoneHref} className="text-neutral-700 hover:text-neutral-950">
                  {t(siteConfig.links.phone)}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener"
                  className="text-neutral-700 hover:text-neutral-950"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <LangSwitch full className="text-neutral-700" />
              </li>
            </ul>
          </div>
          {siteConfig.footer.map((section) => (
            <div key={section.title}>
              <p className="font-semibold">{t(section.title)}</p>
              <ul className="mt-2">
                {section.links.map((link) => (
                  <li key={link.text} className="my-2">
                    <Link
                      href={l(link.href)}
                      className="group inline-flex items-center gap-1 text-sm text-neutral-600 duration-200 hover:text-neutral-950"
                    >
                      {t(link.text)}
                      <ChevronRight className="size-4 translate-x-0 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-neutral-100 py-6 text-sm text-neutral-600 md:flex-row">
          <span>
            © {new Date().getFullYear()} {siteConfig.legal.company} · {siteConfig.legal.rcs} ·{" "}
            <Link href={l("/mentions-legales")} className="hover:text-neutral-950 hover:underline">
              {t("Mentions légales")}
            </Link>
          </span>
          <span>{t("Automatisations · Assistant IA · Agent commercial")}</span>
        </div>
      </div>
    </footer>
  );
}
