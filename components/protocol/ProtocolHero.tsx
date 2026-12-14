import { Button } from "@/components/ui/Button";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";
import { CopyCommand } from "./CopyCommand";
import { RecordStream } from "./RecordStream";
import { Label } from "@/components/ui/Section";

const facts = [
  ["Signed records", "Each record lives in its author's repository, under their identity."],
  ["Credible exit", "Move to another host and keep your identity, your records and your links. Accounts we host move with our help."],
  ["40M+ AT Protocol users", "Built on AT Protocol, the open network behind Bluesky and many other apps."],
  ["No chain", "No blockchain, tokens or wallets. Records can be edited or deleted by their author."],
];

export function ProtocolHero() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="protocol-title">
      <div className="panel grain relative bg-night text-white">
        <div className="absolute inset-0 opacity-90 [mask-image:radial-gradient(120%_90%_at_85%_20%,#000_10%,transparent_75%)]">
          <GradientField preset="night" seed={11} grain={0.05} speed={0.8} />
        </div>

        <div className="panel-pad relative">
          <Label index="00" tone="dark" className="rise">
            Protocol, for builders
          </Label>

          <div className="mt-12 grid grid-cols-1 gap-14 md:mt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <h1
                id="protocol-title"
                className="t-hero rise max-w-[13ch]"
                style={{ ["--d" as string]: "80ms" }}
              >
                Build on records that{" "}
                <span className="text-living-light">outlast any single app</span>
              </h1>
              <p
                className="t-lead rise mt-8 max-w-[46ch] text-mist"
                style={{ ["--d" as string]: "160ms" }}
              >
                Hypercerts gives funding data a shared format on AT Protocol. Read every project,
                evaluation and funding receipt without asking anyone. Write to repositories your
                users own, and your app becomes one of many that can see the whole picture.
              </p>
              <div className="rise mt-10 flex flex-wrap gap-2" style={{ ["--d" as string]: "240ms" }}>
                <Button href={links.guide} variant="light" size="lg" external>
                  Read the Guide
                </Button>
                <Button href={links.github} variant="outline-light" size="lg" external>
                  GitHub
                </Button>
              </div>
              <div className="rise mt-6 max-w-[36rem]" style={{ ["--d" as string]: "300ms" }}>
                <CopyCommand command="npx skills add hypercerts-org/skills --skill hypercerts" />
                <p className="t-mono mt-2.5 pl-4 text-[0.68rem] text-white/60">
                  Gives your coding agent the Hypercerts skills
                </p>
              </div>
            </div>

            <div className="rise lg:col-span-6" style={{ ["--d" as string]: "200ms" }}>
              <RecordStream />
              <p className="t-mono mt-3 text-[0.68rem] text-white/60">
                Illustrative. Real records are public and read the same way.
              </p>
            </div>
          </div>

          <dl
            className="mt-16 grid gap-x-8 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4"
            data-stagger
          >
            {facts.map(([k, v]) => (
              <div key={k} className="reveal">
                <dt className="text-[1.08rem] tracking-[-0.015em]">{k}</dt>
                <dd className="mt-2 text-[0.94rem] leading-relaxed text-mist">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
