import type { Metadata } from "next";
import { Bloodstream } from "@/components/lab/Bloodstream";
import { Circulation } from "@/components/lab/Circulation";
import { CirculationRoutes } from "@/components/lab/CirculationRoutes";
import { Explorer } from "@/components/lab/Explorer";
import { Heartbeat } from "@/components/lab/Heartbeat";
import { Journey } from "@/components/lab/Journey";
import { LayerMap } from "@/components/lab/LayerMap";
import { TransitMap } from "@/components/lab/TransitMap";
import { Legend, Variant } from "@/components/lab/bits";
import { Label } from "@/components/ui/Section";

/*
  Sketches for a simple infrastructure diagram, discussed by Holke and Evelyn
  on 4 December 2026: the pieces that run Hypercerts and Certified and how
  they connect, for a landing page rather than the docs. Unlisted: not in the
  navigation, the footer or the sitemap, and not indexed.
*/

export const metadata: Metadata = {
  title: "Lab: infrastructure diagrams",
  description: "Unlisted sketches for an infrastructure diagram.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const unsure = [
  "Naming. The relay, Jetstream, API, labelers and Feed Service are named Hypercerts and live on hypercerts.dev, while the homepage calls Certified “the infrastructure”. These sketches use the docs' names and colour the account side blue (Certified) and the shared services green (Hypercerts). Decide which story the landing page tells.",
  "Independent PDSs. The docs say the relay follows approved PDSs and that any AT Protocol host works. Whether a partner runs its own today is not stated anywhere I could find, so no partner is named.",
  "Badges through the group service and a labeler, as discussed this morning, are left out: still being explored.",
  "The September deck's proposed services (a Hypercerts CDN, on-chain payments) are left out.",
];

export default function LabInfrastructurePage() {
  return (
    <>
      <section className="frame mt-[var(--gutter)]" aria-labelledby="lab-title">
        <div className="panel panel-pad">
          <Label index="Lab">Unlisted sketches</Label>
          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 id="lab-title" className="t-display">
                Ten ways to draw the infrastructure
              </h1>
              <p className="t-lead mt-8 max-w-[52ch] text-ink-2">
                A simple picture of the pieces that run Hypercerts and Certified and how they connect, for a landing
                page rather than the docs. Each variant uses the same facts; only the way of telling changes.
              </p>
            </div>
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[18px] bg-[#f5f4f0] p-6">
                <p className="t-label text-ink">Status used</p>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-2">
                  From the docs&apos; Services and tooling page and the protocol page&apos;s status list. Entryway, SDK and
                  private data sharing are in development; everything else shown is running.
                </p>
                <div className="mt-4">
                  <Legend />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-line pt-8">
            <p className="t-label text-ink">To check before using one</p>
            <ol className="mt-4 grid gap-4 text-[0.92rem] leading-relaxed text-ink-2 md:grid-cols-2">
              {unsure.map((u, i) => (
                <li key={i} className="flex gap-3">
                  <span className="t-num text-ink-3">{i + 1}</span>
                  <span>{u}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Variant
        id="journey"
        letter="A"
        name="Follow one record"
        idea="A service blueprint: five things a person does, and under the line, the piece that does the work at each step. Evelyn's idea of a small user journey through the services."
        good="People who don't know AT Protocol: they follow a story, and the components arrive as answers to it. Easy to point at in a talk. Status sits on every piece."
        weak="Shows a path, not the whole system: the relay looks like one step among five rather than the centre. Takes a lot of height on phones."
      >
        <Journey />
      </Variant>

      <Variant
        id="layers"
        letter="B"
        name="The stack, with status"
        idea="Every piece in one view, in bands from the apps down to the open network, each marked live or in development. Closest to the old roadmap slide."
        good="Completeness and honesty: someone who knows AT Protocol sees at a glance that there is a full stack and what is still coming. Easy to keep up to date as status changes."
        weak="Reads like a catalogue. The flow between pieces is only hinted at by the two rails, so it explains what exists more than how it works."
      >
        <LayerMap />
      </Variant>

      <Variant
        id="transit"
        letter="C"
        name="A transit map"
        idea="Services as stations on one loop: the write line runs from the apps to the repositories, the read line runs back, and a signal branch passes the labelers and feeds. Hollow stations are under construction."
        good="Memorable and on-brand for something that moves. Shows the loop, the direction of travel and what is still being built in one picture. Phones get the strip map you see inside a train."
        weak="The metaphor needs a legend, and lines invite questions about timing. Hard to add pieces without redrawing the map."
      >
        <TransitMap />
      </Variant>

      <Variant
        id="heart"
        letter="D"
        name="The beating heart"
        idea="The relay at the centre, “the beating heart of Hypercerts” as Evelyn called it, with records flowing from the repositories through it to the shared services and on to the apps. Writes return along the arc on top. Motion stops under reduced motion."
        good="The strongest first impression: it feels alive, and it makes the point that records are written once and read everywhere. Fits a dark hero or a Certified landing page."
        weak="Leaves out status and the account details (sign-in, groups) except in one line. Motion can distract next to text, so it wants a section of its own."
        dark
      >
        <Heartbeat />
      </Variant>

      <section className="frame mt-[var(--gutter)]" aria-labelledby="more-d-title">
        <div className="panel panel-pad">
          <Label index="D2 to D4">More versions of D</Label>
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <h2 id="more-d-title" className="t-title lg:col-span-5">
              The same system, organized three other ways
            </h2>
            <div className="space-y-4 text-[0.96rem] leading-relaxed text-ink-2 lg:col-span-7">
              <p>
                Each one shows the group service as its own piece, and the relay and Jetstream as two steps. From the
                docs: the relay follows the repositories and gathers every change, the firehose. Jetstream reads the
                relay and passes on only Hypercerts and Certified records. The API&apos;s indexer reads Jetstream; the
                labelers follow the relay itself, through a tool called Tap; the Feed Service reads indexed records and
                labels.
              </p>
              <p>
                Where it fits, they add the PLC directory, the entryway, a partner&apos;s own PDS, certified.app, the SDK,
                private data sharing and the lexicons. The group service calling a labeler, so that a membership becomes a
                badge, appears only as &ldquo;being explored&rdquo;.
              </p>
              <Legend items={["live", "dev", "explore"]} />
            </div>
          </div>
        </div>
      </section>

      <Variant
        id="circulation"
        letter="D2"
        name="Circulation"
        idea="One loop, left to right and back: writes along the top through sign-in and the group service into the repositories, reads along the bottom through the relay, Jetstream and the API. One pulse travels the whole loop."
        good="The clearest account of how the pieces connect: every arrow is a real data path, and the loop shows that what one app writes, every app can read. Light, so it sits on any page."
        weak="Busy for a hero: eleven pieces and two kinds of line. Needs the full width; below 1280px it falls back to a column."
      >
        <Circulation />
      </Variant>

      <Variant
        id="circulation-dark"
        letter="D2a"
        name="Circulation, dark and alive"
        idea="The same map, pieces and wiring as D2, in D's night treatment: the pulse glows as it travels the loop, the stretch from the relay to Jetstream beats, and live pieces carry a faint light. Motion stops under reduced motion."
        good="Reads as a hero image and still explains the system: every line is the same real data path as in D2. The beating stretch puts the eye on the relay and Jetstream first, where the records meet."
        weak="Glow and motion compete with text, so it wants a section of its own, ideally at the top of a page. Coloured lines on dark lose some of D2's separation between writes and reads."
        dark
      >
        <Circulation look="dark" />
      </Variant>

      <Variant
        id="circulation-line"
        letter="D2b"
        name="Circulation, as a line drawing"
        idea="The same map again, drawn like a figure in a report: hairline outlines instead of cards, ink-coloured lines with open arrowheads, and one green mark for the change travelling the loop. Status is a filled dot for live, a hollow amber ring and a dashed outline for in development."
        good="Calm and precise. Sits inside a text-heavy page or a PDF without shouting, prints well, and the single accent makes the moving change easy to follow."
        weak="Writes and reads are drawn alike, so direction rests on the arrowheads and the caption. Least striking of the three at a glance."
      >
        <Circulation look="line" />
      </Variant>

      <Variant
        id="circulation-routes"
        letter="D2c"
        name="Circulation, two routes"
        idea="D2b reworked with its own layout. Sign-in through the entryway sits on the main line, still marked in development, and writing a record gets its own step. The record then takes one of two routes, as yourself or for an organization through the group service, and both join before one line carries it into the repositories: yours, or your organization's. On the way back, the API's straight line to the apps is the main read; the feeds and the trust signals each have their own line."
        good="Showing plainly where the writing happens, who writes and into whose repository, and that both kinds can be hosted by Certified or on any other server."
        weak="Keeping sign-in short: it takes a dashed box and a “Works today” card to separate the entryway from what works now."
      >
        <CirculationRoutes />
      </Variant>

      <Variant
        id="bloodstream"
        letter="D3"
        name="Two vessels"
        idea="Ordered by depth: what people touch at the top, the repositories at the bottom. Writes run down the left vessel, reads run up the right one, which narrows at Jetstream from firehose to filtered stream."
        good="Made for phones: the same two columns work at 390px and at 1440px. The narrowing vessel explains relay versus Jetstream without words, and it has room for the idea being explored."
        weak="The side-by-side pairs (sign-in next to the SDK, the group service next to the API) are about height, not about each other, which a careful reader may misread."
        dark
      >
        <Bloodstream />
      </Variant>

      <Variant
        id="explorer"
        letter="D4"
        name="Explore it"
        idea="Every piece is a button. Choose one and the panel says what it does, who runs it and its status, while the map lights the path into it and out of it. Columns follow a record: use, sign in and act, keep, carry, serve."
        good="Holds everything, sixteen pieces, without being busy, because only one path is lit at a time. Answers the questions people ask on a call: what is this, who runs it, what reads from it. Works by keyboard; phones get an accordion."
        weak="Asks for interaction, so the first glance is less striking than D or D2. More code to keep in step with the docs."
      >
        <Explorer />
      </Variant>
    </>
  );
}
