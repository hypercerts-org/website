import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Seal } from "@/components/brand/Logo";
import { Label } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/Button";
import { GradientField } from "@/components/visual/GradientField";
import { sharedOpenGraph } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

/*
  The early documents of Hypercerts, kept as they were published. The PDFs
  in public/history/ are copies from the archived v1 repository
  (hypercerts-org/hypercerts, docs/static/pdf). The previews in
  public/history/previews/ are 960x540: the videos' YouTube thumbnails, the
  blog post's own preview image, and the PDFs' first pages. The
  announcement has none, so it gets a colour field with the seal. In the
  sitemap.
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
  /* a 960x540 image in public/history/previews/; none draws the seal tile */
  preview?: string;
  links: { href: string; label: string; external?: boolean }[];
};

const items: Item[] = [
  {
    date: "2022-03-04",
    when: "4 March 2022",
    kind: "Talk",
    title: "Interoperable Mechanisms for Non-rival Goods",
    by: "David A. Dalrymple (davidad) at Funding the Commons",
    preview: "/history/previews/2022-03-04-davidad-talk.jpg",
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
    preview: "/history/previews/2022-06-davidad-tech-report.jpg",
    links: [{ href: "/history/2022-06-davidad-tech-report-draft.pdf", label: "Read the report (PDF)", external: true }],
  },
  {
    date: "2022-06-24",
    when: "24 June 2022",
    kind: "Talk",
    title: "Hypercerts: on-chain primitives for impact markets",
    by: "David A. Dalrymple (davidad) at Funding the Commons",
    preview: "/history/previews/2022-06-24-davidad-talk.jpg",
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
    preview: "/history/previews/2022-08-24-protocol-labs-post.jpg",
    links: [
      { href: "https://pl.xyz/blog/hypercert-new-primitive/", label: "Read the post", external: true },
      // The community translations the post itself links to.
      {
        href: "https://medium.com/noahs-onward-blog/web3-%E4%B8%8D%E8%87%AA%E7%A7%81%E7%9A%84%E8%AD%89%E6%98%8E-%E4%B8%8B-9ec34cf5339f",
        label: "Chinese (中文版)",
        external: true,
      },
      { href: "https://paragraph.com/@beaconlabs/af5Aus9AQlivQW8X0sEK", label: "Japanese (日本語版)", external: true },
    ],
  },
  {
    date: "2023-02-14",
    when: "14 February 2023",
    kind: "Whitepaper, draft v0",
    title: "Hypercerts: A new primitive for impact funding systems",
    by: "Hypercerts Foundation",
    preview: "/history/previews/2023-02-14-whitepaper.jpg",
    links: [{ href: "/history/2023-02-14-hypercerts-whitepaper-draft-v0.pdf", label: "Read the whitepaper (PDF)", external: true }],
  },
  {
    date: "2023-02-21",
    when: "21 February 2023",
    kind: "Announcement",
    title: "Introducing the Hypercerts Foundation",
    by: "Hypercerts Foundation",
    links: [{ href: "/history/introducing-the-hypercerts-foundation", label: "Read the announcement" }],
  },
];

/* The preview repeats the item's first link for pointer users. It is out of
   the tab order and hidden from screen readers, which reach the same link
   in the list under the title. */
function Preview({ item }: { item: Item }) {
  const link = item.links[0];
  const cls =
    "group relative block aspect-[16/9] w-full max-w-[360px] overflow-hidden rounded-[14px] bg-tone md:order-last md:col-span-3 md:max-w-none";
  const inner = (
    <>
      {item.preview ? (
        <Image
          src={item.preview}
          alt=""
          width={960}
          height={540}
          sizes="(min-width: 768px) 22vw, 360px"
          className="size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.03]"
        />
      ) : (
        <>
          <GradientField preset="canopy" still seed={3} />
          <Seal className="absolute left-1/2 top-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2 text-white/60" layers={3} />
        </>
      )}
      <span className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-ink/10" />
    </>
  );
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={link.href} tabIndex={-1} aria-hidden className={cls}>
      {inner}
    </Link>
  );
}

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
        </div>

        <ol className="mt-14 border-t border-line md:mt-20" data-stagger>
          {items.map((item) => (
            <li key={item.title} className="reveal grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-6">
              <p className="t-label text-ink-3 md:col-span-3 md:pt-1.5">
                <time dateTime={item.date}>{item.when}</time>
              </p>
              <Preview item={item} />
              <div className="md:col-span-6">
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
