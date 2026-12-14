import Link from "next/link";
import { ArrowRight, Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

const doors = [
  {
    href: "/funders",
    who: "For funders",
    cta: "How funders use it",
    line: "See who vouched for, assessed and funded a project, and make your own diligence count for the next funder.",
  },
  {
    href: "/platforms",
    who: "For platforms and networks",
    cta: "How platforms connect",
    line: "Keep your platform and your database. Give your members one profile and let your badges travel under your name.",
  },
  {
    href: "/protocol",
    who: "For builders",
    cta: "Explore the protocol",
    line: "Read and write shared records, use accounts you don't have to build, and build on records that outlast any single app.",
  },
];

export function VisionClosing() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="vision-next-title">
      <div className="panel grain relative overflow-hidden bg-night text-white">
        <GradientField preset="night" seed={11} speed={0.6} />
        <div className="relative z-10 p-[var(--pad)]">
          <Label index="08" tone="dark" className="reveal text-white/85!">
            Where you come in
          </Label>
          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12">
            <h2 id="vision-next-title" className="t-display reveal max-w-[14ch] lg:col-span-6">
              The plan needs first movers
            </h2>
            <div className="lg:col-span-6 lg:pt-3">
              <p className="t-lead reveal max-w-[44ch] text-white/80">
                Bring a funding program, a network or a platform. We help you connect, and we build what is
                needed to make it work.
              </p>
              <div className="reveal mt-8 flex flex-wrap gap-2">
                <Button href="/contact" variant="light" size="lg" arrow>
                  Start a conversation
                </Button>
                <Button href={links.guide} variant="outline-light" size="lg" external>
                  Read the Guide
                </Button>
              </div>
            </div>
          </div>

          <ul className="mt-16 grid gap-2 md:mt-20 md:grid-cols-3" data-stagger>
            {doors.map((d) => (
              <li key={d.href} className="reveal">
                <Link
                  href={d.href}
                  className="group flex h-full flex-col justify-between gap-10 rounded-[18px] bg-white/[0.06] p-6 ring-1 ring-inset ring-white/10 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.11] md:p-7"
                >
                  <div>
                    <p className="text-[1.3rem] leading-tight tracking-[-0.02em]">{d.who}</p>
                    <p className="mt-3 text-[0.98rem] leading-relaxed text-white/80">{d.line}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[0.92rem] text-white">
                    {d.cta}
                    <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
