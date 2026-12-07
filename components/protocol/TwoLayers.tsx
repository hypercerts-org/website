import Image from "next/image";
import { CertifiedMark, Mark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

const hypercerts: [string, string][] = [
  [
    "What it is",
    "Lexicons under org.hypercerts.*, and the usage guidance that lets independent apps read them the same way.",
  ],
  ["Who keeps it", "The Hypercerts Foundation, with the builders and partners who use it."],
  [
    "How it changes",
    "In releases. Add, never break: a breaking change ships under a new name, so records written today stay valid.",
  ],
  [
    "Where records live",
    "In their authors' own repositories, on any AT Protocol host. Apps read them from there.",
  ],
  ["What it doesn't do", "Move money, own anyone's data, or decide what counts as impact."],
];

const certified: { k: string; v: string; soon?: boolean }[] = [
  {
    k: "Accounts",
    v: "AT Protocol accounts with email sign-in and a one-time code. No password, no wallet. Handles on certified.one, or on your own domain.",
  },
  {
    k: "Group accounts",
    v: "Shared accounts for organizations, with roles and an audit log. A bridge until the protocol has groups of its own.",
  },
  { k: "Hosting", v: "Repositories on Foundation servers, for anyone who doesn't run their own." },
  { k: "certified.app", v: "Where people manage their account, profile, groups and badges. Not a funding platform." },
  {
    k: "Shared lexicons",
    v: "Identity and recognition under app.certified.*: profiles, organizations, badges, locations. Usable by any app.",
  },
  { k: "Entryway", v: "One sign-in for accounts hosted on partners' own servers.", soon: true },
];

const why = [
  [
    "A name people can sign in with",
    "Donors on a funding platform shouldn't need to learn what a hypercert is to log in. They see “Sign in with Certified”, styled for the app they are using.",
  ],
  [
    "Neutral ground",
    "certified.app is where you manage an account. It doesn't compete with the funding platforms built on top of it.",
  ],
  [
    "Optional by design",
    "Nobody needs Certified to use Hypercerts. Any AT Protocol account can write the records, on any host.",
  ],
];

export function TwoLayers() {
  return (
    <section id="layers" className="frame mt-[var(--gutter)] scroll-mt-24" aria-labelledby="layers-title">
      <div className="panel panel-pad">
        <Label index="01" className="reveal">
          Two names, two jobs
        </Label>
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12">
          <h2 id="layers-title" className="t-display reveal lg:col-span-8">
            Hypercerts is a protocol. Certified is the infrastructure that helps run it
          </h2>
          <p className="t-lead reveal text-ink-2 lg:col-span-4 lg:pt-3">
            You can use one without the other. Hypercerts is the shared language. Certified makes it
            easy for people who have never heard of AT Protocol to join.
          </p>
        </div>
      </div>

      <div className="mt-[var(--gutter)] grid gap-[var(--gutter)] lg:grid-cols-2">
        {/* Hypercerts */}
        <article className="panel panel-pad flex flex-col" aria-labelledby="hc-name">
          <div className="flex items-center gap-3">
            <Mark className="size-9" />
            <h3 id="hc-name" className="text-[1.3rem] tracking-[-0.02em]">
              Hypercerts
            </h3>
            <span className="t-label ml-auto rounded-[6px] bg-accent-soft px-2.5 py-1 text-accent">Protocol</span>
          </div>
          <p className="t-statement reveal mt-14 max-w-[22ch] md:mt-20">The shared language for funding data</p>
          <dl className="mt-10 divide-y divide-line border-t border-line">
            {hypercerts.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="t-label pt-[0.2em] text-ink-3">{k}</dt>
                <dd className="text-[0.98rem] leading-relaxed text-ink-2">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-8">
            {["claim.activity", "context.evaluation", "funding.receipt", "collection", "entity.feature"].map((c) => (
              <span
                key={c}
                className="t-mono rounded-full bg-[#e3f1e9] px-2.5 py-1 text-[0.72rem] text-[#0b5a45]"
              >
                org.hypercerts.{c}
              </span>
            ))}
          </div>
        </article>

        {/* Certified */}
        <article
          id="certified"
          className="panel grain relative flex scroll-mt-24 flex-col overflow-hidden text-white"
          aria-labelledby="cert-name"
        >
          <GradientField preset="dusk" colors={["#08202c", "#134f5c", "#2d7f8a", "#6fb3b6"]} seed={34} speed={0.7} />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,24,32,0.35),rgba(6,24,32,0.15)_40%,rgba(6,24,32,0.55))]"
            aria-hidden
          />
          <div className="panel-pad relative z-10 flex h-full flex-col">
            <div className="flex items-center gap-3">
              <CertifiedMark className="size-9" tile="#ffffff" ink="#0f2b3a" />
              <h3 id="cert-name" className="text-[1.3rem] tracking-[-0.02em]">
                Certified
              </h3>
              <span className="t-label ml-auto rounded-[6px] bg-white/15 px-2.5 py-1 text-white">Infrastructure</span>
            </div>
            <p className="t-statement reveal mt-14 max-w-[24ch] md:mt-20">
              Accounts and services that make the protocol easy to join
            </p>
            <dl className="mt-10 divide-y divide-white/15 border-t border-white/15">
              {certified.map(({ k, v, soon }) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <dt className="t-label flex flex-wrap items-center gap-2 pt-[0.2em] text-white/70">
                    {k}
                  </dt>
                  <dd className="text-[0.98rem] leading-relaxed text-white/85">
                    {soon ? (
                      <span className="t-label mr-2 inline-block rounded-[6px] bg-[#f7c948]/20 px-2 py-0.5 align-[0.1em] text-[0.64rem] text-[#f7dc8a]">
                        In development
                      </span>
                    ) : null}
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
              <p className="t-mono max-w-[44ch] text-[0.72rem] text-white/70">
                &ldquo;Certified&rdquo; is the name of our accounts and services, not a certification scheme.
              </p>
              <Button href={links.certified} variant="light" size="sm" external>
                certified.app
              </Button>
            </div>
          </div>
        </article>
      </div>

      <div className="panel panel-pad mt-[var(--gutter)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <p className="t-label reveal text-ink-3 lg:col-span-3">Why two names</p>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-9" data-stagger>
            {why.map(([t, d], i) => (
              <div key={t} className="reveal">
                <p className="text-[1.15rem] leading-snug tracking-[-0.015em]">{t}</p>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-2">{d}</p>
                {i === 0 ? (
                  <Image
                    src="/brand/certified/certified_signinwith_black.svg"
                    alt="The Sign in with Certified button"
                    width={267}
                    height={40}
                    unoptimized
                    className="mt-5 h-10 w-auto max-w-full"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
