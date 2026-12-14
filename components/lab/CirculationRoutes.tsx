"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { Host } from "./bits";
import { APPS } from "./infra";
import { N, type Node2 } from "./infra2";

/*
  D2c: D2b's line drawing with its own layout.
  - Sign-in is drawn as it will work with the entryway, still marked in
    development; what works today sits under it.
  - Writing a record is its own step. The record then takes one of two
    routes, as yourself or for an organization through a group account, and
    the routes join before one line carries it into the repositories.
  - On the way back the API's line to the apps is the main read. The feeds
    and the trust signals have their own lines; the trust signals also reach
    the indexer, which is how the feeds get them.
  The wide drawing scales as one picture (sizes in container units), and one
  clock moves one record around it. The list below it is the text
  alternative and the layout on narrower screens.
*/

/* ---------- D2c's own wording; the shared data stays as it is ---------- */

const CGS: Node2 = {
  ...N.cgs,
  job: "Write to a group account",
  does: "Members write under their own sign-in, and the audit log shows who wrote what.",
};
const CERT: Node2 = { ...N.certPds, job: "Hosted by Certified" };
const OWN: Node2 = { ...N.ownPds, job: "Or on any other server", name: "Another PDS", host: "connected to the relay" };
const JET: Node2 = { ...N.jetstream, job: "Filter the live stream" };
/* what Jetstream keeps; too long for its short line, so it sits in the box */
const JET_NOTE = "Keeps Hypercerts and Certified records";
const FEEDS: Node2 = { ...N.feeds, job: "Serve ready-made feeds" };
const LABELERS: Node2 = {
  ...N.labelers,
  job: "Publish trust signals",
  host: "activitylabeler.hypercerts.dev · orglabeler.hypercerts.dev",
};
const APP_NAMES = [...APPS, "certified.app"];
const STRIP = [
  { job: "Look up where an account is hosted", host: "PLC directory · plc.directory" },
  { job: "Define the record formats", host: "Lexicons · org.hypercerts.* · app.certified.*" },
];

const ACCENT = "#0a6e55";
const CYCLE = 7200;

/* ---------- geometry, in drawing units (the drawing is 1200 wide) ---------- */

const W = 1200;
const H = 814;
const u = (n: number) => `${(n / 12).toFixed(3)}cqw`;

const Y = { write: 220, self: 136, org: 304, read: 467, feeds: 610, labels: 668, toApi: 501 };

type BoxId = "apps" | "signin" | "step" | "cgs" | "group" | "relay" | "jet" | "api" | "feeds" | "labelers";
const BOX: Record<BoxId, { x: number; y: number; w: number; h: number }> = {
  apps: { x: 20, y: 42, w: 120, h: 676 },
  signin: { x: 154, y: 194, w: 196, h: 84 },
  step: { x: 364, y: 202, w: 116, h: 36 },
  cgs: { x: 668, y: 254, w: 182, h: 100 },
  group: { x: 952, y: 42, w: 228, h: 288 },
  relay: { x: 952, y: 412, w: 228, h: 110 },
  jet: { x: 668, y: 412, w: 190, h: 110 },
  api: { x: 364, y: 412, w: 210, h: 110 },
  feeds: { x: 364, y: 568, w: 210, h: 84 },
  labelers: { x: 952, y: 618, w: 228, h: 100 },
};

const EDGES: { d: string; main: boolean; arrow?: boolean }[] = [
  // writing: apps, sign-in, write a record, the fork, two routes, the join
  { d: `M140 ${Y.write} H152`, main: true },
  { d: `M350 ${Y.write} H362`, main: true },
  { d: `M480 ${Y.write} H494`, main: true, arrow: false },
  { d: `M494 ${Y.write} C508 ${Y.write} 508 ${Y.self} 522 ${Y.self} H850 C864 ${Y.self} 864 ${Y.write} 878 ${Y.write}`, main: true, arrow: false },
  { d: `M494 ${Y.write} C508 ${Y.write} 508 ${Y.org} 522 ${Y.org} H666`, main: true },
  { d: `M850 ${Y.org} C864 ${Y.org} 864 ${Y.write} 878 ${Y.write}`, main: true, arrow: false },
  { d: `M878 ${Y.write} H950`, main: true },
  // reading: out of the group, relay, Jetstream, API, apps
  { d: `M1066 330 V410`, main: true },
  { d: `M952 ${Y.read} H860`, main: true },
  { d: `M668 ${Y.read} H576`, main: true },
  { d: `M364 ${Y.read} H142`, main: true },
  // branches
  { d: `M469 522 V566`, main: false },
  { d: `M364 ${Y.feeds} H142`, main: false },
  { d: `M1066 522 V616`, main: false },
  { d: `M952 ${Y.labels} H142`, main: false },
  { d: `M621 ${Y.labels} V${Y.toApi + 12} Q621 ${Y.toApi} 609 ${Y.toApi} H576`, main: false },
];

/* the paths the record travels; they run on under the boxes, which hide it */
type MarkId = "mainA" | "mainB" | "signals" | "toApi" | "feeds";
const MARKS: Record<MarkId, string> = {
  mainA: `M60 ${Y.write} H494 C508 ${Y.write} 508 ${Y.self} 522 ${Y.self} H850 C864 ${Y.self} 864 ${Y.write} 878 ${Y.write} H1066 V${Y.read} H60`,
  mainB: `M60 ${Y.write} H494 C508 ${Y.write} 508 ${Y.org} 522 ${Y.org} H850 C864 ${Y.org} 864 ${Y.write} 878 ${Y.write} H1066 V${Y.read} H60`,
  signals: `M1066 ${Y.read} V${Y.labels} H60`,
  toApi: `M621 ${Y.labels} V${Y.toApi} H469`,
  feeds: `M469 ${Y.read} V${Y.feeds} H60`,
};

const pos = (b: { x: number; y: number; w: number; h: number }): CSSProperties => ({
  left: `${(b.x / W) * 100}%`,
  top: `${(b.y / H) * 100}%`,
  width: `${(b.w / W) * 100}%`,
  minHeight: `${(b.h / H) * 100}%`,
});
const at = (x: number, y: number): CSSProperties => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

/* ---------- small parts ---------- */

/* a record: a small document */
function Doc({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 6 8" className={`shrink-0 ${className}`} aria-hidden>
      <path d="M0.6 0.6 H3.9 L5.4 2.1 V7.4 H0.6 Z" fill="#fff" stroke={ACCENT} strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M1.7 3.7 H4.3 M1.7 5.4 H4.3" stroke={ACCENT} strokeWidth="0.7" />
    </svg>
  );
}

function Dot({ dev, className = "" }: { dev?: boolean; className?: string }) {
  return dev ? (
    <span className={`inline-block shrink-0 rounded-full border-2 border-[#9a6a00] ${className}`} aria-hidden />
  ) : (
    <span className={`inline-block shrink-0 rounded-full bg-accent ${className}`} aria-hidden />
  );
}

/* in the strip, names break only between segments, never inside one */
function Segments({ parts }: { parts: string[] }) {
  return (
    <>
      {parts.map((p, i) => (
        <span key={p}>
          <span className="whitespace-nowrap">
            {p}
            {i < parts.length - 1 ? " ·" : ""}
          </span>
          {i < parts.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/* a piece's name, then each of its hosts on a line of its own */
const hostParts = (n: Node2) => [n.name, ...(n.host && n.host !== n.name ? n.host.split(" · ") : [])];

/* one piece; `wide` sizes it with the drawing, otherwise for the list */
function Piece({
  n,
  wide = false,
  note,
  boxRef,
  style,
  className = "",
  top = false,
}: {
  n: Node2;
  note?: string;
  wide?: boolean;
  /* read-row boxes: titles share one line, whatever sits below them */
  top?: boolean;
  boxRef?: (el: HTMLDivElement | null) => void;
  style?: CSSProperties;
  className?: string;
}) {
  const dev = n.status === "dev";
  return (
    <div
      ref={boxRef}
      className={`flex flex-col ${top ? "justify-start" : "justify-center"} rounded-[8px] border bg-white transition-colors duration-150 motion-reduce:transition-none data-lit:border-accent ${
        dev ? "border-dashed border-[#9a6a00]" : "border-ink/30"
      } ${wide ? "" : "px-3 py-2.5"} ${className}`}
      style={wide ? { padding: `${u(10)} ${u(10)}`, ...style } : style}
    >
      <p
        className={`flex items-start leading-tight tracking-[-0.01em] text-ink ${wide ? "" : "gap-2 text-[0.9rem]"}`}
        style={wide ? { fontSize: u(14.4), gap: u(8) } : undefined}
      >
        <Dot dev={dev} className={DOT[wide ? "wide" : "list"]} />
        {n.job}
        <Comma />
      </p>
      {note ? (
        <p
          className={`mt-1 leading-snug text-ink-2 ${wide ? "" : "text-[0.8rem]"}`}
          style={wide ? { fontSize: u(12), paddingLeft: u(14.6) } : { paddingLeft: 16 }}
        >
          {note}
          <Comma />
        </p>
      ) : null}
      <p
        className={`t-mono mt-1 leading-snug text-ink-3 ${wide ? "" : "text-[0.75rem]"}`}
        style={wide ? { fontSize: u(10.5), paddingLeft: u(14.6) } : { paddingLeft: 16 }}
      >
        {hostParts(n).map((part, i) => (
          <span key={part} className={`block ${wide ? "whitespace-nowrap" : ""}`}>
            {i > 0 ? <Comma /> : null}
            {wide ? part : <Host>{part}</Host>}
            {dev && i === 0 ? <span className="text-[#8a5d00]">, in development</span> : null}
          </span>
        ))}
      </p>
    </div>
  );
}

/* stacked parts are separate lines on screen; a hidden comma keeps them apart when read aloud */
function Comma() {
  return <span className="sr-only">, </span>;
}

/* status dots sit on the first line of a title */
const DOT = { wide: "mt-[0.38em] size-[0.55cqw]", list: "mt-[0.34em] size-[8px]" };

/* sign-in: the entryway as it will work, and what works today */
function SignIn({ wide = false, boxRef }: { wide?: boolean; boxRef?: (el: HTMLDivElement | null) => void }) {
  const t = (n: number) => (wide ? { fontSize: u(n) } : undefined);
  return (
    <div className="flex flex-col" style={wide ? { gap: u(8) } : { gap: 8 }}>
      <div
        ref={boxRef}
        className={`rounded-[8px] border border-dashed border-[#9a6a00] bg-white transition-colors duration-150 motion-reduce:transition-none data-lit:border-accent ${wide ? "" : "px-3 py-2.5"}`}
        style={wide ? { padding: `${u(10)} ${u(12)}` } : undefined}
      >
        <p className={`flex items-start leading-tight tracking-[-0.01em] text-ink ${wide ? "" : "gap-2 text-[0.9rem]"}`} style={wide ? { ...t(14.4), gap: u(8) } : undefined}>
          <Dot dev className={DOT[wide ? "wide" : "list"]} />
          {N.signin.job}
          <Comma />
        </p>
        <p className={`t-mono mt-1 leading-snug text-ink-3 ${wide ? "" : "text-[0.75rem]"}`} style={wide ? { ...t(10.5), paddingLeft: u(14.6) } : { paddingLeft: 16 }}>
          {N.entryway.name}
          <span className="text-[#8a5d00]">, in development</span>
          <Comma />
        </p>
        <p className={`mt-1 leading-snug text-ink-2 ${wide ? "" : "text-[0.8rem]"}`} style={wide ? { ...t(12), paddingLeft: u(14.6) } : { paddingLeft: 16 }}>
          One sign-in across Certified and partner servers
        </p>
      </div>
      <div className={`rounded-[8px] border border-ink/15 bg-white ${wide ? "" : "px-3 py-2"}`} style={wide ? { padding: `${u(8)} ${u(12)}` } : undefined}>
        <p className={`t-label text-ink-3 ${wide ? "" : "text-[0.75rem]"}`} style={t(10.5)}>
          Works today
          <Comma />
        </p>
        <p className={`mt-1 flex items-start leading-tight text-ink ${wide ? "" : "gap-2 text-[0.85rem]"}`} style={wide ? { ...t(13), gap: u(8) } : undefined}>
          <Dot className={DOT[wide ? "wide" : "list"]} />
          Certified accounts
          <Comma />
        </p>
        <p className={`mt-1 leading-snug text-ink-2 ${wide ? "" : "text-[0.8rem]"}`} style={wide ? { ...t(12), paddingLeft: u(14.6) } : { paddingLeft: 16 }}>
          Bluesky and other AT Protocol accounts sign in at their own server
        </p>
      </div>
    </div>
  );
}

function WriteStep({ wide = false, boxRef }: { wide?: boolean; boxRef?: (el: HTMLDivElement | null) => void }) {
  return (
    <div
      ref={boxRef}
      className={`flex items-center justify-center rounded-[6px] border border-ink/50 bg-white leading-tight text-ink transition-colors duration-150 motion-reduce:transition-none data-lit:border-accent ${
        wide ? "size-full" : "w-fit gap-2 px-3 py-2 text-[0.85rem]"
      }`}
      style={wide ? { fontSize: u(12), gap: u(7) } : undefined}
    >
      <Doc className={wide ? "h-[0.8cqw] w-[0.6cqw]" : "h-[9px] w-[7px]"} />
      Write a record
    </div>
  );
}

function Key() {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem] text-ink-2" aria-hidden>
      <li className="flex items-center gap-2">
        <Dot className="size-[8px]" />
        Live
      </li>
      <li className="flex items-center gap-2">
        <span className="flex h-4 w-6 items-center justify-center rounded-[3px] border border-dashed border-[#9a6a00]">
          <Dot dev className="size-[8px]" />
        </span>
        In development
      </li>
      <li className="flex items-center gap-2">
        <span className="h-[2px] w-6 bg-ink/65" />
        Main loop
      </li>
      <li className="flex items-center gap-2">
        <span className="h-[1.25px] w-6 bg-ink/65" />
        Branch
      </li>
      <li className="flex items-center gap-2">
        <Doc className="h-[10px] w-[8px]" />
        Record
      </li>
    </ul>
  );
}

/* ---------- motion: one clock, one record ---------- */

const REDUCE = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(REDUCE);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );
}

type Interval = { box: BoxId; a: number; b: number };

function measure(el: SVGPathElement) {
  const len = el.getTotalLength();
  const inside: Interval[] = [];
  const open: Partial<Record<BoxId, number>> = {};
  for (let s = 0; s <= len; s += 2) {
    const p = el.getPointAtLength(s);
    for (const id of Object.keys(BOX) as BoxId[]) {
      const b = BOX[id];
      const hit = p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
      if (hit && open[id] === undefined) open[id] = s;
      if (!hit && open[id] !== undefined) {
        inside.push({ box: id, a: open[id]!, b: s });
        delete open[id];
      }
    }
  }
  for (const id of Object.keys(open) as BoxId[]) inside.push({ box: id, a: open[id]!, b: len });
  return { len, inside };
}

function nearest(el: SVGPathElement, x: number, y: number) {
  const len = el.getTotalLength();
  let best = 0;
  let d = Infinity;
  for (let s = 0; s <= len; s += 2) {
    const p = el.getPointAtLength(s);
    const e = (p.x - x) ** 2 + (p.y - y) ** 2;
    if (e < d) {
      d = e;
      best = s;
    }
  }
  return best;
}

/* ---------- the wide drawing ---------- */

function Wide({
  markRef,
  boxRef,
  showMarks,
}: {
  markRef: (id: MarkId) => (el: SVGPathElement | null) => void;
  boxRef: (id: BoxId) => (el: HTMLDivElement | null) => void;
  showMarks: boolean;
}) {
  return (
    <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }} aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
        <defs>
          <marker id="d2c-main" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M2 1.5 L9 5 L2 8.5" fill="none" stroke="#121211" strokeOpacity="0.65" strokeWidth="1.3" />
          </marker>
          <marker id="d2c-branch" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M2 1.5 L9 5 L2 8.5" fill="none" stroke="#121211" strokeOpacity="0.65" strokeWidth="1.25" />
          </marker>
        </defs>
        {EDGES.map((e) => (
          <path
            key={e.d}
            d={e.d}
            fill="none"
            stroke="#121211"
            strokeOpacity={0.65}
            strokeWidth={e.main ? 1.75 : 1.25}
            vectorEffect="non-scaling-stroke"
            markerEnd={e.arrow === false ? undefined : `url(#${e.main ? "d2c-main" : "d2c-branch"})`}
          />
        ))}
        <circle cx="494" cy={Y.write} r="4" fill="#121211" />
        <circle cx="878" cy={Y.write} r="4" fill="#121211" />
        <circle cx="621" cy={Y.labels} r="3" fill="#121211" fillOpacity="0.65" />
        {showMarks
          ? (Object.keys(MARKS) as MarkId[]).map((id) => (
              <path
                key={id}
                ref={markRef(id)}
                d={MARKS[id]}
                fill="none"
                stroke={ACCENT}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="24 9999"
                strokeDashoffset="24"
                visibility="hidden"
              />
            ))
          : null}
      </svg>

      {/* apps, where every record starts and ends */}
      <div
        ref={boxRef("apps")}
        className="absolute flex flex-col rounded-[8px] border border-ink/70 bg-white text-ink transition-colors duration-150 motion-reduce:transition-none data-lit:border-accent"
        style={{ ...pos(BOX.apps), padding: `${u(12)} ${u(13)}` }}
      >
        <p className="t-label text-ink-2" style={{ fontSize: u(10.5) }}>
          Apps
        </p>
        <ul className="leading-snug tracking-[-0.01em]" style={{ fontSize: u(13.5), marginTop: u(10) }}>
          {APP_NAMES.map((a) => (
            <li key={a} style={{ marginTop: u(3) }}>
              {a}
            </li>
          ))}
          <li className="text-ink-2" style={{ marginTop: u(3) }}>
            and yours
          </li>
        </ul>
      </div>

      <div className="absolute" style={{ ...pos(BOX.signin), minHeight: undefined }}>
        <SignIn wide boxRef={boxRef("signin")} />
      </div>
      <div className="absolute" style={{ ...pos(BOX.step), height: `${(BOX.step.h / H) * 100}%` }}>
        <WriteStep wide boxRef={boxRef("step")} />
      </div>

      <Piece n={CGS} wide boxRef={boxRef("cgs")} className="absolute" style={pos(BOX.cgs)} />

      {/* the repositories: one group, one way in, one way out */}
      <div
        ref={boxRef("group")}
        className="absolute rounded-[8px] border border-ink/60 bg-white transition-colors duration-150 motion-reduce:transition-none data-lit:border-accent"
        style={{ ...pos(BOX.group), padding: `${u(12)} ${u(8)}` }}
      >
        <div style={{ minHeight: u(68), padding: `0 ${u(4)}` }}>
          <p className="t-label text-ink-2" style={{ fontSize: u(10.5) }}>
            Repositories
          </p>
          <p className="leading-tight tracking-[-0.01em] text-ink" style={{ fontSize: u(14.4), marginTop: u(4) }}>
            Yours, or your organization&apos;s
          </p>
        </div>
        <Piece n={CERT} wide className="border-ink/20" style={{ minHeight: u(80) }} />
        <div style={{ height: u(36) }} />
        <Piece n={OWN} wide className="border-ink/20" style={{ minHeight: u(80) }} />
      </div>

      <Piece n={N.relay} wide top boxRef={boxRef("relay")} className="absolute" style={pos(BOX.relay)} />
      <Piece n={JET} note={JET_NOTE} wide top boxRef={boxRef("jet")} className="absolute" style={pos(BOX.jet)} />
      <Piece n={N.api} wide top boxRef={boxRef("api")} className="absolute" style={pos(BOX.api)} />
      <Piece n={FEEDS} wide boxRef={boxRef("feeds")} className="absolute" style={pos(BOX.feeds)} />
      <Piece n={LABELERS} wide boxRef={boxRef("labelers")} className="absolute" style={pos(BOX.labelers)} />

      {/* the record, on its way in */}
      <span className="absolute -translate-x-1/2 -translate-y-1/2" style={{ ...at(914, Y.write), width: u(15), height: u(20) }}>
        <Doc className="block size-full" />
      </span>

      {/* route names sit just above their lines, which run unbroken */}
      {[
        { y: Y.self, text: "As yourself" },
        { y: Y.org, text: "For an organization" },
      ].map((r) => (
        <span
          key={r.text}
          className="t-label absolute -translate-y-full whitespace-nowrap leading-none text-ink"
          style={{ ...at(530, r.y - 5), fontSize: u(10.5) }}
        >
          {r.text}
        </span>
      ))}
      {[
        { x: 905, y: Y.read, text: "firehose" },
        { x: 214, y: Y.read, text: "back to every app" },
        { x: 790, y: Y.labels, text: "trust signals" },
      ].map((n) => (
        <span
          key={n.text}
          className="t-mono absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-white text-ink-2"
          style={{ ...at(n.x, n.y), fontSize: u(10.5), padding: `0 ${u(5)}` }}
        >
          {n.text}
        </span>
      ))}
      <span
        className="t-mono absolute -translate-y-1/2 leading-snug whitespace-nowrap text-ink-2"
        style={{ ...at(477, 545), fontSize: u(10.5) }}
      >
        records and
        <br />
        trust signals
      </span>

      {/* shared with the whole network */}
      <div className="absolute flex items-center border-y border-ink/20" style={{ ...pos({ x: 20, y: 742, w: 1160, h: 56 }), gap: u(28) }}>
        <p className="t-label shrink-0 text-ink-2" style={{ fontSize: u(10.5) }}>
          Shared with the whole network
        </p>
        {STRIP.map((s) => (
          <p key={s.job} className="flex min-w-0 items-baseline text-ink" style={{ fontSize: u(13.5), gap: u(8) }}>
            <span className="shrink-0">{s.job}</span>
            <span className="t-mono text-ink-3" style={{ fontSize: u(10.5) }}>
              <Segments parts={s.host.split(" · ")} />
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}

/* ---------- the list: narrower screens, and the text alternative ---------- */

function Down({ children, main = true }: { children?: ReactNode; main?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-1.5 pl-5">
      <svg viewBox="0 0 12 28" className="h-7 w-3 shrink-0" aria-hidden>
        <path
          d="M6 0 V24 M1.5 19.5 L6 25 L10.5 19.5"
          fill="none"
          stroke="#121211"
          strokeOpacity={0.65}
          strokeWidth={main ? 1.75 : 1}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {children ? <span className="flex flex-wrap items-center gap-2 text-[0.8rem] text-ink-2">{children}</span> : null}
    </div>
  );
}

function AppsBox({ note }: { note?: string }) {
  return (
    <div className="rounded-[8px] border border-ink/70 px-4 py-3 text-ink">
      <p className="t-label text-[0.75rem] text-ink-2">Apps</p>
      <p className="mt-1 text-[0.9rem] leading-snug">{note ?? `${APP_NAMES.join(", ")}, and yours`}</p>
    </div>
  );
}

function List() {
  const h4 = "t-label text-[0.75rem] text-ink-2";
  const tag = "t-mono inline-flex rounded-[6px] px-2 py-1 text-[0.75rem] text-ink-2 ring-1 ring-inset ring-ink/15";
  return (
    <div className="mx-auto grid max-w-[620px] gap-[var(--gutter)]">
      <section className="rounded-[8px] border border-ink/15 p-4 md:p-5">
        <h3 className="text-[1rem] tracking-[-0.01em] text-ink">Writing a record</h3>
        <ol className="mt-3">
          <li>
            <AppsBox />
          </li>
          <li>
            <Down>first</Down>
            <SignIn />
          </li>
          <li>
            <Down>then</Down>
            <WriteStep />
          </li>
          <li>
            <Down>the record takes one of two routes</Down>
            <ul className="grid gap-2 sm:grid-cols-2">
              <li className="rounded-[8px] border border-ink/15 p-3">
                <h4 className={h4}>As yourself</h4>
                <p className="mt-2 text-[0.85rem] leading-snug text-ink-2">It goes straight into your own repository.</p>
              </li>
              <li className="flex flex-col gap-2 rounded-[8px] border border-ink/15 p-3">
                <h4 className={h4}>For an organization</h4>
                <Piece n={CGS} />
                <p className="text-[0.85rem] leading-snug text-ink-2">
                  It goes into the organization&apos;s repository. {CGS.does}
                </p>
              </li>
            </ul>
          </li>
          <li>
            <Down>
              either way, the record goes into a repository
              <Doc className="h-[10px] w-[8px]" />
            </Down>
            <div className="rounded-[8px] border border-ink/60 p-3">
              <h4 className={h4}>Repositories</h4>
              <p className="mt-1 text-[0.95rem] leading-snug text-ink">Yours, or your organization&apos;s</p>
              <p className="mt-0.5 text-[0.8rem] leading-snug text-ink-2">Each holds signed records.</p>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                <li>
                  <Piece n={CERT} className="h-full border-ink/20" />
                </li>
                <li>
                  <Piece n={OWN} className="h-full border-ink/20" />
                </li>
              </ul>
            </div>
          </li>
        </ol>
      </section>

      <section className="rounded-[8px] border border-ink/15 p-4 md:p-5">
        <h3 className="text-[1rem] tracking-[-0.01em] text-ink">Reading it back</h3>
        <ol className="mt-1">
          <li>
            <Down>from the repositories</Down>
            <Piece n={N.relay} />
          </li>
          <li>
            <Down>fed by the firehose</Down>
            <Piece n={JET} note={JET_NOTE} />
          </li>
          <li>
            <Down>the filtered stream is indexed</Down>
            <Piece n={N.api} />
          </li>
          <li>
            <Down>back to every app</Down>
            <AppsBox note="Any of them can read it, not only the one it was written in" />
          </li>
        </ol>
        <h4 className={`${h4} mt-6`}>Branches</h4>
        <ul className="mt-2.5 grid gap-5">
          <li>
            <p className={tag}>from the relay</p>
            <Piece n={LABELERS} className="mt-2" />
            <p className="mt-1.5 text-[0.8rem] leading-snug text-ink-2">
              Watches every change on the relay, through Tap. Its trust signals go to the indexer and straight to the apps.
            </p>
          </li>
          <li>
            <p className={tag}>from the indexer</p>
            <Piece n={FEEDS} className="mt-2" />
            <p className="mt-1.5 text-[0.8rem] leading-snug text-ink-2">
              Reads the indexed records and trust signals, and sends its feeds straight to the apps.
            </p>
          </li>
        </ul>
      </section>

      <section className="border-y border-ink/20 p-4 md:p-5">
        <h3 className={h4}>Shared with the whole network</h3>
        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {STRIP.map((s) => (
            <li key={s.job} className="rounded-[8px] border border-ink/20 px-3 py-2.5">
              <p className="text-[0.9rem] leading-tight text-ink">
                {s.job}
                <Comma />
              </p>
              <p className="t-mono mt-1 text-[0.75rem] leading-snug text-ink-3">
                <Segments parts={s.host.split(" · ")} />
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ---------- the figure ---------- */

export function CirculationRoutes() {
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [asList, setAsList] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const paused = choice === "pause";
  const running = onScreen && !paused && !reduced && !asList;

  const wideRef = useRef<HTMLDivElement>(null);
  const marks = useRef<Partial<Record<MarkId, SVGPathElement | null>>>({});
  const boxes = useRef<Partial<Record<BoxId, HTMLDivElement | null>>>({});
  const elapsed = useRef(0);

  const markRef = (id: MarkId) => (el: SVGPathElement | null) => {
    marks.current[id] = el;
  };
  const boxRef = (id: BoxId) => (el: HTMLDivElement | null) => {
    boxes.current[id] = el;
  };

  // pause when the drawing is off screen or the tab is hidden
  useEffect(() => {
    const el = wideRef.current;
    if (!el) return;
    let visible = false;
    const sync = () => setOnScreen(visible && document.visibilityState === "visible");
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const els = marks.current;
    const ids = Object.keys(MARKS) as MarkId[];
    if (ids.some((id) => !els[id])) return;
    const m = Object.fromEntries(ids.map((id) => [id, measure(els[id]!)])) as Record<MarkId, ReturnType<typeof measure>>;
    // one speed for the whole record: the main loop takes 75% of the cycle
    const v = Math.max(m.mainA.len, m.mainB.len) / (CYCLE * 0.75);
    const relayAt = { mainA: nearest(els.mainA!, 1066, Y.read), mainB: nearest(els.mainB!, 1066, Y.read) };
    const forkAt = nearest(els.signals!, 621, Y.labels);
    // pick up whatever was lit when the motion last stopped
    const lit = new Set((Object.keys(BOX) as BoxId[]).filter((id) => boxes.current[id]?.hasAttribute("data-lit")));
    // a box takes the accent while the record is inside it, for at least 300ms
    const hold = 300 * v;

    let last = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      elapsed.current += now - last;
      last = now;
      const cycle = Math.floor(elapsed.current / CYCLE);
      const t = elapsed.current % CYCLE;
      // the two write routes take turns
      const main: "mainA" | "mainB" = cycle % 2 === 0 ? "mainA" : "mainB";
      // branches start where the record reaches them: the trust signals at the relay,
      // their line into the indexer at the fork, and the feeds once the trust signals arrive
      const tRelay = relayAt[main] / v;
      const tFork = tRelay + forkAt / v;
      const tFeeds = tFork + m.toApi.len / v;
      const head: Record<MarkId, number> = {
        mainA: main === "mainA" ? t * v : -1,
        mainB: main === "mainB" ? t * v : -1,
        signals: (t - tRelay) * v,
        toApi: (t - tFork) * v,
        feeds: (t - tFeeds) * v,
      };
      const now_lit = new Set<BoxId>();
      for (const id of ids) {
        const el = els[id]!;
        const s = head[id];
        const on = s >= 0 && s <= m[id].len + 24;
        el.setAttribute("visibility", on ? "visible" : "hidden");
        if (on) el.setAttribute("stroke-dashoffset", String(24 - s));
        if (on) for (const iv of m[id].inside) if (s >= iv.a && s <= Math.max(iv.b + 6, iv.a + hold)) now_lit.add(iv.box);
      }
      for (const id of Object.keys(BOX) as BoxId[]) {
        const should = now_lit.has(id);
        if (should !== lit.has(id)) {
          const el = boxes.current[id];
          if (should) {
            el?.setAttribute("data-lit", "");
            lit.add(id);
          } else {
            el?.removeAttribute("data-lit");
            lit.delete(id);
          }
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame((n) => {
      last = n;
      frame(n);
    });
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const button =
    "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[0.78rem] text-ink ring-1 ring-inset ring-ink/25 transition-colors hover:bg-tone";

  return (
    <figure aria-label="How a record is written and read back across Certified and Hypercerts">
      {/* the key, controls and caption line up with the drawing's outer boxes */}
      <div
        className={`mx-auto mb-5 flex max-w-[620px] flex-wrap items-center justify-between gap-x-6 gap-y-3 ${
          asList ? "" : "xl:mx-0 xl:max-w-none xl:px-[1.667%]"
        }`}
      >
        <Key />
        <div className="hidden items-center gap-2 xl:flex">
          {!reduced && !asList ? (
            <button type="button" className={button} onClick={() => setChoice(paused ? "play" : "pause")}>
              {paused ? (
                <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                  <path d="M3 1.8v8.4L10 6z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                  <path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" />
                </svg>
              )}
              {paused ? "Play" : "Pause"}
              <span className="sr-only"> the animation</span>
            </button>
          ) : null}
          <button type="button" className={button} onClick={() => setAsList(!asList)}>
            {asList ? "Show as a drawing" : "Show as a list"}
          </button>
        </div>
      </div>

      <div ref={wideRef} className={`@container hidden ${asList ? "" : "xl:block"}`}>
        <Wide markRef={markRef} boxRef={boxRef} showMarks={!reduced} />
      </div>
      <div className={asList ? "" : "xl:sr-only"}>
        <List />
      </div>

      <figcaption
        className={`mx-auto mt-6 max-w-[620px] text-[0.88rem] leading-relaxed text-ink-2 ${
          asList ? "" : "xl:mr-0 xl:ml-[1.667%] xl:max-w-[68ch]"
        }`}
      >
        After signing in, you write a record. Written as yourself, it goes into your own repository; written for an
        organization, it goes through the group service into the organization&apos;s repository. Either kind can be
        hosted by Certified or on any other server connected to the relay. Sign-in is drawn as it will work once the
        entryway is ready; today it covers the accounts Certified hosts, and Bluesky and other AT Protocol accounts sign in at their own server.
        Reads come back to every app, not only the one the record was written in: the API&apos;s line is the main one,
        and the feeds and the trust signals have their own.
        {/* only true where the drawing moves */}
        <span className={asList || reduced ? "hidden" : "hidden xl:inline"}>
          {" "}
          In the drawing, the moving mark is one record going around. It takes the two write routes in turn, and on the
          way back it follows every branch.
        </span>
      </figcaption>
    </figure>
  );
}
