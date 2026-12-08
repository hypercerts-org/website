import { CountUp } from "@/components/motion/CountUp";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";
import { Dash } from "../Status";

const stats = [
  { value: 11700, suffix: "+", label: "donors" },
  { value: 201, label: "projects funded" },
  { value: 56, label: "countries" },
  { value: 3, label: "weeks" },
];

const did = [
  "Donors and projects signed in with their own accounts. Each project's profile belongs to the project.",
  "Projects could apply to the round with the profile information they already had on Restor, instead of entering it again.",
  "Donations steered how the matching funds were shared. Each donation counted as a signal of trust from a donor to a project.",
  "Endorsements show under the name of the organization that gave them, and informed funders looking at projects.",
  "The records are public and in shared formats. Other platforms can read them, while the projects still own them.",
];

const didNot = [
  "Hypercerts did not choose the projects, move the money or decide whom to trust. Ma Earth ran the round and its payments.",
  "Endorsements did not allocate the matching funds. Donations did.",
  "One platform is a start, not a network. GainForest, Silvi and Restor have connected or are on their way.",
];

export function FundersProof() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="f-proof">
      <div className="panel grain relative overflow-hidden">
        <GradientField preset="ember" seed={13} speed={0.8} />
        <div className="relative z-10 flex min-h-[600px] flex-col p-[var(--pad)]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <Label index="04" tone="color" className="reveal">
              In production
            </Label>
            <p className="t-label reveal text-ink/70">Ma Earth, July 2026 round</p>
          </div>
          <h2 id="f-proof" className="t-display reveal mt-auto max-w-[20ch] pt-24 text-ink">
            Almost $2.2 million to grassroots nature projects, in one round
          </h2>
          <dl className="mt-12 grid grid-cols-2 gap-2 md:grid-cols-4" data-stagger>
            {stats.map((s) => (
              <div key={s.label} className="reveal rounded-[16px] bg-white/70 px-5 py-5 backdrop-blur-md md:px-6">
                <dt className="sr-only">{s.label}</dt>
                <dd className="t-num text-[clamp(2rem,3.6vw,3.2rem)] leading-none tracking-[-0.045em]">
                  <CountUp to={s.value} />
                  {s.suffix}
                </dd>
                <dd className="mt-2 text-[0.95rem] text-ink/75">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="panel panel-pad mt-[var(--gutter)]">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="t-title reveal max-w-[14ch]">What the records did, and what they didn&apos;t</h3>
            <p className="t-body reveal mt-6 max-w-[38ch] text-ink-2">
              Ma Earth is a collective funding platform for regenerative land projects, and the first
              to run a round on Certified accounts and Hypercerts records.
            </p>
            <div className="reveal mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-2">
              <Button href={links.maEarthCase} variant="soft" size="sm" arrow>
                Read the case study
              </Button>
              <Button href={links.maEarth} variant="ghost" size="sm" external className="max-sm:px-0">
                maearth.com
              </Button>
            </div>
          </div>
          <div className="grid gap-10 md:grid-cols-2 lg:col-span-8">
            <div>
              <p className="t-label reveal flex items-center gap-2 text-accent">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                What the records did
              </p>
              <ul className="mt-6 space-y-4" data-stagger>
                {did.map((t) => (
                  <li key={t} className="reveal t-body flex gap-3 text-ink">
                    <Dash />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="t-label reveal flex items-center gap-2 text-ink-3">
                <span className="size-1.5 rounded-full border border-ink-3" aria-hidden />
                What they didn&apos;t
              </p>
              <ul className="mt-6 space-y-4" data-stagger>
                {didNot.map((t) => (
                  <li key={t} className="reveal t-body flex gap-3 text-ink-2">
                    <Dash />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
