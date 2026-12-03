"use client";

import { BridgeLogo } from "@/components/brand";
import Drawer from "@/components/drawer";
import Menu from "@/components/menu";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [addBorder, setAddBorder] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    // Lien actif selon la section affichée (comme la version précédente)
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
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/50 py-2 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between">
        <Link
          href="/"
          aria-label="Bridge, retour à l’accueil"
          className="relative mr-6 flex items-center"
        >
          <BridgeLogo className="h-11 md:h-12" gradientId="logo-header" />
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
        <div className="block lg:hidden">
          <Drawer />
        </div>
      </div>
      <hr
        className={cn(
          "absolute bottom-0 w-full transition-opacity duration-300 ease-in-out",
          addBorder ? "opacity-100" : "opacity-0"
        )}
      />
    </header>
  );
}
