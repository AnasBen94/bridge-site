"use client";

import { useI18n } from "@/components/lang";
import { toFrPath } from "@/lib/i18n";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { GIcon } from "@/components/brand";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { NAV, PAGES, type NavGroup } from "@/lib/nav";
import { cn } from "@/lib/utils";

/* Menu ordinateur inspiré de Linear : deux rubriques déroulantes (Services, Métiers),
   chacune en panneau sobre « icône + titre + phrase », puis trois liens directs. */

/* Trait en dégradé sous la rubrique de la section ou de la page affichée. */
const activeLine =
  "relative after:pointer-events-none after:absolute after:inset-x-4 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand after:opacity-0 after:transition-opacity after:duration-300 data-[current=true]:after:opacity-100";

const sectionOf = (href: string) => (href.includes("#") ? href.split("#")[1] : "");

function Panel({ group, pathname }: { group: NavGroup; pathname: string }) {
  const { t, l } = useI18n();
  return (
    <div className="w-[560px] p-3">
      <p className="px-3 pb-2 pt-1 text-xs font-medium text-neutral-400">{t(group.label)}</p>
      <ul className="grid grid-cols-2 gap-1">
        {group.items.map((item) => (
          <li key={item.title}>
            <NavigationMenuLink asChild>
              <Link
                href={l(item.href)}
                aria-current={pathname === item.href ? "page" : undefined}
                className="group/item flex gap-3 rounded-xl p-3 outline-none transition-colors hover:bg-neutral-100/80 focus-visible:bg-neutral-100/80 aria-[current=page]:bg-neutral-100/80"
              >
                <GIcon icon={item.icon} className="mt-0.5 size-5" strokeWidth={2} />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-neutral-950">{t(item.title)}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-neutral-500">
                    {t(item.description)}
                  </span>
                </span>
              </Link>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

const direct = [
  { href: PAGES.agent, label: "Agent commercial" },
  { href: "/#tarifs", label: "Tarifs" },
  { href: "/#faq", label: "FAQ" },
];

export default function DesktopMenu({ active = "" }: { active?: string }) {
  const { t, l } = useI18n();
  const pathname = toFrPath(usePathname() || "/");
  const onHome = pathname === "/";
  const [services, metiers] = NAV;

  // Services : la section du même nom. Métiers : la section, ou l’une des pages métiers.
  const groupCurrent = (g: NavGroup) =>
    g === services
      ? onHome && active === "services"
      : (onHome && active === "metiers") || g.items.some((i) => i.href === pathname);

  return (
    <NavigationMenu>
      <NavigationMenuList>
        {[services, metiers].map((group) => (
          <NavigationMenuItem key={group.label}>
            <NavigationMenuTrigger data-current={groupCurrent(group)} className={activeLine}>
              {t(group.label)}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <Panel group={group} pathname={pathname} />
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        {direct.map((item) => {
          const current = item.href.startsWith("/#")
            ? onHome && active === sectionOf(item.href)
            : pathname === item.href || (onHome && item.href === PAGES.agent && active === "agent");
          return (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink asChild>
                <Link
                  href={l(item.href)}
                  data-current={current}
                  className={cn(navigationMenuTriggerStyle(), activeLine)}
                >
                  {t(item.label)}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
