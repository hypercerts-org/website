import type { NextConfig } from "next";
import { currentVersion, documents } from "./lib/documents";
import { ogImage, ogImagePath, ogPages, retiredOgDates, retiredOgImages } from "./lib/metadata";
import { siteUrl } from "./lib/site";

const plausibleScriptUrl =
  process.env.PLAUSIBLE_SCRIPT_URL?.trim() ||
  "https://analytics.hypercerts.org/js/pa-pFvO8JgbJF6VbrVFUa7wv.js";
const plausibleOrigin = new URL(plausibleScriptUrl).origin;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Fonts and the logo the blog preview cards read at runtime. Next doesn't
  // reliably trace them on its own, and without them cards can't regenerate
  // on Vercel. ("[slug]" would be a character class in a glob, hence "*".)
  outputFileTracingIncludes: {
    "/blog/*/opengraph-image": [
      "./assets/fonts/*.ttf",
      "./public/brand/hypercerts/logo-horizontal-inverted.svg",
    ],
  },
  images: {
    // No remote hosts: /_next/image is public, so anyone could make it
    // fetch and resize whatever a listed host serves. Every image the site
    // optimizes is local. Blog images come from app/blog-image/[cid]/route.ts,
    // which only fetches the Foundation's own blobs; the server they live
    // on is shared by many accounts, so it must never be listed here.
    // Next 16's defaults already allow only quality 75, and local images
    // only without a query string.
  },
  async redirects() {
    return [
      // The production alias on vercel.app serves the whole site, and search
      // engines index it next to hypercerts.org. Send it to the real host,
      // same path. Host values are anchored regular expressions, so preview
      // hosts (hypercerts-org-git-…, deployment URLs) don't match. This rule
      // comes first so a redirected path never takes a second hop.
      {
        source: "/:path*",
        has: [{ type: "host", value: "hypercerts-org\\.vercel\\.app" }],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      },
      // The v1 app lived under /app on this domain, and old pages still link
      // to its galleries and dashboards. /v1-retired explains what happened.
      // ("/app/:path*" also matches "/app".)
      {
        source: "/app/:path*",
        destination: "/v1-retired",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/v1-retired",
        permanent: true,
      },
      // The bare /docs URL goes straight to the docs site. Deeper paths
      // (/docs/guide/start and friends) fall through to
      // app/docs/[[...slug]]/page.tsx, which explains the move and links
      // to the same path on docs.hypercerts.org.
      {
        source: "/docs",
        destination: "https://docs.hypercerts.org",
        permanent: true,
      },
      // Leaflet names a publication's feeds <url>/rss, <url>/atom and
      // <url>/json. With the url at hypercerts.org/blog, the first two lead
      // to the one feed the site has; /blog/json stays a 404.
      {
        source: "/blog/:feed(rss|atom)",
        destination: "/blog/rss.xml",
        permanent: true,
      },
      // The Ma Earth case study moved from a page to a blog post.
      {
        source: "/case-studies/ma-earth",
        destination: "/blog/3mvru46xfus2r",
        permanent: true,
      },
      // Earlier preview cards go to the current one. Temporary, because
      // the destination changes with each new card; a permanent redirect
      // would be cached pointing at this one.
      ...retiredOgImages.map((source) => ({
        source,
        destination: ogImage.url,
        permanent: false,
      })),
      // Each page's cards from earlier dates go to its current card.
      ...retiredOgDates.flatMap((date) =>
        ogPages.map((page) => ({
          source: ogImagePath(page, date),
          destination: ogImagePath(page),
          permanent: false,
        })),
      ),
      // /two-pager.pdf and /technical-one-pager.pdf: the current version's
      // PDF (lib/documents.ts). Temporary, because it changes with each new
      // version. Redirects run before files in public/.
      ...documents.map((doc) => ({
        source: `/${doc.slug}.pdf`,
        destination: currentVersion(doc).file,
        permanent: false,
      })),
    ];
  },
  async headers() {
    // Every version of a document's PDF names its page as the canonical
    // URL, so search results lead to the page rather than to a file.
    return documents.map((doc) => ({
      source: `/documents/hypercerts-${doc.slug}-:key.pdf`,
      headers: [{ key: "Link", value: `<${siteUrl}/${doc.slug}>; rel="canonical"` }],
    }));
  },
  async rewrites() {
    return [
      {
        source: "/m/s.js",
        destination: plausibleScriptUrl,
      },
      {
        source: "/m/e",
        destination: `${plausibleOrigin}/api/event`,
      },
    ];
  },
};

export default nextConfig;
