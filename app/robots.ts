import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/* Everyone may crawl everything, AI crawlers included: we want the
   protocol to be understood wherever people ask about it. */
const aiCrawlers = [
  "GPTBot",
  "Claude-Web",
  "ClaudeBot",
  "PerplexityBot",
  "Applebot-Extended",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
