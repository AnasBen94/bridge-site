"use client";

import { BridgeLogo } from "@/components/brand";
import Menu from "@/components/menu";
import { GlassLayer } from "@/components/liquid-glass";
import MobileMenu, { MenuButton } from "@/components/mobile-menu";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

export default function Header() {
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
      {/* En-tête façon Apple (iOS 26) : une capsule en verre qui flotte au-dessus de la page */}
      <header className={cn("sticky top-0 px-3 pt-2 md:px-5 md:pt-3", menuOpen ? "z-[96]" : "z-50")}>
        <div
          className={cn(
            "relative isolate mx-auto flex max-w-6xl items-center justify-between rounded-full py-1.5 pl-4 pr-1.5 transition-shadow duration-300 md:pl-5",
            addBorder || menuOpen
              ? "shadow-[0_0_0_0.5px_rgba(0,0,0,0.07),0_10px_30px_-10px_rgba(0,0,0,0.18)]"
              : "shadow-[0_0_0_0.5px_rgba(0,0,0,0.05),0_6px_20px_-12px_rgba(0,0,0,0.12)]"
          )}
        >
          <GlassLayer depth={16} strength={100} chromaticAberration={1.5} blur={10} fallbackBlur={22} tint={0.62} />
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="Bridge, retour à l’accueil"
            className="relative mr-6 flex items-center"
          >
            <BridgeLogo className="h-10 md:h-11" gradientId="logo-header" />
          </Link>

          <div className="hidden lg:block">
            <div className="flex items-center">
              <nav aria-label="Navigation principale" className="mr-8">
                <Menu active={active} />
              </nav>
              <div className="flex gap-2">
                <Link
                  href="/#contact"
                  data-active={active === "contact"}
                  className={cn(buttonVariants({ variant: "outline" }), "lg lg-sm chip-brand h-10 rounded-full px-5")}
                >
                  Contact
                </Link>
                <a
                  href={siteConfig.links.audit}
                  target="_blank"
                  rel="noopener"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "btn-brand h-10 rounded-full px-5 font-semibold"
                  )}
                >
                  Réserver un audit
                </a>
              </div>
            </div>
          </div>

          {/* Mobile : bouton d’audit compact + menu plein écran */}
          <div className="flex items-center gap-1 lg:hidden">
            <a
              href={siteConfig.links.audit}
              target="_blank"
              rel="noopener"
              className={cn(
                buttonVariants({ variant: "default" }),
                "btn-brand h-9 rounded-full px-4 text-sm font-semibold"
              )}
            >
              Réserver un audit
            </a>
            <MenuButton open={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
