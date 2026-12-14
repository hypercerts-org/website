import { Label, Panel } from "@/components/ui/Section";

const sides = [
  {
    k: "For projects",
    t: "Applying for funding is bureaucratic: each funder wants the same story on its own form. Even the most effective projects often don't know where next year's money will come from.",
  },
  {
    k: "For funders",
    t: "Earlier reviews, local knowledge and past funding decisions exist. They sit with other organizations, so each assessment starts from scratch.",
  },
  {
    k: "For small work",
    t: "For a small grant, a proper check is costly next to what it gives. The work closest to the ground ends up hardest to fund.",
  },
];

export function Problem() {
  return (
    <Panel label="The problem">
      <div className="panel-pad">
        <Label index="01" className="reveal">
          The problem
        </Label>
        <h2 className="t-display reveal mt-10 max-w-[19ch] md:mt-14">
          Every funding decision starts from zero
        </h2>
        <p className="t-statement reveal mt-6 max-w-[40ch] text-ink-3">
          Every platform keeps its own records. Projects repeat themselves, funders repeat each
          other, and what one program learns rarely reaches the next.
        </p>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-8" data-stagger>
          {sides.map((s) => (
            <div key={s.k} className="reveal border-t border-line pt-6 md:pr-6">
              <p className="t-label text-ink-3">{s.k}</p>
              <p className="t-lead mt-4 max-w-[34ch] text-ink">{s.t}</p>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
