// Renders every card in scripts/social-card.html to a 1200x630 JPEG with Playwright.
// Usage, from the repo root: node scripts/render-social-card.mjs YYYY-MM-DD [outDir]
// Writes <outDir>/<page>-YYYY-MM-DD.jpg for each page (outDir defaults to
// public/img/og). JPEG keeps each card near 100 KB, which every crawler accepts.
// Then set OG_DATE in lib/metadata.ts to the same date. A new date means new
// filenames, so messenger caches pick the new cards up. A second set on the
// same day takes a letter, as in 2026-12-08b.
// Needs Playwright (npx playwright install chromium, or a local Chrome with
// PW_CHANNEL=chrome).
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const date = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}[a-z]?$/.test(date ?? "")) {
  console.error("Usage: node scripts/render-social-card.mjs YYYY-MM-DD [outDir]");
  process.exit(1);
}
const outDir = process.argv[3] ?? "public/img/og";
await mkdir(outDir, { recursive: true });

const template = pathToFileURL(path.join(here, "social-card.html")).href;
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(template);
const ids = await page.evaluate(() => window.PAGE_IDS);
for (const id of ids) {
  await page.goto(`${template}?page=${id}`);
  await page.evaluate(() => document.fonts.ready);
  const out = path.join(outDir, `${id}-${date}.jpg`);
  await page.screenshot({ path: out, type: "jpeg", quality: 90 });
  console.log("wrote", out);
}
await browser.close();
