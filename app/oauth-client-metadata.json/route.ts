import { clientMetadata } from "@/lib/atproto-oauth";

/* The OAuth client ID. Authorization servers fetch it when a reader signs in
   to subscribe. It names the host it was requested on, so previews work as
   well as hypercerts.org, and it must match what the browser builds from
   location.origin. */
export function GET(request: Request) {
  const url = new URL(request.url);
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host;
  const proto = request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
  return Response.json(clientMetadata(`${proto}://${host}`), {
    headers: { "Cache-Control": "public, max-age=600" },
  });
}
