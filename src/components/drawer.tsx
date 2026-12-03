"use client";

import { BridgeLogo } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import Link from "next/link";
import { IoMenuSharp } from "react-icons/io5";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#metiers", label: "Métiers" },
  { href: "/#agent", label: "Agent commercial" },
  { href: "/#tarifs", label: "Tarifs" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export default function MobileDrawer() {
  return (
    <Drawer>
      <DrawerTrigger
        aria-label="Ouvrir le menu"
        className="grid size-11 place-items-center rounded-full border border-neutral-200"
      >
        <IoMenuSharp className="text-2xl" />
      </DrawerTrigger>
      <DrawerContent className="data-[vaul-drawer-direction=bottom]:max-h-[92dvh]">
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <DrawerTitle>
          <VisuallyHidden>Menu</VisuallyHidden>
        </DrawerTitle>
        <DrawerDescription>
          <VisuallyHidden>Navigation du site</VisuallyHidden>
        </DrawerDescription>
        <DrawerHeader className="items-start px-6 text-left">
          <BridgeLogo className="h-11" gradientId="logo-drawer" />
          <nav aria-label="Navigation mobile" className="w-full">
            <ul className="mt-6 text-left">
              {links.map((item) => (
                <li key={item.href} className="border-b border-neutral-100 last:border-0">
                  <DrawerClose asChild>
                    <Link href={item.href} className="block py-3 text-lg font-medium">
                      {item.label}
                    </Link>
                  </DrawerClose>
                </li>
              ))}
            </ul>
          </nav>
        </DrawerHeader>
        <DrawerFooter className="px-6 pb-8">
          <a
            href={siteConfig.links.audit}
            target="_blank"
            rel="noopener"
            className={cn(
              buttonVariants({ variant: "default" }),
              "btn-brand h-12 w-full rounded-full text-base font-semibold"
            )}
          >
            Réserver mon audit offert
          </a>
          <a
            href={siteConfig.links.phoneHref}
            className={cn(buttonVariants({ variant: "outline" }), "h-12 w-full rounded-full text-base")}
          >
            {siteConfig.links.phone}
          </a>
        </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
