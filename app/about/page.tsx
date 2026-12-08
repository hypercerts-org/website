import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutContact, AboutOpen } from "@/components/about/AboutOpen";
import { AboutOrigins } from "@/components/about/AboutOrigins";
import { AboutCollaborators, AboutTeam } from "@/components/about/AboutPeople";
import { AboutWork } from "@/components/about/AboutWork";
import { collaborators, team } from "@/components/about/data";
import { serializeJsonLd } from "@/lib/jsonLd";
import { pageOpenGraph } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

const title = "About the Hypercerts Foundation";
const description =
  "The Hypercerts Foundation is an independent, grant-funded nonprofit. We build and run open infrastructure for funding valuable work, coordinate shared record formats with partners, and help teams put it to use.";
const url = `${siteUrl}/about`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    ...pageOpenGraph("about"),
    title: `${title} | Hypercerts`,
    description,
    url,
  },
};

const sameAs = (p: { github?: string; bluesky?: string; linkedin?: string }) =>
  [p.github, p.bluesky, p.linkedin].filter(Boolean) as string[];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${url}#webpage`,
  url,
  name: title,
  description,
  isPartOf: { "@id": `${siteUrl}/#website` },
  mainEntity: {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Hypercerts Foundation",
    url: siteUrl,
    description:
      "An independent, grant-funded nonprofit building open infrastructure for funding valuable work.",
    member: team.map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      image: `${siteUrl}${m.photo}`,
      sameAs: sameAs(m),
    })),
  },
  mentions: collaborators.map((c) => ({
    "@type": "Organization",
    name: c.name,
    url: c.href,
    description: c.description,
    member: c.people.map((p) => ({ "@type": "Person", name: p.name, sameAs: sameAs(p) })),
  })),
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <AboutHero />
      <AboutWork />
      <AboutOrigins />
      <AboutTeam />
      <AboutCollaborators />
      <AboutOpen />
      <AboutContact />
    </>
  );
}
