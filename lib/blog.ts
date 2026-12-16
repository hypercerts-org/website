import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { cacheLife, cacheTag } from "next/cache";
import { publication } from "./site";

export interface BlogPost {
  /* The AT Protocol record URI. Unlike the slug, it survives a path change. */
  uri: string;
  title: string;
  link: string;
  slug: string;
  description: string;
  content: string;
  pubDate: string;
  image?: string;
}

/* The Foundation's account. The DID stays the same if the account moves to
   another server; the server is looked up from it (see getPds). */
const DID = "did:plc:s4puetfspot742ai7y4otuel";
const PLC_DIRECTORY = "https://plc.directory";
const COLLECTION = "site.standard.document";
const LEAFLET_BASE = "https://hypercerts.leaflet.pub";

// --- Leaflet block → HTML rendering ---

interface Facet {
  index: { byteStart: number; byteEnd: number };
  features: { $type: string; uri?: string }[];
}

interface BlobRef {
  ref?: { $link?: string } | string;
}

const INLINE_IMAGE_WIDTHS = [640, 828, 1200, 1920];

function getOptimizedImageUrl(src: string, width: number): string {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

function applyFacets(plaintext: string, facets?: Facet[]): string {
  if (!facets || facets.length === 0) return escapeHtml(plaintext);

  const bytes = new TextEncoder().encode(plaintext);
  type Span = {
    start: number;
    end: number;
    openTag: string;
    closeTag: string;
    isLink: boolean;
    ordinal: number;
  };
  const spans: Span[] = [];
  const boundaries = new Set([0, bytes.length]);
  let ordinalCounter = 0;

  for (const facet of facets) {
    const byteStart = Math.max(0, Math.min(bytes.length, facet.index.byteStart));
    const byteEnd = Math.max(0, Math.min(bytes.length, facet.index.byteEnd));
    if (byteStart >= byteEnd) continue;

    for (const feat of facet.features) {
      let openTag = "";
      let closeTag = "";
      let isLink = false;
      switch (feat.$type) {
        case "pub.leaflet.richtext.facet#bold":
          openTag = "<strong>";
          closeTag = "</strong>";
          break;
        case "pub.leaflet.richtext.facet#italic":
          openTag = "<em>";
          closeTag = "</em>";
          break;
        case "pub.leaflet.richtext.facet#link": {
          const uri = feat.uri ?? "";
          let safe = false;
          try {
            const scheme = new URL(uri).protocol;
            safe = scheme === "https:" || scheme === "http:" || scheme === "mailto:";
          } catch {}
          if (safe) {
            openTag = `<a href="${escapeAttr(uri)}" target="_blank" rel="noopener noreferrer">`;
            closeTag = '<span class="sr-only"> (opens in a new tab)</span></a>';
            isLink = true;
          } else {
            openTag = "<span>";
            closeTag = "</span>";
          }
          break;
        }
      }
      if (openTag) {
        spans.push({
          start: byteStart,
          end: byteEnd,
          openTag,
          closeTag,
          isLink,
          ordinal: ordinalCounter++,
        });
        boundaries.add(byteStart);
        boundaries.add(byteEnd);
      }
    }
  }

  const decoder = new TextDecoder();
  let result = "";

  const positions = [...boundaries].sort((a, b) => a - b);
  for (let index = 0; index < positions.length - 1; index++) {
    const start = positions[index];
    const end = positions[index + 1];
    const activeSpans = spans
      .filter((span) => span.start <= start && span.end >= end)
      .sort((a, b) => {
        const lengthDiff = b.end - b.start - (a.end - a.start);
        return lengthDiff !== 0 ? lengthDiff : a.ordinal - b.ordinal;
      })
      .filter((span, spanIndex, allSpans) =>
        !span.isLink || !allSpans.slice(0, spanIndex).some((other) => other.isLink)
      );

    result += activeSpans.map((span) => span.openTag).join("");
    result += escapeHtml(decoder.decode(bytes.slice(start, end)));
    result += activeSpans.reverse().map((span) => span.closeTag).join("");
  }

  return result;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

interface Block {
  $type: string;
  // text / header
  plaintext?: string;
  facets?: Facet[];
  level?: number;
  // iframe
  url?: string;
  height?: number;
  // image
  image?: BlobRef;
  alt?: string;
  aspectRatio?: { width?: number; height?: number };
  // unorderedList
  children?: { $type: string; content?: Block }[];
  // page (a card that opens another page)
  id?: string;
}

interface Page {
  id?: string;
  blocks?: { block: Block }[];
}

const BOX_TOGGLE_ICON =
  '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 1.5v11M1.5 7h11"/></svg>';

const utf8Length = (s: string) => new TextEncoder().encode(s).length;

/* Facets count UTF-8 bytes from the start of the whole text. This re-bases
   them on a part of it that starts `offset` bytes in; applyFacets drops what
   falls outside the part. */
function shiftFacets(facets: Facet[] | undefined, offset: number): Facet[] | undefined {
  return facets?.map((facet) => ({
    ...facet,
    index: { byteStart: facet.index.byteStart - offset, byteEnd: facet.index.byteEnd - offset },
  }));
}

function renderBlock(block: Block): string {
  switch (block.$type) {
    case "pub.leaflet.blocks.text": {
      const html = applyFacets(block.plaintext ?? "", block.facets);
      return `<p>${html}</p>`;
    }
    case "pub.leaflet.blocks.blockquote": {
      const text = block.plaintext ?? "";
      // `"Quote." - Name, Organization` is a pull quote: the quotation marks
      // are set here, and the name, one short line, goes in a caption.
      const attributed = text.match(/^["“]([\s\S]+)["”]\s+[-–—]\s+(\S[^\n]{0,79})$/);
      if (!attributed) {
        return `<blockquote><p>${applyFacets(text, block.facets)}</p></blockquote>`;
      }
      const [, quote, name] = attributed;
      const quoteHtml = applyFacets(quote, shiftFacets(block.facets, utf8Length(text[0])));
      const nameHtml = applyFacets(name, shiftFacets(block.facets, utf8Length(text.slice(0, -name.length))));
      return `<figure class="hc-quote"><blockquote><p>“${quoteHtml}”</p></blockquote><figcaption class="t-label">${nameHtml}</figcaption></figure>`;
    }
    case "pub.leaflet.blocks.header": {
      const level = Math.max(1, Math.min(6, Math.floor(Number(block.level) || 2)));
      const tag = `h${level}`;
      const html = applyFacets(block.plaintext ?? "", block.facets);
      return `<${tag}>${html}</${tag}>`;
    }
    case "pub.leaflet.blocks.horizontalRule":
      return "<hr />";
    case "pub.leaflet.blocks.iframe": {
      let iframeSrc = block.url ?? "";
      try {
        const url = new URL(iframeSrc);
        if (url.protocol !== "https:" && url.protocol !== "http:") return "";
        // YouTube embeds load from its no-cookie domain, which sets no
        // cookies until the reader plays the video.
        if (/^(www\.|m\.)?youtube\.com$/.test(url.hostname) && url.pathname.startsWith("/embed/")) {
          url.hostname = "www.youtube-nocookie.com";
          iframeSrc = url.toString();
        }
      } catch {
        return "";
      }
      return `<iframe src="${escapeAttr(iframeSrc)}" width="100%" allow="fullscreen" loading="lazy" style="border:none;"></iframe>`;
    }
    case "pub.leaflet.blocks.image": {
      const blobImageSrc = getBlobUrl(block.image);
      const externalImageSrc = block.url && isSafeUrl(block.url) ? block.url : undefined;
      const imageSrc = blobImageSrc ?? externalImageSrc;
      if (!imageSrc) return "";

      const rawWidth = Number(block.aspectRatio?.width);
      const rawHeight = Number(block.aspectRatio?.height);
      const dimensions = Number.isFinite(rawWidth)
        && Number.isFinite(rawHeight)
        && rawWidth > 0
        && rawHeight > 0
        ? ` width="${Math.floor(rawWidth)}" height="${Math.floor(rawHeight)}"`
        : "";
      if (!blobImageSrc) {
        return `<img src="${escapeAttr(imageSrc)}" alt="${escapeAttr(block.alt ?? "")}"${dimensions} loading="lazy" decoding="async" />`;
      }

      const srcSet = INLINE_IMAGE_WIDTHS
        .map((imageWidth) => `${getOptimizedImageUrl(blobImageSrc, imageWidth)} ${imageWidth}w`)
        .join(", ");
      return `<img src="${escapeAttr(getOptimizedImageUrl(blobImageSrc, 828))}" srcset="${escapeAttr(srcSet)}" sizes="(max-width: 816px) calc(100vw - 48px), 768px" alt="${escapeAttr(block.alt ?? "")}"${dimensions} loading="lazy" decoding="async" />`;
    }
    case "pub.leaflet.blocks.unorderedList": {
      const items = (block.children ?? [])
        .map((item) => {
          const inner = item.content
            ? applyFacets(item.content.plaintext ?? "", item.content.facets)
            : "";
          return `<li>${inner}</li>`;
        })
        .join("\n");
      return `<ul>${items}</ul>`;
    }
    default:
      return "";
  }
}

/* The first page is the post. A page card opens another page, which Leaflet
   keeps as a further entry in `pages`; it is shown where its card sits, as a
   box that opens on click, and never on its own. */
export function renderBlocks(pages: Page[]): string {
  const byId = new Map<string | undefined, Page>(pages.map((page) => [page.id, page]));
  const shown = new Set<string | undefined>([pages[0]?.id]);

  function renderList(entries: { block: Block }[] = []): string {
    return entries
      .map(({ block }) =>
        block.$type === "pub.leaflet.blocks.page"
          ? renderPageCard(block.id ? byId.get(block.id) : undefined)
          : renderBlock(block)
      )
      .filter(Boolean)
      .join("\n");
  }

  function renderPageCard(page?: Page): string {
    // Skip a missing page, and one already shown, so a card that links back
    // up cannot loop.
    if (!page || shown.has(page.id)) return "";
    shown.add(page.id);

    // The page's first line is the box's title. In "Remind me: What is …",
    // "Remind me" becomes a small label above the heading. A page without a
    // title line is shown inline, and so is one whose title has a link,
    // because the link would sit inside the box's toggle.
    const [first, ...rest] = page.blocks ?? [];
    const title = first && ["pub.leaflet.blocks.header", "pub.leaflet.blocks.text"].includes(first.block.$type)
      ? (first.block.plaintext ?? "").trim()
      : "";
    const titleHasLink = first?.block.facets?.some((facet) =>
      facet.features.some((feature) => feature.$type === "pub.leaflet.richtext.facet#link")
    );
    if (!title || titleHasLink) return renderList(page.blocks);
    const split = title.match(/^([^:\n]{1,30}):\s+(\S[\s\S]*)$/);
    const label = split
      ? `<span class="t-label hc-box-label">${escapeHtml(split[1])}<span class="sr-only">:</span></span>`
      : "";
    const heading = escapeHtml(split ? split[2] : title);
    return `<details class="hc-box"><summary><h2>${label}${heading}</h2><span class="hc-box-toggle" aria-hidden="true">${BOX_TOGGLE_ICON}</span></summary><div class="hc-box-body">${renderList(rest)}</div></details>`;
  }

  return renderList(pages[0]?.blocks);
}

function isSafeUrl(url: string): boolean {
  try {
    const scheme = new URL(url).protocol;
    return scheme === "https:" || scheme === "http:";
  } catch {
    return false;
  }
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

// --- AT Protocol fetch ---

interface ATRecord {
  uri: string;
  value: {
    $type: string;
    /* The publication the document belongs to: an AT-URI, or a URL for a
       document without one. */
    site?: string;
    title: string;
    description?: string;
    path?: string;
    publishedAt?: string;
    coverImage?: BlobRef;
    content?: {
      $type: string;
      pages: Page[];
    };
  };
}

interface DidDocument {
  service?: { id?: string; type?: string; serviceEndpoint?: unknown }[];
}

/* The server (PDS) the Foundation's account lives on, read from its DID
   document, so moving the account needs no code change. Cached for an
   hour. Only someone holding the account's rotation keys can change it. */
async function getPds(): Promise<string> {
  "use cache";
  cacheLife("hours");
  const res = await fetch(`${PLC_DIRECTORY}/${DID}`);
  if (!res.ok) throw new Error(`The PLC directory responded with ${res.status}`);

  const doc: DidDocument = await res.json();
  const endpoint = doc.service?.find(
    (s) => s.id?.endsWith("#atproto_pds") && s.type === "AtprotoPersonalDataServer",
  )?.serviceEndpoint;
  if (typeof endpoint !== "string") throw new Error("The DID document names no PDS");

  const url = new URL(endpoint);
  if (url.protocol !== "https:") throw new Error("The DID document's PDS is not served over HTTPS");
  return url.origin;
}

/* Where the PDS serves one of the Foundation's blobs. Always the
   Foundation's DID: the server holds many accounts' blobs. For
   app/blog-image/[cid]/route.ts only; pages use getBlobUrl. */
export async function getBlobSourceUrl(cid: string): Promise<string> {
  const url = new URL(`${await getPds()}/xrpc/com.atproto.sync.getBlob`);
  url.searchParams.set("did", DID);
  url.searchParams.set("cid", cid);
  return url.toString();
}

/* A blob as a path on this site, served by app/blog-image/[cid]/route.ts,
   so the image optimizer treats it as a local image and never needs the
   shared server as a remote host. */
function getBlobUrl(blob?: BlobRef): string | undefined {
  const cid = typeof blob?.ref === "string" ? blob.ref : blob?.ref?.$link;
  return cid ? `/blog-image/${encodeURIComponent(cid)}` : undefined;
}

/* A post of this blog: a published document of the publication in
   lib/site.ts, with a path to serve it at. Anything else in the collection
   (another publication's documents, a document without a path) is skipped. */
type PostRecord = ATRecord & { value: { path: string; publishedAt: string } };

function isPost(record: ATRecord): record is PostRecord {
  const value = record?.value;
  return (
    value?.site === publication.uri &&
    typeof value.path === "string" &&
    typeof value.publishedAt === "string"
  );
}

function toPost(record: PostRecord): BlogPost {
  const { title, description: rawDesc, path, publishedAt, coverImage, content } = record.value;
  const pages = content?.pages ?? [];
  const htmlContent = pages.length ? renderBlocks(pages) : "";
  const description = rawDesc
    || (() => {
      const plainText = stripHtml(htmlContent);
      return plainText.slice(0, 300) + (plainText.length > 300 ? "…" : "");
    })();

  return {
    uri: record.uri,
    title,
    link: `${LEAFLET_BASE}${path}`,
    slug: path.replace(/^\//, ""),
    description,
    content: htmlContent,
    pubDate: publishedAt,
    image: getBlobUrl(coverImage),
  };
}

export function newestFirst(a: BlogPost, b: BlogPost): number {
  return new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime();
}

/* listRecords returns up to 100 records a call, and a cursor while there
   may be more. The page cap only guards against a server that never stops. */
const PAGE_SIZE = 100;
const MAX_PAGES = 50;

async function listDocuments(): Promise<ATRecord[]> {
  const pds = await getPds();
  const records: ATRecord[] = [];
  let cursor: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const url = new URL(`${pds}/xrpc/com.atproto.repo.listRecords`);
    url.searchParams.set("repo", DID);
    url.searchParams.set("collection", COLLECTION);
    url.searchParams.set("limit", String(PAGE_SIZE));
    if (cursor) url.searchParams.set("cursor", cursor);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`The PDS responded with ${res.status}`);

    const data: { records?: ATRecord[]; cursor?: string } = await res.json();
    const batch = data.records ?? [];
    records.push(...batch);
    // The last page can still carry a cursor; the call after it comes back empty.
    if (!data.cursor || data.cursor === cursor || batch.length === 0) break;
    cursor = data.cursor;
  }
  return records;
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("blog");
  try {
    const records = await listDocuments();
    return records.filter(isPost).map(toPost).sort(newestFirst);
  } catch (err) {
    /* During `next build`, carry on without posts so an outage doesn't
       block deploys. At runtime, throw, so ISR keeps the last good version
       of each page instead of caching one without posts. */
    if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) {
      console.error("Failed to fetch blog posts from AT Protocol:", err);
      return [];
    }
    throw new Error("Failed to fetch blog posts from AT Protocol", {
      cause: err,
    });
  }
}

/* A post's slug is its path, and Leaflet names the path after the record's
   key: a TID, 13 characters of base32 whose first is no later than "j". */
const RECORD_KEY = /^[2-7a-j][2-7a-z]{12}$/;

export function isRecordKey(slug: string): boolean {
  return RECORD_KEY.test(slug);
}

const TID_ALPHABET = "234567abcdefghijklmnopqrstuvwxyz";
const DAY = 24 * 60 * 60 * 1000;
/* How far back a key may be dated to count as a new post, and how far ahead
   (clock skew). Older keys are in the list by now, so no stranger can make
   the site look up any key they like. */
const NEW_POST_WINDOW = 30 * DAY;
const CLOCK_SKEW = 5 * 60 * 1000;

/* When a record key was made, in milliseconds. A TID holds microseconds
   since 1970 above 10 bits of clock ID, so its first 11 characters are the
   microseconds and the last 2 the clock ID. Leaflet makes the key when it
   publishes the post. */
export function recordKeyTime(rkey: string): number {
  let micros = 0;
  for (const ch of rkey.slice(0, 11)) micros = micros * 32 + TID_ALPHABET.indexOf(ch);
  return micros / 1000;
}

export function isRecentRecordKey(rkey: string, now: number): boolean {
  if (!isRecordKey(rkey)) return false;
  const time = recordKeyTime(rkey);
  return time >= now - NEW_POST_WINDOW && time <= now + CLOCK_SKEW;
}

/* One post read straight from its record, for a post published after the
   list was cached: a link to it from Leaflet or Bluesky must not end in a
   404 while the list catches up. Only for a slug shaped like a record key
   made in the last 30 days, and only a post of this blog whose path is
   that key. */
export async function fetchNewBlogPost(slug: string): Promise<BlogPost | null> {
  if (!isRecordKey(slug)) return null;
  return fetchPublishedRecord(slug);
}

async function fetchPublishedRecord(rkey: string): Promise<BlogPost | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("blog");
  /* The current time is read here, inside the cache, as Cache Components
     requires; the entry lasts minutes, so the window moves with it. */
  if (!isRecentRecordKey(rkey, Date.now())) return null;
  const url = new URL(`${await getPds()}/xrpc/com.atproto.repo.getRecord`);
  url.searchParams.set("repo", DID);
  url.searchParams.set("collection", COLLECTION);
  url.searchParams.set("rkey", rkey);
  const res = await fetch(url);
  // A record that doesn't exist is a 400 (RecordNotFound).
  if (res.status === 400) return null;
  if (!res.ok) throw new Error(`The PDS responded with ${res.status}`);

  const record: ATRecord = await res.json();
  if (!isPost(record) || record.value.path !== `/${rkey}`) return null;
  return toPost(record);
}

/* The cached list first, then the record itself. */
export async function fetchBlogPost(slug: string): Promise<BlogPost | null> {
  const posts = await fetchBlogPosts();
  return posts.find((p) => p.slug === slug) ?? fetchNewBlogPost(slug);
}
