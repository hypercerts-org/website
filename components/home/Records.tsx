import { Anatomy } from "./Anatomy";
import { GradientField } from "@/components/visual/GradientField";
import { Label } from "@/components/ui/Section";

export function Records() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="records-title">
      <div className="panel grain relative bg-night text-white">
        <div className="absolute inset-x-0 top-0 h-[70%] opacity-70 [mask-image:linear-gradient(to_bottom,#000,transparent)]">
          <GradientField preset="night" seed={7} grain={0.05} still />
        </div>
        <div className="panel-pad relative">
          <Label index="03" tone="dark" className="reveal">
            The idea
          </Label>
          <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12">
            <h2 id="records-title" className="t-display reveal lg:col-span-7">
              A hypercert is a record that is fundable
            </h2>
            <p className="t-lead reveal text-mist lg:col-span-5 lg:pt-3">
              It describes a piece of work. Then others add to it: evidence, measurements,
              evaluations, endorsements and funding. Each addition is signed by its author, kept in
              their own repository, and lowers the cost of the next decision.
            </p>
          </div>
          <div className="reveal mt-16 md:mt-24">
            <Anatomy />
          </div>
          <div className="mt-16 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3 md:mt-24" data-stagger>
            {[
              ["Who said it, and when", "Every record carries its author. You decide whose word counts."],
              ["Owned by whoever wrote it", "Records live in their author's repository, not a platform's database."],
              ["Readable by anyone", "Any app can read them, without asking a platform for permission."],
            ].map(([t, d]) => (
              <div key={t} className="reveal">
                <p className="text-[1.08rem] tracking-[-0.015em]">{t}</p>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-mist">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
