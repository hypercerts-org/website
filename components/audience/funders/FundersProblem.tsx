import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";

const pains = [
  {
    k: "Applications stopped being a signal",
    t: "With AI, a polished application takes minutes to write. It says less than it used to about whether the project behind it does good work.",
  },
  {
    k: "Programs end, and what they learned fades",
    t: "Reviews, site visits and committee notes stay in one funder's files. The next funder pays for the same checks again.",
  },
];

const scale = [
  {
    size: "$100",
    title: "Small gifts run on trust",
    body: "Nobody commissions a site visit for a small donation. People give to what they know.",
  },
  {
    size: "$10,000 to $50,000",
    title: "Checking is costly next to the grant",
    body: "So the work goes unfunded, or gets funded blind. Often it is the work closest to the ground.",
    hot: true,
  },
  {
    size: "$1 million",
    title: "Diligence is affordable, and repeated",
    body: "A large grant can pay for months of review. The next funder pays for its own, and what people on the ground know rarely reaches either report.",
  },
];

export function FundersProblem() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="f-problem">
      <div className="panel panel-pad">
        <Label index="01" className="reveal">
          The problem
        </Label>
        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12">
          <h2 id="f-problem" className="t-display reveal lg:col-span-7">
            Every funder checks the same project on its own
          </h2>
          <p className="t-statement reveal text-ink-3 lg:col-span-5 lg:pt-3">
            <span className="text-ink">Earlier reviews, local knowledge and past funding decisions exist.</span>{" "}
            They sit with other organizations, so each assessment starts from scratch.
          </p>
        </div>
        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-8" data-stagger>
          {pains.map((p) => (
            <div key={p.k} className="reveal border-t border-line pt-6 md:pr-10">
              <p className="t-label text-ink-3">{p.k}</p>
              <p className="t-lead mt-4 max-w-[44ch] text-ink">{p.t}</p>
            </div>
          ))}
        </div>
      </div>

      {/* The cost of checking, by grant size */}
      <div className="panel panel-pad mt-[var(--gutter)] bg-tone">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h3 className="t-title reveal max-w-[20ch]">What checking costs at every size</h3>
          <p className="reveal max-w-[40ch] text-[0.98rem] text-ink-2">
            Checking a project has a floor cost. Next to a mid-sized grant it takes a large share of the
            money. Next to a large grant it is small, but every funder pays it again.
          </p>
        </div>
        <ol className="mt-12 grid gap-2 md:mt-16 md:grid-cols-3" data-stagger>
          {scale.map((s) => (
            <li
              key={s.size}
              className={`reveal relative flex min-h-[280px] flex-col overflow-hidden rounded-[18px] p-6 md:p-7 ${
                s.hot ? "grain text-ink" : "bg-white/70"
              }`}
            >
              {s.hot ? (
                <>
                  <GradientField preset="ember" seed={9} still />
                  <span className="absolute inset-0 bg-white/20" aria-hidden />
                </>
              ) : null}
              <span className="relative t-label text-ink/60">Grant size</span>
              <span className="relative t-num mt-3 text-[clamp(2rem,3.4vw,3rem)] leading-none tracking-[-0.04em]">
                {s.size}
              </span>
              <span className="relative mt-auto pt-12">
                <span className="block text-[1.2rem] leading-tight tracking-[-0.02em]">{s.title}</span>
                <span className={`mt-2 block text-[0.95rem] leading-relaxed ${s.hot ? "text-ink/80" : "text-ink-2"}`}>
                  {s.body}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <p className="t-lead reveal mt-10 max-w-[56ch] text-ink">
          Signals from people who already know a project keep diligence costs down. Smaller grants
          become worth checking, and larger ones stop paying for the same checks twice.
        </p>
      </div>
    </section>
  );
}
