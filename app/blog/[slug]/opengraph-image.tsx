import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SEAL_INNER, SEAL_MID, SEAL_OUTER } from "@/components/brand/seal-paths";
import { formatDate } from "@/components/home/Latest";
import { fetchBlogPost, fetchBlogPosts } from "@/lib/blog";
import { ogImage } from "@/lib/metadata";

/* The link preview card for a blog post: its title on the canopy field,
   with the mark and the seal, in the site's own type. Served as a JPEG:
   a PNG of a gradient is around 500 KB, too big for some messengers. */

export const size = { width: ogImage.width, height: ogImage.height };
export const contentType = "image/jpeg";
export const alt = "Hypercerts blog";

export async function generateStaticParams() {
  const posts = await fetchBlogPosts();
  if (!posts.length) return [{ slug: "__placeholder__" }];
  return posts.map((post) => ({ slug: post.slug }));
}

/* The canopy field from components/visual/GradientField, as CSS. */
const CANOPY = [
  // darken the lower half so the title reads at every width
  "linear-gradient(0deg, rgba(8,40,31,0.7) 0%, rgba(8,40,31,0.35) 40%, rgba(8,40,31,0) 70%)",
  "radial-gradient(90% 120% at 0% 100%, #0b3b2e 0%, rgba(11,59,46,0.85) 35%, rgba(11,59,46,0) 70%)",
  "radial-gradient(70% 90% at 100% 0%, #e9f7a0 0%, rgba(233,247,160,0.6) 30%, rgba(233,247,160,0) 65%)",
  "radial-gradient(60% 80% at 75% 70%, rgba(143,209,107,0.9) 0%, rgba(143,209,107,0) 70%)",
  "linear-gradient(135deg, #145c47 0%, #1e9a7a 55%, #6cbf5a 100%)",
].join(", ");

function svgUri(svg: string) {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const markSvg = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 340"><rect width="340" height="340" rx="36.58" fill="#ffffff"/><path d="${SEAL_OUTER}" fill="#0b3b2e"/><path d="${SEAL_MID}" fill="#ffffff"/><path d="${SEAL_INNER}" fill="#0b3b2e"/></svg>`,
);

const sealSvg = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 30 280 280"><path d="${SEAL_OUTER} ${SEAL_MID}" fill="#ffffff" fill-rule="evenodd"/><path d="${SEAL_INNER}" fill="#ffffff"/></svg>`,
);

/* Roughly 26 characters fit a line at 76px in a 900px column. Past about
   four lines at 56px the title would run off the card. */
function titleSize(title: string) {
  if (title.length <= 40) return 76;
  if (title.length <= 80) return 64;
  return 54;
}

function shorten(title: string, max = 140) {
  if (title.length <= max) return title;
  const cut = title.lastIndexOf(" ", max);
  return `${title.slice(0, cut > 0 ? cut : max)}…`;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchBlogPost(slug);
  if (!post) return new Response("Not found", { status: 404 });

  /* Bundled with the function by outputFileTracingIncludes in next.config.ts. */
  const [sans, mono] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/InstrumentSans-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/GeistMono-Regular.ttf")),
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
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#1e9a7a",
          backgroundImage: CANOPY,
          color: "#ffffff",
        }}
      >
        <img
          src={sealSvg}
          alt=""
          width={620}
          height={620}
          style={{ position: "absolute", right: -150, top: -40, opacity: 0.12 }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={markSvg} alt="" width={44} height={44} />
            <div style={{ fontFamily: "Instrument Sans", fontSize: 34, letterSpacing: "-0.03em" }}>
              Hypercerts
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Geist Mono",
              fontSize: 18,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "rgba(11,59,46,0.85)",
              padding: "10px 18px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.72)",
            }}
          >
            Blog
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Geist Mono",
              fontSize: 19,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.78)",
              marginBottom: 22,
            }}
          >
            {formatDate(post.pubDate)} / Hypercerts Foundation
          </div>
          <div
            style={{
              fontFamily: "Instrument Sans",
              fontSize: titleSize(title),
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              textWrap: "balance",
            }}
          >
            {title}
          </div>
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
