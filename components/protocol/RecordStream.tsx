"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

/*
  An illustrative live stream of records, the way a builder sees the network:
  one line per record, its lexicon, its author and what it says. New records
  push in from the top while the panel is on screen. It holds still while the
  pointer or focus is inside it, it can be paused, and under reduced motion it
  starts paused and never animates.
*/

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

type Event = { nsid: string; dot: string; handle: string; text: string };

const EVENTS: Event[] = [
  { nsid: "org.hypercerts.claim.activity", dot: "#1e9a7a", handle: "riverbank.example", text: "Riverbank food forest, season two" },
  { nsid: "org.hypercerts.funding.receipt", dot: "#e4572e", handle: "commons-round.example", text: "Donation, 120 USD, matched" },
  { nsid: "org.hypercerts.context.evaluation", dot: "#f49a5b", handle: "landtrust.example", text: "Site visit: 520 ha planted, 81% survival" },
  { nsid: "app.certified.badge.award", dot: "#8b7fd6", handle: "peer-network.example", text: "Member in good standing" },
  { nsid: "org.hypercerts.context.attachment", dot: "#9ccbe6", handle: "openmaps.example", text: "Update: 120 community gardens mapped" },
  { nsid: "org.hypercerts.context.measurement", dot: "#f7c948", handle: "soil-lab.example", text: "Soil carbon, 0 to 30 cm, 14 plots" },
  { nsid: "app.certified.actor.organization", dot: "#d9d6cc", handle: "makers-coop.example", text: "Cooperative, founded 2019" },
  { nsid: "org.hypercerts.funding.receipt", dot: "#e4572e", handle: "city-fund.example", text: "Grant, 6,000 EUR, bank transfer" },
  { nsid: "org.hypercerts.claim.activity", dot: "#1e9a7a", handle: "newsroom.example", text: "Local water reporting, 2026" },
  { nsid: "org.hypercerts.context.evaluation", dot: "#f49a5b", handle: "audit-guild.example", text: "Security review of release 3.2" },
  { nsid: "org.hypercerts.claim.contribution", dot: "#6cbf5a", handle: "riverbank.example", text: "Nursery team, 14 volunteers" },
  { nsid: "app.certified.location", dot: "#7fd6c0", handle: "riverbank.example", text: "Plot boundary, GeoJSON" },
  { nsid: "org.hypercerts.collection", dot: "#b9e886", handle: "commons-round.example", text: "Spring round, 48 projects" },
  { nsid: "app.certified.badge.award", dot: "#8b7fd6", handle: "enterprise-net.example", text: "Network member since 2024" },
];

const VISIBLE = 7;
const BASE = 14 * 3600 + 2 * 60 + 7; // 14:02:07, a fixed start so server and client agree

function clock(seq: number) {
  const t = BASE + seq * 3 + ((seq * 7) % 5);
  const h = Math.floor(t / 3600) % 24;
  const m = Math.floor(t / 60) % 60;
  const s = t % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

type Row = { seq: number; e: Event };

function initial(): Row[] {
  return Array.from({ length: VISIBLE }, (_, i) => {
    const seq = VISIBLE - 1 - i;
    return { seq, e: EVENTS[seq % EVENTS.length] };
  });
}

function StreamRow({ row, fresh }: { row: Row; fresh: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!fresh || !el || typeof el.animate !== "function") return;
    const h = el.offsetHeight;
    el.animate(
      [
        { height: "0px", opacity: 0, filter: "blur(3px)" },
        { height: `${h}px`, opacity: 1, filter: "blur(0px)" },
      ],
      { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    // Only the first paint of a row animates.
  }, [fresh]);

  const { e } = row;
  return (
    <li ref={ref} className="overflow-hidden">
      <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-1 border-b border-white/[0.06] px-4 py-3 md:grid-cols-[auto_minmax(0,15.5rem)_1fr] md:px-5">
        <span className="t-mono t-num pt-px text-[0.68rem] text-white/55">{clock(row.seq)}</span>
        <span className="flex min-w-0 items-center gap-2">
          <span className="size-1.5 shrink-0 rounded-full" style={{ background: e.dot }} aria-hidden />
          <span className="t-mono truncate text-[0.7rem] text-[#b9e886]/90">{e.nsid}</span>
        </span>
        <span className="col-start-2 min-w-0 md:col-start-3">
          <span className="block truncate text-[0.86rem] leading-snug text-white/90">{e.text}</span>
          <span className="t-mono block truncate text-[0.66rem] text-white/55">@{e.handle}</span>
        </span>
      </div>
    </li>
  );
}

export function RecordStream({ className = "" }: { className?: string }) {
  const [rows, setRows] = useState<Row[]>(initial);
  const [fresh, setFresh] = useState<number | null>(null);
  const [onScreen, setOnScreen] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  // null until the visitor chooses; reduced motion starts paused
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const reduced = useReducedMotion();
  const paused = choice ? choice === "pause" : reduced;
  const running = onScreen && !paused && !hover && !focus;
  const root = useRef<HTMLDivElement>(null);
  const seqRef = useRef(VISIBLE - 1);

  useEffect(() => {
    const el = root.current;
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
    const id = window.setInterval(() => {
      const seq = ++seqRef.current;
      setFresh(reduced ? null : seq);
      setRows((prev) => [{ seq, e: EVENTS[seq % EVENTS.length] }, ...prev].slice(0, VISIBLE + 2));
    }, 2400);
    return () => window.clearInterval(id);
  }, [running, reduced]);

  return (
    <div
      ref={root}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false);
      }}
      className={`overflow-hidden rounded-[18px] bg-[#070b09]/70 ring-1 ring-inset ring-white/[0.08] backdrop-blur-md ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.08] py-2.5 pl-4 pr-2.5 md:pl-5">
        <span className="relative flex size-2 shrink-0" aria-hidden>
          <span
            className={`absolute inline-flex size-full rounded-full bg-[#9be38a] opacity-60 motion-reduce:hidden ${running ? "animate-ping" : ""}`}
          />
          <span className={`relative inline-flex size-2 rounded-full transition-colors ${paused ? "bg-white/40" : "bg-[#9be38a]"}`} />
        </span>
        <span className="t-mono text-[0.7rem] text-white/70">subscribe</span>
        <span className="t-mono hidden min-w-0 truncate text-[0.7rem] text-white/55 sm:inline">
          wantedCollections=org.hypercerts.*,app.certified.*
        </span>
        <button
          type="button"
          onClick={() => setChoice(paused ? "play" : "pause")}
          className="ml-auto inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[0.74rem] text-white/85 ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/10 hover:text-white"
        >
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
          <span className="sr-only"> the record stream</span>
        </button>
      </div>
      <div
        className="relative h-[386px] md:h-[420px]"
        style={{ maskImage: "linear-gradient(to bottom, #000 62%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent)" }}
      >
        <ul aria-hidden>
          {rows.map((r) => (
            <StreamRow key={r.seq} row={r} fresh={r.seq === fresh} />
          ))}
        </ul>
      </div>
      <p className="sr-only">
        An illustration of records arriving from the network: activities, funding receipts,
        evaluations, badges, evidence, measurements and organization profiles, each with its
        lexicon and its author.
      </p>
    </div>
  );
}
