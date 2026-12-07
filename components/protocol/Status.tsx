import { TextLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { links } from "@/lib/site";

type Col = {
  name: string;
  tone: "live" | "dev" | "later";
  items: [string, string][];
};

const cols: Col[] = [
  {
    name: "Live",
    tone: "live",
    items: [
      ["Lexicons and TypeScript package", "Hypercerts and Certified record types, with types and validation."],
      ["Certified accounts", "Email sign-in with a one-time code. Handles on certified.one or your own domain."],
      ["Group accounts", "Shared organization accounts with roles and an audit log."],
      ["Relay", "Carries Hypercerts and Certified records, with a live stream to subscribe to."],
      ["Hypercerts API", "An early version. Query names may still change."],
    ],
  },
  {
    name: "In development",
    tone: "dev",
    items: [
      ["Entryway", "One sign-in for accounts on any server, so partners can host their own."],
      ["SDK", "A smoother developer experience, with checks that your records conform."],
      ["Private data sharing", "Choose who sees a record, such as a due diligence report shared only with selected funders. Until then, everything published is public: keep sensitive material in your own systems."],
    ],
  },
  {
    name: "Not yet",
    tone: "later",
    items: [
      ["Taking over an account", "Members claiming accounts that a network created for them."],
    ],
  },
];

const dot = {
  live: "bg-accent",
  dev: "bg-[#e0a526]",
  later: "bg-ink-3/50",
};

const head = {
  live: "bg-accent-soft text-accent",
  dev: "bg-[#fbeecb] text-[#8a5d00]",
  later: "bg-tone text-ink-2",
};

export function Status() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="status-title">
      <div className="panel panel-pad">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label index="05" className="reveal">
              Status
            </Label>
            <h2 id="status-title" className="t-display reveal mt-10 md:mt-14">
              What is live, and what is next
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-7">
            <p className="t-lead reveal max-w-[46ch] text-ink-2">
              We would rather you plan on what exists. This is the state of the stack today; the
              release notes track every change as it ships.
            </p>
            <div className="reveal">
              <TextLink href={links.releases} external>
                Release notes
              </TextLink>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-[var(--gutter)] md:mt-20 lg:grid-cols-[1.5fr_1fr_1fr]" data-stagger>
          {cols.map((c) => (
            <div key={c.name} className="reveal rounded-[18px] bg-[#f5f4f0] p-6 md:p-7">
              <p className={`t-label inline-flex items-center gap-2 rounded-[6px] px-2.5 py-1 ${head[c.tone]}`}>
                <span
                  className={`inline-block size-1.5 rounded-full ${dot[c.tone]} ${c.tone === "live" ? "animate-pulse motion-reduce:animate-none" : ""}`}
                  aria-hidden
                />
                {c.name}
              </p>
              <ul className="mt-6 divide-y divide-line">
                {c.items.map(([t, d]) => (
                  <li key={t} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-[1.05rem] tracking-[-0.015em] text-ink">{t}</p>
                    <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-2">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
