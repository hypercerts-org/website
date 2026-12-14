import { KIND_META } from "@/components/records/RecordCard";
import { Nsid, StatusDot } from "./bits";
import { P, SIDE_TINT, type Piece } from "./infra";

/*
  Variant A: a service blueprint. Five steps a person takes, and under the
  line of visibility, the pieces that do the work. On wide screens (xl) the steps
  run left to right and share rows (CSS subgrid), so every lane lines up; on
  narrow screens they stack.
*/

type Step = {
  verb: string;
  people: string;
  records?: (keyof typeof KIND_META)[];
  behind: Piece[];
  loop?: string;
};

const steps: Step[] = [
  {
    verb: "Sign in",
    people: "A project lead signs in to a funding app with an email code.",
    behind: [P.signin, P.entryway],
  },
  {
    verb: "Publish",
    people: "They publish the project's work. It is saved in the organization's own repository, not in the app.",
    records: ["activity"],
    behind: [P.groups, P.pds],
  },
  {
    verb: "Travel",
    people: "Nothing to do. The record travels to every app that listens.",
    behind: [P.relay, P.jetstream],
  },
  {
    verb: "Find",
    people: "A funder's app finds it, next to what others have already said about the project.",
    behind: [P.api, P.feeds],
  },
  {
    verb: "Add to it",
    people: "The funder records a grant and a partner endorses the work, each in their own repository.",
    records: ["receipt", "evaluation"],
    behind: [P.labelers],
    loop: "Each addition takes the same path, from step 2.",
  },
];

function Tile({ p }: { p: Piece }) {
  const dev = p.status === "dev";
  return (
    <div
      className={`rounded-[12px] px-3.5 py-3 ${
        dev ? "border border-dashed border-[#c88a12] bg-white" : `${SIDE_TINT[p.side]} ring-1 ring-inset ring-ink/[0.05]`
      }`}
    >
      <p className="flex items-center gap-2 text-[0.92rem] leading-snug tracking-[-0.01em] text-ink">
        <StatusDot status={p.status} />
        {p.job}
      </p>
      <p className="t-mono mt-1 text-[0.68rem] leading-snug text-ink-3">
        {p.name}
        {dev ? ", in development" : p.host && p.host !== p.name ? ` · ${p.host}` : ""}
      </p>
    </div>
  );
}

export function Journey() {
  return (
    <div>
      <ol className="relative grid gap-4 md:grid-cols-2 xl:grid-cols-[6.5rem_repeat(5,minmax(0,1fr))] xl:grid-rows-[auto_auto_auto_auto] xl:gap-x-0 xl:gap-y-0">
        {/* Lane names, wide screens (xl) only */}
        <li aria-hidden className="hidden xl:row-span-4 xl:grid xl:grid-rows-subgrid">
          <span />
          <span className="t-label self-start pr-3 pt-5 text-[0.62rem] text-ink-3">What people do</span>
          <span className="relative self-center">
            <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-ink/25" />
            <span className="t-label relative bg-panel pr-2 text-[0.62rem] text-ink-3">Behind it</span>
          </span>
          <span className="t-label self-start pr-3 pt-5 text-[0.62rem] text-ink-3">What runs it</span>
        </li>

        {steps.map((s, i) => (
          <li
            key={s.verb}
            className="relative min-w-0 rounded-[18px] bg-[#f5f4f0] p-5 xl:row-span-4 xl:grid xl:grid-cols-[minmax(0,1fr)] xl:grid-rows-subgrid xl:rounded-none xl:bg-transparent xl:p-0"
          >
            {/* Step header and the arrow to the next step */}
            <div className="flex items-center gap-3 xl:pr-0">
              <span className="t-num grid size-8 shrink-0 place-items-center rounded-full bg-ink text-[0.8rem] text-white">
                {i + 1}
              </span>
              <span className="text-[1.15rem] tracking-[-0.02em] text-ink">{s.verb}</span>
              {i < steps.length - 1 ? (
                <span className="relative hidden h-px flex-1 bg-ink/25 xl:mx-2 xl:block" aria-hidden>
                  <span className="absolute -right-px -top-[3.5px] size-2 rotate-45 border-r border-t border-ink/40" />
                </span>
              ) : (
                <span className="hidden flex-1 xl:block" aria-hidden />
              )}
            </div>

            {/* What people do */}
            <div className="mt-4 xl:mt-0 xl:pr-5 xl:pt-5 xl:pb-7">
              <p className="text-[0.98rem] leading-relaxed text-ink-2">{s.people}</p>
              {s.records ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {s.records.map((k) => (
                    <Nsid key={k} dot={KIND_META[k].dot}>
                      {KIND_META[k].nsid}
                    </Nsid>
                  ))}
                </div>
              ) : null}
            </div>

            {/* The line of visibility */}
            <div className="my-5 border-t border-dashed border-ink/25 xl:my-0 xl:self-center" aria-hidden />

            {/* What runs it */}
            <div className="flex flex-col gap-2 xl:pr-4 xl:pt-5">
              <p className="t-label text-[0.62rem] text-ink-3 xl:sr-only">Behind it</p>
              {s.behind.map((p) => (
                <Tile key={p.name} p={p} />
              ))}
              {s.loop ? (
                <p className="mt-1 flex items-start gap-2 text-[0.84rem] leading-snug text-ink-2">
                  <svg viewBox="0 0 16 16" className="mt-[2px] size-4 shrink-0 text-accent" aria-hidden>
                    <path
                      d="M13 8a5 5 0 1 1-1.6-3.7M13 2.5v2.8h-2.8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {s.loop}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
