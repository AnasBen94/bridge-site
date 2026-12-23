"use client";

import { LangSwitch, useI18n } from "@/components/lang";
import { BridgeLogo } from "@/components/brand";
import Menu from "@/components/menu";
import { GlassLayer } from "@/components/liquid-glass";
import MobileMenu, { MenuButton } from "@/components/mobile-menu";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

/* En-tête : barre pleine largeur en verre (style Apple), collée en haut de la page. */
export default function Header() {
  const { t, l } = useI18n();
  const [addBorder, setAddBorder] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    // Lien actif selon la section affichée (page d’accueil)
    const ids = ["services", "metiers", "agent", "tarifs", "faq", "contact"];
    const handleScroll = () => {
      setAddBorder(window.scrollY > 20);
      const y = window.scrollY + 140;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 py-2 transition-colors duration-200",
          menuOpen
            ? "z-[96] border-b border-neutral-100 bg-white"
            : "isolate z-50 border-b border-black/[0.06] shadow-[0_8px_24px_-20px_rgba(0,0,0,0.25)]"
        )}
      >
        {!menuOpen && <GlassLayer depth={14} strength={100} chromaticAberration={1.5} blur={10} fallbackBlur={22} tint={0.62} />}
        <div className="container mx-auto flex items-center justify-between">
          <Link
            href={l("/")}
            onClick={closeMenu}
            aria-label={t("Bridge Agency, retour à l’accueil")}
            className="relative mr-6 flex items-center"
          >
            <BridgeLogo className="h-11 md:h-12" gradientId="logo-header" />
          </Link>

          <div className="hidden lg:block">
            <div className="flex items-center">
              <nav aria-label={t("Navigation principale")} className="mr-4 xl:mr-8">
                <Menu active={active} />
              </nav>
              <div className="flex items-center gap-2">
                <LangSwitch className="px-2 py-2 text-sm font-medium" />
                <Link
                  href={l("/#contact")}
                  data-active={active === "contact"}
                  className={cn(buttonVariants({ variant: "outline" }), "lg lg-sm chip-brand h-10 rounded-full px-5")}
                >
                  {t("Contact")}
                </Link>
                <a
                  href={siteConfig.links.audit}
                  target="_blank"
                  rel="noopener"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "btn-brand h-10 rounded-full px-5 font-medium"
                  )}
                >
                  {t("Réserver un audit")}
                </a>
              </div>
            </div>
          </div>

          {/* Mobile : bouton d’audit compact + menu plein écran */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href={siteConfig.links.audit}
              target="_blank"
              rel="noopener"
              className={cn(
                buttonVariants({ variant: "default" }),
                "btn-brand h-9 rounded-full px-4 text-sm font-medium"
              )}
            >
              {t("Réserver un audit")}
            </a>
            <MenuButton open={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
          </div>
        </div>
        <hr
          className={cn(
            "absolute bottom-0 w-full transition-opacity duration-300 ease-in-out",
            addBorder && !menuOpen ? "opacity-100" : "opacity-0"
          )}
        />
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
