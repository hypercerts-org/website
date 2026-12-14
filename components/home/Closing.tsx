import { Seal } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

export function Closing() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="closing-title">
      <div className="panel grain relative min-h-[620px] overflow-hidden text-white">
        <GradientField preset="deep" seed={42} speed={0.7} />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,26,19,0.5),rgba(4,26,19,0.12)_55%,transparent)]"
          aria-hidden
        />
        <Seal
          className="seal-spin pointer-events-none absolute right-[-8%] top-1/2 hidden w-[min(50vw,620px)] -translate-y-1/2 text-white/[0.1] md:block"
          layers={3}
        />
        <div className="relative z-10 flex min-h-[620px] flex-col justify-between p-[var(--pad)]">
          <p className="t-label reveal text-white/80">Build with us</p>
          <div>
            <h2 id="closing-title" className="t-hero reveal max-w-[16ch]">
              Let the next decision start from what others already know
            </h2>
            <p className="t-lead reveal mt-8 max-w-[44ch] text-white/85">
              The same records work wherever valuable work is decided. Bring a funding program, a
              network or a platform, and be the first to use them in your field.
            </p>
            <div className="reveal mt-10 flex flex-wrap gap-2">
              <Button href="/contact" variant="light" size="lg" arrow>
                Start a conversation
              </Button>
              <Button href={links.guide} variant="outline-light" size="lg" external>
                Read the Guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
