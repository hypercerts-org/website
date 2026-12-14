import Link from "next/link";
import { ArrowRight } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField, type GradientPreset } from "@/components/visual/GradientField";

const taken: { domain: string; who: string; note: string; preset: GradientPreset; dark?: boolean }[] = [
  { domain: "Regenerative land", who: "Ma Earth", note: "First mover", preset: "deep", dark: true },
  { domain: "Social enterprise", who: "Good Market digital commons", note: "Joining", preset: "meadow" },
];

const open = ["Open source", "Journalism", "Research and science"];

export function PlatformsFirstMovers() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="p-first">
      <div className="panel panel-pad">
        <Label index="05" className="reveal">
          First movers
        </Label>
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 id="p-first" className="t-display reveal lg:col-span-7">
            Be the Ma Earth of your impact domain
          </h2>
          <p className="t-statement reveal text-ink-3 lg:col-span-5">
            <span className="text-ink">The primitives don&apos;t change, only the domain they&apos;re pointed at.</span>{" "}
            Ma Earth went first in nature. Your field is next.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-2 md:mt-20 md:grid-cols-3" data-stagger>
          {taken.map((t) => (
            <li
              key={t.domain}
              className="reveal grain relative flex min-h-[150px] flex-col overflow-hidden rounded-[18px] p-5 text-ink md:min-h-[220px]"
            >
              <GradientField preset={t.preset} seed={t.domain.length} still />
              {t.dark ? (
                <span
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,26,19,0.35),rgba(4,26,19,0.1)_45%,rgba(4,26,19,0.5))]"
                  aria-hidden
                />
              ) : null}
              <span className={`relative t-label ${t.dark ? "text-white/85" : "text-ink/70"}`}>{t.note}</span>
              <span className={`relative mt-auto block text-[1.2rem] leading-tight tracking-[-0.02em] ${t.dark ? "text-white" : ""}`}>
                {t.domain}
              </span>
              <span className={`relative t-mono mt-1 block text-[0.72rem] ${t.dark ? "text-white/85" : "text-ink/70"}`}>
                {t.who}
              </span>
            </li>
          ))}
          {open.map((d) => (
            <li
              key={d}
              className="reveal flex min-h-[150px] flex-col rounded-[18px] bg-[#f5f4f0] p-5 md:min-h-[220px]"
            >
              <span className="t-label text-ink-3">Open</span>
              <span className="mt-auto block text-[1.2rem] leading-tight tracking-[-0.02em] text-ink">{d}</span>
              <span className="t-mono mt-1 block text-[0.72rem] text-ink-3">Room for a first mover</span>
            </li>
          ))}
          <li className="reveal">
            <Link
              href="/contact"
              className="group flex h-full min-h-[150px] flex-col rounded-[18px] bg-ink p-5 text-white transition-colors hover:bg-[#2a2a27] md:min-h-[220px]"
            >
              <span className="t-label text-mist">Yours?</span>
              <span className="mt-auto block text-[1.2rem] leading-tight tracking-[-0.02em]">Your domain</span>
              <span className="mt-3 inline-flex items-center gap-2 text-[0.9rem] text-mist group-hover:text-white">
                Start a conversation
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        </ul>

        <p className="t-lead reveal mt-12 max-w-[60ch] text-ink-2">
          We&apos;re looking for funding platforms and networks that want to go first in their domain.
          We help you build it, and connect you to everyone already here.
        </p>
      </div>
    </section>
  );
}
