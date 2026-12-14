import type { Metadata } from "next";
import { faqJsonLd } from "@/components/audience/FAQ";
import { FundersChanges } from "@/components/audience/funders/FundersChanges";
import { FundersClosing } from "@/components/audience/funders/FundersClosing";
import { FundersFaq, fundersFaq } from "@/components/audience/funders/FundersFaq";
import { FundersHero } from "@/components/audience/funders/FundersHero";
import { FundersNext } from "@/components/audience/funders/FundersNext";
import { FundersProblem } from "@/components/audience/funders/FundersProblem";
import { FundersProof } from "@/components/audience/funders/FundersProof";
import { FundersSteps } from "@/components/audience/funders/FundersSteps";
import { serializeJsonLd } from "@/lib/jsonLd";
import { pageOpenGraph, sharedTwitter } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

const title = "For funders";
const description =
  "See who reviewed, vouched for and funded a project before you decide. Choose whose signals you trust, and record your grants so your diligence counts for the next funder.";
const url = `${siteUrl}/funders`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...pageOpenGraph("funders"), title: `${title} | Hypercerts`, description, url },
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
        audienceType: "Foundations, re-granters, donor collectives and impact investors",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    },
    { ...faqJsonLd(fundersFaq), "@id": `${url}#faq` },
  ],
};

export default function FundersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <FundersHero />
      <FundersProblem />
      <FundersChanges />
      <FundersSteps />
      <FundersProof />
      <FundersFaq />
      <FundersNext />
      <FundersClosing />
    </>
  );
}
