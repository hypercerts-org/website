import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SEAL_INNER, SEAL_MID, SEAL_OUTER } from "@/components/brand/seal-paths";
import { formatDate } from "@/components/home/Latest";
import { fetchBlogPost, fetchBlogPosts } from "@/lib/blog";
import { ogImage } from "@/lib/metadata";

/* The link preview card for a blog post: its title on the canopy field, in
   the site's own type. Laid out like the page cards (scripts/social-card.html):
   WhatsApp, Telegram, Messenger and Slack's compact view show only the
   middle 630x630, so the logo, date, title and address all sit in a 600px
   column in the middle. The seals at the sides only show in the wide
   preview. Served as a JPEG: a PNG of a gradient is around 500 KB, too big
   for some messengers. */

export const size = { width: ogImage.width, height: ogImage.height };
export const contentType = "image/jpeg";
export const alt = "Hypercerts blog";

export async function generateStaticParams() {
  const posts = await fetchBlogPosts();
  if (!posts.length) return [{ slug: "__placeholder__" }];
  return posts.map((post) => ({ slug: post.slug }));
}

/* The contact card's field: canopy with its light glow moved into the top
   right corner, away from the title, and the page cards' dark scrim behind
   the logo and title. */
const FIELD = [
  "radial-gradient(60% 70% at 50% 30%, rgba(4,26,19,0.42) 0%, rgba(4,26,19,0) 75%)",
  "radial-gradient(120% 90% at 40% 108%, #0b3b2e 0%, rgba(11,59,46,0) 60%)",
  "radial-gradient(70% 70% at 100% -18%, #e9f7a0 0%, rgba(233,247,160,0) 60%)",
  "radial-gradient(80% 70% at 92% 92%, #8fd16b 0%, rgba(143,209,107,0) 70%)",
].join(", ");

function svgUri(svg: string) {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const sealSvg = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 30 280 280"><path d="${SEAL_OUTER} ${SEAL_MID}" fill="#ffffff" fill-rule="evenodd"/><path d="${SEAL_INNER}" fill="#ffffff"/></svg>`,
);

/* The logo the page cards use, with its one CSS class written as a fill. */
async function logoSvg() {
  const svg = await readFile(
    join(process.cwd(), "public/brand/hypercerts/logo-horizontal-inverted.svg"),
    "utf8",
  );
  return svgUri(
    svg.replace(/<defs>[\s\S]*?<\/defs>/, "").replaceAll('class="cls-1"', 'fill="#ffffff"'),
  );
}

/* The logo is 340 high and 1929 wide; on the card it is 32px high. */
const LOGO_HEIGHT = 32;
const LOGO_WIDTH = Math.round((LOGO_HEIGHT * 1929.06) / 340);

/* The column is 600px wide. Roughly 22 characters fit a line at 60px, 24 at
   54px, 28 at 48px and 32 at 42px, so titles stay within four lines. */
function titleSize(title: string) {
  if (title.length <= 40) return 60;
  if (title.length <= 70) return 54;
  if (title.length <= 100) return 48;
  return 42;
}

function shorten(title: string, max = 125) {
  if (title.length <= max) return title;
  const cut = title.lastIndexOf(" ", max);
  return `${title.slice(0, cut > 0 ? cut : max)}…`;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchBlogPost(slug);
  if (!post) return new Response("Not found", { status: 404 });

  /* Bundled with the function by outputFileTracingIncludes in next.config.ts. */
  const [sans, mono, logo] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/InstrumentSans-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/GeistMono-Regular.ttf")),
    logoSvg(),
  ]);
  const title = shorten(post.title);

  const card = new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#1e9a7a",
          backgroundImage: FIELD,
          color: "#ffffff",
        }}
      >
        {/* the seals, outside the middle square */}
        <img
          src={sealSvg}
          alt=""
          width={520}
          height={520}
          style={{ position: "absolute", left: -290, top: 150, opacity: 0.1 }}
        />
        <img
          src={sealSvg}
          alt=""
          width={520}
          height={520}
          style={{ position: "absolute", left: 950, top: -60, opacity: 0.1 }}
        />

        <img
          src={logo}
          alt=""
          width={LOGO_WIDTH}
          height={LOGO_HEIGHT}
          style={{ position: "absolute", left: (1200 - LOGO_WIDTH) / 2, top: 44 }}
        />

        {/* date and title, centred between the logo and the address */}
        <div
          style={{
            position: "absolute",
            left: 300,
            width: 600,
            top: 100,
            bottom: 90,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Geist Mono",
              fontSize: 18,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.82)",
              marginBottom: 22,
            }}
          >
            {formatDate(post.pubDate)} / Hypercerts Foundation
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              fontFamily: "Instrument Sans",
              fontSize: titleSize(title),
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              textWrap: "balance",
            }}
          >
            {title}
          </div>
        </div>

        {/* the address, centred, clear of the label X draws at the bottom left */}
        <div
          style={{
            position: "absolute",
            left: 300,
            width: 600,
            bottom: 34,
            display: "flex",
            justifyContent: "center",
            fontFamily: "Geist Mono",
            fontSize: 20,
            lineHeight: "24px",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          hypercerts.org/blog
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Sans", data: sans, style: "normal", weight: 400 },
        { name: "Geist Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );

  const { default: sharp } = await import("sharp");
  const jpeg = await sharp(Buffer.from(await card.arrayBuffer()))
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": contentType },
  });
}
