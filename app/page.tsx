import type { Metadata } from "next";
import { Closing } from "@/components/home/Closing";
import { Commons } from "@/components/home/Commons";
import { Direction } from "@/components/home/Direction";
import { Hero } from "@/components/home/Hero";
import { Latest } from "@/components/home/Latest";
import { Layers } from "@/components/home/Layers";
import { Problem } from "@/components/home/Problem";
import { Proof } from "@/components/home/Proof";
import { Records } from "@/components/home/Records";
import { Router } from "@/components/home/Router";
import { WhyNow } from "@/components/home/WhyNow";
import { serializeJsonLd } from "@/lib/jsonLd";
import { blogFeed } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl, types: blogFeed },
};

const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteUrl}/#webpage`,
  url: siteUrl,
  name: "Hypercerts | Open infrastructure for funding valuable work",
  description:
    "Hypercerts links each project to the people who review it, vouch for it and back it, so trust builds up instead of starting over with every funder.",
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: {
    "@type": "DefinedTerm",
    name: "Hypercerts Protocol",
    description:
      "Shared record formats and usage guidance for activities, evidence, measurements, evaluations and funding receipts, built on AT Protocol. Certified provides the accounts and infrastructure that help run it.",
    url: "https://docs.hypercerts.org",
  },
  publisher: { "@id": `${siteUrl}/#organization` },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pageJsonLd) }} />
      <Hero />
      <Router />
      <Problem />
      <WhyNow />
      <Records />
      <Proof />
      <Layers />
      <Commons />
      <Direction />
      <Latest />
      <Closing />
    </>
  );
}
