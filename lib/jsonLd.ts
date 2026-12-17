import { siteUrl } from "./site";

/* Node IDs shared across pages, so search engines see one Foundation and
   one blog. The Organization itself is described in app/layout.tsx. */
export const organizationId = `${siteUrl}/#organization`;
export const blogId = `${siteUrl}/blog#blog`;

/* The Foundation as author or publisher: its @id, plus the name and URL
   Google asks for, so the reference reads on its own too. */
export const organizationRef = {
  "@type": "Organization",
  "@id": organizationId,
  name: "Hypercerts Foundation",
  url: siteUrl,
};

/* A blog post's node ID, the same on the post and on /blog. */
export const blogPostingId = (postUrl: string) => `${postUrl}#article`;

/* Serializes structured data for a <script type="application/ld+json">
   block. JSON.stringify leaves "<", ">" and "&" as-is, so a string value
   containing "</script>" would close the element and let the rest be parsed
   as HTML. Escaping them as JSON \u sequences keeps the markup inert while
   JSON parsers still read back the exact same data. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
