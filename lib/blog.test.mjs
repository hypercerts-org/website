import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

// blog.ts imports Next's cache helpers, which load only inside Next. The
// renderer doesn't use them, so stand them in here.
registerHooks({
  resolve: (specifier, context, nextResolve) =>
    specifier === "next/cache" || specifier === "next/constants"
      ? {
          url: "data:text/javascript,export const cacheLife=()=>{},cacheTag=()=>{},PHASE_PRODUCTION_BUILD='';",
          shortCircuit: true,
        }
      : nextResolve(specifier, context),
});
const { renderBlocks } = await import("./blog.ts");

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
