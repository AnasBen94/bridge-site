"use client";

import { LangSwitch, useI18n } from "@/components/lang";
import { toFrPath } from "@/lib/i18n";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* Menu mobile inspiré de Linear : plein écran sous l’en-tête, rubriques en petit gris
   (Services, Métiers, Bridge), liens en grand. Le bouton passe de deux traits à une croix. */

const ease = [0.16, 1, 0.3, 1] as const;

export function MenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="menu-mobile"
      aria-label={t(open ? "Fermer le menu" : "Ouvrir le menu")}
      className="relative grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#04cbfc]"
    >
      <span aria-hidden="true" className="relative block h-3 w-[22px]">
        <span
          className={cn(
            "absolute left-0 h-[1.75px] w-full rounded-full bg-neutral-950 transition-all duration-300 ease-[cubic-bezier(.16,1,.3,1)]",
            open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
          )}
        />
        <span
          className={cn(
            "absolute left-0 h-[1.75px] w-full rounded-full bg-neutral-950 transition-all duration-300 ease-[cubic-bezier(.16,1,.3,1)]",
            open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
          )}
        />
      </span>
    </button>
  );
}

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, l } = useI18n();
  const pathname = toFrPath(usePathname() || "/");

  // Page figée derrière le menu, fermeture avec Échap.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Fermé dès qu’on change de page ou qu’on repasse en grand écran.
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && onClose();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [onClose]);

  // La page doit pouvoir défiler jusqu’à l’ancre : on libère le défilement avant la navigation.
  const go = () => {
    document.documentElement.style.overflow = "";
    onClose();
  };

  let n = 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="menu-mobile"
          key="menu-mobile"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-white lg:hidden"
        >
          <nav
            aria-label={t("Navigation mobile")}
            className="container mx-auto px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[5.25rem]"
          >
            {NAV.map((group) => (
              <div key={group.label} className="mt-9 first:mt-6">
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease, delay: 0.03 * n++ }}
                  className="text-[15px] font-medium text-neutral-400"
                >
                  {t(group.label)}
                </motion.p>
                <ul className="mt-3">
                  {group.items.map((item) => (
                    <motion.li
                      key={item.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease, delay: 0.03 * n++ }}
                    >
                      <Link
                        href={l(item.href)}
                        onClick={go}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={cn(
                          "block w-fit py-[7px] text-[28px] font-medium leading-tight tracking-[-0.02em] text-neutral-950 transition-colors active:text-neutral-500",
                          pathname === item.href && "text-brand"
                        )}
                      >
                        {t(item.title)}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.03 * n++ }}
              className="mt-12 grid gap-3"
            >
              <a
                href={siteConfig.links.audit}
                target="_blank"
                rel="noopener"
                onClick={go}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "btn-brand h-12 w-full rounded-full text-base font-medium"
                )}
              >
                {t("Réserver mon audit offert")}
              </a>
              <a
                href={siteConfig.links.phoneHref}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 w-full rounded-full border-neutral-200 bg-white text-base"
                )}
              >
                {t(siteConfig.links.phone)}
              </a>
              <LangSwitch full className="mx-auto mt-3 px-4 py-2 text-base" />
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
