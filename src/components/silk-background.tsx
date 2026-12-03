"use client";

/* Fond de tout le site : blanc avec une grande volute satinée (comme un drapé de soie),
   en dégradé cyan → menthe. Dessinée en WebGL, à basse résolution (le rendu est très doux),
   elle tourne et ondule lentement. Image fixe si l’animation est réduite. */

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float s = min(uRes.x, uRes.y);
  vec2 p = (gl_FragCoord.xy - uRes * vec2(0.57, 0.42)) / s;
  float t = uTime;

  // ondulation douce du tissu
  p += 0.09 * vec2(noise(p * 1.4 + t * 0.06) - 0.5, noise(p * 1.4 - t * 0.06 + 9.0) - 0.5);

  float r = length(p);
  float a = atan(p.y, p.x);
  // deux grands pans enroulés en S autour du centre, qui tournent lentement
  float ph = 2.0 * a + 1.7 * log(r + 0.15) - t * 0.22;
  ph += 0.4 * sin(ph);                                // un bord plus net, comme un pli de satin
  float v = cos(ph);

  float shade = pow(smoothstep(-0.6, 1.0, v), 1.1);
  float sheen = pow(max(cos(ph + 1.25), 0.0), 7.0);   // reflet clair le long du pli
  float rad = mix(0.55, 1.0, smoothstep(0.1, 0.9, r)) * smoothstep(0.0, 0.22, r);
  float amt = clamp(shade * rad * 0.48 - sheen * 0.1, 0.0, 1.0);

  vec3 cyan = vec3(0.016, 0.796, 0.988);
  vec3 mint = vec3(0.525, 0.984, 0.651);
  vec3 tint = mix(cyan, mint, clamp(uv.x * 0.75 + (1.0 - uv.y) * 0.25, 0.0, 1.0));
  gl_FragColor = vec4(mix(vec3(1.0), tint, amt), 1.0);
}
`;

export default function SilkBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");

    // Rendu à mi-résolution : la volute est très douce, l’agrandissement ne se voit pas.
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * 0.5));
      const h = Math.max(1, Math.round(canvas.clientHeight * 0.5));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const draw = (time: number) => {
      resize();
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const still = () => draw(23);
      still();
      window.addEventListener("resize", still);
      return () => window.removeEventListener("resize", still);
    }

    const start = performance.now() - 23000; // démarre sur la pose de la maquette (pans en haut à gauche et en bas à droite)
    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30 images/s suffisent
      last = now;
      draw((now - start) / 1000);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh">
      <canvas ref={ref} className="block size-full" />
    </div>
  );
}
