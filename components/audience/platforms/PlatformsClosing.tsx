import { Seal } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

const start = [
  { t: "A first call", b: "We map what you hold: profiles, members, badges." },
  { t: "A pilot", b: "Start with read, or issue your first badges." },
  { t: "Grow from there", b: "Sign-in, accounts in bulk, hosting." },
];

export function PlatformsClosing() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="p-closing">
      <div className="panel grain relative overflow-hidden text-white">
        <GradientField preset="deep" seed={31} speed={0.7} />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,26,19,0.5),rgba(4,26,19,0.12)_55%,transparent),linear-gradient(180deg,rgba(4,26,19,0)_45%,rgba(4,26,19,0.4))]"
          aria-hidden
        />
        <Seal
          className="seal-spin pointer-events-none absolute right-[-8%] top-[-12%] hidden w-[min(46vw,580px)] text-white/[0.1] md:block"
          layers={3}
        />
        <div className="relative z-10 flex min-h-[640px] flex-col p-[var(--pad)]">
          <p className="t-label reveal text-white/80">For platforms and networks</p>
          <div className="mt-auto pt-24">
            <h2 id="p-closing" className="t-hero reveal max-w-[14ch]">
              Bring your network. We&apos;ll help you connect it
            </h2>
            <div className="reveal mt-10 flex flex-wrap gap-2">
              <Button href="/contact" variant="light" size="lg" arrow>
                Start a conversation
              </Button>
              <Button href={links.guide} variant="outline-light" size="lg" external>
                Read the Guide
              </Button>
            </div>
          </div>
          <ol className="mt-16 grid gap-6 border-t border-white/25 pt-8 md:grid-cols-3" data-stagger>
            {start.map((s, i) => (
              <li key={s.t} className="reveal flex gap-4">
                <span className="t-num text-[1.1rem] leading-snug text-white/60">{i + 1}</span>
                <span>
                  <span className="block text-[1.12rem] leading-snug tracking-[-0.015em]">{s.t}</span>
                  <span className="mt-1 block text-[0.96rem] text-white/80">{s.b}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
