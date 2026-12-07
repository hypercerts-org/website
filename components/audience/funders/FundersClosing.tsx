import { Seal } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { GradientField } from "@/components/visual/GradientField";
import { DAWN_SOFT } from "./palette";

export function FundersClosing() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="f-closing">
      <div className="panel grain relative min-h-[600px] overflow-hidden">
        <GradientField preset="dawn" colors={DAWN_SOFT} seed={29} speed={0.7} />
        <Seal
          className="seal-spin pointer-events-none absolute right-[-8%] top-1/2 hidden w-[min(50vw,620px)] -translate-y-1/2 text-ink/[0.06] md:block"
          layers={3}
        />
        <div className="relative z-10 flex min-h-[600px] flex-col justify-between p-[var(--pad)]">
          <p className="t-label reveal text-ink/70">For funders</p>
          <div>
            <h2 id="f-closing" className="t-hero reveal max-w-[15ch]">
              Your diligence should count more than once
            </h2>
            <p className="t-lead reveal mt-8 max-w-[46ch] text-ink/80">
              Bring a funding program. We&apos;ll look at what you already hold, and where shared
              records would save you and your grantees work.
            </p>
            <div className="reveal mt-10 flex flex-wrap gap-2">
              <Button href="/contact" size="lg" arrow>
                Start a conversation
              </Button>
              <Button href="/vision" variant="light" size="lg">
                Read the vision
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
