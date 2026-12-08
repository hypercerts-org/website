"use client";

import { useState } from "react";
import { KIND_META, type RecordKind } from "@/components/records/RecordCard";

/*
  A small, honest demo: the same records, read through different choices of
  whom to trust. There is no score and no ranking; switching a source off only
  changes what you count. Projects and sources are illustrative.
*/

type Source = { id: string; name: string; handle: string; kind: RecordKind };

const SOURCES: Source[] = [
  { id: "network", name: "A peer network", handle: "coastal-network.example", kind: "badge" },
  { id: "review", name: "An independent evaluator", handle: "field-review.example", kind: "evaluation" },
  { id: "funder", name: "Another funder", handle: "river-fund.example", kind: "receipt" },
  { id: "round", name: "A community round", handle: "commons-round.example", kind: "receipt" },
  { id: "self", name: "The project itself", handle: "self-reported", kind: "measurement" },
];

const PROJECTS: { name: string; handle: string; signals: { by: string; text: string }[] }[] = [
  {
    name: "Coastal mangrove nursery",
    handle: "mangrove-collective.example",
    signals: [
      { by: "network", text: "Member since 2024" },
      { by: "review", text: "Site visit, 12 ha replanted" },
      { by: "funder", text: "Grant, $8,000" },
      { by: "round", text: "94 donors, matched" },
      { by: "self", text: "41,000 seedlings raised" },
    ],
  },
  {
    name: "Neighborhood repair café",
    handle: "repaircafe.example",
    signals: [
      { by: "network", text: "Member since 2025" },
      { by: "round", text: "31 donors" },
      { by: "self", text: "1,200 items repaired" },
    ],
  },
  {
    name: "Open flood-warning software",
    handle: "floodwatch.example",
    signals: [
      { by: "review", text: "Code review: tested, maintained" },
      { by: "funder", text: "Grant, $15,000" },
      { by: "self", text: "Used by 40 towns" },
    ],
  },
];

export function TrustLens() {
  const [on, setOn] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(SOURCES.map((s) => [s.id, true])),
  );
  const byId = Object.fromEntries(SOURCES.map((s) => [s.id, s]));
  const trustedCount = SOURCES.filter((s) => on[s.id]).length;

  return (
    <div className="grid grid-cols-1 gap-[var(--gutter)] lg:grid-cols-12">
      {/* Sources */}
      <div className="min-w-0 rounded-[18px] bg-[#f5f4f0] p-4 sm:p-5 md:p-6 lg:col-span-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="t-label text-ink-2">Sources you trust</p>
          <p className="t-mono text-[0.72rem] text-ink-3" aria-live="polite">
            {trustedCount} of {SOURCES.length}
            <span className="sr-only"> sources trusted</span>
          </p>
        </div>
        <ul className="mt-4 space-y-1.5">
          {SOURCES.map((s) => {
            const active = on[s.id];
            return (
              <li key={s.id}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={active}
                  onClick={() => setOn((o) => ({ ...o, [s.id]: !o[s.id] }))}
                  className={`flex w-full items-center gap-3 rounded-[12px] px-3.5 py-3 text-left transition-[background-color,box-shadow] duration-300 ${
                    active
                      ? "bg-white shadow-[0_0_0_1px_rgba(18,18,17,0.06),0_6px_16px_-10px_rgba(18,18,17,0.25)]"
                      : "bg-transparent ring-1 ring-inset ring-line-2 hover:bg-white/50"
                  }`}
                >
                  <span
                    className={`size-2 shrink-0 rounded-full transition-opacity ${active ? "" : "opacity-30"}`}
                    style={{ background: KIND_META[s.kind].dot }}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[0.98rem] leading-tight ${active ? "text-ink" : "text-ink-3"}`}>
                      {s.name}
                    </span>
                    <span className="t-mono mt-0.5 block truncate text-[0.68rem] text-ink-3">
                      @{s.handle} · {KIND_META[s.kind].label.toLowerCase()}
                    </span>
                  </span>
                  <span
                    className={`relative h-[22px] w-[38px] shrink-0 rounded-full transition-colors duration-300 ${
                      active ? "bg-accent" : "bg-tone-2"
                    }`}
                    aria-hidden
                  >
                    <span
                      className={`absolute top-[3px] size-4 rounded-full bg-white shadow-sm transition-[left] duration-300 ease-[var(--ease-soft)] ${
                        active ? "left-[19px]" : "left-[3px]"
                      }`}
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {/* Small screens: the projects are a screen away, so show the effect right here. */}
        <div className="mt-4 rounded-[12px] bg-white px-3.5 py-3 lg:hidden">
          <p className="t-label text-ink-3">What counts for you</p>
          <ul className="mt-2 space-y-1.5">
            {PROJECTS.map((p) => {
              const trusted = p.signals.filter((s) => on[s.by]).length;
              return (
                <li key={p.name} className="flex items-baseline justify-between gap-3 text-[0.9rem] leading-snug">
                  <span className="min-w-0 text-ink">{p.name}</span>
                  <span className="t-mono shrink-0 text-[0.72rem] text-ink-2">
                    {trusted} of {p.signals.length}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-5 text-[0.9rem] leading-relaxed text-ink-2">
          Switch a source off and its records stop counting for you. They stay on record for everyone
          else.
        </p>
      </div>

      {/* Projects, read through your choice */}
      <ul className="flex min-w-0 flex-col gap-2 lg:col-span-7">
        {PROJECTS.map((p) => {
          const trusted = p.signals.filter((s) => on[s.by]).length;
          return (
            <li
              key={p.name}
              className="flex flex-1 flex-col rounded-[18px] p-5 ring-1 ring-inset ring-line md:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="text-[1.15rem] leading-tight tracking-[-0.018em]">{p.name}</p>
                <p className="t-mono text-[0.7rem] text-ink-3">@{p.handle}</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.signals.map((s) => {
                  const src = byId[s.by];
                  const active = on[s.by];
                  return (
                    <li
                      key={s.text}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.84rem] transition-[opacity,background-color,border-color] duration-300 ${
                        active
                          ? "border-transparent bg-[#f5f4f0] text-ink"
                          : "border-dashed border-line-2 bg-transparent text-ink-3 opacity-70"
                      }`}
                      title={`@${src.handle}`}
                    >
                      <span
                        className="size-1.5 shrink-0 rounded-full"
                        style={{ background: KIND_META[src.kind].dot, opacity: active ? 1 : 0.35 }}
                        aria-hidden
                      />
                      <span className={active ? "" : "line-through decoration-ink/30"}>{s.text}</span>
                      {active ? null : <span className="sr-only">(not counted)</span>}
                    </li>
                  );
                })}
              </ul>
              <p className="t-mono mt-auto pt-4 text-[0.72rem] text-ink-2">
                {trusted === 0
                  ? "Nothing yet from sources you trust"
                  : `${trusted} of ${p.signals.length} from sources you trust`}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
