import type { CSSProperties } from "react";
import { StatusDot } from "./bits";
import { APPS, P, type Piece } from "./infra";
import s from "./lab.module.css";

/*
  Variant D: the relay as the heart of the system ("the beating heart of
  Hypercerts", Evelyn, roadmap call of 2026-08-31). Records flow out of the repositories,
  through the relay, to the shared services and on to the apps; writes go
  back along the top arc to the author's own repository. The moving dashes
  are CSS only and disappear under reduced motion. Wide screens get the
  map; narrow screens get the same flow as a column.
*/

const W = 1200;
const H = 540;
const READ = "#8fe3b5";
const WRITE = "#ff8a5c";

const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: `${((x - w / 2) / W) * 100}%`,
  top: `${((y - h / 2) / H) * 100}%`,
  width: `${(w / W) * 100}%`,
  height: `${(h / H) * 100}%`,
});

function Tile({ p, title, sub, className = "" }: { p?: Piece; title?: string; sub?: string; className?: string }) {
  return (
    <div
      className={`flex flex-col justify-center rounded-[14px] bg-night-2 px-4 py-3 ring-1 ring-inset ring-white/10 ${className}`}
    >
      <p className="flex items-center gap-2 text-[0.95rem] leading-tight tracking-[-0.01em] text-white">
        {p ? <StatusDot status={p.status} className={p.status === "live" ? "bg-[#5fd3a5]" : ""} /> : null}
        {p ? p.job : title}
      </p>
      <p className="t-mono mt-1 text-[0.66rem] leading-snug text-mist">{p ? `${p.name}${p.host && p.host !== p.name ? ` · ${p.host}` : ""}` : sub}</p>
    </div>
  );
}

function Flow({ d, color, delay, base = true, width = 2.5 }: { d: string; color: string; delay: number; base?: boolean; width?: number }) {
  return (
    <g>
      {base ? <path d={d} fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /> : null}
      <path
        d={d}
        pathLength={100}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className={s.comet}
        style={{ animationDelay: `${delay}s` }}
      />
    </g>
  );
}

function Heart({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 2.1} fill="url(#lab-glow)" />
      <circle cx={cx} cy={cy} r={r * 1.3} fill="none" stroke="#5fd3a5" strokeOpacity="0.5" strokeWidth="1.5" className={s.pulse} />
      <circle cx={cx} cy={cy} r={r * 1.3} fill="none" stroke="#5fd3a5" strokeOpacity="0.5" strokeWidth="1.5" className={s.pulse} style={{ animationDelay: "1.3s" }} />
      <circle cx={cx} cy={cy} r={r * 1.3} fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={r} fill="#0f2a22" stroke="#5fd3a5" strokeOpacity="0.7" strokeWidth="2" />
    </g>
  );
}

function Glow() {
  return (
    <defs>
      <radialGradient id="lab-glow">
        <stop offset="0%" stopColor="#2d8a6a" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#2d8a6a" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Wide() {
  const flows: [string, string, number][] = [
    ["M255 215 C360 215 400 262 482 262", READ, 0],
    ["M255 345 C360 345 400 298 482 298", READ, 1.1],
    ["M638 262 C700 262 690 150 755 150", READ, 0.5],
    ["M638 280 H755", READ, 1.7],
    ["M638 298 C700 298 690 410 755 410", READ, 2.4],
    ["M965 150 C995 150 990 200 1020 200", READ, 1.0],
    ["M965 280 H1020", READ, 2.0],
    ["M965 410 C995 410 990 360 1020 360", READ, 2.9],
  ];
  const writeArc = "M1105 150 C1105 40 150 60 150 172";
  return (
    <div className="relative mx-auto w-full" style={{ aspectRatio: `${W} / ${H}` }} aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
        <Glow />
        {flows.map(([d, c, t]) => (
          <Flow key={d} d={d} color={c} delay={t} />
        ))}
        <path d={writeArc} fill="none" stroke={WRITE} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
        <Flow d={writeArc} color={WRITE} delay={0.3} base={false} width={3} />
        <Heart cx={560} cy={280} r={62} />
      </svg>

      <div className="absolute" style={box(150, 215, 210, 86)}>
        <Tile p={P.pds} className="size-full" />
      </div>
      <div className="absolute" style={box(150, 345, 210, 86)}>
        <Tile p={P.otherPds} className="size-full" />
      </div>

      <div className="absolute grid place-items-center text-center" style={box(560, 280, 124, 124)}>
        <span>
          <span className="block text-[1.1rem] tracking-[-0.015em] text-white">Relay</span>
          <span className="t-mono mt-1 block text-[0.64rem] text-mist">and Jetstream</span>
        </span>
      </div>
      <div className="absolute text-center" style={box(560, 405, 300, 40)}>
        <p className="text-[0.86rem] leading-snug text-mist">Collects every new record once, for everyone</p>
      </div>

      <div className="absolute" style={box(860, 150, 210, 86)}>
        <Tile p={P.api} className="size-full" />
      </div>
      <div className="absolute" style={box(860, 280, 210, 86)}>
        <Tile p={P.labelers} className="size-full" />
      </div>
      <div className="absolute" style={box(860, 410, 210, 86)}>
        <Tile p={P.feeds} className="size-full" />
      </div>

      <div className="absolute" style={box(1105, 280, 170, 260)}>
        <div className="flex size-full flex-col justify-center rounded-[14px] bg-white px-5 py-4 text-ink">
          <p className="t-label text-[0.6rem] text-ink-3">Apps</p>
          <ul className="mt-3 space-y-1.5 text-[0.95rem] tracking-[-0.01em]">
            {APPS.map((a) => (
              <li key={a}>{a}</li>
            ))}
            <li className="text-ink-2">and yours</li>
          </ul>
        </div>
      </div>

      <div className="absolute flex justify-center" style={box(628, 66, 520, 44)}>
        <p className="rounded-[8px] bg-night px-3 py-1.5 text-center text-[0.84rem] leading-snug text-white/85 ring-1 ring-inset ring-[#ff8a5c]/40">
          Writes go back to the author&apos;s repository{" "}
          <span className="t-mono text-[0.66rem] text-mist">· Certified sign-in</span>
        </p>
      </div>

      {[
        [150, "Repositories"],
        [560, "The heart"],
        [860, "Shared services"],
        [1105, "Apps"],
      ].map(([x, t]) => (
        <p key={t} className="t-label absolute -translate-x-1/2 text-[0.6rem] text-white/70" style={{ left: `${((x as number) / W) * 100}%`, top: `${(478 / H) * 100}%` }}>
          {t}
        </p>
      ))}
    </div>
  );
}

/* Narrow screens: the same flow, top to bottom. */
function Join({ from, to }: { from: number[]; to: number[] }) {
  const paths = from.flatMap((a) => to.map((b) => `M${a} 0 C${a} 30 ${b} 26 ${b} 56`));
  return (
    <svg viewBox="0 0 300 56" preserveAspectRatio="none" className="block h-14 w-full overflow-visible" aria-hidden>
      {paths.map((d, i) => (
        <Flow key={d} d={d} color={READ} delay={i * 0.6} />
      ))}
    </svg>
  );
}

function Column() {
  return (
    <div aria-hidden>
      <div className="grid grid-cols-2 gap-2">
        <Tile title="Certified PDSs" sub="certified.one" />
        <Tile title="Independent PDSs" sub="any AT Protocol host" />
      </div>
      <Join from={[75, 225]} to={[150]} />
      <div className="relative mx-auto size-[150px]">
        <svg viewBox="0 0 150 150" className="absolute inset-0 size-full overflow-visible">
          <Glow />
          <Heart cx={75} cy={75} r={52} />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-center">
          <span>
            <span className="block text-[1.05rem] text-white">Relay</span>
            <span className="t-mono mt-1 block text-[0.62rem] text-mist">and Jetstream</span>
          </span>
        </span>
      </div>
      <Join from={[150]} to={[50, 150, 250]} />
      <div className="grid grid-cols-3 gap-2">
        <Tile title="Hypercerts API" sub="search and read" className="px-3" />
        <Tile title="Labelers" sub="flag and rate" className="px-3" />
        <Tile title="Feed Service" sub="ready-made feeds" className="px-3" />
      </div>
      <Join from={[50, 150, 250]} to={[150]} />
      <div className="rounded-[14px] bg-white px-5 py-4 text-ink">
        <p className="t-label text-[0.6rem] text-ink-3">Apps</p>
        <p className="mt-2 text-[0.95rem] leading-snug">{APPS.join(", ")}, and yours</p>
      </div>
      <p className="mt-4 flex items-start gap-2.5 text-[0.88rem] leading-snug text-white/85">
        <svg viewBox="0 0 16 16" className="mt-[2px] size-4 shrink-0" aria-hidden>
          <path d="M13 8a5 5 0 1 1-1.6-3.7M13 2.5v2.8h-2.8" fill="none" stroke={WRITE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>
          Writes go back to the author&apos;s own repository, through Certified sign-in and the group service.
        </span>
      </p>
    </div>
  );
}

export function Heartbeat() {
  return (
    <figure>
      <div className="hidden xl:block">
        <Wide />
      </div>
      <div className="mx-auto max-w-[560px] xl:hidden">
        <Column />
      </div>
      <figcaption className="sr-only">
        Records are written to repositories: Certified PDSs or any AT Protocol host. The Hypercerts Relay and
        Jetstream, at the centre, collect every new record once. They feed the Hypercerts API, the labelers and the
        Feed Service, which the apps read from: {APPS.join(", ")}, and yours. When an app writes, the record goes
        back to its author&apos;s own repository, through Certified sign-in and the group service.
      </figcaption>
    </figure>
  );
}

