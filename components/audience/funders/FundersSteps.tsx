import { Field, KIND_META, RecordCard, type RecordKind } from "@/components/records/RecordCard";
import { Label } from "@/components/ui/Section";

function Dot({ kind }: { kind: RecordKind }) {
  return <span className="size-2 shrink-0 rounded-full" style={{ background: KIND_META[kind].dot }} aria-hidden />;
}

function LookVisual() {
  const rows: [RecordKind, string][] = [
    ["activity", "The work, from the project"],
    ["attachment", "Evidence and updates"],
    ["evaluation", "A review, from an evaluator"],
    ["receipt", "Past funding, from two funders"],
  ];
  return (
    <div className="w-full max-w-[280px] space-y-1.5">
      {rows.map(([k, t]) => (
        <div key={t} className="flex items-center gap-2.5 rounded-[10px] bg-white px-3 py-2 text-[0.84rem] shadow-[0_0_0_1px_rgba(18,18,17,0.05)]">
          <Dot kind={k} />
          {t}
        </div>
      ))}
    </div>
  );
}

function ChooseVisual() {
  const rows: [string, boolean][] = [
    ["Networks you know", true],
    ["Evaluators you trust", true],
    ["Funders you work with", true],
    ["Everyone else", false],
  ];
  return (
    <div className="w-full max-w-[280px] space-y-1.5">
      {rows.map(([t, on]) => (
        <div
          key={t}
          className={`flex items-center justify-between gap-3 rounded-[10px] px-3 py-2 text-[0.84rem] ${
            on ? "bg-white shadow-[0_0_0_1px_rgba(18,18,17,0.05)]" : "text-ink-3 ring-1 ring-inset ring-line-2"
          }`}
        >
          {t}
          <span className={`relative h-[16px] w-[28px] rounded-full ${on ? "bg-accent" : "bg-tone-2"}`} aria-hidden>
            <span className={`absolute top-[2px] size-3 rounded-full bg-white ${on ? "left-[14px]" : "left-[2px]"}`} />
          </span>
        </div>
      ))}
    </div>
  );
}

function FundVisual() {
  return (
    <RecordCard kind="receipt" author="river-fund.example" compact className="w-full max-w-[280px]">
      <div className="space-y-1.5">
        <Field k="type" v="grant" />
        <Field k="amount" v="8,000 USD" />
        <Field k="for" v="Coastal mangrove nursery" />
        <Field k="occurredAt" v="2026-06-12" />
      </div>
    </RecordCard>
  );
}

function SignalVisual() {
  return (
    <RecordCard kind="badge" author="river-fund.example" compact className="w-full max-w-[280px]">
      <p className="text-[0.9rem] leading-snug">Shortlisted, spring 2026 round</p>
      <p className="mt-1 text-[0.78rem] leading-snug text-ink-2">Strong team. Shortlisted, not funded this round.</p>
    </RecordCard>
  );
}

const steps = [
  {
    t: "Look before you decide",
    b: "Look a project up in any app that reads the records and see its profile, evidence, reviews and past funding together, whichever platform published them.",
    v: <LookVisual />,
  },
  {
    t: "Choose your sources",
    b: "Decide whose signals you rely on: networks you know, evaluators you trust, funders you work with. Your choice, not ours.",
    v: <ChooseVisual />,
  },
  {
    t: "Fund, and record it",
    b: "Your platform or payment provider moves the money. A funding receipt records who funded what, when and how much. Donors can stay anonymous.",
    v: <FundVisual />,
  },
  {
    t: "Leave a signal behind",
    b: "Endorse strong applicants you could not fund, and say why you funded the ones you did. The next funder starts where you stopped.",
    v: <SignalVisual />,
  },
];

export function FundersSteps() {
  return (
    <section id="how" className="frame mt-[var(--gutter)] scroll-mt-24" aria-labelledby="f-how">
      <div className="panel panel-pad">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Label index="03" className="reveal">
              How it works
            </Label>
            <h2 id="f-how" className="t-display reveal mt-10 max-w-[16ch] md:mt-14">
              Four steps that fit the process you have
            </h2>
          </div>
          <p className="t-lead reveal max-w-[38ch] text-ink-2">
            You keep your criteria, your committee and your tools. Records add what others already
            know, and carry what you learned to the next funder.
          </p>
        </div>

        <ol className="mt-14 grid gap-2 md:mt-20 md:grid-cols-2 xl:grid-cols-4" data-stagger>
          {steps.map((s, i) => (
            <li key={s.t} className="reveal flex flex-col">
              <div className="grid h-[250px] place-items-center rounded-[18px] bg-[#f5f4f0] p-6">{s.v}</div>
              <div className="px-1 pb-2 pt-6 md:pr-6">
                <p className="t-mono text-[0.72rem] text-ink-3">Step {i + 1}</p>
                <h3 className="mt-2 text-[1.32rem] leading-[1.15] tracking-[-0.02em]">{s.t}</h3>
                <p className="t-body mt-3 text-ink-2">{s.b}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
