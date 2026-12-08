"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { KIND_META, type RecordKind } from "@/components/records/RecordCard";

type Entry = {
  kind: RecordKind;
  title: string;
  who: string;
  body: string;
  json: [string, string][];
};

const ENTRIES: Entry[] = [
  {
    kind: "activity",
    title: "The work",
    who: "Written by the project",
    body: "What was done, where, when and by whom. This is the hypercert itself: a record of work that others can point to, add to and fund.",
    json: [
      ["title", '"Riverbank food forest"'],
      ["shortDescription", '"Native trees along 40 km of river edge"'],
      ["workScope", '{ scope: "agroforestry" }'],
      ["startDate", '"2026-03-01T00:00:00Z"'],
      ["contributors", "[ 1,200 farms, 14 nurseries ]"],
      ["locations", "[ strongRef → app.certified.location ]"],
    ],
  },
  {
    kind: "attachment",
    title: "Evidence",
    who: "Written by the project, or anyone close to it",
    body: "Updates, photos, reports and testimonials, attached to the work they describe and stamped with when they were captured.",
    json: [
      ["subjects", "[ strongRef → the activity ]"],
      ["contentType", '"update"'],
      ["title", '"First survival count"'],
      ["content", "[ photos.zip, plot-map.geojson ]"],
      ["capturedAt", '"2026-09-14T07:40:00Z"'],
    ],
  },
  {
    kind: "measurement",
    title: "Measurement",
    who: "Written by whoever measured",
    body: "A number with a unit, a method and the names of the people who measured it. Evidence is more than measurement, but measurement helps.",
    json: [
      ["subjects", "[ strongRef → the activity ]"],
      ["metric", '"trees surviving"'],
      ["value", '"202000"'],
      ["unit", '"trees"'],
      ["methodType", '"plot-sample"'],
      ["measurers", "[ did:plc:landtrust… ]"],
    ],
  },
  {
    kind: "evaluation",
    title: "Evaluation",
    who: "Written by an evaluator, in their own repository",
    body: "An assessment of the work, under the evaluator's own name. Anyone can evaluate, and anyone can disagree in a record of their own.",
    json: [
      ["subject", "strongRef → the activity"],
      ["evaluators", "[ did:plc:landtrust… ]"],
      ["summary", '"Site visit confirms 520 ha planted."'],
      ["score", '{ value: "4", min: "0", max: "5" }'],
      ["content", "[ site-visit-report.pdf ]"],
    ],
  },
  {
    kind: "badge",
    title: "Endorsement",
    who: "Awarded by a network, a peer or a certifier",
    body: "Memberships, awards and endorsements that travel with the organization, and still show who issued them and for how long they apply.",
    json: [
      ["badge", "strongRef → badge.definition"],
      ["subject", "did:plc:riverbank…"],
      ["note", '"Member in good standing"'],
      ["validFrom", '"2024-05-01T00:00:00Z"'],
    ],
  },
  {
    kind: "receipt",
    title: "Funding",
    who: "Written by the funder, the platform or the project",
    body: "Who funded what, through which platform. Donors may stay anonymous. Another funder's diligence becomes a signal for the next one.",
    json: [
      ["to", "did:plc:riverbank…"],
      ["via", "did:plc:commons-round…"],
      ["type", '"match"'],
      ["amount", '"140000.00"'],
      ["currency", '"USD"'],
      ["for", "strongRef → the activity"],
    ],
  },
];

export function Anatomy() {
  const [active, setActive] = useState(0);
  const id = useId();
  const e = ENTRIES[active];
  const meta = KIND_META[e.kind];

  // a row of tabs on small screens, a column from lg up
  const wide = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(min-width: 1024px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => true,
  );

  const onKey = (ev: React.KeyboardEvent) => {
    const n = ENTRIES.length;
    const moves: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: n - 1,
    };
    if (!(ev.key in moves)) return;
    ev.preventDefault();
    const next = (moves[ev.key] + n) % n;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div
        role="tablist"
        aria-orientation={wide ? "vertical" : "horizontal"}
        aria-label="Record types"
        className="flex gap-2 overflow-x-auto pb-1 max-lg:[mask-image:linear-gradient(to_right,#000_82%,transparent)] max-lg:pr-10 lg:col-span-4 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
        onKeyDown={onKey}
      >
        {ENTRIES.map((en, i) => {
          const m = KIND_META[en.kind];
          const on = i === active;
          return (
            <button
              key={en.kind}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${id}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group flex shrink-0 items-center gap-3 rounded-[14px] px-4 py-3 text-left transition-colors duration-300 lg:py-3.5 ${
                on ? "bg-white/[0.08] text-white" : "text-white/70 hover:bg-white/[0.04] hover:text-white/90"
              }`}
            >
              <span
                className="size-2 shrink-0 rounded-full transition-transform duration-300"
                style={{ background: m.dot, transform: on ? "scale(1.4)" : "scale(1)" }}
                aria-hidden
              />
              <span className="text-[1.05rem] tracking-[-0.015em]">{en.title}</span>
              <span className="t-mono ml-auto hidden text-[0.68rem] text-white/55 lg:inline">
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`${id}-tab-${active}`}
        className="grid gap-8 lg:col-span-8 lg:grid-cols-2 lg:gap-10"
      >
        <div key={`t-${active}`} className="anatomy-in">
          <p className="t-label text-mist">{e.who}</p>
          <p className="t-statement mt-5 text-white">{e.body}</p>
        </div>
        <div
          key={`c-${active}`}
          className="anatomy-in overflow-hidden rounded-[16px] bg-black/35 ring-1 ring-inset ring-white/10"
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="size-2 rounded-full" style={{ background: meta.dot }} aria-hidden />
            <span className="t-mono text-[0.72rem] text-white/70">{meta.nsid}</span>
          </div>
          <pre className="t-mono whitespace-pre-wrap break-words px-4 py-4 text-[0.76rem] leading-[1.75] text-white/85">
            <code>
              <span className="text-white/55">{"{"}</span>
              {"\n"}
              <span className="text-white/55">{'  "$type": '}</span>
              <span className="text-[#9be38a]">{`"${meta.nsid}"`}</span>
              <span className="text-white/55">,</span>
              {e.json.map(([k, v], i) => (
                <span key={k}>
                  {"\n  "}
                  <span className="text-[#7fd6c0]">{`"${k}"`}</span>
                  <span className="text-white/55">: </span>
                  <span className={v.startsWith('"') ? "text-[#f6d38a]" : "text-white/70"}>{v}</span>
                  {i < e.json.length - 1 ? <span className="text-white/55">,</span> : null}
                </span>
              ))}
              {"\n"}
              <span className="text-white/55">{"}"}</span>
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
