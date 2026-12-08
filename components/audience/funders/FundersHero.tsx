import { Field, KIND_META, RecordCard, type RecordKind } from "@/components/records/RecordCard";
import { Button } from "@/components/ui/Button";
import { GradientField } from "@/components/visual/GradientField";
import { DAWN_SOFT } from "./palette";
import { Label } from "@/components/ui/Section";

/* What a funder sees before deciding: one project, and what others have
   already said about it, each under its author's name. Illustrative. */
const signals: { kind: RecordKind; what: string; by: string; when: string }[] = [
  { kind: "badge", what: "Member, coastal restoration network", by: "coastal-network.example", when: "since 2024" },
  { kind: "evaluation", what: "Site visit: 12 ha replanted, nursery running", by: "field-review.example", when: "Sep 2026" },
  { kind: "measurement", what: "41,000 seedlings raised this season", by: "mangrove-collective.example", when: "Aug 2026" },
  { kind: "receipt", what: "Grant, $8,000", by: "river-fund.example", when: "Jun 2026" },
  { kind: "receipt", what: "$2,350 from 94 donors, matched", by: "commons-round.example", when: "Jul 2026" },
];

export function FundersHero() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="funders-title">
      <div className="panel panel-pad">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Label index="00" className="rise">
              For funders
            </Label>
            <h1
              id="funders-title"
              className="t-hero rise mt-14 max-w-[15ch] md:mt-24"
              style={{ ["--d" as string]: "80ms" }}
            >
              See what others already know before you decide
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="t-lead rise max-w-[40ch] text-ink-2" style={{ ["--d" as string]: "160ms" }}>
              <span className="text-ink">Trust signals that travel.</span> Reviews, endorsements and
              funding records from across platforms, each under the name of whoever wrote it. For
              foundations, re-granters, donor collectives and impact investors.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-2" style={{ ["--d" as string]: "240ms" }}>
              <Button href="/contact" arrow>
                Start a conversation
              </Button>
              <Button href="#how" variant="soft">
                How it works
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="panel grain relative mt-[var(--gutter)] overflow-hidden">
        <GradientField preset="dawn" colors={DAWN_SOFT} seed={17} speed={0.8} />
        <div className="relative z-10 grid items-center gap-8 p-[var(--pad)] lg:grid-cols-12 lg:gap-0 lg:py-20">
          {/* The project */}
          <div className="rise lg:col-span-5">
            <RecordCard kind="activity" author="mangrove-collective.example" className="mx-auto max-w-[400px] lg:mx-0">
              <p className="text-[1.2rem] leading-tight tracking-[-0.02em]">Coastal mangrove nursery</p>
              <p className="mt-1.5 text-[0.86rem] leading-snug text-ink-2">
                Raising native mangrove seedlings and replanting eroded shoreline with three fishing
                villages.
              </p>
              <div className="mt-4 space-y-1.5">
                <Field k="workScope" v="Mangrove restoration" />
                <Field k="startDate" v="2025-01-15" />
                <Field k="contributors" v="3 villages, 1 nursery" />
              </div>
            </RecordCard>
          </div>

          {/* Connector, desktop only */}
          <div className="hidden h-full items-center lg:col-span-1 lg:flex" aria-hidden>
            <span className="h-px w-full bg-[repeating-linear-gradient(to_right,rgba(18,18,17,0.45)_0_3px,transparent_3px_7px)]" />
          </div>

          {/* What others have said */}
          <div className="lg:col-span-6">
            <p className="t-label reveal mb-3 text-ink/70">Already on record about this work</p>
            <ol className="relative space-y-2 lg:border-l lg:border-dashed lg:border-ink/30 lg:pl-5" data-stagger>
              {signals.map((s) => (
                <li
                  key={s.what}
                  className="reveal relative flex flex-col gap-1 rounded-[14px] bg-white/[0.86] px-4 py-3 shadow-[0_0_0_1px_rgba(18,18,17,0.05),0_16px_36px_-22px_rgba(60,40,10,0.5)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-4"
                >
                  <span className="flex min-w-0 flex-1 items-center gap-3">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ background: KIND_META[s.kind].dot }}
                      aria-hidden
                    />
                    <span className="min-w-0">
                      <span className="t-mono block text-[0.68rem] text-ink-3">{KIND_META[s.kind].label}</span>
                      <span className="block text-[0.98rem] leading-snug tracking-[-0.012em]">{s.what}</span>
                    </span>
                  </span>
                  <span className="t-mono flex shrink-0 gap-3 pl-5 text-[0.7rem] text-ink-2 sm:flex-col sm:items-end sm:gap-0 sm:pl-0">
                    <span>@{s.by}</span>
                    <span className="text-ink-3">{s.when}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="t-mono reveal mt-4 text-[0.72rem] text-ink/70">
              Five records, five authors. You decide whose word counts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
