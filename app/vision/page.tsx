import type { Metadata } from "next";
import { Essay } from "@/components/vision/Essay";
import { VisionAside } from "@/components/vision/VisionAside";
import { VisionClosing } from "@/components/vision/VisionClosing";
import { serializeJsonLd } from "@/lib/jsonLd";
import { pageOpenGraph } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

const title = "Vision";
const description =
  "Where the Hypercerts Foundation is going: trust that travels between funders, platforms and networks, records that belong to whoever made them, and a plan that starts with funding and reaches every decision about valuable work.";
const url = `${siteUrl}/vision`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    ...pageOpenGraph("vision"),
    title: `${title} | Hypercerts`,
    description,
    url,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${url}#article`,
  url,
  mainEntityOfPage: url,
  headline: "What we choose to fund shapes the future we create",
  description,
  inLanguage: "en",
  author: { "@id": `${siteUrl}/#organization` },
  publisher: { "@id": `${siteUrl}/#organization` },
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: [
    { "@type": "Thing", name: "Hypercerts Protocol" },
    { "@type": "Thing", name: "Funding valuable work" },
    { "@type": "Thing", name: "People and planet economy" },
  ],
};

export default function VisionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <div className="frame mt-[var(--gutter)]">
        <div className="grid items-start gap-[var(--gutter)] lg:grid-cols-12">
          <article id="vision-essay" className="panel panel-pad pb-[calc(var(--pad)*1.5)] lg:col-span-7">
            <Essay />
          </article>
          <VisionAside className="order-first lg:order-none lg:col-span-5" />
        </div>
      </div>
      <VisionClosing />
    </>
  );
}
