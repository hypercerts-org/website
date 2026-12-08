import type { Metadata } from "next";
import { Connect } from "@/components/protocol/Connect";
import { DataModel } from "@/components/protocol/DataModel";
import { Principles } from "@/components/protocol/Principles";
import { ProtocolClosing } from "@/components/protocol/ProtocolClosing";
import { ProtocolHero } from "@/components/protocol/ProtocolHero";
import { Resources } from "@/components/protocol/Resources";
import { Status } from "@/components/protocol/Status";
import { TwoLayers } from "@/components/protocol/TwoLayers";
import { serializeJsonLd } from "@/lib/jsonLd";
import { pageOpenGraph, sharedTwitter } from "@/lib/metadata";
import { links, siteUrl } from "@/lib/site";

const url = `${siteUrl}/protocol`;
const title = "Protocol";
const description =
  "Build on records that outlast any single app. Hypercerts is an open protocol for funding data on AT Protocol, and Certified provides the accounts, groups and hosting that help run it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...pageOpenGraph("protocol"), title: `${title} | Hypercerts`, description, url },
  twitter: { ...sharedTwitter, title: `${title} | Hypercerts`, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "@id": `${url}#article`,
  url,
  headline: "Build on records that outlast any single app",
  description,
  inLanguage: "en",
  proficiencyLevel: "Beginner",
  isPartOf: { "@id": `${siteUrl}/#website` },
  publisher: { "@id": `${siteUrl}/#organization` },
  about: [
    {
      "@type": "DefinedTerm",
      name: "Hypercerts",
      description:
        "An open protocol: shared lexicons and usage guidance for activities, evidence, measurements, evaluations and funding receipts, on AT Protocol.",
      url: links.docs,
    },
    {
      "@type": "DefinedTerm",
      name: "Certified",
      description:
        "Accounts and services that help run the Hypercerts protocol: email sign-in, group accounts for organizations, and hosting.",
      url: links.certified,
    },
  ],
  mentions: [
    { "@type": "SoftwareSourceCode", name: "@hypercerts-org/lexicon", codeRepository: links.lexicon, programmingLanguage: "TypeScript" },
  ],
};

export default function ProtocolPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <ProtocolHero />
      <TwoLayers />
      <DataModel />
      <Connect />
      <Principles />
      <Status />
      <Resources />
      <ProtocolClosing />
    </>
  );
}
