// Renders scripts/social-card.html to a 1200x630 PNG with Playwright.
// Usage: node scripts/render-social-card.mjs public/img/hypercerts-opengraph-YYYY-MM-DD.jpg
// A .jpg path is written as JPEG (about 100 KB, which every crawler accepts);
// any other extension as PNG.
// Needs Playwright (npx playwright install chromium, or a local Chrome).
import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] ?? "public/img/hypercerts-opengraph.jpg";
const jpeg = /\.jpe?g$/i.test(out);
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto("file://" + path.join(here, "social-card.html"));
await page.evaluate(() => document.fonts.ready);
await page.screenshot(jpeg ? { path: out, type: "jpeg", quality: 90 } : { path: out });
await browser.close();
console.log("wrote", out);
