import type { Metadata } from "next";
import { Label } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/Button";
import { sharedOpenGraph } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

/*
  The early documents of Hypercerts, kept as they were published. The PDFs
  in public/history/ are copies from the archived v1 repository
  (hypercerts-org/hypercerts: docs/static/pdf and contracts/audits/marketplace).
  In the sitemap.
*/

const title = "History";
const description =
  "Early talks, papers and announcements of Hypercerts from 2022 and 2023. They describe Hypercerts v1, when a hypercert was a token on a blockchain.";
const url = `${siteUrl}/history`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    ...sharedOpenGraph,
    title: `${title} | Hypercerts`,
    description,
    url,
  },
};

type Item = {
  date: string;
  when: string;
  kind: string;
  title: string;
  by: string;
  links: { href: string; label: string; external?: boolean }[];
};

const items: Item[] = [
  {
    date: "2022-03-04",
    when: "4 March 2022",
    kind: "Talk",
    title: "Interoperable Mechanisms for Non-rival Goods",
    by: "David A. Dalrymple (davidad) at Funding the Commons",
    links: [
      { href: "https://youtu.be/acbBeGcevok", label: "Watch the talk", external: true },
      { href: "/history/2022-03-04-davidad-funding-the-commons-slides.pdf", label: "Slides (PDF)", external: true },
    ],
  },
  {
    date: "2022-06",
    when: "June 2022",
    kind: "Tech report, draft",
    title: "Hypercerts: an Interoperable Data Layer for Impact-Funding Mechanisms",
    by: "David A. Dalrymple (davidad)",
    links: [{ href: "/history/2022-06-davidad-tech-report-draft.pdf", label: "Read the report (PDF)", external: true }],
  },
  {
    date: "2022-06-24",
    when: "24 June 2022",
    kind: "Talk",
    title: "Hypercerts: on-chain primitives for impact markets",
    by: "David A. Dalrymple (davidad) at Funding the Commons",
    links: [
      { href: "https://youtu.be/2hOhOdCbBlU", label: "Watch the talk", external: true },
      { href: "/history/2022-06-24-davidad-funding-the-commons-slides.pdf", label: "Slides (PDF)", external: true },
    ],
  },
  {
    date: "2022-08-24",
    when: "24 August 2022",
    kind: "Blog post",
    title: "Hypercerts: A new primitive for public goods funding",
    by: "Holke Brammer on the Protocol Labs blog",
    links: [{ href: "https://pl.xyz/blog/hypercert-new-primitive/", label: "Read the post", external: true }],
  },
  {
    date: "2023-02-08",
    when: "8 February 2023",
    kind: "Security review",
    title: "Security review of the Hypercerts protocol",
    by: "pashov",
    links: [
      {
        href: "https://github.com/hypercerts-org/hypercerts/blob/main/contracts/audits/protocol/20230208-security-review.md",
        label: "Read the review (GitHub)",
        external: true,
      },
    ],
  },
  {
    date: "2023-02-14",
    when: "14 February 2023",
    kind: "Whitepaper, draft v0",
    title: "Hypercerts: A new primitive for impact funding systems",
    by: "Hypercerts Foundation",
    links: [
      { href: "/history/2023-02-14-hypercerts-whitepaper-draft-v0.pdf", label: "Read the whitepaper (PDF)", external: true },
      {
        href: "https://github.com/hypercerts-org/hypercerts/tree/main/docs/docs/whitepaper",
        label: "Web version (GitHub)",
        external: true,
      },
    ],
  },
  {
    date: "2023-02-21",
    when: "21 February 2023",
    kind: "Announcement",
    title: "Introducing the Hypercerts Foundation",
    by: "Hypercerts Foundation",
    links: [{ href: "/history/introducing-the-hypercerts-foundation", label: "Read the announcement" }],
  },
  {
    date: "2023-12-13",
    when: "13 December 2023",
    kind: "Smart contract audit",
    title: "Hypercerts Marketplace",
    by: "Trust Security",
    links: [
      { href: "/history/2023-12-13-trust-security-marketplace-audit-v1.pdf", label: "Version 1 (PDF)", external: true },
      { href: "/history/2023-12-13-trust-security-marketplace-audit-v2.pdf", label: "Version 2 (PDF)", external: true },
    ],
  },
];

export default function HistoryPage() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="history-title">
      <div className="panel panel-pad pb-[calc(var(--pad)*1.5)]">
        <Label index="01" className="rise">
          History
        </Label>
        <h1 id="history-title" className="t-display rise mt-10 max-w-[18ch] md:mt-14" style={{ ["--d" as string]: "60ms" }}>
          Early documents
        </h1>
        <div className="rise mt-7 max-w-[54ch]" style={{ ["--d" as string]: "120ms" }}>
          <p className="t-lead text-ink-2">
            Talks, papers and announcements from the start of Hypercerts, kept as they were published. They describe
            Hypercerts v1, when a hypercert was a token on a blockchain. Since September 2025, hypercerts are records on
            AT Protocol.
          </p>
          <div className="mt-5">
            <TextLink href="/v1-retired">What happened to v1</TextLink>
          </div>
        </div>

        <ol className="mt-14 border-t border-line md:mt-20" data-stagger>
          {items.map((item) => (
            <li key={item.title} className="reveal grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-6">
              <p className="t-label text-ink-3 md:col-span-3 md:pt-1.5">
                <time dateTime={item.date}>{item.when}</time>
              </p>
              <div className="md:col-span-9">
                <p className="t-label text-ink-3">{item.kind}</p>
                <h2 className="mt-3 text-[1.4rem] leading-tight tracking-[-0.022em] text-balance">{item.title}</h2>
                <p className="t-body mt-2 text-ink-2">{item.by}</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
                  {item.links.map((link) => (
                    <TextLink key={link.href} href={link.href} external={link.external}>
                      {link.label}
                    </TextLink>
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
