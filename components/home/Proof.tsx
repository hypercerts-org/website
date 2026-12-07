import { CountUp } from "@/components/motion/CountUp";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

const stats = [
  { value: 201, label: "regenerative projects funded" },
  { value: 56, label: "countries" },
  { value: 11700, label: "donors", suffix: "+" },
  { value: 3, label: "weeks of campaign" },
];

export function Proof() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="proof-title">
      <div className="grid gap-[var(--gutter)] lg:grid-cols-12">
        <div className="panel grain relative min-h-[520px] overflow-hidden lg:col-span-7">
          <GradientField preset="ember" seed={5} />
          <div className="relative z-10 flex h-full flex-col p-[var(--pad)] text-ink">
            <Label index="04" tone="color" className="reveal">
              In production
            </Label>
            <div className="mt-auto pt-24">
              <p className="t-label reveal text-ink/80">Ma Earth, July 2026 round</p>
              <p className="reveal mt-4 text-[clamp(4.5rem,11vw,10rem)] leading-[0.86] tracking-[-0.055em]">
                <span className="t-num">$2.2M</span>
              </p>
              <p className="t-statement reveal mt-5 max-w-[24ch]">
                Almost $2.2 million to grassroots nature projects, in one round.
              </p>
            </div>
          </div>
        </div>

        <div className="panel panel-pad flex flex-col lg:col-span-5">
          <h2 id="proof-title" className="t-title reveal">
            Every donation a trust signal
          </h2>
          <p className="t-lead reveal mt-6 text-ink-2">
            Ma Earth runs funding rounds for regenerative land projects. Its round ran on Certified
            accounts and Hypercerts records: donors and projects signed in with their own accounts,
            each profile belongs to its project, and each endorsement shows who gave it.
          </p>
          <p className="t-lead reveal mt-4 text-ink-2">
            Donations steered how the matching funds were shared, and community signals kept due
            diligence affordable for many small projects.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-8" data-stagger>
            {stats.map((s) => (
              <div key={s.label} className="reveal">
                <dt className="sr-only">{s.label}</dt>
                <dd className="t-num text-[2.2rem] leading-none tracking-[-0.04em]">
                  <CountUp to={s.value} />
                  {s.suffix}
                </dd>
                <dd className="mt-2 text-[0.92rem] text-ink-2">{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="reveal mt-auto flex flex-wrap items-center gap-2 pt-10">
            <Button href={links.maEarthCase} arrow>
              Read the case study
            </Button>
            <Button href={links.maEarth} variant="ghost" external>
              maearth.com
            </Button>
          </div>
        </div>
      </div>

      <div className="panel mt-[var(--gutter)] flex flex-col gap-4 px-[var(--pad)] py-7 md:flex-row md:items-center md:gap-10">
        <p className="t-label shrink-0 text-ink-3">Connected, or on their way</p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[1.2rem] tracking-[-0.02em]">
          {[
            ["Ma Earth", links.maEarth],
            ["GainForest", links.gainforest],
            ["Silvi", links.silvi],
            ["Restor", links.restor],
            ["Good Market", links.goodMarket],
          ].map(([n, h]) => (
            <li key={n}>
              <a href={h} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
                {n}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-[0.92rem] text-ink-2 md:ml-auto md:max-w-[30ch] md:text-right">
          Other platforms can read Ma Earth&apos;s records, while their authors still own them.
        </p>
      </div>
    </section>
  );
}
