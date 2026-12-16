/* Signing in with an AT Protocol account to subscribe to the blog.

   The site is a public OAuth client with no server-side session: the browser
   signs in, saves one subscription record in the reader's own repository, and
   signs out again. It asks for nothing but the right to create that record.
   The same metadata is served at METADATA_PATH (the client ID) and built into
   the browser client, so the two can't drift apart. */

export const SUBSCRIBE_SCOPE = "atproto repo:site.standard.graph.subscription?action=create";
export const SUBSCRIPTION_COLLECTION = "site.standard.graph.subscription";
export const METADATA_PATH = "/oauth-client-metadata.json";
export const CALLBACK_PATH = "/blog/subscribe";

/* The Foundation's account server. "Sign in with Certified" starts there, and
   it turns handles into accounts, so a handle typed on the site goes to the
   Foundation's server rather than to a third party. */
export const CERTIFIED_PDS = "https://certified.one";

export function clientMetadata(origin: string) {
  return {
    client_id: `${origin}${METADATA_PATH}`,
    client_name: "Hypercerts Foundation",
    client_uri: origin,
    logo_uri: `${origin}/brand/favicon/apple-touch-icon.png`,
    tos_uri: `${origin}/terms`,
    policy_uri: `${origin}/privacy`,
    redirect_uris: [`${origin}${CALLBACK_PATH}`] as [string],
    scope: SUBSCRIBE_SCOPE,
    grant_types: ["authorization_code", "refresh_token"] as ["authorization_code", "refresh_token"],
    response_types: ["code"] as ["code"],
    token_endpoint_auth_method: "none" as const,
    application_type: "web" as const,
    dpop_bound_access_tokens: true,
  };
}
