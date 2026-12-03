"use client";

import Link from "next/link";
import * as React from "react";

import { BridgeLogo } from "@/components/brand";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

/* Trait en dégradé sous la rubrique de la section affichée. */
const activeLine =
  "relative after:pointer-events-none after:absolute after:inset-x-4 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand after:opacity-0 after:transition-opacity after:duration-300 data-[current=true]:after:opacity-100";

const sectionOf = (href?: string) => (href && href.includes("#") ? href.split("#")[1] : "");

export default function NavigationMenuDemo({ active = "" }: { active?: string }) {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {siteConfig.header.map((item, index) => (
          <NavigationMenuItem key={index}>
            {"trigger" in item && item.trigger ? (
              <>
                <NavigationMenuTrigger
                  data-current={active === sectionOf(item.content.items[0]?.href)}
                  className={activeLine}
                >
                  {item.trigger}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul
                    className={cn(
                      "grid gap-3 p-5",
                      "main" in item.content && item.content.main
                        ? "md:w-[420px] lg:w-[540px] lg:grid-cols-[.8fr_1fr]"
                        : "w-[420px] md:w-[500px] md:grid-cols-2"
                    )}
                  >
                    {"main" in item.content && item.content.main && (
                      <li className="row-span-3">
                        <NavigationMenuLink asChild>
                          <Link
                            className="flex h-full w-full select-none flex-col justify-end rounded-lg border border-neutral-200 bg-neutral-50 p-5 no-underline outline-none focus:shadow-md"
                            href={item.content.main.href}
                          >
                            <BridgeLogo className="h-9 self-start" gradientId="logo-menu" />
                            <div className="mb-2 mt-4 text-base font-semibold leading-snug">
                              {item.content.main.title}
                            </div>
                            <p className="text-sm leading-snug text-muted-foreground">
                              {item.content.main.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    )}
                    {item.content.items.map((subItem, subIndex) => (
                      <ListItem key={subIndex} href={subItem.href} title={subItem.title}>
                        {subItem.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink asChild>
                <Link
                  href={("href" in item && item.href) || "/"}
                  data-current={"href" in item && active === sectionOf(item.href)}
                  className={cn(navigationMenuTriggerStyle(), activeLine)}
                >
                  {"label" in item ? item.label : ""}
                </Link>
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a">>(
  ({ className, title, children, href = "/", ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <Link
            ref={ref}
            href={href}
            className={cn(
              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              className
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
          </Link>
        </NavigationMenuLink>
      </li>
    );
  }
);

ListItem.displayName = "ListItem";
