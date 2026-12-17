import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist_Mono, Instrument_Sans } from "next/font/google";
import { RevealRoot } from "@/components/motion/RevealRoot";
import { Footer } from "@/components/site/Footer";
import { Header, HeaderBar } from "@/components/site/Header";
import { serializeJsonLd } from "@/lib/jsonLd";
import { sharedOpenGraph, sharedTwitter } from "@/lib/metadata";
import { links, siteUrl } from "@/lib/site";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Hypercerts links each project to the people who review it, vouch for it and back it, so trust builds up instead of starting over with every funder.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hypercerts | Open infrastructure for funding valuable work",
    template: "%s | Hypercerts",
  },
  description,
  keywords: [
    "hypercerts",
    "impact funding",
    "public goods",
    "funding records",
    "open infrastructure",
    "AT Protocol",
    "Certified",
  ],
  authors: [{ name: "Hypercerts Foundation" }],
  openGraph: {
    ...sharedOpenGraph,
    title: "Hypercerts | Open infrastructure for funding valuable work",
    description,
    url: siteUrl,
  },
  twitter: sharedTwitter,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/brand/favicon/favicon-light.svg", type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
      { url: "/brand/favicon/favicon-dark.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/brand/favicon/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#f1f0eb",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Hypercerts Foundation",
      url: siteUrl,
      // The Hypercerts mark: square, and at least 112px, as Google asks.
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/mark/mark.png`,
        width: 681,
        height: 681,
      },
      description:
        "An independent nonprofit stewarding the Hypercerts protocol, maintaining open infrastructure, and helping organizations participate.",
      email: links.email,
      // Profiles only: no invite links. X under its current domain.
      sameAs: [links.bluesky, links.linkedin, links.github, "https://x.com/hypercerts"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Hypercerts",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

const plausibleInitScript =
  'window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init({endpoint:"/m/e"});';

const analyticsEnabled =
  process.env.VERCEL_ENV === "production" || Boolean(process.env.PLAUSIBLE_SCRIPT_URL?.trim());

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${geistMono.variable} no-js`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          // reveal animations only run when JS can finish them
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.remove('no-js')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgJsonLd) }}
        />
        {analyticsEnabled && (
          <>
            <script async src="/m/s.js" />
            <script dangerouslySetInnerHTML={{ __html: plausibleInitScript }} />
          </>
        )}
      </head>
      <body className="min-h-svh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Suspense fallback={<HeaderBar pathname="" />}>
          <Header />
        </Suspense>
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <RevealRoot />
        </Suspense>
      </body>
    </html>
  );
}
