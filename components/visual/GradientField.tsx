"use client";

import { useEffect, useRef } from "react";

/*
  A slow, grainy colour field rendered in WebGL. Four colours are mixed by
  domain-warped noise, so the field drifts like weather rather than looping.
  The CSS gradient underneath is the fallback and the first paint; the canvas
  fades in over it once the first frame is drawn. Rendering pauses when the
  field is off screen, and draws one still frame under reduced motion.
  The fields are tuned so the text placed on them stays readable: panels with
  white text use deep, night or dusk, plus a scrim where the text sits.
*/

export type GradientPreset =
  | "canopy"
  | "dawn"
  | "ember"
  | "dusk"
  | "meadow"
  | "night"
  | "deep";

const PRESETS: Record<GradientPreset, [string, string, string, string]> = {
  // forest floor up into light
  canopy: ["#0b3b2e", "#1e9a7a", "#8fd16b", "#e9f7a0"],
  // sky into warm morning
  dawn: ["#b9d4df", "#f3c09a", "#f8d9a2", "#fcf2e1"],
  // heat: clay, apricot, sun
  ember: ["#e2642f", "#f08548", "#f7c948", "#f9e7b0"],
  // evening teal into blue
  dusk: ["#0f2b3a", "#1e7f86", "#7ec4c9", "#cfe7e2"],
  // light green field
  meadow: ["#bfe3a5", "#e6f5a1", "#9fd9c4", "#f5f3d8"],
  // near black with a green glow
  night: ["#070b09", "#0f2a22", "#17624d", "#2d8a6a"],
  // canopy, deeper: for panels that carry white text
  deep: ["#062a20", "#0e6a50", "#2f9d70", "#b5e07a"],
};

const FALLBACK: Record<GradientPreset, string> = {
  canopy:
    "radial-gradient(120% 90% at 15% 100%, #0b3b2e 0%, transparent 60%), radial-gradient(90% 80% at 85% 10%, #e9f7a0 0%, transparent 60%), radial-gradient(80% 70% at 60% 60%, #8fd16b 0%, transparent 70%), #1e9a7a",
  dawn: "radial-gradient(110% 90% at 0% 0%, #b9d4df 0%, transparent 60%), radial-gradient(100% 80% at 100% 100%, #f8d9a2 0%, transparent 60%), radial-gradient(80% 70% at 70% 30%, #fcf2e1 0%, transparent 70%), #f3c09a",
  ember:
    "radial-gradient(110% 90% at 0% 100%, #e2642f 0%, transparent 60%), radial-gradient(100% 80% at 100% 0%, #f9e7b0 0%, transparent 60%), radial-gradient(80% 70% at 50% 50%, #f7c948 0%, transparent 70%), #f08548",
  dusk: "radial-gradient(110% 90% at 0% 100%, #0f2b3a 0%, transparent 60%), radial-gradient(100% 80% at 100% 0%, #cfe7e2 0%, transparent 60%), radial-gradient(80% 70% at 50% 50%, #7ec4c9 0%, transparent 70%), #1e7f86",
  meadow:
    "radial-gradient(110% 90% at 0% 100%, #bfe3a5 0%, transparent 60%), radial-gradient(100% 80% at 100% 0%, #f5f3d8 0%, transparent 60%), radial-gradient(80% 70% at 50% 50%, #9fd9c4 0%, transparent 70%), #e6f5a1",
  night:
    "radial-gradient(90% 80% at 80% 100%, #2d8a6a 0%, transparent 55%), radial-gradient(80% 70% at 20% 30%, #0f2a22 0%, transparent 70%), #070b09",
  deep: "radial-gradient(120% 90% at 10% 100%, #062a20 0%, transparent 60%), radial-gradient(90% 80% at 90% 0%, #b5e07a 0%, transparent 55%), radial-gradient(80% 70% at 60% 60%, #2f9d70 0%, transparent 70%), #0e6a50",
};

const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_seed;
uniform vec3 c0; uniform vec3 c1; uniform vec3 c2; uniform vec3 c3;
uniform float u_grain;

vec3 mod289(vec3 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec2 mod289(vec2 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }

void main(){
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  float aspect = u_res.x / u_res.y;
  vec2 q = vec2(uv.x * aspect, uv.y) * 1.15;
  float t = u_time * 0.035 + u_seed;

  vec2 w = vec2(snoise(q + vec2(t, -t*0.7)), snoise(q + vec2(-t*0.6, t) + 3.1));
  vec2 r = q + 0.55 * w;
  float n1 = snoise(r * 0.9 + vec2(t*0.5, 1.7)) * 0.5 + 0.5;
  float n2 = snoise(r * 1.4 - vec2(2.3, t*0.4)) * 0.5 + 0.5;

  // vertical bias keeps darker tones low and light tones high
  float h = clamp(uv.y * 0.85 + (n1 - 0.5) * 0.75, 0.0, 1.0);
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.42, h));
  col = mix(col, c2, smoothstep(0.32, 0.72, h + (n2 - 0.5) * 0.3));
  col = mix(col, c3, smoothstep(0.62, 1.0, h + (n2 - 0.5) * 0.2));

  float g = hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5;
  col += g * u_grain;
  gl_FragColor = vec4(col, 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function GradientField({
  preset = "canopy",
  colors,
  seed = 0,
  grain = 0.07,
  className = "",
  speed = 1,
  still = false,
}: {
  preset?: GradientPreset;
  colors?: [string, string, string, string];
  seed?: number;
  grain?: number;
  className?: string;
  speed?: number;
  /* CSS only, no WebGL: for small or numerous fields */
  still?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const palette = colors ?? PRESETS[preset];
  const key = palette.join(",");

  /*
    The canvas is made here, not rendered by React, so each mount gets a fresh
    WebGL context and each unmount gives it back. Browsers allow only about 16
    live contexts, and pages kept alive for back and forward navigation would
    otherwise pile them up. A field only starts when it comes near the viewport.
  */
  useEffect(() => {
    const host = hostRef.current;
    if (!host || still) return;
    let teardown: (() => void) | null = null;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || teardown) return;
        near.disconnect();
        teardown = mountField(host, key.split(","), seed, grain, speed);
      },
      { rootMargin: "600px 0px" },
    );
    near.observe(host);
    return () => {
      near.disconnect();
      teardown?.();
    };
  }, [key, seed, grain, speed, still]);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ background: FALLBACK[preset] }}
    />
  );
}

function mountField(
  host: HTMLElement,
  cols: string[],
  seed: number,
  grain: number,
  speed: number,
): () => void {
  const canvas = document.createElement("canvas");
  canvas.className =
    "absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100";
  host.appendChild(canvas);
  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    premultipliedAlpha: false,
    powerPreference: "low-power",
  });
  if (!gl || gl.isContextLost()) {
    canvas.remove();
    return () => {};
  }

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  const release = () => {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    release();
    return () => {};
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "u_res");
  const uTime = gl.getUniformLocation(prog, "u_time");
  ["c0", "c1", "c2", "c3"].forEach((name, i) => {
    gl.uniform3fv(gl.getUniformLocation(prog, name), hexToRgb(cols[i]));
  });
  gl.uniform1f(gl.getUniformLocation(prog, "u_seed"), seed);
  gl.uniform1f(gl.getUniformLocation(prog, "u_grain"), grain);

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let raf = 0;
  let running = false;
  let visible = false;
  let lost = false;
  const start = performance.now() - seed * 1000;

  const draw = (now: number) => {
    if (lost) return;
    gl.uniform1f(uTime, ((now - start) / 1000) * speed);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    if (!canvas.dataset.ready) canvas.dataset.ready = "1";
  };
  const loop = (now: number) => {
    draw(now);
    raf = requestAnimationFrame(loop);
  };
  const play = () => {
    if (running || reduce || lost) return;
    running = true;
    raf = requestAnimationFrame(loop);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
  };
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    // render at a fraction of the size: the field is soft, grain hides it
    const scale = 0.6;
    const w = Math.max(2, Math.round(rect.width * dpr * scale));
    const h = Math.max(2, Math.round(rect.height * dpr * scale));
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
  };

  // If the browser takes the context back anyway, the CSS field shows again.
  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
    pause();
    delete canvas.dataset.ready;
  };
  canvas.addEventListener("webglcontextlost", onLost);

  resize();
  draw(performance.now());
  const ro = new ResizeObserver(() => {
    resize();
    if (!running) draw(performance.now());
  });
  ro.observe(canvas);

  const io = new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) play();
      else pause();
    },
    { rootMargin: "100px" },
  );
  io.observe(canvas);
  const onVis = () => (document.hidden ? pause() : visible && play());
  document.addEventListener("visibilitychange", onVis);

  return () => {
    pause();
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    canvas.removeEventListener("webglcontextlost", onLost);
    release();
  };
}
