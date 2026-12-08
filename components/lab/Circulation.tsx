import type { CSSProperties, ReactNode } from "react";
import { Host } from "./bits";
import { APPS } from "./infra";
import { N, type Node2, type NodeId } from "./infra2";
import s from "./lab.module.css";
import { Tile2 } from "./Tile2";

/*
  D2: circulation. One loop, left to right and back: the write side along the
  top (sign in, act for an organization, keep the records), the read side
  along the bottom (relay, Jetstream, API, feeds), the apps where it starts
  and ends. One pulse travels the whole loop; shorter ones run the branches.
  The PLC directory and the lexicons sit underneath, shared by everything.
  Wide screens get the map; narrower ones the same loop as a column.

  The geometry and wiring below are shared by every look, so D2, D2a and D2b
  can only differ in style:
  - light: D2, tinted cards and coloured lines;
  - dark: D2a, D's night treatment, a glowing pulse and a beating relay;
  - line: D2b, hairlines and outlines, one accent colour for the pulse.
*/

export type Look = "light" | "dark" | "line";
type Kind = "write" | "read" | "dev";

const W = 1200;
const H = 620;

/* ---------- shared geometry: change it here and all three move together ---------- */

const PATH = {
  loopWrite: "M166 120 H948",
  loopRead: "M948 120 C1040 120 1098 140 1098 170 V430 H166",
  yourself: "M330 80 C330 26 850 26 850 80",
  tap: "M1016 246 C980 246 990 330 948 330",
  ownToRelay: "M948 218 H1016",
  labelsToApps: "M752 330 H166",
  apiToApps: "M850 478 V494 Q850 508 836 508 H124 Q110 508 110 494 V483",
  labelsToFeeds: "M752 356 C700 356 640 362 640 388",
  relayToJetstream: "M1098 266 V378",
};

const EDGES: { d: string; kind: Kind }[] = [
  // write side
  { d: "M166 120 H230", kind: "write" },
  { d: "M428 120 H478", kind: "write" },
  { d: "M690 120 H750", kind: "write" },
  { d: PATH.yourself, kind: "write" },
  { d: "M330 160 V186", kind: "dev" },
  // read side
  { d: "M948 120 C1040 120 1098 140 1098 168", kind: "read" },
  { d: PATH.ownToRelay, kind: "read" },
  { d: PATH.relayToJetstream, kind: "read" },
  { d: "M1016 430 H950", kind: "read" },
  { d: "M752 430 H692", kind: "read" },
  { d: "M480 430 H168", kind: "read" },
  { d: PATH.tap, kind: "read" },
  { d: PATH.labelsToApps, kind: "read" },
  { d: PATH.apiToApps, kind: "read" },
  { d: PATH.labelsToFeeds, kind: "read" },
];

const COMETS: { d: string; kind: "write" | "read"; delay: number }[] = [
  { d: PATH.yourself, kind: "write", delay: 0.4 },
  { d: PATH.ownToRelay, kind: "read", delay: 1.2 },
  { d: PATH.tap, kind: "read", delay: 2.1 },
  { d: PATH.labelsToApps, kind: "read", delay: 0.8 },
  { d: PATH.apiToApps, kind: "read", delay: 2.6 },
];

const PLACES: { id: NodeId; x: number; y: number; w: number; h: number }[] = [
  { id: "signin", x: 330, y: 120, w: 196, h: 80 },
  { id: "entryway", x: 330, y: 226, w: 196, h: 76 },
  { id: "cgs", x: 585, y: 120, w: 210, h: 80 },
  { id: "certPds", x: 850, y: 120, w: 196, h: 80 },
  { id: "ownPds", x: 850, y: 218, w: 196, h: 72 },
  { id: "relay", x: 1098, y: 218, w: 164, h: 96 },
  { id: "labelers", x: 850, y: 332, w: 196, h: 84 },
  { id: "jetstream", x: 1098, y: 430, w: 164, h: 100 },
  { id: "api", x: 850, y: 434, w: 196, h: 88 },
  { id: "feeds", x: 585, y: 434, w: 210, h: 88 },
];

const PILLS: { x: number; y: number; text: string; kind: "write" | "read" }[] = [
  { x: 590, y: 40, text: "as yourself", kind: "write" },
  { x: 1098, y: 326, text: "firehose", kind: "read" },
  { x: 983, y: 402, text: "filtered", kind: "read" },
  { x: 985, y: 292, text: "via Tap", kind: "read" },
];

const APPS_BOX = [92, 290, 148, 380] as const;
const GROUND_BOX = [600, 566, 1160, 64] as const;
const REPO_RECT = { x: 738, y: 66, w: 224, h: 196 };
const REPO_LABEL = { x: 958, y: 52 };
const APP_NAMES = [...APPS, "certified.app"];

const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: `${((x - w / 2) / W) * 100}%`,
  top: `${((y - h / 2) / H) * 100}%`,
  width: `${(w / W) * 100}%`,
  height: `${(h / H) * 100}%`,
});

const at = (x: number, y: number): CSSProperties => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

/* ---------- the three looks ---------- */

const LOOK = {
  light: {
    marker: "d2",
    stroke: { write: "#e4572e", read: "#1e9a7a", dev: "#c88a12" },
    pulse: { write: "#e4572e", read: "#1e9a7a" },
    pill: { write: "#b23a17", read: "#0a6e55" },
    pillClass: "rounded-[6px] bg-white px-1.5 py-0.5 ring-1 ring-inset ring-ink/[0.08]",
    repo: { stroke: "#121211", opacity: 0.14 },
    repoLabel: "text-ink-3",
  },
  dark: {
    marker: "d2a",
    stroke: { write: "#ff8a5c", read: "#8fe3b5", dev: "#e0a526" },
    pulse: { write: "#ffb08f", read: "#b6f5d2" },
    pill: { write: "#ff9d75", read: "#8fe3b5" },
    pillClass: "rounded-[6px] bg-night px-1.5 py-0.5 ring-1 ring-inset ring-white/15",
    repo: { stroke: "#ffffff", opacity: 0.22 },
    repoLabel: "text-mist",
  },
  line: {
    marker: "d2b",
    stroke: { write: "#121211", read: "#121211", dev: "#c88a12" },
    pulse: { write: "#0a6e55", read: "#0a6e55" },
    pill: { write: "#5f5e59", read: "#5f5e59" },
    pillClass: "bg-white px-1",
    repo: { stroke: "#121211", opacity: 0.3 },
    repoLabel: "text-ink-3",
  },
} satisfies Record<Look, unknown>;

function Edge({ d, kind, look }: { d: string; kind: Kind; look: Look }) {
  const L = LOOK[look];
  if (kind === "dev") {
    return look === "line" ? (
      <path d={d} stroke={L.stroke.dev} strokeWidth="1.25" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
    ) : (
      <path d={d} stroke={L.stroke.dev} strokeWidth="2" strokeDasharray="3 4" />
    );
  }
  if (look === "line") {
    return (
      <path
        d={d}
        fill="none"
        stroke={L.stroke[kind]}
        strokeOpacity={0.6}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        markerEnd={`url(#${L.marker}-arrow)`}
      />
    );
  }
  return (
    <path
      d={d}
      fill="none"
      stroke={L.stroke[kind]}
      strokeOpacity={look === "dark" ? 0.4 : 0.45}
      strokeWidth="2"
      markerEnd={`url(#${L.marker}-arrow-${kind === "write" ? "w" : "r"})`}
    />
  );
}

function Markers({ look }: { look: Look }) {
  const L = LOOK[look];
  if (look === "line") {
    return (
      <marker id={`${L.marker}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M2 1.5 L9 5 L2 8.5" fill="none" stroke="#121211" strokeOpacity="0.75" strokeWidth="1.2" />
      </marker>
    );
  }
  return (
    <>
      {(
        [
          ["w", L.stroke.write],
          ["r", L.stroke.read],
        ] as const
      ).map(([k, c]) => (
        <marker key={k} id={`${L.marker}-arrow-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M1 1 L9 5 L1 9 Z" fill={c} fillOpacity="0.8" />
        </marker>
      ))}
    </>
  );
}

/* the pulse round the loop and the comets on the branches */
function Pulses({ look }: { look: Look }) {
  const L = LOOK[look];
  const glow = look === "dark" ? "url(#d2a-glow)" : undefined;
  const loopWidth = look === "line" ? 3 : 5;
  const cometWidth = look === "line" ? 2.5 : 4;
  return (
    <g filter={glow}>
      <path d={PATH.loopWrite} pathLength={100} fill="none" stroke={L.pulse.write} strokeWidth={loopWidth} strokeLinecap="round" className={s.loopWrite} />
      <path d={PATH.loopRead} pathLength={100} fill="none" stroke={L.pulse.read} strokeWidth={loopWidth} strokeLinecap="round" className={s.loopRead} />
      {COMETS.map((c) => (
        <path
          key={c.d}
          d={c.d}
          pathLength={100}
          fill="none"
          stroke={L.pulse[c.kind]}
          strokeWidth={cometWidth}
          strokeLinecap="round"
          className={s.comet}
          style={{ animationDelay: `${c.delay}s` }}
        />
      ))}
    </g>
  );
}

/* one piece, as each look draws it */
function Piece({ n, look, compact = false, className = "" }: { n: Node2; look: Look; compact?: boolean; className?: string }) {
  if (look === "line") return <LinePiece n={n} compact={compact} className={className} />;
  if (look === "dark") {
    return (
      <Tile2
        n={n}
        dark
        compact={compact}
        className={`${n.status === "live" ? "shadow-[0_0_28px_-10px_rgba(95,211,165,0.55)]" : ""} ${className}`}
      />
    );
  }
  return <Tile2 n={n} compact={compact} className={className} />;
}

/* D2b: an outline, a status mark and words. Live is a filled dot; in
   development a hollow amber ring, a dashed outline and the words. */
export function LinePiece({
  n,
  compact,
  className,
  edge = "border border-ink/25",
}: {
  n: Node2;
  compact: boolean;
  className: string;
  edge?: string;
}) {
  const dev = n.status === "dev";
  const mark =
    n.status === "live"
      ? "bg-accent"
      : dev
        ? "border-[1.5px] border-[#c88a12]"
        : "border-[1.5px] border-ink-3";
  const host = !dev && n.host && n.host !== n.name ? n.host : null;
  return (
    <div
      className={`flex flex-col justify-center rounded-[8px] ${compact ? "px-3 py-2.5" : "px-3.5 py-3"} ${
        dev ? "border border-dashed border-[#c88a12]" : edge
      } ${className}`}
    >
      <p className={`flex items-center gap-2 leading-tight tracking-[-0.01em] text-ink ${compact ? "text-[0.86rem]" : "text-[0.94rem]"}`}>
        <span className={`inline-block size-[7px] shrink-0 rounded-full ${mark}`} aria-hidden />
        {n.job}
      </p>
      <p className="t-mono mt-1 text-[0.66rem] leading-snug text-ink-3">
        {n.name}
        {dev ? <span className="text-[#8a5d00]">, in development</span> : null}
        {host ? (
          <>
            {" · "}
            <Host>{host}</Host>
          </>
        ) : null}
      </p>
    </div>
  );
}

export function AppsCard({ look }: { look: Look }) {
  const frame = {
    light: "bg-ink text-white",
    dark: "bg-white text-ink shadow-[0_0_48px_-12px_rgba(255,255,255,0.35)]",
    line: "border border-ink/70 text-ink",
  }[look];
  const muted = look === "light" ? "text-white/70" : "text-ink-3";
  return (
    <div className={`flex size-full flex-col justify-center px-4 py-4 ${look === "line" ? "rounded-[8px]" : "rounded-[14px]"} ${frame}`}>
      <p className={`t-label text-[0.6rem] ${muted}`}>Apps</p>
      <ul className="mt-3 space-y-1 text-[0.9rem] leading-snug tracking-[-0.01em]">
        {APP_NAMES.map((a) => (
          <li key={a}>{a}</li>
        ))}
        <li className={muted}>and yours</li>
      </ul>
    </div>
  );
}

function Ground({ n, look }: { n: Node2; look: Look }) {
  return (
    <p className={`flex min-w-0 items-baseline gap-2 text-[0.9rem] ${look === "dark" ? "text-white" : "text-ink"}`}>
      <span className="shrink-0">{n.job}</span>
      <span className={`t-mono truncate text-[0.66rem] ${look === "dark" ? "text-mist" : "text-ink-3"}`}>
        {n.name} · {n.host}
      </span>
    </p>
  );
}

function Wide({ look }: { look: Look }) {
  const L = LOOK[look];
  const ground = {
    light: "rounded-[14px] bg-tone px-5",
    dark: "rounded-[14px] bg-night-2 px-5 ring-1 ring-inset ring-white/10",
    line: "border-y border-ink/20",
  }[look];
  return (
    <div className="relative mx-auto w-full" style={{ aspectRatio: `${W} / ${H}` }} aria-hidden>
      {look === "dark" ? (
        /* the heart of the loop: a soft light behind the relay and Jetstream, beating */
        <span
          className={`absolute rounded-full bg-[#5fd3a5] blur-3xl ${s.beatGlow}`}
          style={box(1098, 324, 150, 300)}
        />
      ) : null}
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
        <defs>
          <Markers look={look} />
          {look === "dark" ? (
            <filter id="d2a-glow" filterUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          ) : null}
        </defs>

        {/* the repositories, as one group */}
        <rect
          x={REPO_RECT.x}
          y={REPO_RECT.y}
          width={REPO_RECT.w}
          height={REPO_RECT.h}
          rx={look === "line" ? 10 : 18}
          fill="none"
          stroke={L.repo.stroke}
          strokeOpacity={L.repo.opacity}
          strokeDasharray="4 5"
          vectorEffect={look === "line" ? "non-scaling-stroke" : undefined}
        />

        {EDGES.map((e) => (
          <Edge key={e.d} d={e.d} kind={e.kind} look={look} />
        ))}

        {look === "dark" ? (
          /* the relay to Jetstream stretch, beating */
          <path
            d={PATH.relayToJetstream}
            fill="none"
            stroke="#8fe3b5"
            strokeOpacity={0.6}
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#d2a-glow)"
            className={s.beat}
          />
        ) : null}

        <Pulses look={look} />
      </svg>

      {/* apps, where the loop starts and ends */}
      <div className="absolute" style={box(...APPS_BOX)}>
        <AppsCard look={look} />
      </div>

      {PLACES.map((p) => (
        <div key={p.id} className="absolute" style={box(p.x, p.y, p.w, p.h)}>
          <Piece n={N[p.id]} look={look} className={`size-full ${look === "line" ? "bg-white" : ""}`} />
        </div>
      ))}

      {PILLS.map((p) => (
        <span
          key={p.text}
          className={`t-mono absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[0.64rem] ${L.pillClass}`}
          style={{ ...at(p.x, p.y), color: L.pill[p.kind] }}
        >
          {p.text}
        </span>
      ))}
      <span
        className={`t-label absolute -translate-x-full -translate-y-1/2 text-[0.58rem] ${L.repoLabel}`}
        style={at(REPO_LABEL.x, REPO_LABEL.y)}
      >
        Repositories
      </span>

      {/* underneath everything */}
      <div className="absolute" style={box(...GROUND_BOX)}>
        <div className={`flex size-full items-center gap-6 ${ground}`}>
          <p className={`t-label shrink-0 text-[0.6rem] ${look === "dark" ? "text-mist" : "text-ink-2"}`}>Shared by everything</p>
          <Ground n={N.plc} look={look} />
          <Ground n={N.lexicons} look={look} />
        </div>
      </div>
    </div>
  );
}

/* ---------- narrower screens, and the text alternative: the same loop as a column ---------- */

function Arrow({ look, kind, label }: { look: Look; kind: "write" | "read"; label?: string }) {
  const color = look === "line" ? "#121211" : LOOK[look].stroke[kind];
  return (
    <div className="flex items-center gap-3 py-1.5 pl-5" aria-hidden>
      <svg viewBox="0 0 12 28" className="h-7 w-3 shrink-0">
        <path
          d="M6 0 V24 M1.5 19.5 L6 25 L10.5 19.5"
          fill="none"
          stroke={color}
          strokeOpacity={look === "line" ? 0.7 : 1}
          strokeWidth={look === "line" ? 1.25 : 2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label ? <span className={`t-mono text-[0.66rem] ${look === "dark" ? "text-mist" : "text-ink-3"}`}>{label}</span> : null}
    </div>
  );
}

const LANE = {
  light: { box: "bg-[#f5f4f0]", write: "#b23a17", read: "#0a6e55" },
  dark: { box: "bg-night-2 ring-1 ring-inset ring-white/10", write: "#ff9d75", read: "#8fe3b5" },
  line: { box: "border border-ink/15", write: "#5f5e59", read: "#5f5e59" },
};

function Lane({ look, kind, title, children }: { look: Look; kind: "write" | "read"; title: string; children: ReactNode }) {
  const color = LANE[look][kind];
  return (
    <section className={`rounded-[18px] p-4 md:p-5 ${LANE[look].box}`}>
      <p className="t-label flex items-center gap-2 text-[0.62rem]" style={{ color }}>
        <span className={`w-5 rounded-full ${look === "line" ? "h-px" : "h-[3px]"}`} style={{ background: color }} aria-hidden />
        {title}
      </p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Column({ look }: { look: Look }) {
  const apps = {
    light: "bg-ink text-white",
    dark: "bg-white text-ink",
    line: "border border-ink/70 text-ink",
  }[look];
  const appsSub = look === "light" ? "text-white/75" : "text-ink-2";
  const ground = {
    light: "rounded-[18px] bg-tone",
    dark: "rounded-[18px] bg-night-2 ring-1 ring-inset ring-white/10",
    line: "border-y border-ink/20",
  }[look];
  const piece = (id: NodeId) => <Piece n={N[id]} look={look} compact />;
  return (
    <div className="mx-auto grid max-w-[620px] gap-[var(--gutter)] xl:sr-only">
      <Lane look={look} kind="write" title="Write: from the app into the author's repository">
        <div className={`rounded-[12px] px-4 py-3 ${apps}`}>
          <p className="text-[0.94rem]">Apps</p>
          <p className={`mt-1 text-[0.82rem] ${appsSub}`}>{APP_NAMES.join(", ")}, and yours</p>
        </div>
        <Arrow look={look} kind="write" />
        <div className="grid grid-cols-2 gap-2">
          {piece("signin")}
          {piece("entryway")}
        </div>
        <Arrow look={look} kind="write" label="as yourself, or through the group service" />
        {piece("cgs")}
        <Arrow look={look} kind="write" />
        <div className="grid grid-cols-2 gap-2">
          {piece("certPds")}
          {piece("ownPds")}
        </div>
      </Lane>
      <Lane look={look} kind="read" title="Read: from every repository back to the apps">
        {piece("relay")}
        <Arrow look={look} kind="read" label="the firehose" />
        <div className="grid grid-cols-2 gap-2">
          {piece("jetstream")}
          {piece("labelers")}
        </div>
        <Arrow look={look} kind="read" label="Jetstream feeds the indexer" />
        <div className="grid grid-cols-2 gap-2">
          {piece("api")}
          {piece("feeds")}
        </div>
        <Arrow look={look} kind="read" label="back to the apps" />
      </Lane>
      <section className={`grid gap-2 p-4 sm:grid-cols-2 md:p-5 ${ground}`}>
        <p className={`t-label text-[0.62rem] sm:col-span-2 ${look === "dark" ? "text-mist" : "text-ink-2"}`}>Shared by everything</p>
        {piece("plc")}
        {piece("lexicons")}
      </section>
    </div>
  );
}

export function Circulation({ look = "light" }: { look?: Look }) {
  return (
    <figure>
      <div className="hidden xl:block">
        <Wide look={look} />
        {look === "line" ? (
          <p className="mt-6 max-w-[62ch] text-[0.88rem] leading-relaxed text-ink-2">
            Writes run along the top, from the apps into the author&apos;s repository. Reads return along the bottom, through
            the relay and Jetstream, to every app. Dashed outlines are in development; the moving mark is one change
            going round.
          </p>
        ) : null}
      </div>
      <Column look={look} />
    </figure>
  );
}
