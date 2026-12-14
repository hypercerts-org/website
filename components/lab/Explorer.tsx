"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { StatusTag } from "./bits";
import { APPS } from "./infra";
import { HOOK, N, type Node2, type NodeId } from "./infra2";
import { Tile2 } from "./Tile2";

/*
  D4: an explorer. Every piece is a button. Pick one (click, tap, Enter or
  Space) and the panel says what it does, who runs it and its status; the
  map lights the path into it and out of it, and dims the rest. Hovering or
  focusing a piece previews it. Columns follow a record's life: use, sign in
  and act, keep, carry, serve. On narrower screens the same pieces become an
  accordion grouped the same way.
*/

const W = 1200;
const H = 560;

type Kind = "write" | "read" | "identity" | "dev";
type Edge = { from: NodeId; to: NodeId; kind: Kind; d: string };

const COLOR: Record<Kind, string> = { write: "#e4572e", read: "#1e9a7a", identity: "#686762", dev: "#c88a12" };

const POS: Record<NodeId, [number, number, number, number]> = {
  apps: [110, 150, 190, 110],
  sdk: [110, 262, 190, 60],
  certifiedApp: [110, 400, 190, 64],
  signin: [335, 110, 190, 64],
  entryway: [335, 205, 190, 64],
  cgs: [335, 310, 190, 64],
  certPds: [565, 110, 190, 64],
  ownPds: [565, 205, 190, 64],
  plc: [565, 310, 190, 64],
  privateData: [565, 415, 190, 64],
  relay: [790, 160, 190, 80],
  jetstream: [790, 330, 190, 80],
  lexicons: [790, 465, 190, 64],
  labelers: [1030, 110, 190, 64],
  api: [1030, 290, 190, 64],
  feeds: [1030, 430, 190, 64],
};

/* right edge of a to left edge of b, as a smooth curve */
function link(a: NodeId, b: NodeId) {
  const [ax, ay, aw] = POS[a];
  const [bx, by, bw] = POS[b];
  const x1 = ax + aw / 2;
  const x2 = bx - bw / 2;
  const m = (x1 + x2) / 2;
  return `M${x1} ${ay} C${m} ${ay} ${m} ${by} ${x2} ${by}`;
}

const BACK = "V545 H30 Q8 545 8 523";

const EDGES: Edge[] = [
  { from: "apps", to: "signin", kind: "write", d: link("apps", "signin") },
  { from: "certifiedApp", to: "signin", kind: "write", d: "M205 400 C224 400 222 118 240 112" },
  { from: "apps", to: "cgs", kind: "write", d: link("apps", "cgs") },
  { from: "signin", to: "certPds", kind: "write", d: link("signin", "certPds") },
  { from: "cgs", to: "certPds", kind: "write", d: link("cgs", "certPds") },
  { from: "entryway", to: "certPds", kind: "dev", d: link("entryway", "certPds") },
  { from: "entryway", to: "ownPds", kind: "dev", d: link("entryway", "ownPds") },
  { from: "plc", to: "ownPds", kind: "identity", d: "M565 278 V239" },
  { from: "plc", to: "certPds", kind: "identity", d: "M660 300 C700 286 700 128 662 116" },
  { from: "certPds", to: "relay", kind: "read", d: link("certPds", "relay") },
  { from: "ownPds", to: "relay", kind: "read", d: link("ownPds", "relay") },
  { from: "relay", to: "jetstream", kind: "read", d: "M790 200 V288" },
  { from: "relay", to: "labelers", kind: "read", d: link("relay", "labelers") },
  { from: "jetstream", to: "api", kind: "read", d: link("jetstream", "api") },
  { from: "api", to: "feeds", kind: "read", d: "M1030 322 V396" },
  { from: "labelers", to: "feeds", kind: "read", d: "M1125 110 C1168 110 1168 430 1127 430" },
  { from: "labelers", to: "apps", kind: "read", d: "M1030 78 V40 Q1030 22 1012 22 H128 Q110 22 110 40 V93" },
  { from: "api", to: "apps", kind: "read", d: `M1125 290 C1176 290 1186 310 1186 350 V525 Q1186 545 1166 545 H30 Q8 545 8 523 V170 Q8 150 13 150` },
  { from: "feeds", to: "apps", kind: "read", d: `M1030 462 ${BACK} V170 Q8 150 13 150` },
  { from: "api", to: "sdk", kind: "dev", d: `M1030 462 ${BACK} V282 Q8 262 13 262` },
  { from: "sdk", to: "apps", kind: "dev", d: "M110 232 V207" },
];

/* below the keep and carry columns, then up the gap to the labelers */
const HOOK_EDGE = "M430 330 H446 Q458 330 458 342 V500 Q458 512 470 512 H898 Q910 512 910 500 V142 Q910 130 922 130 H935";

/* Apps start every write and end every read, so a path stops there. */
const ENDS = new Set<NodeId>(["apps", "certifiedApp"]);

function reach(sel: NodeId, dir: "up" | "down") {
  const nodes = new Set<NodeId>();
  const edges = new Set<number>();
  const queue: NodeId[] = [sel];
  while (queue.length) {
    const cur = queue.shift()!;
    EDGES.forEach((e, i) => {
      const [here, there] = dir === "down" ? [e.from, e.to] : [e.to, e.from];
      if (here !== cur) return;
      edges.add(i);
      if (!nodes.has(there) && there !== sel) {
        nodes.add(there);
        if (!ENDS.has(there)) queue.push(there);
      }
    });
  }
  return { nodes, edges };
}

const GROUPS: { name: string; ids: NodeId[] }[] = [
  { name: "Use", ids: ["apps", "sdk", "certifiedApp"] },
  { name: "Sign in and act", ids: ["signin", "entryway", "cgs"] },
  { name: "Keep", ids: ["certPds", "ownPds", "plc", "privateData"] },
  { name: "Carry", ids: ["relay", "jetstream", "lexicons"] },
  { name: "Serve", ids: ["labelers", "api", "feeds"] },
];

const box = (id: NodeId): CSSProperties => {
  const [x, y, w, h] = POS[id];
  return { left: `${((x - w / 2) / W) * 100}%`, top: `${((y - h / 2) / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` };
};

function names(ids: NodeId[]) {
  return ids.map((i) => N[i]);
}

export function Explorer() {
  const [sel, setSel] = useState<NodeId>("relay");
  const [peek, setPeek] = useState<NodeId | null>(null);
  const show = peek ?? sel;

  const { up, down } = useMemo(() => ({ up: reach(show, "up"), down: reach(show, "down") }), [show]);
  const lit = (id: NodeId) => id === show || up.nodes.has(id) || down.nodes.has(id);
  const litEdge = (i: number) => up.edges.has(i) || down.edges.has(i);

  const from = EDGES.filter((e) => e.to === show).map((e) => e.from);
  const into = EDGES.filter((e) => e.from === show).map((e) => e.to);
  const hookShown = show === "cgs" || show === "labelers";
  const n: Node2 = N[show];

  const detail = (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-[1.25rem] tracking-[-0.02em] text-ink">
          {n.job}
        </p>
        <StatusTag status={n.status} />
      </div>
      <p className="t-mono mt-1 text-[0.72rem] text-ink-3">
        {n.name}
        {n.host && n.host !== n.name ? ` · ${n.host}` : ""}
      </p>
      <dl className="mt-5 grid gap-5 text-[0.92rem] leading-relaxed md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <dt className="t-label text-[0.6rem] text-ink-3">What it does</dt>
          <dd className="mt-1.5 text-ink-2">
            {n.does}
            {show === "apps" ? ` ${APPS.join(", ")}.` : ""}
          </dd>
        </div>
        <div>
          <dt className="t-label text-[0.6rem] text-ink-3">Who runs it</dt>
          <dd className="mt-1.5 text-ink-2">{n.runBy}</dd>
        </div>
        <Rel label="Gets data from" ids={from} onPick={setSel} />
        <Rel label="Passes it to" ids={into} onPick={setSel} />
      </dl>
      {hookShown ? (
        <p className="mt-5 flex items-start gap-2 rounded-[10px] border border-dashed border-[#7a6cd0] bg-white px-3 py-2 text-[0.86rem] leading-snug text-[#4c3fa0]">
          {HOOK.note}
        </p>
      ) : null}
    </div>
  );

  return (
    <figure>
      <p className="sr-only" aria-live="polite">
        {`Selected: ${N[sel].job}, ${N[sel].name}.`}
      </p>
      <p className="sr-only">
        An explorer of the pieces that run Hypercerts and Certified. Choose a piece to read what it does, who runs it,
        its status, and which pieces it gets data from and passes data to.
      </p>

      {/* Wide screens: the map and a panel under it */}
      <div className="hidden xl:block">
        <div className="relative mx-auto w-full" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
            <defs>
              {(Object.keys(COLOR) as Kind[]).map((k) => (
                <marker key={k} id={`d4-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M1 1 L9 5 L1 9 Z" fill={COLOR[k]} />
                </marker>
              ))}
            </defs>
            {EDGES.map((e, i) => {
              const on = litEdge(i);
              return (
                <path
                  key={i}
                  d={e.d}
                  fill="none"
                  stroke={COLOR[e.kind]}
                  strokeWidth={on ? 2.5 : 1.5}
                  strokeOpacity={on ? 0.95 : 0.14}
                  strokeDasharray={e.kind === "dev" || e.kind === "identity" ? "4 5" : undefined}
                  markerEnd={on ? `url(#d4-${e.kind})` : undefined}
                  className="transition-[stroke-opacity] duration-300 motion-reduce:transition-none"
                />
              );
            })}
            {hookShown ? <path d={HOOK_EDGE} fill="none" stroke="#7a6cd0" strokeWidth="2" strokeDasharray="5 5" /> : null}
          </svg>

          {(Object.keys(POS) as NodeId[]).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={sel === id}
              aria-label={`${N[id].job}: ${N[id].name}${N[id].status === "dev" ? ", in development" : ""}`}
              onClick={() => setSel(id)}
              onMouseEnter={() => setPeek(id)}
              onMouseLeave={() => setPeek(null)}
              onFocus={() => setPeek(id)}
              onBlur={() => setPeek(null)}
              className={`absolute rounded-[12px] text-left transition-shadow duration-300 motion-reduce:transition-none ${
                sel === id
                  ? "shadow-[0_0_0_2px_#121211]"
                  : lit(id)
                    ? "shadow-[0_0_0_1.5px_#1e9a7a]"
                    : "hover:shadow-[0_0_0_1px_rgba(18,18,17,0.35)]"
              }`}
              style={box(id)}
            >
              {id === "apps" ? (
                <span className="flex size-full flex-col justify-center rounded-[12px] bg-ink px-4 text-white">
                  <span className="t-label text-[0.6rem] text-white/70">Apps and networks</span>
                  <span className="mt-1.5 text-[0.86rem] leading-snug">{APPS.join(", ")}, and yours</span>
                </span>
              ) : (
                <Tile2 n={N[id]} compact inline showHost={false} muted={!lit(id)} className="size-full" />
              )}
            </button>
          ))}
          {hookShown ? (
            <span
              className="t-mono absolute -translate-x-1/2 rounded-[6px] bg-white px-1.5 py-0.5 text-[0.64rem] text-[#4c3fa0] ring-1 ring-inset ring-[#7a6cd0]/60"
              style={{ left: `${(684 / W) * 100}%`, top: `${(503 / H) * 100}%` }}
              aria-hidden
            >
              {HOOK.label}, being explored
            </span>
          ) : null}
        </div>

        <div className="mt-6 rounded-[18px] bg-[#f5f4f0] p-6">{detail}</div>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.84rem] text-ink-2" aria-hidden>
          {(
            [
              ["write", "Writes"],
              ["read", "Reads"],
              ["identity", "Identity"],
              ["dev", "In development"],
            ] as [Kind, string][]
          ).map(([k, t]) => (
            <li key={k} className="flex items-center gap-2">
              <span className={`h-0 w-6 border-t-2 ${k === "dev" || k === "identity" ? "border-dashed" : ""}`} style={{ borderColor: COLOR[k] }} />
              {t}
            </li>
          ))}
          <li className="text-ink-3">Hover, focus or choose a piece to light its path.</li>
        </ul>
      </div>

      {/* Narrower screens: the same pieces as an accordion */}
      <div className="grid gap-6 xl:hidden">
        {GROUPS.map((g) => (
          <section key={g.name}>
            <p className="t-label text-[0.62rem] text-ink-3">{g.name}</p>
            <ul className="mt-3 grid gap-2">
              {g.ids.map((id) => {
                const open = sel === id;
                return (
                  <li key={id} className={`rounded-[14px] ${open ? "bg-[#f5f4f0] p-2" : ""}`}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`d4-panel-${id}`}
                      onClick={() => setSel(id)}
                      className="block w-full rounded-[12px] text-left"
                    >
                      <Tile2 n={N[id]} compact inline />
                    </button>
                    <div id={`d4-panel-${id}`} hidden={!open} className="px-2 pb-2 pt-4">
                      {open ? detail : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </figure>
  );
}

function Rel({ label, ids, onPick }: { label: string; ids: NodeId[]; onPick: (id: NodeId) => void }) {
  return (
    <div>
      <dt className="t-label text-[0.6rem] text-ink-3">{label}</dt>
      <dd className="mt-1.5">
        {ids.length ? (
          <ul className="flex flex-wrap gap-1.5">
            {names(ids).map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => onPick(p.id as NodeId)}
                  className="rounded-[6px] bg-white px-2 py-1 text-[0.84rem] text-ink ring-1 ring-inset ring-ink/[0.1] hover:ring-ink/30"
                >
                  {p.side === "apps" ? p.name : p.job}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <span className="text-[0.88rem] text-ink-3">Nothing on this map</span>
        )}
      </dd>
    </div>
  );
}
