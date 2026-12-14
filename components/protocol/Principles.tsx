import { Label } from "@/components/ui/Section";

const rules = [
  {
    title: "Add, never break",
    body: "Lexicons grow by optional fields. A breaking change ships under a new name, so every record written today stays valid tomorrow.",
    example: ["org.hypercerts.claim.activity", "→ new fields are optional"],
  },
  {
    title: "Write from the client",
    body: "Records are written by their author, through OAuth, into the author's own repository. Writing from your server on a user's behalf blurs who said what.",
    example: ["user → OAuth → their repository", "→ signed by their account"],
  },
  {
    title: "Your fields, your namespace",
    body: "Need something only your platform uses? Define it under your own domain and point to the shared record. Never fork or stretch a shared lexicon.",
    example: ["com.yourplatform.round.application", "→ strongRef to the activity"],
  },
  {
    title: "Shared needs become shared",
    body: "When several apps need the same thing, it moves into the shared lexicons, designed with the people who need it. Land features and tags were designed with Silvi.",
    example: ["org.hypercerts.entity.feature", "org.hypercerts.vocab.tag"],
  },
];

export function Principles() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="rules-title">
      <div className="panel panel-pad">
        <Label index="04" className="reveal">
          Principles for builders
        </Label>
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12">
          <h2 id="rules-title" className="t-display reveal lg:col-span-7">
            Four rules that keep the records traveling
          </h2>
          <p className="t-lead reveal text-ink-2 lg:col-span-5 lg:pt-3">
            Usage guidance is not enforcement. It is the documented path to staying compatible with
            everyone else who builds on Hypercerts.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-12 md:mt-20 md:grid-cols-2 xl:grid-cols-4" data-stagger>
          {rules.map((r, i) => (
            <li key={r.title} className="reveal flex flex-col border-t border-ink pt-6">
              <span className="t-num text-[2.4rem] leading-none tracking-[-0.04em] text-ink-3">{i + 1}</span>
              <h3 className="mt-8 text-[1.3rem] leading-tight tracking-[-0.02em]">{r.title}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">{r.body}</p>
              <div className="mt-auto pt-8">
                <div className="t-mono rounded-[12px] bg-tone px-3.5 py-3 text-[0.72rem] leading-[1.7] text-ink-2">
                  {r.example.map((e, j) => (
                    <span key={e} className={`block truncate ${j === 0 ? "text-accent" : ""}`}>
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
