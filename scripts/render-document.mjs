// Renders the pages of one document version to PNG and prints what
// lib/documents.ts needs for that version.
// Usage, from the repo root: node scripts/render-document.mjs <slug> <key>
//   node scripts/render-document.mjs two-pager 2026-12-08
// Reads public/documents/hypercerts-<slug>-<key>.pdf and writes
// public/documents/hypercerts-<slug>-<key>-p<n>.png, 1800px wide, one per
// page. pdf.js draws with @napi-rs/canvas (an optional dependency of
// pdfjs-dist with ready-made binaries), so this runs in Node, no browser.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const WIDTH = 1800;

const [slug, key] = process.argv.slice(2);
if (!slug || !/^\d{4}-\d{2}-\d{2}[a-z]?$/.test(key ?? "")) {
  console.error("Usage: node scripts/render-document.mjs <slug> <YYYY-MM-DD[letter]>");
  process.exit(1);
}

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = `hypercerts-${slug}-${key}`;
const pdfPath = path.join(root, "public/documents", `${base}.pdf`);
const bytes = await readFile(pdfPath);
const pdfjs = path.join(root, "node_modules/pdfjs-dist");

const pdf = await getDocument({
  data: new Uint8Array(bytes),
  standardFontDataUrl: pathToFileURL(path.join(pdfjs, "standard_fonts/")).href,
  cMapUrl: pathToFileURL(path.join(pdfjs, "cmaps/")).href,
  cMapPacked: true,
  verbosity: 0,
}).promise;
const { info } = await pdf.getMetadata();

const pages = [];
for (let n = 1; n <= pdf.numPages; n++) {
  const page = await pdf.getPage(n);
  const viewport = page.getViewport({ scale: WIDTH / page.getViewport({ scale: 1 }).width });
  const width = Math.round(viewport.width);
  const height = Math.round(viewport.height);
  const { canvas, context } = pdf.canvasFactory.create(width, height);
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  await page.render({ canvas, canvasContext: context, viewport }).promise;
  const file = `${base}-p${n}.png`;
  await writeFile(path.join(root, "public/documents", file), canvas.toBuffer("image/png"));
  pages.push({ src: `/documents/${file}`, width, height });
  console.error(`wrote public/documents/${file} (${width}x${height})`);
}

const version = {
  key,
  file: `/documents/${base}.pdf`,
  bytes: bytes.length,
  sha256: createHash("sha256").update(bytes).digest("hex"),
  pdfTitle: info.Title ?? "",
  pages,
  card: `/img/og/${slug}-${key}.jpg`,
};
console.log(JSON.stringify(version, null, 2));
