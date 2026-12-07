import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";

const moves = [
  {
    t: "Publish a receipt for each grant",
    b: "Who you funded, how much and when. Your grants become part of the record the next funder reads.",
  },
  {
    t: "Endorse who you couldn't fund",
    b: "A shortlist is diligence too. Put it on the record and help strong applicants find their next funder.",
  },
  {
    t: "Fund a first mover",
    b: "Back a platform or network that wants to be the Ma Earth of its domain, from open source to journalism.",
    href: "/platforms",
    cta: "For platforms and networks",
  },
];

export function FundersNext() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="f-next">
      <div className="panel panel-pad grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
            <Label index="06" className="reveal">
              Where to start
            </Label>
            <h2 id="f-next" className="t-display reveal mt-10 max-w-[14ch] md:mt-14">
              Start with one program, one round or one grant
            </h2>
          </div>
        </div>

        <ul className="flex flex-col divide-y divide-line border-y border-line lg:col-span-7" data-stagger>
          {moves.map((m, i) => (
            <li key={m.t} className="reveal grid gap-x-6 gap-y-2 py-8 sm:grid-cols-[2.5rem_1fr] md:py-10">
              <span className="t-num text-[1.5rem] leading-none tracking-[-0.03em] text-ink-3">{i + 1}</span>
              <div>
                <h3 className="text-[clamp(1.3rem,1.9vw,1.6rem)] leading-tight tracking-[-0.02em]">{m.t}</h3>
                <p className="t-body mt-2 max-w-[52ch] text-ink-2">{m.b}</p>
                {m.href ? (
                  <div className="mt-4">
                    <Button href={m.href} variant="soft" size="sm" arrow>
                      {m.cta}
                    </Button>
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
