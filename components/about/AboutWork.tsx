import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";

const jobs = [
  {
    n: "01",
    title: "Build and run",
    body: "We provide accounts that organizations use across connected platforms. We run the service that gathers published records from connected servers, and host records for organizations that don't want to run their own server.",
    preset: "canopy" as const,
    chips: ["Accounts", "Records service", "Hosting"],
  },
  {
    n: "02",
    title: "Coordinate",
    body: "We define shared data formats together with partners, so profiles, endorsements and other records mean the same thing on every platform.",
    preset: "dusk" as const,
    chips: ["org.hypercerts.*", "app.certified.*"],
  },
  {
    n: "03",
    title: "Make it practical",
    body: "Teams building on the infrastructure get developer tools, starting with the Hypercerts API, and hands-on help. Organizations without a tech team can use the basics in our apps, such as certified.app, or we can run a platform on their behalf.",
    preset: "ember" as const,
    chips: ["Hypercerts API", "certified.app"],
  },
];

const limits = [
  { lead: "We don't decide who to trust.", rest: "Organizations, funders, networks and evaluators do." },
  { lead: "We don't own the data.", rest: "Its authors do, in accounts they control." },
  {
    lead: "We don't fund projects or move money.",
    rest: "Payment platforms handle payments. What counts as impact is for funders and communities to decide.",
  },
  {
    lead: "We don't control who builds.",
    rest: "Anyone can build on the protocol without asking us, and anyone can run what we run, so the ecosystem can stand on its own.",
  },
];

export function AboutWork() {
  return (
    <>
      <section className="frame mt-[var(--gutter)]" aria-labelledby="work-title">
        <div className="panel panel-pad">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Label index="01" className="reveal">
                What we do
              </Label>
              <h2 id="work-title" className="t-display reveal mt-10 max-w-[12ch] md:mt-14">
                We do three things
              </h2>
            </div>
            <p className="t-statement reveal text-ink-3 lg:col-span-7 lg:mt-[4.6rem]">
              <span className="text-ink">The infrastructure only works if nobody owns it.</span> Our job is to
              build it, keep it running, and help others use it, until anyone could run what we run.
            </p>
          </div>

          <ol className="mt-14 grid gap-2 md:mt-20 md:grid-cols-3" data-stagger>
            {jobs.map((j) => (
              <li key={j.n} className="reveal flex flex-col overflow-hidden rounded-[18px] bg-[#f5f4f0]">
                <div className="relative flex h-24 flex-col justify-between p-4 md:px-6">
                  <GradientField preset={j.preset} still />
                  <span className="t-num relative text-[0.8rem] text-white/90">{j.n}</span>
                  <span className="relative flex flex-wrap gap-1.5" aria-hidden>
                    {j.chips.map((c) => (
                      <span
                        key={c}
                        className="t-mono rounded-full bg-white/85 px-2.5 py-1 text-[0.66rem] leading-none text-ink backdrop-blur"
                      >
                        {c}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="text-[1.45rem] leading-tight tracking-[-0.022em]">{j.title}</h3>
                  <p className="t-body mt-3 text-ink-2">{j.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="frame mt-[var(--gutter)]" aria-labelledby="limits-title">
        <div className="panel grain relative overflow-hidden bg-night text-white">
          <GradientField preset="night" still className="opacity-90" />
          <div className="relative grid gap-10 p-[var(--pad)] lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Label index="02" tone="dark" className="reveal">
                Our limits
              </Label>
              <h2 id="limits-title" className="t-title reveal mt-10 max-w-[14ch] md:mt-14">
                What we don&apos;t do matters as much as what we do
              </h2>
            </div>
            <ul className="lg:col-span-7" data-stagger>
              {limits.map((l, i) => (
                <li
                  key={l.lead}
                  className={`reveal py-6 md:py-7 ${i > 0 ? "border-t border-white/10" : "lg:pt-2"}`}
                >
                  <p className="t-statement">
                    <span>{l.lead}</span> <span className="text-white/75">{l.rest}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
