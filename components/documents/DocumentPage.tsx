import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import {
  currentVersion,
  findDocument,
  formatSize,
  formatVersionDate,
  type DocumentInfo,
  type DocumentSlug,
} from "@/lib/documents";
import { openGraphBase } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";
import { DocumentText } from "./DocumentText";
import { textFor } from "./texts";

/* The page for a document (lib/documents.ts): its pages as images on a
   field, the PDF, and its text. From 1280px the panel with the title and
   the PDF stays beside the pages; below that the pages follow it, and on a
   phone they sit in a strip that scrolls sideways. Static: no client
   JavaScript of its own. README, "Documents". */

const pageTitle = (doc: DocumentInfo) => `${doc.label}: ${doc.title}`;

export function documentMetadata(slug: DocumentSlug): Metadata {
  const doc = findDocument(slug);
  const v = currentVersion(doc);
  const title = pageTitle(doc);
  const url = `${siteUrl}/${slug}`;
  return {
    title,
    description: doc.subtitle,
    alternates: { canonical: url },
    openGraph: {
      ...openGraphBase,
      type: "website",
      title: `${title} | Hypercerts`,
      description: doc.subtitle,
      url,
      images: [
        {
          url: v.card,
          width: 1200,
          height: 630,
          alt: `Hypercerts Foundation ${doc.label.toLowerCase()}: ${doc.title}`,
        },
      ],
    },
  };
}

/* A plain link, not next/link: next/link would fetch the PDF as soon as
   the button scrolls into view. Styled as Button's solid md. */
const pdfButton =
  "inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 text-[0.98rem] font-[450] tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[background-color,box-shadow,color,transform] duration-300 ease-[var(--ease-soft)] hover:bg-[#2a2a27] active:scale-[0.98]";

function AlsoLink({ doc, className = "" }: { doc: DocumentInfo; className?: string }) {
  return (
    <div className={`border-t border-line pt-6 ${className}`}>
      <p className="t-label text-ink-3">Also</p>
      <Link href={`/${doc.slug}`} className="group mt-2 block text-[1.02rem] leading-snug text-ink">
        <span className="underline decoration-ink/25 decoration-1 underline-offset-[5px] transition-colors group-hover:decoration-ink">
          {doc.label}
        </span>
        <span className="text-ink-2">, {doc.title.charAt(0).toLowerCase() + doc.title.slice(1)}</span>
        <ArrowRight className="ml-1.5 inline size-[0.85em] align-[-0.06em] opacity-60 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

export function DocumentPage({ slug }: { slug: DocumentSlug }) {
  const doc = findDocument(slug);
  const v = currentVersion(doc);
  const other = findDocument(doc.also);
  const text = textFor(slug, v.key);
  const n = v.pages.length;
  const strip = n > 1;

  return (
    <div className="doc-page">
      <div className="frame mt-[var(--gutter)]">
        <div className="grid gap-[var(--gutter)] xl:grid-cols-12 xl:items-start">
          <section
            aria-labelledby="doc-title"
            className="panel panel-pad xl:sticky xl:top-[calc(var(--header-h)+var(--gutter))] xl:col-span-4"
          >
            <Label className="rise">{doc.label}</Label>
            <h1 id="doc-title" className="t-title rise mt-8 md:mt-12" style={{ ["--d" as string]: "80ms" }}>
              {doc.title}
            </h1>
            <p className="t-lead rise mt-5 max-w-[44ch] text-ink-2" style={{ ["--d" as string]: "160ms" }}>
              {doc.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 print:hidden">
              <a href={v.file} className={pdfButton}>
                Open the PDF
              </a>
              <a
                href="#text"
                className="group inline-flex items-center gap-1.5 text-ink underline decoration-ink/25 decoration-1 underline-offset-[5px] transition-colors hover:decoration-ink"
              >
                Read the text
                <ArrowRight className="size-[0.85em] rotate-90 opacity-60 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
            <p className="t-mono mt-8 leading-relaxed text-ink-2">
              Updated {formatVersionDate(v.key)}
              <br />
              {n} {n === 1 ? "page" : "pages"} · {formatSize(v.bytes)}
            </p>
            <AlsoLink doc={other} className="mt-10 hidden xl:block print:hidden" />
          </section>

          <div className="panel grain relative overflow-hidden xl:col-span-8 print:hidden">
            <GradientField preset="canopy" seed={doc.slug.length} speed={0.6} />
            <ol
              className={`relative flex gap-[var(--gutter)] py-[var(--pad)] md:flex-col md:items-center md:gap-8 md:px-[var(--pad)] ${
                strip
                  ? "snap-x snap-mandatory scroll-px-[var(--pad)] overflow-x-auto px-[var(--pad)] md:snap-none md:overflow-visible"
                  : "px-[var(--pad)]"
              }`}
            >
              {v.pages.map((p, i) => (
                <li
                  key={p.src}
                  className={`${strip ? "w-[80%] shrink-0 snap-start" : "w-full"} md:w-full md:max-w-[820px]`}
                >
                  <a
                    href={v.file}
                    className="block rounded-[6px] bg-white shadow-[0_30px_60px_-30px_rgba(4,26,19,0.6),0_0_0_1px_rgba(4,26,19,0.06)] focus-visible:shadow-[0_0_0_7px_var(--color-ink)] focus-visible:outline-white"
                  >
                    <Image
                      src={p.src}
                      width={p.width}
                      height={p.height}
                      alt={`${doc.label}, page ${i + 1} of ${n}. Opens the PDF.`}
                      sizes={strip ? "(min-width: 768px) 820px, 80vw" : "(min-width: 768px) 820px, 100vw"}
                      loading={i === 0 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : "auto"}
                      className="block h-auto w-full rounded-[6px]"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <section id="text" aria-labelledby="text-title" className="frame mt-[var(--gutter)]">
        <div className="panel panel-pad">
          <div className="grid gap-x-[var(--gutter)] gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="text-title" className="t-title">
                Text version
              </h2>
              <p className="t-small mt-4 max-w-[30ch] text-ink-2 print:hidden">
                The same text as the PDF, to read on a phone, copy or translate
              </p>
            </div>
            <div className="min-w-0 max-w-[68ch] lg:col-span-8">
              <DocumentText text={text} />
              <AlsoLink doc={other} className="mt-14 xl:hidden print:hidden" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
