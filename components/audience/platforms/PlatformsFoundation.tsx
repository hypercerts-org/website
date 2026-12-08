import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

const jobs = [
  {
    t: "Accounts, run for you",
    b: "Email sign-in, organization accounts and hosting for members who don't run their own server. You don't build or operate any of it.",
  },
  {
    t: "Help to connect",
    b: "Hands-on integration help, from your first read to your first badges, and shared formats defined with partners so your records mean the same thing everywhere.",
  },
  {
    t: "A platform, if you need one",
    b: "No tech team? Start with certified.app, or we can run a platform on your behalf.",
  },
];

export function PlatformsFoundation() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="p-foundation">
      <div className="panel grain relative overflow-hidden bg-night text-white">
        <GradientField preset="night" seed={23} speed={0.6} />
        <div className="relative z-10 p-[var(--pad)]">
          <Label index="06" tone="dark" className="reveal text-white/85!">
            What we do for you
          </Label>
          <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end">
            <h2 id="p-foundation" className="t-display reveal lg:col-span-7">
              We run the shared parts, so you can focus on yours
            </h2>
            <p className="t-lead reveal text-white/80 lg:col-span-5">
              The Hypercerts Foundation is an independent nonprofit. We run the shared parts and stay
              out of your decisions: we don&apos;t decide who to trust, and we don&apos;t own the data.
            </p>
          </div>

          <ul className="mt-16 grid gap-2 md:mt-20 lg:grid-cols-3" data-stagger>
            {jobs.map((j, i) => (
              <li key={j.t} className="reveal rounded-[18px] bg-white/[0.06] p-6 ring-1 ring-inset ring-white/10 backdrop-blur-sm md:p-8">
                <span className="t-mono text-[0.72rem] text-white/70">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[clamp(1.5rem,2.2vw,1.95rem)] md:mt-10 leading-tight tracking-[-0.024em]">{j.t}</h3>
                <p className="t-body mt-4 text-white/80">{j.b}</p>
              </li>
            ))}
          </ul>

          <div className="reveal mt-14 flex flex-wrap gap-2">
            <Button href="/about" variant="light" arrow>
              How the Foundation works
            </Button>
            <Button href={links.certified} variant="outline-light" external>
              certified.app
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
