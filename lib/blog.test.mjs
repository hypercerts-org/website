import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

// blog.ts imports Next's cache helpers, which load only inside Next. The
// renderer doesn't use them, so stand them in here. Its own imports ("./site")
// leave out the extension, as the bundler allows; Node needs it.
registerHooks({
  resolve: (specifier, context, nextResolve) =>
    specifier === "next/cache" || specifier === "next/constants"
      ? {
          url: "data:text/javascript,export const cacheLife=()=>{},cacheTag=()=>{},PHASE_PRODUCTION_BUILD='';",
          shortCircuit: true,
        }
      : nextResolve(/^\.\/[\w-]+$/.test(specifier) ? `${specifier}.ts` : specifier, context),
});
const { renderBlocks, fetchBlogPosts, fetchNewBlogPost, isRecordKey } = await import("./blog.ts");

const text = (plaintext, facets) => ({ block: { $type: "pub.leaflet.blocks.text", plaintext, facets } });
const quote = (plaintext, facets) => ({ block: { $type: "pub.leaflet.blocks.blockquote", plaintext, facets } });
const card = (id) => ({ block: { $type: "pub.leaflet.blocks.page", id } });
// A facet on `part` of `whole`, counted in UTF-8 bytes as Leaflet does.
const facet = (whole, part, feature) => {
  const bytes = (s) => new TextEncoder().encode(s).length;
  const byteStart = bytes(whole.slice(0, whole.indexOf(part)));
  return { index: { byteStart, byteEnd: byteStart + bytes(part) }, features: [feature] };
};
const bold = { $type: "pub.leaflet.richtext.facet#bold" };
const link = { $type: "pub.leaflet.richtext.facet#link", uri: "https://example.org" };
const linkHtml = (label) =>
  `<a href="https://example.org" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (opens in a new tab)</span></a>`;

test("a quote ending in a name becomes a pull quote, keeping its formatting", () => {
  const straight = '"It\'s not just us." - Ada Example, Acme';
  assert.equal(
    renderBlocks([{ blocks: [quote(straight, [facet(straight, "not", bold), facet(straight, "Acme", link)])] }]),
    `<figure class="hc-quote"><blockquote><p>“It's <strong>not</strong> just us.”</p></blockquote><figcaption class="t-label">Ada Example, ${linkHtml("Acme")}</figcaption></figure>`,
  );
  // A curly opening mark is three bytes, not one.
  const curly = "“Very good.” — Ada";
  assert.match(renderBlocks([{ blocks: [quote(curly, [facet(curly, "good", bold)])] }]), /<p>“Very <strong>good<\/strong>\.”<\/p>/);
});

test("any other quote stays a plain quote", () => {
  assert.equal(renderBlocks([{ blocks: [quote("Just a quote.")] }]), "<blockquote><p>Just a quote.</p></blockquote>");
  const long = `"Ship it" - ${"and then a long sentence that is clearly not a name ".repeat(2)}`;
  assert.match(renderBlocks([{ blocks: [quote(long)] }]), /^<blockquote>/);
});

test("a page card shows its page where the card sits, as a box", () => {
  const html = renderBlocks([
    { id: "main", blocks: [text("Before."), card("sub"), text("After.")] },
    { id: "sub", blocks: [text("Remind me: Is 1 < 2?"), text("Yes.")] },
  ]);
  assert.match(
    html,
    /^<p>Before\.<\/p>\n<details class="hc-box"><summary><h2><span class="t-label hc-box-label">Remind me<span class="sr-only">:<\/span><\/span>Is 1 &lt; 2\?<\/h2>.*<\/summary><div class="hc-box-body"><p>Yes\.<\/p><\/div><\/details>\n<p>After\.<\/p>$/,
  );
});

test("a page whose title has a link is shown inline, link and all", () => {
  const title = "See our docs: they explain it";
  assert.equal(
    renderBlocks([
      { id: "main", blocks: [card("sub")] },
      { id: "sub", blocks: [text(title, [facet(title, "docs", link)]), text("More.")] },
    ]),
    `<p>See our ${linkHtml("docs")}: they explain it</p>\n<p>More.</p>`,
  );
});

test("a card pointing back to the post renders nothing", () => {
  // Leaflet publishes a card's page as a page of its own, even when it is the post.
  assert.equal(
    renderBlocks([
      { id: "main", blocks: [text("Only."), card("main")] },
      { id: "main", blocks: [text("Only."), card("main")] },
    ]),
    "<p>Only.</p>",
  );
});

// --- Reading posts from the PDS ---

const DID = "did:plc:s4puetfspot742ai7y4otuel";
const PUBLICATION = `at://${DID}/site.standard.publication/3m6mltaxaz22o`;
const PDS = "https://pds.example";
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
const doc = (rkey, value = {}) => ({
  uri: `at://${DID}/site.standard.document/${rkey}`,
  value: {
    $type: "site.standard.document",
    site: PUBLICATION,
    title: `Post ${rkey}`,
    description: "A post.",
    path: `/${rkey}`,
    publishedAt: "2026-12-01T00:00:00.000Z",
    ...value,
  },
});

/* Stands in for the PLC directory and the PDS; `xrpc` answers the PDS's
   calls, which are returned for the test to check. */
function mockNetwork(t, xrpc) {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (input) => {
    const url = new URL(String(input));
    if (url.origin === "https://plc.directory") {
      return json({ service: [{ id: "#atproto_pds", type: "AtprotoPersonalDataServer", serviceEndpoint: PDS }] });
    }
    calls.push(url);
    return xrpc(url);
  });
  return calls;
}

test("the post list reads every page of records, published posts only, newest first", async (t) => {
  // As the PDS does it: the last page still has a cursor, and the call after it is empty.
  const pages = {
    "": {
      records: [doc("3n2lw7wlfns2s", { publishedAt: "2026-11-18T00:00:00.000Z" }), doc("3n3scs7e3h22c")],
      cursor: "3n3scs7e3h22c",
    },
    "3n3scs7e3h22c": {
      records: [doc("3n4p3ilr3xc2g", { publishedAt: "2026-12-15T00:00:00.000Z" }), doc("3n4zzzzzzzzzz", { publishedAt: undefined })],
      cursor: "3n4zzzzzzzzzz",
    },
    "3n4zzzzzzzzzz": { records: [] },
  };
  const calls = mockNetwork(t, (url) => json(pages[url.searchParams.get("cursor") ?? ""]));

  const posts = await fetchBlogPosts();
  assert.deepEqual(posts.map((p) => p.slug), ["3n4p3ilr3xc2g", "3n3scs7e3h22c", "3n2lw7wlfns2s"]);
  assert.deepEqual(calls.map((u) => u.searchParams.get("cursor")), [null, "3n3scs7e3h22c", "3n4zzzzzzzzzz"]);
  for (const url of calls) {
    assert.equal(url.pathname, "/xrpc/com.atproto.repo.listRecords");
    assert.equal(url.searchParams.get("repo"), DID);
    assert.equal(url.searchParams.get("collection"), "site.standard.document");
    assert.equal(url.searchParams.get("limit"), "100");
  }
});

test("the post list keeps only posts of this publication that have a path", async (t) => {
  const records = [
    doc("3n4p3ilr3xc2g"),
    doc("3n4aaaaaaaaaa", { site: `at://${DID}/site.standard.publication/3zzzzzzzzzzzz` }),
    doc("3n4bbbbbbbbbb", { site: "https://hypercerts.leaflet.pub" }),
    doc("3n4cccccccccc", { site: undefined }),
    doc("3n4dddddddddd", { path: undefined }),
    doc("3n3scs7e3h22c"),
  ];
  mockNetwork(t, () => json({ records }));
  const posts = await fetchBlogPosts();
  assert.deepEqual(posts.map((p) => p.slug).sort(), ["3n3scs7e3h22c", "3n4p3ilr3xc2g"]);
});

test("only slugs shaped like a record key (a TID) count as one", () => {
  for (const slug of ["3n4p3ilr3xc2g", "2222222222222", "jzzzzzzzzzzzz"]) assert.ok(isRecordKey(slug), slug);
  for (const slug of ["rss", "atom", "json", "__placeholder__", "3N4P3ILR3XC2G", "kzzzzzzzzzzzz", "3n4p3ilr3xc2", "3n4p3ilr3xc2g1", "3n4p3ilr3xc2g/", "../3n4p3ilr3x", ""]) {
    assert.equal(isRecordKey(slug), false, slug);
  }
});

test("a post newer than the list is read from its own record", async (t) => {
  const calls = mockNetwork(t, () => json(doc("3n4p3ilr3xc2g")));
  const post = await fetchNewBlogPost("3n4p3ilr3xc2g");
  assert.equal(post.slug, "3n4p3ilr3xc2g");
  assert.equal(post.uri, `at://${DID}/site.standard.document/3n4p3ilr3xc2g`);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].pathname, "/xrpc/com.atproto.repo.getRecord");
  assert.equal(calls[0].searchParams.get("repo"), DID);
  assert.equal(calls[0].searchParams.get("collection"), "site.standard.document");
  assert.equal(calls[0].searchParams.get("rkey"), "3n4p3ilr3xc2g");
});

test("no post for a missing, unpublished or moved record, or a slug that isn't a record key", async (t) => {
  const answers = {
    "3n4aaaaaaaaaa": () => json({ error: "RecordNotFound", message: "Could not locate record" }, 400),
    "3n4bbbbbbbbbb": () => json(doc("3n4bbbbbbbbbb", { publishedAt: undefined })),
    "3n4cccccccccc": () => json(doc("3n4cccccccccc", { path: "/another-path" })),
    "3n4dddddddddd": () => json(doc("3n4dddddddddd", { site: "https://hypercerts.leaflet.pub" })),
  };
  const calls = mockNetwork(t, (url) => answers[url.searchParams.get("rkey")]());
  for (const slug of Object.keys(answers)) assert.equal(await fetchNewBlogPost(slug), null, slug);
  assert.equal(calls.length, 4);
  for (const slug of ["rss", "__placeholder__", "../../xrpc"]) assert.equal(await fetchNewBlogPost(slug), null, slug);
  assert.equal(calls.length, 4);
});

test("a server error is thrown, not taken for a missing post", async (t) => {
  mockNetwork(t, () => json({ error: "InternalServerError" }, 500));
  await assert.rejects(fetchNewBlogPost("3n4p3ilr3xc2g"));
});
