import Link from "next/link";
import { ArrowRight, ArrowUpRight, Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

const open = [
  {
    title: "Release notes",
    body: "Every change to the lexicons and services, written up as it ships.",
    href: links.releases,
    external: true,
    cta: "Read the release notes",
  },
  {
    title: "A monthly community call",
    body: "An open call where we share progress, show what partners are building and take questions.",
    href: links.communityCall,
    external: true,
    cta: "Subscribe on Luma",
  },
  {
    title: "Code on GitHub",
    body: "Lexicons, services and apps, developed in public where anyone can follow along.",
    href: links.github,
    external: true,
    cta: "Browse the code",
  },
];

export function AboutOpen() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="open-title">
      <div className="panel panel-pad">
        <Label index="06" className="reveal">
          In the open
        </Label>
        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12">
          <h2 id="open-title" className="t-title reveal max-w-[16ch] lg:col-span-5">
            How we work in the open
          </h2>
          <ul className="grid gap-2 sm:grid-cols-3 lg:col-span-7" data-stagger>
            {open.map((o) => {
              const inner = (
                <>
                  <div>
                    <p className="text-[1.15rem] leading-tight tracking-[-0.018em]">{o.title}</p>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-2">{o.body}</p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-1.5 text-[0.92rem] text-ink">
                    {o.cta}
                    {o.external ? (
                      <>
                        <ArrowUpRight className="size-3 opacity-60" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </>
                    ) : (
                      <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                    )}
                  </span>
                </>
              );
              const cls =
                "group flex h-full flex-col justify-between rounded-[18px] bg-[#f5f4f0] p-5 transition-colors duration-300 hover:bg-tone md:p-6";
              return (
                <li key={o.title} className="reveal">
                  {o.external ? (
                    <a href={o.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <Link href={o.href} className={cls}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AboutContact() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="about-contact-title">
      <div className="panel grain relative min-h-[520px] overflow-hidden bg-forest text-white">
        <GradientField preset="deep" seed={21} speed={0.7} />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,26,19,0.5),rgba(4,26,19,0.12)_55%,transparent)]"
          aria-hidden
        />
        <div className="relative z-10 flex min-h-[520px] flex-col justify-between p-[var(--pad)]">
          <p className="t-label reveal text-white/80">Find us</p>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="about-contact-title" className="t-hero reveal max-w-[13ch]">
                We want to hear from you
              </h2>
              <p className="t-lead reveal mt-8 max-w-[44ch] text-white/85">
                If you fund, evaluate or build tools for valuable work, or run a network that could share
                what it knows, let&apos;s talk.
              </p>
              <div className="reveal mt-10 flex flex-wrap gap-2">
                <Button href="/contact" variant="light" size="lg" arrow>
                  Start a conversation
                </Button>
                <a
                  href={`mailto:${links.email}`}
                  className="inline-flex h-[3.25rem] items-center rounded-full px-6 text-[1.05rem] tracking-[-0.01em] text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10 hover:ring-white/50"
                >
                  {links.email}
                </a>
              </div>
            </div>
            <ul className="reveal flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              {[
                { label: "Bluesky", href: links.bluesky },
                { label: "LinkedIn", href: links.linkedin },
                { label: "GitHub", href: links.github },
              ].map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-[0.95rem] text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    {s.label}
                    <ArrowUpRight className="size-3 opacity-70" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
