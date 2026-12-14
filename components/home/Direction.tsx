import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";

const plan = [
  {
    n: "1",
    title: "Make funding records open",
    status: "Today",
    live: true,
    body: "Crowdfunding with matching funds runs in production. Projects publish profiles and updates, partner organizations publish endorsements, and any app can read them.",
    tags: ["Crowdfunding", "Matching funds", "Endorsements", "Funding receipts"],
  },
  {
    n: "2",
    title: "Let trust travel between platforms and networks",
    status: "Now building",
    body: "As more funding platforms, directories and networks read and write the same records, a profile, an endorsement or an assessment made in one place will count in the next.",
    tags: ["Cross-platform profiles", "Network badges", "Private sharing, in development"],
  },
  {
    n: "3",
    title: "Bring the same signals to every decision about valuable work",
    status: "Later",
    body: "Possible next: payments for results, prizes and milestone bounties. Further out: investing, purchasing and commerce. Buying something is also funding.",
    tags: ["Outcome payments", "Prizes", "Milestone bounties", "Impact investing", "Purchasing", "Commerce"],
  },
];

export function Direction() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="direction-title">
      <div className="panel panel-pad">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label index="07" className="reveal">
              The direction
            </Label>
            <h2 id="direction-title" className="t-display reveal mt-10 md:mt-14">
              Open records first, then trust that travels everywhere
            </h2>
            <p className="t-lead reveal mt-8 max-w-[38ch] text-ink-2">
              Funding is where we start, because that is where the cost of not knowing is highest.
              The same records can carry every decision about valuable work.
            </p>
            <div className="reveal mt-8">
              <Button href="/vision" variant="soft" arrow>
                Read the full vision
              </Button>
            </div>
          </div>

          <ol className="lg:col-span-7" data-stagger>
            {plan.map((p, i) => (
              <li
                key={p.n}
                className={`reveal grid grid-cols-[2.4rem_1fr] gap-x-4 py-8 md:grid-cols-[3.2rem_1fr] md:py-10 ${
                  i > 0 ? "border-t border-line" : "lg:pt-0"
                }`}
              >
                <span className="t-num text-[1.6rem] leading-none tracking-[-0.03em] text-ink-3 md:text-[2rem]">
                  {p.n}
                </span>
                <div>
                  <span
                    className={`t-label inline-flex items-center rounded-[6px] px-2.5 py-1 ${
                      p.live ? "bg-accent-soft text-accent" : "bg-tone text-ink-2"
                    }`}
                  >
                    {p.live ? (
                      <span className="mr-1.5 inline-block size-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" aria-hidden />
                    ) : null}
                    {p.status}
                  </span>
                  <h3 className="mt-3 text-[clamp(1.35rem,2.1vw,1.85rem)] leading-tight tracking-[-0.022em]">
                    {p.title}
                  </h3>
                  <p className="t-body mt-3 max-w-[56ch] text-ink-2">{p.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-[6px] px-2.5 py-1 text-[0.8rem] text-ink-2 ring-1 ring-inset ring-line-2">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
