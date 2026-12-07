import { Label } from "@/components/ui/Section";
import { TrustLens } from "./TrustLens";

const changes = [
  {
    t: "See the whole picture",
    b: "Who reviewed a project, who vouches for it and who funded it, and when. Readable from any connected platform.",
  },
  {
    t: "Choose whose word counts",
    b: "No single score and no approved list. Every signal carries its issuer, and you decide which issuers you rely on.",
  },
  {
    t: "Make your diligence count twice",
    b: "Record your grants, and why you made them. Your work becomes a signal for the next funder instead of a file in a drawer.",
  },
  {
    t: "Reach smaller work",
    b: "When others' signals are already there, a small grant no longer needs a review that costs as much as the grant.",
  },
];

export function FundersChanges() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="f-changes">
      <div className="panel panel-pad">
        <Label index="02" className="reveal">
          What changes for you
        </Label>
        <h2 id="f-changes" className="t-display reveal mt-10 max-w-[18ch] md:mt-14">
          Diligence that adds up instead of starting over
        </h2>
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-4" data-stagger>
          {changes.map((c, i) => (
            <li key={c.t} className="reveal border-t border-line pt-6">
              <span className="t-mono text-[0.72rem] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-[1.32rem] leading-[1.15] tracking-[-0.02em]">{c.t}</h3>
              <p className="t-body mt-3 text-ink-2">{c.b}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel panel-pad mt-[var(--gutter)]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="t-label reveal flex items-center gap-2 text-ink-2">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              Try it
            </p>
            <h3 className="t-title reveal mt-6 max-w-[20ch]">No single score. You choose whose signals count</h3>
          </div>
          <p className="t-lead reveal text-ink-2 lg:col-span-5">
            Three projects, five sources. Switch sources off and on. Nothing is ranked, and nothing is
            hidden from anyone else: you only change what counts for you.
          </p>
        </div>
        <div className="reveal mt-10 md:mt-14">
          <TrustLens />
        </div>
      </div>
    </section>
  );
}
