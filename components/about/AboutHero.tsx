import Image from "next/image";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";

const facts = [
  { k: "What we are", v: "An independent, grant-funded nonprofit" },
  { k: "Where it began", v: "Protocol Labs, 2022" },
  { k: "What it runs on", v: "AT Protocol, since September 2025" },
  { k: "Who we are", v: "A small team with many collaborators, working in the open" },
];

export function AboutHero() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="about-title">
      <div className="grid gap-[var(--gutter)] lg:grid-cols-12">
        <div className="panel panel-pad flex flex-col justify-between lg:col-span-7 lg:min-h-[min(780px,calc(100svh-5.5rem))]">
          <Label index="00" className="rise">
            About the Foundation
          </Label>
          <div className="mt-16 md:mt-24">
            <h1 id="about-title" className="t-hero rise max-w-[12ch]" style={{ ["--d" as string]: "80ms" }}>
              Stewards, <span className="tone-2">not gatekeepers</span>
            </h1>
            <p className="t-lead rise mt-8 max-w-[48ch] text-ink-2" style={{ ["--d" as string]: "160ms" }}>
              The Hypercerts Foundation is an independent, grant-funded nonprofit. We build and run open
              infrastructure for funding valuable work, so profiles, endorsements, assessments and funding
              records travel between platforms and still belong to whoever made them.
            </p>
            <dl className="mt-12 grid border-t border-line sm:grid-cols-2 md:mt-16" data-stagger>
              {facts.map((f, i) => (
                <div
                  key={f.k}
                  className={`reveal border-b border-line py-4 sm:pr-6 ${i % 2 === 1 ? "sm:border-l sm:pl-6" : ""}`}
                >
                  <dt className="t-label text-ink-3">{f.k}</dt>
                  <dd className="mt-1.5 text-[1.02rem] leading-snug text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="panel grain relative min-h-[340px] overflow-hidden sm:min-h-[440px] lg:col-span-5">
          <GradientField preset="dawn" seed={5} speed={0.7} />
          <div className="relative flex h-full min-h-[inherit] items-center justify-center p-10">
            <div className="hero-float">
              <Image
                src="/brand/foundation/label-vertical.svg"
                alt="Hypercerts Foundation"
                width={240}
                height={240}
                priority
                className="h-auto w-[clamp(140px,22vw,230px)] rounded-[22px] shadow-[0_40px_80px_-30px_rgba(40,20,0,0.55),0_12px_24px_-12px_rgba(40,20,0,0.35)]"
              />
            </div>
          </div>
          <p className="t-mono absolute inset-x-0 bottom-0 p-5 text-[0.74rem] text-ink/60 md:p-7">
            Open infrastructure for funding valuable work
          </p>
        </div>
      </div>
    </section>
  );
}
