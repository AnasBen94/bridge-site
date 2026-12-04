"use client";

import { cn } from "@/lib/utils";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

/* Verre liquide avec réfraction réelle : le fond derrière l'élément est déformé sur les bords
   (comme à travers une lentille), avec une légère séparation des couleurs (aberration
   chromatique). Technique : un filtre SVG (feDisplacementMap) appliqué en backdrop-filter, dont
   la carte de déplacement est calculée à la taille exacte de l'élément et recalculée quand il
   change de taille.

   Seuls les navigateurs Chromium (Chrome, Edge, Brave, Samsung Internet…) savent appliquer un
   filtre SVG en backdrop-filter. Safari (Mac, iPhone, iPad) et Firefox l'ignorent : ils reçoivent
   un verre classique (flou + saturation) avec les mêmes reflets. */

let support: boolean | null = null;
function supportsRefraction() {
  if (support !== null) return support;
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const chromium = /Chrome\/|Chromium\/|Edg\//.test(ua) && !/Firefox\//.test(ua);
  const reduced = window.matchMedia?.("(prefers-reduced-transparency: reduce)").matches;
  support = chromium && !iOS && !reduced;
  return support;
}

/* Carte de déplacement : neutre (gris 50 %) à l'intérieur ; dans la bande de `depth` px le
   long du bord, le rouge code le décalage horizontal et le vert le vertical, orientés vers
   l'intérieur (le filtre ne voit que le fond situé sous l'élément) et de plus en plus forts
   vers le bord : le fond paraît étiré dans l'arrondi, comme à travers une lentille. */
function displacementMap(w: number, h: number, r: number, depth: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(w, h);
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw, hh);
  const bx = hw - rad;
  const by = hh - rad;
  for (let y = 0; y < h; y++) {
    const py = y + 0.5 - hh;
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw;
      const qx = Math.abs(px) - bx;
      const qy = Math.abs(py) - by;
      let dist: number; // distance au bord, positive à l'intérieur
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        const len = Math.hypot(qx, qy) || 1;
        dist = rad - len;
        nx = (qx / len) * Math.sign(px);
        ny = (qy / len) * Math.sign(py);
      } else if (qx > qy) {
        dist = rad - qx;
        nx = Math.sign(px);
      } else {
        dist = rad - qy;
        ny = Math.sign(py);
      }
      let m = 0;
      if (dist < depth) {
        const t = 1 - Math.max(dist, 0) / depth;
        m = t * t * (3 - 2 * t); // montée douce
      }
      const i = (y * w + x) * 4;
      img.data[i] = Math.round(128 - 127 * nx * m);
      img.data[i + 1] = Math.round(128 - 127 * ny * m);
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

export type GlassOptions = {
  /** Largeur de la bande réfractée le long du bord, en px. */
  depth?: number;
  /** Multiplicateur du déplacement (100 = le fond est décalé de `depth` px au bord). */
  strength?: number;
  /** Séparation des couleurs sur les bords (1 à 3 conseillé). */
  chromaticAberration?: number;
  /** Flou du fond, en px, dans le mode réfraction. */
  blur?: number;
  /** Flou du verre classique (Safari, Firefox). */
  fallbackBlur?: number;
  /** Teinte du verre. */
  color?: "white" | "black";
  /** Opacité de la teinte (0 à 1). */
  tint?: number;
};

/* Couche de verre à placer comme premier enfant d'un élément `relative isolate` arrondi :
   elle prend sa taille et son arrondi (border-radius: inherit) et passe sous le contenu. */
export function GlassLayer({
  depth = 10,
  strength = 100,
  chromaticAberration = 2,
  blur = 0,
  fallbackBlur = 14,
  color = "white",
  tint,
  className,
}: GlassOptions & { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const id = "lgf" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [liquid, setLiquid] = useState(false);
  const [geo, setGeo] = useState<{ w: number; h: number; map: string } | null>(null);

  useEffect(() => {
    if (!supportsRefraction()) return;
    setLiquid(true);
    const el = ref.current;
    if (!el) return;
    let last = "";
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = Math.round(el.offsetWidth);
        const h = Math.round(el.offsetHeight);
        if (!w || !h) return;
        const r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
        const key = `${w}x${h}x${r}x${depth}`;
        if (key === last) return;
        last = key;
        setGeo({ w, h, map: displacementMap(w, h, r, depth) });
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [depth]);

  const on = liquid && geo;
  const scale = 2 * depth * (strength / 100);
  const ca = chromaticAberration * 0.05;
  const tintAlpha = tint ?? (color === "black" ? 0.35 : 0.22);
  const glassStyle: CSSProperties = on
    ? { backdropFilter: `url(#${id})`, WebkitBackdropFilter: `url(#${id})` }
    : {
        backdropFilter: `blur(${fallbackBlur}px) saturate(1.8) brightness(1.04)`,
        WebkitBackdropFilter: `blur(${fallbackBlur}px) saturate(1.8) brightness(1.04)`,
      };

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-liquid={on ? "true" : "false"}
      className={cn("liquid-glass pointer-events-none absolute inset-0 -z-10 rounded-[inherit]", className)}
      style={glassStyle}
    >
      <span
        className="liquid-glass-sheen absolute inset-0 rounded-[inherit]"
        data-color={color}
        style={{
          backgroundColor: color === "black" ? `rgba(10,10,10,${tintAlpha})` : `rgba(255,255,255,${tintAlpha})`,
        }}
      />
      {on && (
        <svg width="0" height="0" className="absolute" focusable="false">
          <filter
            id={id}
            x="0"
            y="0"
            width={geo.w}
            height={geo.h}
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage href={geo.map} x="0" y="0" width={geo.w} height={geo.h} preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result="dr" />
            <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={scale * (1 + ca)} xChannelSelector="R" yChannelSelector="G" result="dg" />
            <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={scale * (1 + 2 * ca)} xChannelSelector="R" yChannelSelector="G" result="db" />
            <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" result="rgb" />
            {blur > 0 && <feGaussianBlur in="rgb" stdDeviation={blur} result="rgb" />}
            <feColorMatrix in="rgb" type="saturate" values="1.5" />
          </filter>
        </svg>
      )}
    </span>
  );
}

/* Conteneur prêt à l'emploi, mêmes réglages que le composant LiquidGlass d'origine :
   <LiquidGlass className="rounded-[50px]" chromaticAberration={2}>…</LiquidGlass>
   `button` ajoute un léger agrandissement et une inclinaison qui suit le pointeur,
   `inline` le place dans une ligne de texte. */
export default function LiquidGlass({
  as,
  className,
  children,
  button = false,
  inline = false,
  style,
  ...rest
}: GlassOptions & {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  button?: boolean;
  inline?: boolean;
  style?: CSSProperties;
  [key: string]: unknown;
}) {
  const { depth, strength, chromaticAberration, blur, fallbackBlur, color, tint, ...props } = rest as GlassOptions &
    Record<string, unknown>;
  const Tag = (as ?? (inline ? "span" : "div")) as ElementType;
  const ref = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number } | null>(null);

  return (
    <Tag
      ref={ref}
      {...props}
      className={cn(
        "liquid-host relative isolate",
        inline ? "inline-flex align-middle" : "block",
        button && "cursor-pointer transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)]",
        className
      )}
      style={{
        ...style,
        ...(button && tilt
          ? {
              transform: `perspective(600px) scale(1.04) rotateX(${(-tilt.y * 6).toFixed(2)}deg) rotateY(${(tilt.x * 6).toFixed(2)}deg)`,
            }
          : {}),
      }}
      onPointerMove={
        button
          ? (e: React.PointerEvent<HTMLElement>) => {
              if (e.pointerType !== "mouse" || !ref.current) return;
              const b = ref.current.getBoundingClientRect();
              setTilt({ x: (e.clientX - b.left) / b.width - 0.5, y: (e.clientY - b.top) / b.height - 0.5 });
            }
          : undefined
      }
      onPointerLeave={button ? () => setTilt(null) : undefined}
    >
      <GlassLayer
        depth={depth}
        strength={strength}
        chromaticAberration={chromaticAberration}
        blur={blur}
        fallbackBlur={fallbackBlur}
        color={color}
        tint={tint}
      />
      {children}
    </Tag>
  );
}
