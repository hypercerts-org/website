import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { documents } from "./documents.ts";

/* Every version of every document: its files are there and unchanged. */

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicFile = (src) => path.join(root, "public", src);
const KEY = /^\d{4}-\d{2}-\d{2}[a-z]?$/;

async function readPdf(file) {
  const pdf = await getDocument({ data: new Uint8Array(readFileSync(file)), verbosity: 0 }).promise;
  const { info } = await pdf.getMetadata();
  let text = "";
  for (let n = 1; n <= pdf.numPages; n++) {
    const content = await (await pdf.getPage(n)).getTextContent();
    text += content.items.map((i) => i.str).join(" ") + " ";
  }
  return { pages: pdf.numPages, title: info.Title, text };
}

/* Width and height from a PNG's header. */
function pngSize(file) {
  const b = readFileSync(file);
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

for (const doc of documents) {
  for (const v of doc.versions) {
    test(`${doc.slug} ${v.key}: files`, async () => {
      assert.match(v.key, KEY);
      const base = `hypercerts-${doc.slug}-${v.key}`;
      assert.equal(v.file, `/documents/${base}.pdf`);
      assert.equal(v.card, `/img/og/${doc.slug}-${v.key}.jpg`);

      const bytes = readFileSync(publicFile(v.file));
      assert.equal(bytes.length, v.bytes, "size");
      assert.equal(createHash("sha256").update(bytes).digest("hex"), v.sha256, "sha256");

      const pdf = await readPdf(publicFile(v.file));
      assert.equal(pdf.pages, v.pages.length, "one page image per page");
      assert.equal(pdf.title, v.pdfTitle, "/Title");

      v.pages.forEach((p, i) => {
        assert.equal(p.src, `/documents/${base}-p${i + 1}.png`);
        assert.deepEqual(pngSize(publicFile(p.src)), { width: p.width, height: p.height }, p.src);
      });
      assert.ok(existsSync(publicFile(v.card)), `card ${v.card}`);
    });
  }
}

test("every file in public/documents belongs to a listed version", () => {
  const listed = new Set(
    documents.flatMap((d) => d.versions.flatMap((v) => [v.file, ...v.pages.map((p) => p.src)])),
  );
  for (const f of readdirSync(path.join(root, "public/documents"))) {
    assert.ok(listed.has(`/documents/${f}`), `not in lib/documents.ts: ${f}`);
  }
});
