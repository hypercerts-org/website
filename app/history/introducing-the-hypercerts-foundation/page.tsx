import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Button";
import { serializeJsonLd } from "@/lib/jsonLd";
import { sharedOpenGraph } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

/*
  The Foundation's launch announcement of 21 February 2023, first published
  on Notion (hypercerts.notion.site). The text and its links are kept as
  they were, with two changes: "on GitHub" went to the v1 repository, now
  archived, and goes to the organization instead; and the two quotes are pull
  quotes, set the way lib/blog.ts sets them on the blog (.hc-quote), with the
  name in the caption. The note at the top is new. In the sitemap.
*/

const title = "Introducing the Hypercerts Foundation";
const description =
  "The Hypercerts Foundation's launch announcement of 21 February 2023, kept as a historical document. It describes Hypercerts v1.";
const url = `${siteUrl}/history/introducing-the-hypercerts-foundation`;

export const metadata: Metadata = {
  title: `${title} (2023)`,
  description,
  alternates: { canonical: url },
  openGraph: {
    ...sharedOpenGraph,
    type: "article",
    title: `${title} (2023) | Hypercerts`,
    description,
    url,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${url}#article`,
  url,
  mainEntityOfPage: url,
  headline: title,
  description,
  datePublished: "2023-02-21",
  inLanguage: "en",
  author: { "@id": `${siteUrl}/#organization` },
  publisher: { "@id": `${siteUrl}/#organization` },
  isPartOf: { "@id": `${siteUrl}/#website` },
};

function Out({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function FoundationAnnouncementPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <article className="frame mt-[var(--gutter)]" aria-labelledby="post-title">
        <div className="panel px-[var(--pad)] pb-[calc(var(--pad)*1.5)] pt-[var(--pad)]">
          <nav aria-label="Breadcrumb" className="rise">
            <Link
              href="/history"
              className="group inline-flex items-center gap-2 text-[0.95rem] text-ink-2 transition-colors hover:text-ink"
            >
              <ArrowRight className="size-3.5 rotate-180 transition-transform group-hover:-translate-x-0.5" />
              History
            </Link>
          </nav>

          <header className="mx-auto mt-14 max-w-[720px] md:mt-20">
            <p className="t-label rise flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-3">
              <time dateTime="2023-02-21">21 February 2023</time>
              <span aria-hidden>/</span>
              <span>Hypercerts Foundation</span>
            </p>
            <h1
              id="post-title"
              className="rise mt-6 text-[clamp(2rem,3.7vw,3.25rem)] leading-[1.05] tracking-[-0.032em] font-[420] text-balance"
              style={{ ["--d" as string]: "60ms" }}
            >
              {title}
            </h1>
            <div
              className="rise mt-8 rounded-[14px] bg-tone px-6 py-5 text-[0.98rem] leading-relaxed text-ink-2"
              style={{ ["--d" as string]: "120ms" }}
            >
              <p>
                A historical document: the announcement of the Hypercerts Foundation, first published on Notion. It
                describes Hypercerts v1, when a hypercert was a token on a blockchain. Since September 2025, hypercerts
                are records on AT Protocol.
              </p>
            </div>
          </header>

          <div className="mx-auto mt-12 max-w-[720px] border-t border-line md:mt-16" />

          <div className="prose-hc mx-auto mt-12 max-w-[720px] md:mt-16">
            <p>
              We are proud to announce the launch of the <Link href="/">Hypercerts Foundation</Link>.
            </p>
            <p>
              The mission of the Hypercerts Foundation is to advance the development and adoption of open-source
              protocols for funding and rewarding positive impact.
            </p>
            <p>
              Research on hypercerts was <Out href="https://youtu.be/2hOhOdCbBlU">first presented</Out> to the public by
              David A. Dalrymple at the conference series Funding the Commons in March 2022. However, the concept of
              “impact certificates” has been a recurring theme at conferences and in online discussion forums since at
              least <Out href="https://rationalaltruist.com/2014/11/15/certificates-of-impact/">2014</Out>. In late
              2022, a small team of research scientists, developers, and practitioners began implementing hypercerts as
              a set of Ethereum-based smart contracts that could be used to assert and fund impact claims. The
              Hypercerts Foundation will now serve as the long-term home for this work.
            </p>
            <p>
              The new foundation is supported in part by Protocol Labs and is part of the broader Protocol Labs Network
              of hundreds of companies and organizations. The Foundation will complement Protocol Labs Network’s mission
              of enabling a more secure, open, and accessible internet. The Hypercerts Foundation, however, is fully
              independent and will focus on protocol development and cultivating a community of developers and impact
              entrepreneurs well beyond the Protocol Labs Network.
            </p>
            <figure className="hc-quote">
              <blockquote>
                <p>
                  “We are proud to be an early supporter of the Hypercerts Foundation, which will bring even greater
                  focus and resources to this important area of innovation. The Hypercerts Foundation is helping build
                  a more transparent and interoperable environment for funding public goods. We are excited to
                  contribute to its mission in any way we can.”
                </p>
              </blockquote>
              <figcaption className="t-label">Juan Benet, founder and CEO of Protocol Labs</figcaption>
            </figure>
            <p>
              The first protocol to be stewarded by the Hypercerts Foundation will be an ERC-1155-based token and
              metadata standard for asserting positive impact claims. The hypercerts protocol will enable projects to
              define an impact claim and then to allocate it to contributors and supporters of their work. Transfers of
              a hypercert token will be restricted to one transfer from the projects to supporters.
            </p>
            <p>
              The Hypercerts Foundation will work closely with stakeholders in the open source, scientific research,
              and cryptography communities to develop and promote additional protocols that are decentralized, secure,
              and transparent. The Foundation will also provide support and resources to help drive the wider adoption
              of these protocols.
            </p>
            <figure className="hc-quote">
              <blockquote>
                <p>
                  “This is an exciting moment for the Hypercerts Foundation and for the future of impact funding. We are
                  committed to advancing the development of decentralized protocols and novel coordination mechanisms.”
                </p>
              </blockquote>
              <figcaption className="t-label">Kevin Owocki, Supermodular.xyz</figcaption>
            </figure>
            <p>
              For more information on the Hypercerts Foundation and its mission, please visit the website at{" "}
              <Link href="/">hypercerts.org</Link> or check us out{" "}
              <Out href="https://github.com/hypercerts-org">on GitHub</Out>.
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
