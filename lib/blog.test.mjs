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
const bold = (byteStart, byteEnd) => ({
  index: { byteStart, byteEnd },
  features: [{ $type: "pub.leaflet.richtext.facet#bold" }],
});

test("a quote ending in a name becomes a pull quote with a caption", () => {
  // "not" is bytes 6-9 of the whole text, including the opening mark.
  const html = renderBlocks([{ blocks: [quote('"It\'s not just us." - Ada Example, Acme', [bold(6, 9)])] }]);
  assert.equal(
    html,
    '<figure class="hc-quote"><blockquote><p>“It\'s <strong>not</strong> just us.”</p></blockquote><figcaption class="t-label">Ada Example, Acme</figcaption></figure>',
  );
});

test("a quote without a name stays a plain quote", () => {
  assert.equal(
    renderBlocks([{ blocks: [quote("Just a quote.")] }]),
    "<blockquote><p>Just a quote.</p></blockquote>",
  );
});

test("a page card shows its page where the card sits, as a box", () => {
  const html = renderBlocks([
    {
      id: "main",
      blocks: [text("Before."), { block: { $type: "pub.leaflet.blocks.page", id: "sub" } }, text("After.")],
    },
    { id: "sub", blocks: [text("Remind me: What is Acme?"), text("Acme makes things.")] },
  ]);
  assert.match(
    html,
    /^<p>Before\.<\/p>\n<details class="hc-box"><summary><span class="hc-box-head"><span class="t-label hc-box-label">Remind me<\/span><h2>What is Acme\?<\/h2><\/span>.*<\/summary><div class="hc-box-body"><p>Acme makes things\.<\/p><\/div><\/details>\n<p>After\.<\/p>$/,
  );
});

test("a page card that points back to the post renders nothing", () => {
  assert.equal(
    renderBlocks([{ id: "main", blocks: [text("Only."), { block: { $type: "pub.leaflet.blocks.page", id: "main" } }] }]),
    "<p>Only.</p>",
  );
});
