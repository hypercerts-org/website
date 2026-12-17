import type { MetadataRoute } from "next";
import { fetchBlogPosts } from "@/lib/blog";
import { currentVersion, documents } from "@/lib/documents";
import { siteUrl } from "@/lib/site";

type Entry = MetadataRoute.Sitemap[number];

/* Static pages have no reliable change date, and a lastModified that is
   always "now" teaches search engines to ignore the field. */
const pages: Entry[] = [
  { url: siteUrl, changeFrequency: "weekly", priority: 1 },
  { url: `${siteUrl}/vision`, changeFrequency: "monthly", priority: 0.9 },
  { url: `${siteUrl}/protocol`, changeFrequency: "monthly", priority: 0.9 },
  { url: `${siteUrl}/funders`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/platforms`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.6 },
  { url: `${siteUrl}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/imprint`, changeFrequency: "yearly", priority: 0.2 },
  // Where the old v1 hosts send visitors; it says what v1 was and what v2 is.
  { url: `${siteUrl}/v1-retired`, changeFrequency: "yearly", priority: 0.3 },
  // Early documents, kept as they were published.
  { url: `${siteUrl}/history`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${siteUrl}/history/introducing-the-hypercerts-foundation`, changeFrequency: "yearly", priority: 0.2 },
  // The two-pager and the technical one-pager: their version key is the
  // date the PDF was last updated.
  ...documents.map(
    (doc): Entry => ({
      url: `${siteUrl}/${doc.slug}`,
      lastModified: currentVersion(doc).key.slice(0, 10),
      changeFrequency: "monthly",
      priority: 0.5,
    }),
  ),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  /* No try/catch: at runtime a failed fetch throws, so the last good
     sitemap is kept (see lib/blog.ts). */
  const posts = await fetchBlogPosts();

  const blog: Entry = {
    url: `${siteUrl}/blog`,
    ...(posts[0] && { lastModified: new Date(posts[0].pubDate) }),
    changeFrequency: "daily",
    priority: 0.8,
  };

  const postEntries: Entry[] = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.pubDate),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages.slice(0, 6), blog, ...pages.slice(6), ...postEntries];
}
