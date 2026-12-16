/* Browser only: import this module dynamically, from an event handler or an
   effect. See lib/atproto-oauth.ts for what the sign-in asks for. */
import {
  BrowserOAuthClient,
  OAuthCallbackError,
  buildAtprotoLoopbackClientMetadata,
  type OAuthSession,
} from "@atproto/oauth-client-browser";
import {
  CALLBACK_PATH,
  CERTIFIED_PDS,
  SUBSCRIBE_SCOPE,
  SUBSCRIPTION_COLLECTION,
  clientMetadata,
} from "./atproto-oauth";
import { publication } from "./site";

export type SubscribeOutcome =
  | { status: "subscribed" | "already"; back: string }
  | { status: "cancelled" | "failed"; back: string; message?: string };

const LOOPBACK = new Set(["127.0.0.1", "[::1]", "localhost"]);

let client: BrowserOAuthClient | undefined;

function getClient() {
  if (!client) {
    /* In development the site runs on a loopback address, which no
       authorization server can fetch metadata from; atproto describes such a
       client in its ID instead. Sign in from 127.0.0.1, not localhost: the
       return address has to be an IP. */
    const metadata = LOOPBACK.has(location.hostname)
      ? buildAtprotoLoopbackClientMetadata({
          scope: SUBSCRIBE_SCOPE,
          redirect_uris: [`http://127.0.0.1:${location.port}${CALLBACK_PATH}`],
        })
      : clientMetadata(location.origin);
    client = new BrowserOAuthClient({
      clientMetadata: metadata,
      handleResolver: CERTIFIED_PDS,
      responseMode: "fragment",
    });
  }
  return client;
}

/* A path on this site to return to, never another site. */
function safeBack(back: string | null | undefined) {
  return back && back.startsWith("/") && !back.startsWith("//") ? back : "/blog";
}

/* Sends the browser to the reader's account server. `input` is a handle, or a
   server's URL (CERTIFIED_PDS for "Sign in with Certified"). */
export async function startSubscribe(input: string, back: string) {
  await getClient().signInRedirect(input, { state: safeBack(back) });
}

let finishing: Promise<SubscribeOutcome | null> | undefined;

/* On CALLBACK_PATH: completes the sign-in, saves the subscription unless the
   reader already has one, and signs out. Null when the page was opened
   without a sign-in to complete. Runs once, however often it is called. */
export function finishSubscribe() {
  finishing ??= finish();
  return finishing;
}

async function finish(): Promise<SubscribeOutcome | null> {
  const oauth = getClient();
  const params = oauth.readCallbackParams();
  if (!params) return null;

  let session: OAuthSession;
  let back = "/blog";
  try {
    const result = await oauth.initCallback(params);
    session = result.session;
    back = safeBack(result.state);
  } catch (err) {
    if (err instanceof OAuthCallbackError) {
      back = safeBack(err.state);
      if (err.params.get("error") === "access_denied") return { status: "cancelled", back };
    }
    return { status: "failed", back, message: describe(err) };
  }

  try {
    if (await hasSubscription(session)) return { status: "already", back };
    const res = await session.fetchHandler("/xrpc/com.atproto.repo.createRecord", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        repo: session.did,
        collection: SUBSCRIPTION_COLLECTION,
        record: {
          $type: SUBSCRIPTION_COLLECTION,
          publication: publication.uri,
          createdAt: new Date().toISOString(),
        },
      }),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { message?: string } | null;
      return { status: "failed", back, message: body?.message ?? `The account server answered ${res.status}.` };
    }
    return { status: "subscribed", back };
  } catch (err) {
    return { status: "failed", back, message: describe(err) };
  } finally {
    // Nothing stays signed in: the token is revoked and removed from the browser.
    await session.signOut().catch(() => {});
  }
}

/* Reads the reader's public subscriptions from their own server, page by page. */
async function hasSubscription(session: OAuthSession) {
  try {
    const { aud } = await session.getTokenInfo(false);
    let cursor: string | undefined;
    for (let page = 0; page < 20; page++) {
      const url = new URL("/xrpc/com.atproto.repo.listRecords", aud);
      url.searchParams.set("repo", session.did);
      url.searchParams.set("collection", SUBSCRIPTION_COLLECTION);
      url.searchParams.set("limit", "100");
      if (cursor) url.searchParams.set("cursor", cursor);
      const res = await fetch(url);
      if (!res.ok) return false;
      const data = (await res.json()) as {
        records?: { value?: { publication?: string } }[];
        cursor?: string;
      };
      if (data.records?.some((r) => r.value?.publication === publication.uri)) return true;
      if (!data.cursor || !data.records?.length) return false;
      cursor = data.cursor;
    }
  } catch {
    // If the list can't be read, subscribe anyway; a second record does no harm.
  }
  return false;
}

function describe(err: unknown) {
  return err instanceof Error ? err.message : String(err);
}
