import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

/* Logo officiel de Bridge (fichier fourni), dégradé #04CBFC → #86FBA6. */
const LOGO_PATH =
  "M2693.08,1496.39c-14.28,47.93-59.14,74.44-127.47,74.44-82.6,0-129.51-44.87-138.69-133.59l379.35-1.02v-37.73c0-157.04-95.86-257.99-246.78-257.99s-250.86,109.11-250.86,267.17,105.03,265.13,254.94,265.13c131.54,0,223.32-66.28,244.74-176.41h-115.23ZM2560.51,1242.47c74.44,0,122.37,45.89,122.37,115.23h-252.9c12.24-75.46,57.1-115.23,130.53-115.23ZM950.38,1659.55h124.41v-503.75h-124.41v503.75ZM714.83,1230.24l-7.14-73.42h-117.27v502.73h124.41v-244.74c0-97.9,56.08-145.82,145.82-145.82h45.89v-115.23c-20.39-5.1-37.73-7.14-55.07-7.14-67.3,0-115.23,33.65-136.64,83.62ZM300.84,1139.48c-76.48,0-143.79,33.65-176.42,89.74v-337.07H.01v767.41h115.23l8.16-78.52c29.57,58.12,93.82,91.77,169.28,91.77,144.8,0,239.64-107.07,239.64-262.07s-87.7-271.25-231.48-271.25ZM267.19,1558.59c-85.66,0-141.75-62.2-141.75-152.96s56.09-153.98,141.75-153.98,139.7,64.25,139.7,153.98-52.01,152.96-139.7,152.96ZM832.96,0C372.89,0,0,372.98,0,832.96h355.81c0-328.35,266.2-594.56,594.56-594.56,274.66,0,505.65,186.19,573.99,439.23,11.16,50.03,17.26,101.98,17.26,155.33h124.3C1665.91,372.98,1293.02,0,832.96,0ZM2128.15,1225.14c-29.57-54.04-88.72-85.66-164.18-85.66-143.78,0-239.64,110.13-239.64,256.98s93.81,252.9,236.58,252.9c72.4,0,134.6-29.57,166.21-76.48v83.62c0,83.62-55.07,137.66-140.72,137.66-76.48,0-126.45-38.75-134.6-104.01h-124.41c15.29,134.6,114.21,217.21,259.01,217.21,163.16,0,264.11-105.03,264.11-273.3v-478.26h-115.23l-7.14,69.34ZM1985.38,1541.26c-81.58,0-135.63-63.22-135.63-147.86s53.03-144.8,135.63-144.8c86.68,0,138.69,59.14,138.69,144.8s-53.03,147.86-138.69,147.86ZM1157.16,797.81l-63.57-23.52c-10.26-3.8-18.34-11.88-22.14-22.14l-23.52-63.57c-12.07-32.63-58.22-32.63-70.29,0l-23.52,63.57c-3.8,10.26-11.88,18.34-22.14,22.14l-63.57,23.52c-32.63,12.07-32.63,58.22,0,70.29l63.57,23.52c10.26,3.8,18.34,11.88,22.14,22.14l23.52,63.57c12.07,32.63,58.22,32.63,70.29,0l23.52-63.57c3.8-10.26,11.88-18.34,22.14-22.14l63.57-23.52c32.63-12.07,32.63-58.22,0-70.29ZM1540.8,1220.04c-31.61-49.97-93.82-79.54-164.18-79.54-151.94,0-243.72,112.17-243.72,269.21s90.76,263.09,236.58,263.09c76.48,0,141.74-33.65,172.34-91.77l8.16,78.52h114.21v-767.41h-123.39v327.9ZM1397.01,1558.59c-86.68,0-139.7-63.22-139.7-152.96s53.02-153.98,139.7-153.98,142.76,63.22,142.76,153.98-56.09,152.96-142.76,152.96Z";

export function BridgeLogo({
  className,
  gradientId = "bridge-logo-grad",
  title = "Bridge",
}: {
  className?: string;
  gradientId?: string;
  title?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 2808.31 1907.35"
      role="img"
      aria-label={title}
      className={cn("h-11 w-auto", className)}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="-774.28"
          y1="953.67"
          x2="3380.16"
          y2="953.67"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#04cbfc" />
          <stop offset="1" stopColor="#86fba6" />
        </linearGradient>
      </defs>
      <path fill={`url(#${gradientId})`} d={LOGO_PATH} />
    </svg>
  );
}

/* Dégradé partagé par toutes les icônes (trait arrondi épais, sans fond). */
export function BrandDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        <linearGradient
          id="bridge-ic"
          gradientUnits="userSpaceOnUse"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
        >
          <stop offset="0" stopColor="#04cbfc" />
          <stop offset="1" stopColor="#86fba6" />
        </linearGradient>
        <linearGradient id="milo-grad" x1="0.15" y1="0.62" x2="0.95" y2="0.38">
          <stop offset="0" stopColor="#04cbfc" />
          <stop offset="1" stopColor="#86fba6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GIcon({
  icon: Icon,
  className,
  strokeWidth = 2.25,
}: {
  icon: LucideIcon;
  className?: string;
  strokeWidth?: number;
}) {
  // Icône « en verre », sans pastille : trait en dégradé Bridge, fin reflet blanc le long du trait,
  // légère lueur dessous.
  return (
    <span aria-hidden="true" className={cn("glass-glyph size-6", className)}>
      <Icon color="url(#bridge-ic)" strokeWidth={strokeWidth} />
      <Icon className="glass-glyph-shine" color="#fff" strokeWidth={strokeWidth * 0.36} />
    </span>
  );
}

/* Étoile à quatre branches : l’agent commercial IA (Milo ne le représente pas). */
export function AgentStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-6 shrink-0", className)}
      fill="none"
    >
      <path
        d="M12 3c.64 4.97 4.03 8.36 9 9-4.97.64-8.36 4.03-9 9-.64-4.97-4.03-8.36-9-9 4.97-.64 8.36-4.03 9-9Z"
        stroke="url(#bridge-ic)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MILO_PATH =
  "M92.9,50.0 L93.2,47.7 L93.8,45.4 L94.8,42.9 L95.9,40.3 L96.7,37.5 L97.0,34.7 L96.7,32.1 L95.7,29.7 L94.0,27.6 L91.8,25.9 L89.3,24.5 L86.7,23.3 L84.3,22.3 L82.1,21.1 L80.3,19.7 L78.9,17.9 L77.7,15.7 L76.7,13.3 L75.5,10.7 L74.2,8.2 L72.4,6.0 L70.3,4.3 L67.9,3.3 L65.3,3.0 L62.5,3.3 L59.7,4.1 L57.1,5.2 L54.6,6.2 L52.3,6.8 L50.0,7.1 L47.7,6.8 L45.4,6.2 L42.9,5.2 L40.3,4.1 L37.5,3.3 L34.7,3.0 L32.1,3.3 L29.7,4.3 L27.6,6.0 L25.9,8.2 L24.5,10.7 L23.3,13.3 L22.3,15.7 L21.1,17.9 L19.7,19.7 L17.9,21.1 L15.7,22.3 L13.3,23.3 L10.7,24.5 L8.2,25.9 L6.0,27.6 L4.3,29.7 L3.3,32.1 L3.0,34.7 L3.3,37.5 L4.1,40.3 L5.2,42.9 L6.2,45.4 L6.8,47.7 L7.1,50.0 L6.8,52.3 L6.2,54.6 L5.2,57.1 L4.1,59.7 L3.3,62.5 L3.0,65.3 L3.3,67.9 L4.3,70.3 L6.0,72.4 L8.2,74.1 L10.7,75.5 L13.3,76.7 L15.7,77.7 L17.9,78.9 L19.7,80.3 L21.1,82.1 L22.3,84.3 L23.3,86.7 L24.5,89.3 L25.8,91.8 L27.6,94.0 L29.7,95.7 L32.1,96.7 L34.7,97.0 L37.5,96.7 L40.3,95.9 L42.9,94.8 L45.4,93.8 L47.7,93.2 L50.0,92.9 L52.3,93.2 L54.6,93.8 L57.1,94.8 L59.7,95.9 L62.5,96.7 L65.3,97.0 L67.9,96.7 L70.3,95.7 L72.4,94.0 L74.2,91.8 L75.5,89.3 L76.7,86.7 L77.7,84.3 L78.9,82.1 L80.3,80.3 L82.1,78.9 L84.3,77.7 L86.7,76.7 L89.3,75.5 L91.8,74.1 L94.0,72.4 L95.7,70.3 L96.7,67.9 L97.0,65.3 L96.7,62.5 L95.9,59.7 L94.8,57.1 L93.8,54.6 L93.2,52.3 Z";

export function MiloFace({
  className,
  eyesStyle,
}: {
  className?: string;
  eyesStyle?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} overflow="visible">
      <path fill="url(#milo-grad)" d={MILO_PATH} />
      <g className="milo-eyes" style={eyesStyle}>
        <rect x="34" y="36" width="13" height="29" rx="6.5" fill="#fff" />
        <rect x="57" y="36" width="13" height="29" rx="6.5" fill="#fff" />
      </g>
    </svg>
  );
}

export const N8N_PATH =
  "M21.474 5.684a2.53 2.53 0 0 0-2.447 1.895H16.13a2.526 2.526 0 0 0-2.492 2.11l-.103.624a1.26 1.26 0 0 1-1.246 1.055h-1.001a2.527 2.527 0 0 0-4.893 0H4.973a2.527 2.527 0 1 0 0 1.264h1.422a2.527 2.527 0 0 0 4.894 0h1a1.26 1.26 0 0 1 1.247 1.055l.103.623a2.526 2.526 0 0 0 2.492 2.111h.37a2.527 2.527 0 1 0 0-1.263h-.37a1.26 1.26 0 0 1-1.246-1.056l-.103-.623A2.52 2.52 0 0 0 13.96 12a2.52 2.52 0 0 0 .82-1.48l.104-.622a1.26 1.26 0 0 1 1.246-1.056h2.896a2.527 2.527 0 1 0 2.447-3.158m0 1.263a1.263 1.263 0 0 1 1.263 1.263 1.263 1.263 0 0 1-1.263 1.264A1.263 1.263 0 0 1 20.21 8.21a1.263 1.263 0 0 1 1.264-1.263m-18.948 3.79A1.263 1.263 0 0 1 3.79 12a1.263 1.263 0 0 1-1.264 1.263A1.263 1.263 0 0 1 1.263 12a1.263 1.263 0 0 1 1.263-1.263m6.316 0A1.263 1.263 0 0 1 10.105 12a1.263 1.263 0 0 1-1.263 1.263A1.263 1.263 0 0 1 7.58 12a1.263 1.263 0 0 1 1.263-1.263m10.106 3.79a1.263 1.263 0 0 1 1.263 1.263 1.263 1.263 0 0 1-1.263 1.263 1.263 1.263 0 0 1-1.264-1.263 1.263 1.263 0 0 1 1.263-1.264";

/* Fenêtre simulée, style macOS uniquement. */
export function MacWindow({
  title,
  children,
  className,
  bodyClassName,
  lift = true,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** Au survol, la fenêtre grandit un peu et s’entoure d’une lueur dégradée. */
  lift?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_24px_60px_-24px_rgba(10,10,10,0.25)]",
        lift && "window-lift",
        className
      )}
    >
      <div className="relative flex h-9 items-center gap-2 border-b border-neutral-200/80 bg-neutral-50 px-3.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        {title ? (
          <span className="absolute inset-x-0 mx-auto w-max max-w-[60%] truncate text-center text-xs font-medium text-neutral-500">
            {title}
          </span>
        ) : null}
      </div>
      <div className={cn("relative", bodyClassName)}>{children}</div>
    </div>
  );
}
