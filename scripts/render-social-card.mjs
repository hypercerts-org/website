// Renders the cards in scripts/social-card.html to 1200x630 JPEGs with Playwright.
// Usage, from the repo root:
//   node scripts/render-social-card.mjs YYYY-MM-DD [outDir]
//     every page card, as <outDir>/<page>-YYYY-MM-DD.jpg (outDir defaults to
//     public/img/og). Then set OG_DATE in lib/metadata.ts to the same date.
//     A new date means new filenames, so messenger caches pick the new cards
//     up. A second set on the same day takes a letter, as in 2026-12-08b.
//   node scripts/render-social-card.mjs <key> --only <id>[,<id>]
//     only those cards. For a document (lib/documents.ts), the key is the
//     version's key and the card shows that version's pages:
//     node scripts/render-social-card.mjs 2026-12-08 --only two-pager
// JPEG keeps each card near 100 KB, which every crawler accepts.
// Needs Playwright's Chromium: pnpm exec playwright install chromium (once
// per machine), or a local Chrome with PW_CHANNEL=chrome.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const args = process.argv.slice(2);
let only = null;
const at = args.indexOf("--only");
if (at >= 0) {
  only = (args[at + 1] ?? "").split(",").filter(Boolean);
  args.splice(at, 2);
}
const [date, outDir = "public/img/og"] = args;
if (!/^\d{4}-\d{2}-\d{2}[a-z]?$/.test(date ?? "") || (only && only.length === 0)) {
  console.error("Usage: node scripts/render-social-card.mjs YYYY-MM-DD [outDir] [--only id,id]");
  process.exit(1);
}
await mkdir(outDir, { recursive: true });

const here = path.dirname(fileURLToPath(import.meta.url));
const template = pathToFileURL(path.join(here, "social-card.html")).href;
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(template);
const { pages, docs } = await page.evaluate(() => ({ pages: window.PAGE_IDS, docs: window.DOC_IDS }));
const ids = only ?? pages;
for (const id of ids) {
  if (!pages.includes(id) && !docs.includes(id)) {
    console.error(`No card "${id}". Cards: ${[...pages, ...docs].join(", ")}`);
    process.exit(1);
  }
}
for (const id of ids) {
  await page.goto(`${template}?page=${id}&key=${date}`);
  await page.evaluate(() => document.fonts.ready);
  const broken = await page.evaluate(() =>
    [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
  );
  if (broken.length) {
    console.error(`${id}: missing images:\n${broken.join("\n")}`);
    process.exit(1);
  }
  const out = path.join(outDir, `${id}-${date}.jpg`);
  await page.screenshot({ path: out, type: "jpeg", quality: 90 });
  console.log("wrote", out);
}
await browser.close();
