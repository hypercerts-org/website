"use client";

import { useEffect, useRef } from "react";
import { paletteCss, type Palette } from "./chapters";

/*
  The vision page's sticky colour field. It is the same drifting, grainy
  field as components/visual/GradientField, but one canvas whose four
  colours glide from one chapter's palette to the next, so the page needs a
  single WebGL context however many chapters it has.

  Under the canvas sits a stack of CSS gradients, one per chapter, that
  crossfade on their own: the first paint, the no-WebGL view and the
  reduced-motion view all come from it.
*/

const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

/* Mirrors the fragment shader in components/visual/GradientField.tsx. */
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

  float h = clamp(uv.y * 0.85 + (n1 - 0.5) * 0.75, 0.0, 1.0);
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.42, h));
  col = mix(col, c2, smoothstep(0.32, 0.72, h + (n2 - 0.5) * 0.3));
  col = mix(col, c3, smoothstep(0.62, 1.0, h + (n2 - 0.5) * 0.2));

  float g = hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5;
  col += g * u_grain;
  gl_FragColor = vec4(col, 1.0);
}
`;

function flat(p: Palette) {
  const out: number[] = [];
  for (const hex of p) {
    const n = parseInt(hex.slice(1), 16);
    out.push(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
  }
  return out;
}

export function ChapterField({
  palettes,
  active,
  seed = 7,
  grain = 0.07,
  speed = 0.8,
  className = "",
}: {
  palettes: Palette[];
  active: number;
  seed?: number;
  grain?: number;
  speed?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef(flat(palettes[active] ?? palettes[0]));
  const kick = useRef<() => void>(() => {});

  // Set up once. The palette only moves the target the loop glides toward.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      premultipliedAlpha: false,
      powerPreference: "low-power",
    });
    if (!gl || gl.isContextLost()) return;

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
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uCols = ["c0", "c1", "c2", "c3"].map((n) => gl.getUniformLocation(prog, n));
    gl.uniform1f(gl.getUniformLocation(prog, "u_seed"), seed);
    gl.uniform1f(gl.getUniformLocation(prog, "u_grain"), grain);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const current = target.current.slice();
    const setCols = () => {
      for (let i = 0; i < 4; i++) gl.uniform3f(uCols[i], current[i * 3], current[i * 3 + 1], current[i * 3 + 2]);
    };

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(2, Math.round(rect.width * dpr * 0.6));
      const h = Math.max(2, Math.round(rect.height * dpr * 0.6));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };
    resize();

    let raf = 0;
    let running = false;
    let visible = false;
    let last = performance.now();
    const start = last - seed * 1000;

    const draw = (now: number) => {
      // glide toward the chapter's palette, about a second and a half
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const k = reduce ? 1 : 1 - Math.exp(-dt / 0.55);
      for (let i = 0; i < 12; i++) current[i] += (target.current[i] - current[i]) * k;
      setCols();
      gl.uniform1f(uTime, reduce ? seed : ((now - start) / 1000) * speed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!canvas.dataset.ready) canvas.dataset.ready = "1";
    };
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    function play() {
      if (running || reduce) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
    function pause() {
      running = false;
      cancelAnimationFrame(raf);
    }
    // Reduced motion: no drift, but a new chapter still repaints once.
    kick.current = () => {
      if (!running) draw(performance.now());
    };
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
    const onLost = (e: Event) => {
      e.preventDefault();
      pause();
      delete canvas.dataset.ready;
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      pause();
      kick.current = () => {};
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, [seed, grain, speed]);

  useEffect(() => {
    target.current = flat(palettes[active] ?? palettes[0]);
    kick.current();
  }, [active, palettes]);

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {palettes.map((p, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[1400ms] ease-[var(--ease-soft)]"
          style={{ background: paletteCss(p), opacity: i === active ? 1 : 0 }}
        />
      ))}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100"
      />
    </div>
  );
}
