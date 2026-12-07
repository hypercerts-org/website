import { CertifiedMark, Mark } from "@/components/brand/Logo";
import { Button, TextLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

const stack = [
  {
    name: "Apps and networks",
    note: "Funding platforms, directories, maps and networks. Each keeps its own product and brand.",
    chips: ["Ma Earth", "GainForest", "Silvi", "Good Market", "Your platform"],
    tone: "bg-panel",
  },
  {
    name: "Hypercerts",
    note: "The protocol. Shared record formats for work, evidence, evaluations and funding.",
    chips: ["org.hypercerts.*"],
    tone: "bg-[#e3f1e9]",
    mono: true,
  },
  {
    name: "Certified",
    note: "The infrastructure. Accounts, sign-in, organization accounts and hosting.",
    chips: ["app.certified.*", "certified.app"],
    tone: "bg-[#e8eef4]",
    mono: true,
  },
  {
    name: "AT Protocol",
    note: "The open network behind Bluesky and a growing family of apps with more than 40 million users.",
    chips: ["at://"],
    tone: "bg-tone",
    mono: true,
  },
];

export function Layers() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="layers-title">
      {/* Heading and the stack */}
      <div className="panel panel-pad">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-5">
            <Label index="05" className="reveal">
              How it fits together
            </Label>
            <h2 id="layers-title" className="t-title reveal mt-10 md:mt-14">
              Hypercerts is the protocol. Certified is the infrastructure that helps run it
            </h2>
            <p className="t-body reveal mt-6 max-w-[40ch] text-ink-2">
              The layers are separate on purpose. Platforms keep their product. Hypercerts keeps the
              meaning. Certified makes joining easy, and nobody needs it to use Hypercerts.
            </p>
            <div className="reveal mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button href="/protocol#layers" variant="soft" size="sm" arrow>
                The protocol in depth
              </Button>
              <TextLink href={links.certified} external>
                certified.app
              </TextLink>
            </div>
          </div>
          <ol className="grid content-center gap-1.5 lg:col-span-7" data-stagger>
            {stack.map((l, i) => (
              <li
                key={l.name}
                className={`reveal grid items-center gap-3 rounded-[16px] px-5 py-5 ring-1 ring-inset ring-ink/[0.06] sm:grid-cols-[160px_1fr] md:px-6 ${l.tone}`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="t-mono text-[0.7rem] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[1.08rem] tracking-[-0.015em]">{l.name}</span>
                </div>
                <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
                  <p className="max-w-[44ch] text-[0.94rem] leading-snug text-ink-2">{l.note}</p>
                  <div className="flex flex-wrap gap-1.5 xl:max-w-[210px] xl:justify-end">
                    {l.chips.map((c) => (
                      <span
                        key={c}
                        className={`rounded-full bg-white/80 px-2.5 py-1 text-[0.76rem] text-ink ring-1 ring-inset ring-ink/[0.07] ${
                          c === "at://" ? "font-mono font-extrabold" : l.mono ? "t-mono" : ""
                        }`}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-[var(--gutter)] grid gap-[var(--gutter)] lg:grid-cols-2">
        {/* Hypercerts */}
        <div className="panel panel-pad flex min-h-[440px] flex-col">
          <div className="flex items-center gap-3">
            <Mark className="size-9" />
            <p className="text-[1.3rem] tracking-[-0.02em]">Hypercerts</p>
            <span className="t-label ml-auto rounded-[6px] bg-accent-soft px-2.5 py-1 text-accent">Protocol</span>
          </div>
          <p className="t-statement reveal mt-auto pt-16">
            Shared record formats and the guidance for using them.{" "}
            <span className="tone-2">
              So a project, an assessment or a grant means the same thing in every app that reads it.
            </span>
          </p>
          <ul className="mt-8 grid gap-x-6 gap-y-2 text-[0.96rem] text-ink-2 sm:grid-cols-2">
            {["Open lexicons, maintained with partners", "Add, never break: old records stay valid", "Anyone can read and write", "No blockchain, tokens or wallets"].map((t) => (
              <li key={t} className="flex gap-2.5">
                <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-ink-3" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Certified */}
        <div className="panel grain relative flex min-h-[440px] flex-col overflow-hidden text-white">
          <GradientField preset="dusk" colors={["#0a2230", "#155e6b", "#3a929b", "#86c2c2"]} seed={21} />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,24,32,0.6),rgba(6,24,32,0.08)_40%,rgba(6,24,32,0.45))]"
            aria-hidden
          />
          <div className="panel-pad relative z-10 flex h-full flex-col">
            <div className="flex items-center gap-3">
              <CertifiedMark className="size-9" tile="#ffffff" ink="#0f2b3a" />
              <p className="text-[1.3rem] tracking-[-0.02em]">Certified</p>
              <span className="t-label ml-auto rounded-[6px] bg-white/15 px-2.5 py-1 text-white">Infrastructure</span>
            </div>
            <p className="t-statement reveal mt-auto pt-16">
              Accounts that work across platforms.{" "}
              <span className="text-white/75">
                Sign in with an email code, no password or wallet. Organizations get accounts
                with roles for their team, and hosting if they don&apos;t run their own server.
              </span>
            </p>
            <p className="t-mono mt-8 text-[0.74rem] text-white/75">
              &ldquo;Certified&rdquo; is the name of our accounts and services, not a certification scheme.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}
