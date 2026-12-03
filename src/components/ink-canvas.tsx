"use client";

/* Encre liquide cyan → menthe de la version précédente (moteur « metaballs » du modèle Molten Ink, MIT,
   adapté pour Bridge). Ici seulement dans l’encart « Parlons-en » : une coulée descend quand l’encart
   arrive à l’écran, s’étale en vague derrière le titre, et le pointeur laisse une traînée d’encre.
   Sans WebGL, le canvas reste masqué ; avec « réduire les animations », la vague est fixe. */

import { useEffect, useRef } from "react";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = [
  "#extension GL_OES_standard_derivatives : enable",
  "precision highp float;",
  "uniform vec2 uRes;uniform float uDpr;uniform vec3 uPts[64];uniform int uCount;",
  "uniform vec3 uInk;uniform vec3 uInk2;",
  "float field(vec2 q){float f=0.;for(int i=0;i<64;i++){if(i>=uCount)break;vec3 b=uPts[i];vec2 d=q-b.xy;float k=clamp(1.-dot(d,d)/(4.*b.z*b.z+.001),0.,1.);f+=2.37*k*k*k;}return f;}",
  "void main(){",
  " vec2 q=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;",
  " float f=field(q);",
  " float w=fwidth(f)*1.2+0.02;",
  " float a=smoothstep(1.-w,1.+w,f);",
  " vec2 uv=gl_FragCoord.xy/uRes;",
  " vec3 ink=mix(uInk,uInk2,clamp(uv.x*1.2-0.1,0.,1.));",
  " gl_FragColor=vec4(ink*a,a);",
  "}",
].join("\n");

const CY: [number, number, number] = [0.016, 0.796, 0.988];
const MN: [number, number, number] = [0.525, 0.984, 0.651];

type Blob = { x: number; y: number; r: number };
type Drop = Blob & { born: number; hold: number };

const cl = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const eo3 = (x: number) => 1 - Math.pow(1 - x, 3);
const inkLife = (age: number, hold: number) => {
  if (age < hold) return 1;
  const k = (age - hold) / 0.3;
  return k >= 1 ? 0 : 1 - k * k;
};

export default function InkCanvas({
  anchorRef,
  className,
}: {
  /** Élément derrière lequel la vague s’étale (le titre). */
  anchorRef: React.RefObject<HTMLElement | null>;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvas?.parentElement;
    if (!canvas || !box) return;

    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl || !gl.getExtension("OES_standard_derivatives")) {
      canvas.style.display = "none";
      return;
    }
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      canvas.style.display = "none";
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = {
      res: gl.getUniformLocation(prog, "uRes"),
      dpr: gl.getUniformLocation(prog, "uDpr"),
      pts: gl.getUniformLocation(prog, "uPts"),
      count: gl.getUniformLocation(prog, "uCount"),
      ink: gl.getUniformLocation(prog, "uInk"),
      ink2: gl.getUniformLocation(prog, "uInk2"),
    };
    gl.uniform3f(u.ink, CY[0], CY[1], CY[2]);
    gl.uniform3f(u.ink2, MN[0], MN[1], MN[2]);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 1;
    let h = 1;
    const size = () => {
      const r = box.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    size();

    const pts = new Float32Array(64 * 3);
    const draw = (blobs: Blob[]) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const n = Math.min(64, blobs.length);
      pts.fill(0);
      for (let i = 0; i < n; i++) {
        pts[i * 3] = blobs[i].x;
        pts[i * 3 + 1] = blobs[i].y;
        pts[i * 3 + 2] = blobs[i].r;
      }
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.dpr, dpr);
      gl.uniform3fv(u.pts, pts);
      gl.uniform1i(u.count, n);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const now = () => performance.now() / 1000;
    const trail: Drop[] = [];
    let px = -1e4;
    let py = -1e4;
    let lastPx = -1e4;
    let lastPy = -1e4;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };

    const scene = (t: number, enterOverride?: number) => {
      const rf = box.getBoundingClientRect();
      const vh = window.innerHeight;
      const unit = Math.min(1.25, Math.max(0.7, h / 420));
      const anchor = anchorRef.current?.getBoundingClientRect();
      const poolY = anchor ? anchor.top - rf.top + anchor.height * 0.5 : h * 0.4;
      const sx = w * 0.5 + Math.sin(t * 0.25) * w * 0.08;
      const enter = enterOverride ?? cl((vh - rf.top) / Math.max(1, Math.min(h, vh * 0.6)));
      const blobs: Blob[] = [];

      // coulée qui descend du haut de l’encart
      const p1 = cl(enter / 0.45);
      const p2 = eo3(cl((enter - 0.3) / 0.7));
      if (p1 > 0 && p2 < 0.85) {
        const len = p1 * poolY;
        const sr = (14 + 12 * (1 - p2 / 0.85)) * unit;
        for (let yy = -20; yy < len; yy += sr * 1.2) blobs.push({ x: sx + Math.sin(yy * 0.02 + t * 2) * 4, y: yy, r: sr });
      }
      // vague qui s’étale derrière le titre
      if (p2 > 0) {
        const spread = 30 + p2 * w * 0.5;
        const nn = Math.min(40, Math.max(2, Math.ceil((2 * spread) / 34)));
        for (let j = 0; j <= nn; j++) {
          const uu = j / nn;
          const bx = sx - spread + uu * 2 * spread;
          const taper = Math.sin(Math.PI * uu);
          blobs.push({
            x: bx,
            y: poolY + Math.sin(bx * 0.008 + t * 0.8) * 10 * unit + (uu - 0.5) * 16 * unit,
            r: (22 + 14 * taper) * (0.7 + 0.3 * p2) * unit,
          });
        }
      }
      // traînée du pointeur
      const room = 64 - blobs.length;
      for (let i = trail.length - 1; i >= 0; i--) {
        const b = trail[i];
        const k = inkLife(t - b.born, b.hold);
        if (k <= 0) {
          trail.splice(i, 1);
          continue;
        }
        if (trail.length - i <= room) blobs.push({ x: b.x, y: b.y + (1 - k) * 22, r: b.r * Math.sqrt(k) });
      }
      return blobs;
    };

    let raf = 0;
    let running = false;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const t = now();
      const rf = box.getBoundingClientRect();
      const fx = px - rf.left;
      const fy = py - rf.top;
      if (fx > 0 && fy > 0 && fx < w && fy < h) {
        const dd = Math.hypot(px - lastPx, py - lastPy);
        if (dd > 14) {
          const steps = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(dd / 24));
          for (let s = 1; s <= steps; s++) {
            const f = s / steps;
            trail.push({
              x: lastPx < -1e3 ? fx : fx - (px - lastPx) * (1 - f),
              y: lastPx < -1e3 ? fy : fy - (py - lastPy) * (1 - f),
              r: 24 + Math.min(1, dd / 60) * 14,
              born: t,
              hold: 0.6,
            });
            if (trail.length > 50) trail.shift();
          }
          lastPx = px;
          lastPy = py;
        }
      } else {
        lastPx = -1e4;
        lastPy = -1e4;
      }
      draw(scene(t));
    };
    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let io: IntersectionObserver | null = null;
    const ro = new ResizeObserver(() => {
      size();
      if (reduce) draw(scene(0, 1));
    });
    ro.observe(box);

    if (reduce) {
      draw(scene(0, 1));
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      io = new IntersectionObserver((entries) => (entries[0]?.isIntersecting ? start() : stop()), {
        rootMargin: "100px 0px",
      });
      io.observe(box);
    }

    return () => {
      stop();
      io?.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [anchorRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
