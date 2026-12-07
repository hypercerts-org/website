import type { ReactNode } from "react";
import { Field, RecordCard } from "@/components/records/RecordCard";
import { Label } from "@/components/ui/Section";

/* Small, quiet illustrations for each benefit. Illustrative content. */

function OneProfile() {
  const apps = ["Your platform", "A funder's portal", "A network map", "A marketplace"];
  return (
    <div className="mx-auto grid w-full max-w-[480px] grid-cols-[auto_1fr_auto] items-center">
      <div className="relative z-10 flex items-center gap-3 rounded-[16px] bg-ink py-2 pl-2 pr-5 text-white shadow-[0_0_50px_6px_rgba(217,242,107,0.35)]">
        <span className="grid size-9 place-items-center rounded-[10px] bg-[#f3d9b1] text-[0.8rem] text-ink" aria-hidden>
          NB
        </span>
        <span className="text-[0.9rem] leading-tight">
          One profile
          <span className="t-mono block text-[0.62rem] text-mist">owned by the member</span>
        </span>
      </div>
      <svg className="h-[152px] w-full min-w-10" viewBox="0 0 60 152" preserveAspectRatio="none" aria-hidden>
        {[16, 56, 96, 136].map((y) => (
          <path
            key={y}
            d={`M0 76 C 30 76, 30 ${y}, 60 ${y}`}
            fill="none"
            stroke="#0c7a5e"
            strokeOpacity="0.55"
            strokeDasharray="3 4"
            className="orbit-flow"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <ul className="space-y-2">
        {apps.map((a) => (
          <li key={a} className="whitespace-nowrap rounded-[8px] bg-white px-3 py-1.5 text-[0.8rem] text-ink-2 shadow-[0_0_0_1px_rgba(18,18,17,0.07)]">
            {a}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SignIn() {
  return (
    <div className="mx-auto w-full max-w-[260px] rounded-[14px] bg-white p-4 shadow-[0_0_0_1px_rgba(18,18,17,0.06),0_16px_30px_-20px_rgba(0,0,0,0.3)]">
      <p className="text-[0.92rem] tracking-[-0.01em]">Sign in</p>
      <p className="mt-0.5 text-[0.74rem] text-ink-3">We&apos;ll email you a one-time code</p>
      <div className="mt-3 rounded-[8px] px-3 py-2 text-[0.78rem] text-ink-3 ring-1 ring-inset ring-line-2">
        maria@northside.example
      </div>
      <div className="mt-2 rounded-[8px] bg-ink py-2 text-center text-[0.78rem] text-white">Send code</div>
      <div className="mt-3 flex items-center justify-between text-[0.66rem] text-ink-3">
        <span>No password</span>
        <span>No wallet</span>
      </div>
    </div>
  );
}

function Roles() {
  const people = [
    ["Maria", "Owner"],
    ["Joon", "Admin"],
    ["Ade", "Member"],
  ];
  return (
    <ul className="mx-auto w-full max-w-[260px] divide-y divide-line rounded-[14px] bg-white shadow-[0_0_0_1px_rgba(18,18,17,0.06)]">
      {people.map(([n, r]) => (
        <li key={n} className="flex items-center justify-between px-4 py-2.5 text-[0.84rem]">
          <span className="flex items-center gap-2.5">
            <span className="size-6 rounded-full bg-tone" aria-hidden />
            {n}
          </span>
          <span className="t-mono text-[0.66rem] text-ink-3">{r}</span>
        </li>
      ))}
    </ul>
  );
}

function Bulk() {
  return (
    <div className="mx-auto flex w-full max-w-[300px] items-center gap-3">
      <div className="min-w-0 flex-[1.3] rounded-[12px] bg-white p-3 font-mono text-[0.62rem] leading-[1.7] text-ink-2 shadow-[0_0_0_1px_rgba(18,18,17,0.06)] [&>p]:truncate">
        <p className="text-ink-3">members.csv</p>
        <p>Northside Bakery,…</p>
        <p>Harbor Tools,…</p>
        <p>Greenway Care,…</p>
        <p className="text-ink-3">+ 1,204 more</p>
      </div>
      <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-ink-3" aria-hidden>
        <path d="M4 12h15m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="flex-1 space-y-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-[8px] bg-white px-2.5 py-1.5 shadow-[0_0_0_1px_rgba(18,18,17,0.06)]">
            <span className="grid size-3.5 place-items-center rounded-full bg-accent text-white" aria-hidden>
              <svg viewBox="0 0 12 12" className="size-2.5">
                <path d="M3 6.2 5 8l4-4.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
            <span className="h-1.5 flex-1 rounded-full bg-ink/[0.08]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ReadCall() {
  return (
    <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[14px] bg-night text-[0.74rem] leading-[1.75] text-mist shadow-[0_16px_30px_-20px_rgba(0,0,0,0.5)]">
      <div className="t-mono border-b border-night-line px-4 py-2 text-[0.66rem] text-white/50">read</div>
      <pre className="overflow-x-auto px-4 py-3 font-mono">
        <span className="text-white">badges</span>
        {"\n"}
        {"  "}subject: <span className="text-lime">@northside.localfood.example</span>
        {"\n\n"}
        <span className="text-white/50">{"// 3 records, 3 issuers"}</span>
        {"\n"}
        {"  "}Member, Local Food Network
        {"\n"}
        {"  "}Fair employer, City Guild
        {"\n"}
        {"  "}Shortlisted, Bread Fund
      </pre>
    </div>
  );
}

function BrandStays() {
  const screens = [
    { brand: "Local Food Network", color: "#c8451f", bg: "#fff4ec" },
    { brand: "Harbor Commons", color: "#1e7f86", bg: "#eef7f6" },
  ];
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-3">
      {screens.map((s) => (
        <div key={s.brand} className="w-[200px] rounded-[14px] p-4 shadow-[0_0_0_1px_rgba(18,18,17,0.06)]" style={{ background: s.bg }}>
          <div className="flex items-center gap-2">
            <span className="size-5 rounded-md" style={{ background: s.color }} aria-hidden />
            <span className="text-[0.82rem]">{s.brand}</span>
          </div>
          <div className="mt-4 rounded-[8px] bg-white px-3 py-2 text-[0.72rem] text-ink-3 ring-1 ring-inset ring-ink/[0.08]">
            Your email
          </div>
          <div className="mt-2 rounded-[8px] py-2 text-center text-[0.74rem] text-white" style={{ background: s.color }}>
            Continue
          </div>
        </div>
      ))}
      <div className="w-full text-center">
        <span className="t-mono inline-block rounded-[6px] bg-white px-3 py-1.5 text-[0.7rem] text-ink-2 shadow-[0_0_0_1px_rgba(18,18,17,0.07)]">
          @northside.localfood.example
        </span>
      </div>
    </div>
  );
}

type Tile = { t: string; b: string; v: ReactNode; span: string; note?: string };

const tiles: Tile[] = [
  {
    t: "One profile for your members, across platforms",
    b: "A member updates its profile once. Any connected platform can read the same record, so members stop filling in the same form for each one.",
    v: <OneProfile />,
    span: "lg:col-span-7",
  },
  {
    t: "Badges that travel under your name",
    b: "Memberships, certifications and awards you issue show wherever the member's profile shows, and always say who issued them.",
    v: (
      <RecordCard kind="badge" author="localfood.example" compact className="mx-auto w-full max-w-[280px]">
        <p className="text-[0.92rem] leading-snug">Member in good standing</p>
        <div className="mt-2 space-y-1">
          <Field k="subject" v="Northside Bakery" />
          <Field k="validFrom" v="2024-05-01" />
        </div>
      </RecordCard>
    ),
    span: "lg:col-span-5",
  },
  {
    t: "Sign-in you don't have to build",
    b: "Members sign in with an email and a one-time code. Certified accounts work across every connected platform.",
    v: <SignIn />,
    span: "lg:col-span-4",
  },
  {
    t: "Organization accounts with roles",
    b: "Teams share one account with owners, admins and members, because a cooperative is more than one person.",
    v: <Roles />,
    span: "lg:col-span-4",
  },
  {
    t: "Accounts for your members, in bulk",
    b: "We can create accounts from data you already hold, so members are on the network before they click anything.",
    note: "Members taking over those accounts themselves is planned.",
    v: <Bulk />,
    span: "lg:col-span-4",
  },
  {
    t: "Read what others know, with one call",
    b: "Show the badges, reviews and funding records other networks and funders have published about an organization. Public records need no key.",
    v: <ReadCall />,
    span: "lg:col-span-5",
  },
  {
    t: "Your brand stays yours",
    b: "Members see your product, not ours. Handles can sit on your own domain, and nobody has to learn the word Hypercerts.",
    v: <BrandStays />,
    span: "lg:col-span-7",
  },
];

export function PlatformsGet() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="p-get">
      <div className="panel panel-pad">
        <Label index="01" className="reveal">
          What you get
        </Label>
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 id="p-get" className="t-display reveal lg:col-span-7">
            Connect your platform without rebuilding it
          </h2>
          <p className="t-statement reveal text-ink-3 lg:col-span-5">
            <span className="text-ink">You keep your database, your brand and your members.</span>{" "}
            What you add is a shared layer that funders and other platforms can read.
          </p>
        </div>
      </div>
      <ul className="mt-[var(--gutter)] grid grid-cols-1 gap-[var(--gutter)] md:grid-cols-2 lg:grid-cols-12" data-stagger>
        {tiles.map((tile, i) => (
          <li
            key={tile.t}
            className={`panel reveal flex min-w-0 flex-col ${tile.span} ${i === 0 || i >= tiles.length - 2 ? "md:col-span-2" : ""}`}
          >
            <div className="m-2 grid min-h-[230px] min-w-0 place-items-center rounded-[16px] bg-[#f5f4f0] px-4 py-8 sm:px-5">{tile.v}</div>
            <div className="px-6 pb-7 pt-4 md:px-7">
              <h3 className="text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.15] tracking-[-0.02em]">{tile.t}</h3>
              <p className="t-body mt-3 max-w-[52ch] text-ink-2">{tile.b}</p>
              {tile.note ? <p className="t-mono mt-3 text-[0.72rem] text-ink-3">{tile.note}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
