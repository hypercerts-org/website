/* The two-pager and the technical one-pager, served at /two-pager and
   /technical-one-pager (README, "Documents").

   Every version that was ever live stays listed here, and its files stay in
   public/: saved links and cached previews keep working. The last version
   of a document is its current one. A version's key is the date its PDF was
   last updated, as the Foundation gives it (a second update on the same day
   takes a letter: 2026-12-08b), and every file of the version carries it.
   Fill a version in from what scripts/render-document.mjs prints.

   No imports and only erasable TypeScript: next.config.ts and
   lib/documents.test.mjs (plain Node) load this file too. The texts are in
   lib/documents/<slug>-<key>.ts. */

export type DocumentPage = { src: string; width: number; height: number };

export type DocumentVersion = {
  /* the update date, "2026-12-08", with an optional letter */
  key: string;
  file: string;
  bytes: number;
  sha256: string;
  /* the PDF's /Title */
  pdfTitle: string;
  pages: DocumentPage[];
  /* the link preview card, rendered from scripts/social-card.html */
  card: string;
};

export type DocumentSlug = "two-pager" | "technical-one-pager";

export type DocumentInfo = {
  slug: DocumentSlug;
  /* the kind of document, as the page's label */
  label: string;
  /* title and subtitle as printed on the first page */
  title: string;
  subtitle: string;
  /* the other document, linked at the end of the page */
  also: DocumentSlug;
  versions: DocumentVersion[];
};

/* A text version: the document's own words, block by block. Inline markup:
   **lead-in**, [label](url) and `code`. */
export type DocumentStep = { name: string; text: string; runByUs?: boolean };
export type DocumentBlock =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "steps"; items: DocumentStep[] }
  | { kind: "table"; head: string[]; groups: { name: string; rows: string[][] }[] };
export type DocumentText = {
  blocks: DocumentBlock[];
  /* printed in the PDF but not part of the text version: the date line,
     the footer, arrows, keys to shading */
  pdfOnly: string[];
};

export const documents: DocumentInfo[] = [
  {
    slug: "two-pager",
    label: "Two-pager",
    title: "Share data with each other, keep control of your own",
    subtitle: "Connecting funding platforms, directories, and support networks around the organizations they serve.",
    also: "technical-one-pager",
    versions: [
      {
        key: "2026-12-08",
        file: "/documents/hypercerts-two-pager-2026-12-08.pdf",
        bytes: 420233,
        sha256: "48e275b39ab09bac67cf5448982d2e64810266d91e9c65334b27698756209124",
        pdfTitle: "Share data with each other, keep control of your own",
        pages: [
          { src: "/documents/hypercerts-two-pager-2026-12-08-p1.png", width: 1800, height: 2547 },
          { src: "/documents/hypercerts-two-pager-2026-12-08-p2.png", width: 1800, height: 2547 },
        ],
        card: "/img/og/two-pager-2026-12-08.jpg",
      },
    ],
  },
  {
    slug: "technical-one-pager",
    label: "Technical one-pager",
    title: "Our technical infrastructure",
    subtitle: "How Hypercerts and Certified keep records with their authors and reach every platform.",
    also: "two-pager",
    versions: [
      {
        key: "2026-12-09",
        file: "/documents/hypercerts-technical-one-pager-2026-12-09.pdf",
        bytes: 314021,
        sha256: "f5a2b3a66f6b68bc091c627c6907482e1f5a037a97ff6858486721683b185868",
        pdfTitle: "Our technical infrastructure",
        pages: [{ src: "/documents/hypercerts-technical-one-pager-2026-12-09-p1.png", width: 1800, height: 2547 }],
        card: "/img/og/technical-one-pager-2026-12-09.jpg",
      },
    ],
  },
];

export function findDocument(slug: DocumentSlug): DocumentInfo {
  const doc = documents.find((d) => d.slug === slug);
  if (!doc) throw new Error(`Unknown document: ${slug}`);
  return doc;
}

export function currentVersion(doc: DocumentInfo): DocumentVersion {
  return doc.versions[doc.versions.length - 1];
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/* "2026-12-08" or "2026-12-08b" -> "December 8, 2026", as the site writes
   dates elsewhere. From the key itself, so it never depends on a time zone. */
export function formatVersionDate(key: string): string {
  const [y, m, d] = key.slice(0, 10).split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/* In decimal kilobytes, as Finder and iOS show file sizes. */
export function formatSize(bytes: number): string {
  return `${Math.round(bytes / 1000)} KB`;
}
