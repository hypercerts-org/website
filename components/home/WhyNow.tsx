import { GradientField } from "@/components/visual/GradientField";
import { Label } from "@/components/ui/Section";

const said = [
  { who: "Written by the applicant", what: "A polished proposal", meta: "minutes, with AI", weak: true },
  { who: "Vouched for by a peer network", what: "Member in good standing", meta: "since 2024" },
  { who: "Assessed by a land trust", what: "Site visit, survival at 81%", meta: "with photos and plot data" },
  { who: "Backed by 3,100 supporters", what: "Funding received", meta: "recorded by the funder" },
];

export function WhyNow() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="why-now">
      <div className="grid gap-[var(--gutter)] lg:grid-cols-2">
        <div className="panel panel-pad flex flex-col">
          <Label index="02" className="reveal">
            Why now
          </Label>
          <h2 id="why-now" className="t-display reveal mt-10 md:mt-14">
            AI is starting to steer where the money goes
          </h2>
          <div className="mt-auto pt-12">
            <p className="t-lead reveal max-w-[44ch] text-ink-2">
              Funders and platforms are starting to use AI to screen applications, rank projects and
              recommend where funding and resources go.
            </p>
            <p className="t-lead reveal mt-5 max-w-[44ch] text-ink">
              That can be good news, if these systems know what to trust. Each piece of information needs
              a source they can check: who said it, about what, and how they know. Open records from the
              people who know the work give them exactly that, and point their decisions toward what is
              actually valuable.
            </p>
          </div>
        </div>

        <div className="panel grain relative min-h-[520px] overflow-hidden">
          <GradientField preset="dawn" seed={11} />
          <div className="relative z-10 flex h-full flex-col justify-center gap-3 p-[var(--pad)]" data-stagger>
            <p className="t-statement reveal mb-5 max-w-[28ch] text-ink">
              A polished proposal now takes minutes to write, so a strong application no longer proves much.
            </p>
            {said.map((s) => (
              <div
                key={s.who}
                className={`reveal flex flex-col gap-1 rounded-[16px] px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
                  s.weak
                    ? "bg-white/30 text-ink/55 ring-1 ring-inset ring-white/50"
                    : "bg-white/85 text-ink shadow-[0_16px_40px_-24px_rgba(60,40,10,0.45)]"
                }`}
              >
                <div className="min-w-0">
                  <p className="t-mono text-[0.72rem] text-ink-2">{s.who}</p>
                  <p className={`mt-1 text-[1.05rem] tracking-[-0.015em] ${s.weak ? "line-through decoration-1" : ""}`}>
                    {s.what}
                  </p>
                </div>
                <p className="t-mono shrink-0 text-[0.7rem] text-ink/80 sm:text-right">{s.meta}</p>
              </div>
            ))}
            <p className="t-mono reveal mt-3 text-[0.72rem] text-ink/70">
              Said about the work, by others, under their own names.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
