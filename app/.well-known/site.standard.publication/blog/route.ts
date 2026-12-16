import { publication } from "@/lib/site";

/* standard.site verification for a publication whose url is
   https://hypercerts.org/blog: the publication's AT-URI, as plain text with
   no trailing newline, the way Leaflet serves it for hypercerts.leaflet.pub
   (https://standard.site/docs/verification/). Prerendered at build time. */
export function GET() {
  return new Response(publication.uri, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
