import { Button } from "@/components/ui/Button";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

export function ProtocolClosing() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="protocol-closing-title">
      <div className="panel grain relative min-h-[620px] overflow-hidden text-white">
        <GradientField preset="deep" seed={77} speed={0.7} />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,26,19,0.5),rgba(4,26,19,0.12)_55%,transparent)]"
          aria-hidden
        />
        {/* On narrow screens the heading spans the full width, into the
            brighter side of the field: darken from the bottom up there. */}
        <div
          className="absolute inset-0 bg-[linear-gradient(0deg,rgba(4,26,19,0.55),rgba(4,26,19,0.35)_55%,rgba(4,26,19,0.25))] lg:hidden"
          aria-hidden
        />
        <div className="relative z-10 flex min-h-[620px] flex-col justify-between gap-20 p-[var(--pad)]">
          <p className="t-label reveal text-white/80">Build with us</p>
          <div>
            <h2 id="protocol-closing-title" className="t-hero reveal max-w-[15ch]">
              Build the app your domain is missing
            </h2>
            <p className="t-lead reveal mt-8 max-w-[46ch] text-white/85">
              Funding programs, maps, registries, marketplaces: most domains still lack an app that
              shows who did the work and who backs it. Bring a use case and we will help you ship it,
              with integration help, reference code and a direct line to the people who maintain the
              protocol.
            </p>
            <div className="reveal mt-10 flex flex-wrap gap-2">
              <Button href={links.guide} variant="light" size="lg" external>
                Read the Guide
              </Button>
              <Button href="/contact" variant="outline-light" size="lg" arrow>
                Start a conversation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
