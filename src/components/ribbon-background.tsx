"use client";

/* Fond de tout le site : rubans de verre translucides qui ondulent et se tordent lentement
   sur un dégradé bleu Bridge. Dessiné en code (canvas), fixe derrière la page,
   ~30 images/s, image fixe si l’animation est réduite. */

import { useEffect, useRef } from "react";

type V = [number, number];

/* Lignes centrales des rubans, en fraction de la largeur (x) et de la hauteur (y). */
const RIBBONS: { pts: V[]; w: number; phase: number; twist: number }[] = [
  {
    // entre à gauche, passe en haut, redescend puis remonte vers le haut
    pts: [[-0.1, 0.64], [0.05, 0.52], [0.16, 0.3], [0.3, 0.17], [0.45, 0.27], [0.54, 0.38], [0.61, 0.22], [0.59, 0.02], [0.56, -0.12]],
    w: 1,
    phase: 0,
    twist: 2.2,
  },
  {
    // descend du haut à droite, s’enroule au centre, repart en bas à droite
    pts: [[0.71, -0.12], [0.73, 0.12], [0.73, 0.32], [0.61, 0.47], [0.5, 0.63], [0.56, 0.85], [0.7, 0.8], [0.8, 0.58], [0.9, 0.6], [0.97, 0.86], [1.12, 1.02]],
    w: 1.1,
    phase: 2.1,
    twist: 3,
  },
  {
    // grande arche en bas à gauche
    pts: [[0.16, 1.12], [0.15, 0.8], [0.18, 0.56], [0.28, 0.45], [0.38, 0.52], [0.4, 0.75], [0.42, 0.96], [0.46, 1.14]],
    w: 0.9,
    phase: 4.2,
    twist: 2.6,
  },
];

/* Courbe lissée (Catmull-Rom) passant par les points. */
function spline(pts: V[], steps: number): V[] {
  const out: V[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

type RGB = [number, number, number];
const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const rgb = (c: RGB) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;

const CYAN: RGB = [4, 203, 252];
const FRONT_DARK: RGB = [214, 246, 255];
const FRONT_LIGHT: RGB = [255, 255, 255];
const BACK_DARK: RGB = [62, 214, 253];
const BACK_LIGHT: RGB = [170, 236, 254];
const LIGHT: V = [-0.5, -0.866]; // lumière venant d’en haut à gauche

export default function RibbonBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const off = document.createElement("canvas");
    const octx = off.getContext("2d");
    if (!ctx || !octx) return;

    let scale = 1;
    const resize = () => {
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      scale = Math.min(window.devicePixelRatio || 1, 2);
      const max = 2.4e6; // plafond de pixels, pour rester fluide
      if (cw * ch * scale * scale > max) scale = Math.sqrt(max / (cw * ch));
      const w = Math.max(1, Math.round(cw * scale));
      const h = Math.max(1, Math.round(ch * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = off.width = w;
        canvas.height = off.height = h;
      }
    };

    const polyline = (pts: V[]) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
    };

    const draw = (t: number) => {
      const W = canvas.width;
      const H = canvas.height;
      const m = Math.min(W, H);

      // fond : dégradé bleu Bridge, plus clair au centre, touche menthe en bas à gauche
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#94e7fe");
      bg.addColorStop(0.5, "#c3f4fe");
      bg.addColorStop(1, "#aaedfe");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      const mint = ctx.createRadialGradient(0, H, 0, 0, H, m * 0.9);
      mint.addColorStop(0, "rgba(134,251,166,0.28)");
      mint.addColorStop(1, "rgba(134,251,166,0)");
      ctx.fillStyle = mint;
      ctx.fillRect(0, 0, W, H);

      // Sur un écran en hauteur, on garde la composition en paysage et on en montre le centre.
      const VW = Math.max(W, H * 1.25);
      const VX = (W - VW) / 2;
      const mm = Math.min(VW, H);

      for (const r of RIBBONS) {
        const ctrl: V[] = r.pts.map(([x, y], i) => [
          VX + x * VW + Math.sin(t * 0.32 + r.phase + i * 1.3) * mm * 0.04,
          y * H + Math.cos(t * 0.27 + r.phase + i * 0.9) * mm * 0.04,
        ]);
        const c = spline(ctrl, 12);
        const n = c.length;
        const half = mm * 0.048 * r.w;
        const C: V[] = [];
        const N: V[] = [];
        const T: V[] = [];
        const H2: number[] = [];
        const F: number[] = [];
        const LAM: number[] = [];

        for (let i = 0; i < n; i++) {
          const a = c[Math.max(i - 1, 0)];
          const b = c[Math.min(i + 1, n - 1)];
          let tx = b[0] - a[0];
          let ty = b[1] - a[1];
          const len = Math.hypot(tx, ty) || 1;
          tx /= len;
          ty /= len;
          C.push(c[i]);
          T.push([tx, ty]);
          N.push([-ty, tx]);
          const s = i / (n - 1);
          // torsion : de profil, le ruban s’affine
          const th = r.twist * s * Math.PI + Math.sin(t * 0.5 + r.phase + s * 4) * 1.1;
          const f = Math.cos(th);
          F.push(f);
          H2.push(half * (0.14 + 0.86 * Math.abs(f)));
          LAM.push(0.5 + 0.5 * (-ty * LIGHT[0] + tx * LIGHT[1]) * Math.sign(f || 1));
        }
        // dans les virages serrés, le ruban ne doit pas se replier sur lui-même
        for (let i = 1; i < n - 1; i++) {
          const d = Math.hypot(C[i + 1][0] - C[i - 1][0], C[i + 1][1] - C[i - 1][1]) / 2 || 1;
          const turn = Math.abs(T[i + 1][0] * T[i - 1][1] - T[i + 1][1] * T[i - 1][0]);
          const radius = d / Math.max(turn, 1e-3);
          H2[i] = Math.min(H2[i], radius * 0.75);
        }
        // lissage, pour que les virages restent doux
        for (let pass = 0; pass < 3; pass++) {
          const prev = H2.slice();
          for (let i = 1; i < n - 1; i++) H2[i] = Math.min(prev[i], 0.25 * prev[i - 1] + 0.5 * prev[i] + 0.25 * prev[i + 1]);
        }
        const at = (i: number, u: number): V => [C[i][0] + N[i][0] * H2[i] * u, C[i][1] + N[i][1] * H2[i] * u];

        // corps en verre : bords plus denses, reflet clair du côté de la lumière
        octx.clearRect(0, 0, W, H);
        const U = [-1, -0.82, -0.55, -0.15, 0.15, 0.42, 0.68, 0.86, 1];
        for (let i = 0; i < n - 1; i++) {
          const f = F[i];
          const lam = LAM[i];
          let base = f >= 0 ? mix(FRONT_DARK, FRONT_LIGHT, lam) : mix(BACK_DARK, BACK_LIGHT, lam);
          base = mix(base, CYAN, Math.pow(1 - Math.abs(f), 2) * 0.65);
          const flip = f >= 0 ? 1 : -1;
          const ox = T[i][0] * 0.8 * scale;
          const oy = T[i][1] * 0.8 * scale;
          for (let j = 0; j < U.length - 1; j++) {
            const u0 = U[j] * flip;
            const u1 = U[j + 1] * flip;
            const um = (U[j] + U[j + 1]) / 2;
            // épaisseur du verre plus dense sur les bords, reflet clair un peu décentré
            let color = mix(base, CYAN, 0.45 * Math.pow(Math.abs(um), 3));
            const spec = Math.exp(-Math.pow((um - 0.3) / 0.22, 2));
            color = mix(color, [255, 255, 255], 0.6 * spec * Math.abs(f) * (0.35 + 0.65 * lam));
            const p0 = at(i, u0);
            const p1 = at(i + 1, u0);
            const p2 = at(i + 1, u1);
            const p3 = at(i, u1);
            octx.fillStyle = rgb(color);
            octx.beginPath();
            octx.moveTo(p0[0] - ox, p0[1] - oy);
            octx.lineTo(p1[0] + ox, p1[1] + oy);
            octx.lineTo(p2[0] + ox, p2[1] + oy);
            octx.lineTo(p3[0] - ox, p3[1] - oy);
            octx.closePath();
            octx.fill();
          }
        }
        ctx.globalAlpha = 0.6;
        ctx.drawImage(off, 0, 0);
        ctx.globalAlpha = 1;

        // bords : liseré bleu doux, filet blanc lumineux, reflet menthe irisé
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        const Lp: V[] = [];
        const Rp: V[] = [];
        const Li: V[] = [];
        const Ri: V[] = [];
        const Ir: V[] = [];
        for (let i = 0; i < n; i++) {
          Lp.push(at(i, 1));
          Rp.push(at(i, -1));
          const k = 1 - (1.6 * scale) / Math.max(H2[i], 1);
          Li.push(at(i, Math.max(k, 0)));
          Ri.push(at(i, -Math.max(k, 0)));
          Ir.push(at(i, -Math.max(1 - (3.8 * scale) / Math.max(H2[i], 1), 0)));
        }
        ctx.strokeStyle = "rgba(0,125,180,0.38)";
        ctx.lineWidth = 2.2 * scale;
        polyline(Lp);
        polyline(Rp);
        ctx.strokeStyle = "rgba(255,255,255,0.85)";
        ctx.lineWidth = 1.1 * scale;
        polyline(Li);
        polyline(Ri);
        const iri = ctx.createLinearGradient(c[0][0], c[0][1], c[n - 1][0], c[n - 1][1]);
        iri.addColorStop(0, "rgba(134,251,166,0)");
        iri.addColorStop(0.3, "rgba(134,251,166,0.8)");
        iri.addColorStop(0.5, "rgba(255,255,255,0.7)");
        iri.addColorStop(0.7, "rgba(4,203,252,0.75)");
        iri.addColorStop(1, "rgba(134,251,166,0.55)");
        ctx.strokeStyle = iri;
        ctx.lineWidth = 1.5 * scale;
        polyline(Ir);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(6);
      const still = () => {
        resize();
        draw(6);
      };
      window.addEventListener("resize", still);
      return () => {
        ro.disconnect();
        window.removeEventListener("resize", still);
      };
    }

    const start = performance.now() - 6000;
    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30 images/s
      last = now;
      draw((now - start) / 1000);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh bg-[#c3f4fe]">
      <canvas ref={ref} className="block size-full" />
    </div>
  );
}
