import type { Metadata } from "next";
import { faqJsonLd } from "@/components/audience/FAQ";
import { PlatformsClosing } from "@/components/audience/platforms/PlatformsClosing";
import { PlatformsCommons } from "@/components/audience/platforms/PlatformsCommons";
import { PlatformsDatabase } from "@/components/audience/platforms/PlatformsDatabase";
import { PlatformsFaq, platformsFaq } from "@/components/audience/platforms/PlatformsFaq";
import { PlatformsFirstMovers } from "@/components/audience/platforms/PlatformsFirstMovers";
import { PlatformsFoundation } from "@/components/audience/platforms/PlatformsFoundation";
import { PlatformsGet } from "@/components/audience/platforms/PlatformsGet";
import { PlatformsHero } from "@/components/audience/platforms/PlatformsHero";
import { PlatformsPath } from "@/components/audience/platforms/PlatformsPath";
import { serializeJsonLd } from "@/lib/jsonLd";
import { pageOpenGraph, sharedTwitter } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

const title = "For platforms and networks";
const description =
  "Keep your platform and join a larger ecosystem. Give members one profile across platforms, issue badges that travel under your name, and use sign-in and organization accounts without building them.";
const url = `${siteUrl}/platforms`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...pageOpenGraph("platforms"), title: `${title} | Hypercerts`, description, url },
  twitter: { ...sharedTwitter, title: `${title} | Hypercerts`, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: `${title} | Hypercerts`,
      description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      publisher: { "@id": `${siteUrl}/#organization` },
      audience: {
        "@type": "Audience",
        audienceType: "Funding platforms, directories, maps, support networks and re-granters",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    },
    { ...faqJsonLd(platformsFaq), "@id": `${url}#faq` },
  ],
};

export default function PlatformsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <PlatformsHero />
      <PlatformsGet />
      <PlatformsPath />
      <PlatformsDatabase />
      <PlatformsCommons />
      <PlatformsFirstMovers />
      <PlatformsFoundation />
      <PlatformsFaq />
      <PlatformsClosing />
    </>
  );
}
