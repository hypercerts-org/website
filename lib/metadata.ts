import type { Metadata } from "next";

/* The link preview cards, one per main page. Source: scripts/social-card.html,
   rendered with scripts/render-social-card.mjs into public/img/og/.
   New cards get a new date, so the filenames change and messenger caches
   pick them up: set OG_DATE to it and add the old date to retiredOgDates.
   A second set on the same day takes a letter, as in 2026-12-08b. */
export const ogPages = ["home", "vision", "funders", "platforms", "protocol", "about", "contact", "blog"] as const;
export type OgPage = (typeof ogPages)[number];

export const OG_DATE = "2026-12-16";

const ogAlt: Record<OgPage, string> = {
  home:
    "Hypercerts: open infrastructure for funding valuable work. Projects, activities, evidence, measurements, evaluations, endorsements and funding receipts, with the names of the record formats down both sides",
  vision:
    "Hypercerts vision: what we choose to fund shapes the future we create. “You can’t vibe code trust.” Holke Brammer, Founder and director",
  funders:
    "Hypercerts for funders: see what others already know before you decide. A project vouched for by a peer network, assessed by a land trust and backed by its supporters",
  platforms:
    "Hypercerts for platforms and networks: keep your platform, join a larger ecosystem. Sign-in with just an email, a network’s badge and one profile for your members",
  protocol:
    "Hypercerts protocol: build on records that outlast any single app. Open lexicons for activities, evaluations, measurements, funding receipts, badges and locations",
  about:
    "About the Hypercerts Foundation: stewards, not gatekeepers. An independent, grant-funded nonprofit. Hypercerts began at Protocol Labs in 2022 and has run on AT Protocol since September 2025",
  contact:
    "Contact the Hypercerts Foundation: start a conversation about funding, a platform or network, or building, or write to team@hypercerts.org",
  blog: "The Hypercerts blog: updates from the Hypercerts Foundation, with the latest posts",
};

export function ogImagePath(page: OgPage, date: string = OG_DATE) {
  return `/img/og/${page}-${date}.jpg`;
}

export function ogImageFor(page: OgPage) {
  return { url: ogImagePath(page), width: 1200, height: 630, alt: ogAlt[page] };
}

/* The default card, for the home page and every page without its own. */
export const ogImage = ogImageFor("home");

/* Earlier cards. Apps like Slack, Discord, and X can fetch a preview image
   again long after a link was shared, so these redirect to the current
   home card (see next.config.ts) instead of breaking old shares. */
export const retiredOgImages = [
  "/img/hypercerts_opengraph.jpg",
  "/img/hypercerts_opengraph-v2.jpg",
  "/img/hypercerts-opengraph-sep-2026.png",
  "/img/hypercerts-opengraph-oct-2026.png",
  "/img/hypercerts-opengraph-2026-10-30.png",
  "/img/hypercerts-opengraph-2026-11-10.png",
  "/img/hypercerts-opengraph-2026-12-03.jpg",
];

/* Earlier OG_DATEs. Each page's card from those dates redirects to its
   current card. */
export const retiredOgDates: string[] = ["2026-12-08", "2026-12-08b"];

/* A page that sets its own openGraph or twitter replaces the root one
   entirely, so pages spread these in to keep the shared fields. */
export const openGraphBase = {
  siteName: "Hypercerts",
  locale: "en_US",
} satisfies Metadata["openGraph"];

/* Blog posts spread only openGraphBase: images here would replace the
   card from app/blog/[slug]/opengraph-image.tsx. */
export const sharedOpenGraph = {
  ...openGraphBase,
  type: "website",
  images: [ogImage],
} satisfies Metadata["openGraph"];

/* The shared fields with a page's own card. Next copies the image into
   twitter:image, so pages don't set it there. */
export function pageOpenGraph(page: OgPage) {
  return { ...sharedOpenGraph, images: [ogImageFor(page)] } satisfies Metadata["openGraph"];
}

export const sharedTwitter = {
  card: "summary_large_image",
  site: "@hypercerts",
} satisfies Metadata["twitter"];

export const blogTitle = "Hypercerts blog";
export const blogDescription =
  "Updates from the Hypercerts Foundation on protocol development and highlights from across the ecosystem.";

/* The blog's RSS feed (app/blog/rss.xml), for feed readers to discover.
   Pages that set alternates list it themselves. */
export const blogFeed = {
  "application/rss+xml": [{ url: "/blog/rss.xml", title: blogTitle }],
};
