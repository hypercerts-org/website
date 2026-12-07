import { Mark } from "@/components/brand/Logo";
import { Button, TextLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { links } from "@/lib/site";
import { DiligenceFigure, StackFigure, TrustFigure } from "./Figures";
import { Chapter, P, Quote } from "./Prose";

const plan = [
  {
    n: "1",
    title: "Make funding records open",
    status: "Today",
    live: true,
  },
  {
    n: "2",
    title: "Let trust travel between platforms and networks",
    status: "Now building",
  },
  {
    n: "3",
    title: "Bring the same signals to every decision about valuable work",
    status: "Next",
  },
];

function Status({ children, live }: { children: string; live?: boolean }) {
  return (
    <span
      className={`t-label inline-flex items-center rounded-full px-2.5 py-1 ${
        live ? "bg-accent-soft text-accent" : "bg-tone text-ink-2"
      }`}
    >
      {live ? <span className="mr-1.5 inline-block size-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" aria-hidden /> : null}
      {children}
    </span>
  );
}

function Step({ n, title, status, live, children }: { n: string; title: string; status: string; live?: boolean; children: React.ReactNode }) {
  return (
    <div className="mt-12 grid grid-cols-[2rem_1fr] gap-x-3 md:mt-14 md:grid-cols-[2.6rem_1fr]">
      <span className="t-num reveal text-[1.35rem] leading-[1.2] text-ink-3">{n}</span>
      <div>
        <div className="reveal">
          <h3 className="text-balance text-[clamp(1.25rem,1.8vw,1.55rem)] leading-[1.2] tracking-[-0.02em] text-ink">{title}</h3>
          <div className="mt-3">
            <Status live={live}>{status}</Status>
          </div>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

const limits = [
  {
    lead: "We don't decide who to trust.",
    rest: "Organizations, funders, networks and evaluators do. There is no single score and no approved list, and every signal carries the name of whoever gave it.",
  },
  {
    lead: "We don't own the data.",
    rest: "Its authors do. Records live in their own accounts, and the protocol is built so they can take them to another host.",
  },
  {
    lead: "We don't fund projects or move money.",
    rest: "Payment platforms handle payments, and funding records describe them. What counts as impact is for the people doing the funding to decide.",
  },
  {
    lead: "We are stewards, not gatekeepers.",
    rest: "Anyone can build on the protocol without asking us, and anyone can run what we run, so the ecosystem can stand on its own.",
  },
];

export function Essay() {
  return (
    <>
      {/* Opening */}
      <header id="start" data-chapter="start">
        <div className="rise flex flex-wrap items-center justify-between gap-3">
          <Label index="00">Vision</Label>
          <p className="t-label text-ink-3">An 8-minute read</p>
        </div>
        <h1 className="t-display rise mt-14 max-w-[15ch] text-balance md:mt-24" style={{ ["--d" as string]: "80ms" }}>
          What we choose to fund <span className="text-living">shapes the future we create</span>
        </h1>
        <p className="t-lead rise mt-8 max-w-[46ch] text-ink-2" style={{ ["--d" as string]: "160ms" }}>
          Hypercerts is open infrastructure for funding valuable work. This is where we are going, why it
          matters now, and how we plan to get there.
        </p>
        <div className="rise mt-10 flex items-center gap-3 text-[0.92rem] text-ink-2" style={{ ["--d" as string]: "220ms" }}>
          <Mark className="size-7" />
          <span>The Hypercerts Foundation</span>
        </div>
      </header>

      <Chapter id="the-problem" index="01" label="The problem" title="Valuable work, without a business model">
        <P lead>
          Some of the most valuable work in the world has no normal business model. Restoring land.
          Maintaining open source software. Local journalism, community events, research. Real value is
          created, but nobody sends an invoice for it, so the work depends on someone choosing to fund it.
        </P>
        <P>
          Choosing well is hard, and expensive. A funder has to find promising work and judge whether it is
          any good. For a hundred dollars, trust is enough. For a grant of ten to fifty thousand dollars, a
          proper check costs too much next to what is being given, so projects of that size, often the
          ones closest to the land and the people they serve, are the easiest to pass over.
        </P>
        <DiligenceFigure />
        <P>
          Large grants have the same problem in another form. A thirty million dollar grant can pay for
          deep due diligence, but the next funder of the same organization pays for its own, and the one
          after that does it again. Each report stays in one funder&apos;s files, and what communities and
          evaluators on the ground know rarely makes it into any of them. Even the biggest decisions cost
          more than they need to, and are made with less than what is known.
        </P>
        <P>
          At every size, the knowledge to fund well already exists. Communities know which projects deliver.
          Evaluators have visited the sites. Networks have vetted their members, and other funders have
          done their own checks. But each keeps what it knows in a separate system, so every funder starts
          from scratch and every project tells the same story again, in a different form. When a funding
          round ends, most of what it learned ends with it.
        </P>
        <P>
          And the old shortcut is breaking. With AI, a polished application takes minutes to write, so it
          no longer shows whether the project behind it does good work. AI is also moving into the
          decisions themselves. That can make them better, if these systems can tell where each piece of
          information comes from and whom to trust. Whoever holds that information will set the terms
          for how valuable work gets funded. That infrastructure is being built today. It must be open,
          not owned by platforms.
        </P>
      </Chapter>

      <Chapter id="trust-that-travels" index="02" label="The idea" title="Trust that travels">
        <P lead>
          We already know how to trust strangers. We sleep in a stranger&apos;s home on the strength of
          thirty reviews, and get into a stranger&apos;s car for the same reason. Platforms have shown how
          far connection and trust can go.
        </P>
        <P>
          But leave the platform, and your reputation stays behind. A review on one site can&apos;t be read
          anywhere else, and the platform decides what counts and who gets to see it. That is fine for
          booking a room. It is not fine for deciding which work the world supports.
        </P>
        <TrustFigure />
        <P>
          Funding valuable work is different in two more ways. It is a collective decision, not an
          individual purchase: funders, networks, evaluators and communities each hold part of the
          picture. And no single company should own that picture. We don&apos;t want to build an Amazon
          for impact.
        </P>
        <P>
          So we are building the trust that platforms built, without the lock-in. A profile, an
          endorsement, an evaluation or a funding record is published by whoever made it, stays in their
          own account, and can be read by any app. A funder can see who vouched for a project, who assessed
          it and who already funded it, and decide for itself whose word counts. It matters not only what
          was said, but who said it, and when.
        </P>
        <P>
          Every record lowers the cost of the next decision. Another funder&apos;s diligence becomes a
          signal in itself. And a track record built from many independent voices is far harder to fake
          than a well-written application.
        </P>
      </Chapter>

      <Chapter id="protocol-not-platform" index="03" label="How it works" title="A protocol, not a platform">
        <P lead>
          The web works because nobody owns it. Everyone knows nytimes.com is the New York Times, and
          nobody knows or cares where it is hosted. We want information about valuable work to behave the
          same way: published once by whoever made it, readable everywhere, with no gatekeeper in between.
        </P>
        <P>
          Hypercerts is the protocol. It is a shared language for the records that matter in funding: the
          work itself, its evidence and measurements, evaluations and funding receipts.
          Because the formats are shared, a record written in one app means the same thing in every other.
          We add to them and never break them, so what is published today stays readable.
        </P>
        <P>
          Certified is the infrastructure that helps run it. It gives people and organizations accounts
          that work across platforms, with sign-in by email and no password, organization accounts with roles, and
          certified.app to manage a profile. &ldquo;Certified&rdquo; is the name of our accounts and
          services, not a certification scheme. It exists to make the first step easy.
        </P>
        <StackFigure />
        <P>
          Underneath is AT Protocol, the open protocol behind Bluesky and a growing family of apps with more
          than 40 million users. Records live in repositories their authors control, and anyone can build on
          it without asking anyone&apos;s permission, including ours. We moved here in September 2025,
          after starting on blockchains, because even a little friction loses many people. There are no
          tokens and no wallets, and a record can be corrected or removed.
        </P>
      </Chapter>

      <Chapter
        id="beyond-funding"
        index="04"
        label="Beyond funding"
        title="Beyond funding: the people and planet economy"
      >
        <P lead>
          Funding is where we start, because that is where the cost of not knowing is highest. But the
          same question comes up whenever anyone decides whether to work with an organization they
          don&apos;t know: who vouches for it, and what else is known about its work?
        </P>
        <P>
          Funders are not the only ones asking. An investor backing a social enterprise asks it. So does a
          company or a city that wants its purchasing to support good work, and anyone buying something
          who cares how it was made, not only what it costs. A price says almost nothing about any of
          that. The records that help a funder decide can carry the same knowledge to the investor and
          the buyer.
        </P>
        <P>
          The world has an estimated 10 million social enterprises. Their data sits in hundreds of
          directories, surveys, certifications, accelerators, award programs and marketplaces that rarely
          connect. Each asks for the same information again, and none of them sees the whole.
        </P>
        <P>
          Through the Good Market digital commons, thousands of social enterprises, cooperatives,
          responsible businesses, community initiatives and networks in more than 130 countries are coming
          onto the shared infrastructure. Participating networks are adding their members and building a
          global map of the emerging people and planet economy. The Schwab Foundation, in partnership with
          the World Economic Forum, aims to turn it into action, opening new opportunities for impact
          funding, social procurement and social innovation.
        </P>
        <P>
          An organization keeps one profile. Each network adds what it knows, under its own name. Nobody
          gives up their database, and nobody owns the whole.
        </P>
        <Quote>The common infrastructure that anybody can use and nobody can abuse.</Quote>
        <P>
          In the end, the impact economy should not be a separate economy. It should be the normal one.
        </P>
        <div className="reveal mt-8">
          <TextLink href={links.shareDataPost}>Read the announcement</TextLink>
        </div>
      </Chapter>

      <Chapter id="our-plan" index="05" label="The plan" title="Our plan">
        <P lead>This is our plan to make trust travel wherever valuable work is decided:</P>
        <ol className="reveal mt-7 space-y-2.5" aria-label="The plan in three steps">
          {plan.map((s) => (
            <li key={s.n} className="grid grid-cols-[2rem_1fr] text-[1.09rem] leading-snug text-ink md:grid-cols-[2.6rem_1fr]">
              <span className="t-num text-ink-3">{s.n}</span>
              <a href={`#step-${s.n}`} className="decoration-ink/25 underline-offset-[5px] hover:underline">
                {s.title}.
              </a>
            </li>
          ))}
        </ol>

        <div id="step-1">
          <Step {...plan[0]}>
            <P>
              We start with funding. Ma Earth&apos;s July 2026 round was the first in production: more
              than 11,700 donors gave almost $1 million in a three-week campaign, and matching funds
              brought the total to almost $2.2 million for 201 grassroots nature projects in 56 countries.
              Donors and projects signed in with their own accounts, each profile belongs to its project,
              and each endorsement shows under the name of the organization that gave it.
            </P>
            <div className="reveal mt-6">
              <TextLink href={links.maEarthCase}>Read the Ma Earth case study</TextLink>
            </div>
          </Step>
        </div>

        <div id="step-2">
          <Step {...plan[1]}>
            <P>
              One platform is a product. Many platforms are a network. GainForest, Silvi and Restor have
              connected or are on their way, and the Good Market digital commons is bringing networks of
              social enterprises onto the same records. Next come more funding platforms, directories and
              networks, and private sharing, now in development, so an organization can show a due
              diligence report only to the funders it chooses.
            </P>
            <P>
              The network effects we describe are not here yet. Making them possible is the work of this
              step.
            </P>
          </Step>
        </div>

        <div id="step-3">
          <Step {...plan[2]}>
            <P>
              Most funding today is grants and donations. The same signals can inform payments for
              results, such as outcome payments, prizes and milestone bounties, and further out, impact
              investing, purchasing and commerce. Buying something is also funding: every time a
              company picks a supplier or a person picks a product, they choose what kind of economy
              to grow.
            </P>
          </Step>
        </div>

        <div className="mt-14">
          <P>
            The primitives don&apos;t change, only the domain they are pointed at. Ma Earth is the first
            mover for regenerative land. We are looking for the first movers in every other domain, from
            open source to journalism to local communities.
          </P>
        </div>
        <Quote cite="Holke Brammer, Founder and director, at the September 2026 community call">
          We can build a lot of things, especially in these days, but we want to build the things that are
          actually being used.
        </Quote>
      </Chapter>

      <Chapter id="what-we-will-not-do" index="06" label="Our limits" title="What we will not do">
        <P lead>What we don&apos;t do matters as much as what we do.</P>
        <ul className="mt-8 border-t border-line" data-stagger>
          {limits.map((l) => (
            <li key={l.lead} className="reveal border-b border-line py-6">
              <p className="max-w-[60ch] text-[1.09rem] leading-[1.6]">
                <span className="text-ink">{l.lead}</span> <span className="text-ink-2">{l.rest}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <P>
            We measure our success by how much value flows through the protocol, not by what we capture.
            The goal is a world where the people doing valuable work spend their time on the work, not half
            of it raising money.
          </P>
        </div>
      </Chapter>

      <Chapter id="who-we-are" index="07" label="The people" title="Who we are">
        <P lead>
          We are the Hypercerts Foundation, an independent, grant-funded nonprofit. Hypercerts began at
          Protocol Labs in 2022. Today we are a small team with many collaborators, working in the open
          with the partners who use the protocol every day.
        </P>
        <div className="reveal mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <div className="flex items-center gap-3 text-[0.95rem] text-ink-2">
            <Mark className="size-7" />
            <span>The Hypercerts Foundation</span>
          </div>
          <Button href="/about#team" variant="soft" size="sm" arrow>
            Meet the team and our collaborators
          </Button>
        </div>
      </Chapter>
    </>
  );
}
