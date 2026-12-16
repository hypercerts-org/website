import type { Metadata } from "next";
import Link from "next/link";
import { FollowSubscribe } from "@/components/blog/FollowSubscribe";
import { PostCover } from "@/components/blog/PostCover";
import { formatDate } from "@/components/home/Latest";
import { ArrowRight } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { fetchBlogPosts, type BlogPost } from "@/lib/blog";
import { blogId, blogPostingId, organizationRef, serializeJsonLd } from "@/lib/jsonLd";
import { blogDescription, blogFeed, blogTitle, pageOpenGraph } from "@/lib/metadata";
import { links, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: blogDescription,
  alternates: { canonical: "/blog", types: blogFeed },
  openGraph: {
    ...pageOpenGraph("blog"),
    title: "Blog | Hypercerts",
    description: blogDescription,
    url: "/blog",
  },
};

/* Earlier posts, grouped by the year they were published. */
function byYear(posts: BlogPost[]) {
  const groups = new Map<string, BlogPost[]>();
  for (const p of posts) {
    const y = String(new Date(p.pubDate).getUTCFullYear());
    groups.set(y, [...(groups.get(y) ?? []), p]);
  }
  return [...groups.entries()];
}

export default async function BlogPage() {
  const posts = await fetchBlogPosts();
  const [latest, ...earlier] = posts;

  /* The blog and its posts. A post's @id is the one its own page uses. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": blogId,
    name: blogTitle,
    description: blogDescription,
    url: `${siteUrl}/blog`,
    publisher: organizationRef,
    blogPost: posts.map((p) => {
      const url = `${siteUrl}/blog/${p.slug}`;
      return {
        "@type": "BlogPosting",
        "@id": blogPostingId(url),
        headline: p.title,
        url,
        datePublished: new Date(p.pubDate).toISOString(),
      };
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <p className="sr-only">
        The Hypercerts blog publishes updates on protocol development, ecosystem highlights, and
        perspectives on funding valuable work from the Hypercerts Foundation.
      </p>

      {/* Masthead */}
      <section className="frame mt-[var(--gutter)]" aria-labelledby="blog-title">
        <div className="panel panel-pad">
          <Label index="00" className="rise">
            Blog
          </Label>
          <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:items-end">
            <h1 id="blog-title" className="t-display rise lg:col-span-8">
              Updates from the Hypercerts Foundation
            </h1>
            <div className="rise lg:col-span-4" style={{ ["--d" as string]: "100ms" }}>
              <p className="t-lead text-ink-2">
                Protocol development, the infrastructure around it, and the people already funding
                work with it.
              </p>
              <FollowSubscribe label="Follow and subscribe" className="mt-8" />
            </div>
          </div>
        </div>
      </section>

      {!latest ? (
        <section className="frame mt-[var(--gutter)]">
          <div className="panel panel-pad">
            <p className="t-statement max-w-[34ch]">
              No posts to show right now.{" "}
              <span className="tone-2">
                Read them on{" "}
                <a
                  href={links.leaflet}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-ink/25 underline-offset-[5px] hover:decoration-ink"
                >
                  hypercerts.leaflet.pub
                </a>{" "}
                instead.
              </span>
            </p>
          </div>
        </section>
      ) : (
        <>
          {/* The latest post, as a feature */}
          <section className="frame mt-[var(--gutter)]" aria-label="Latest post">
            <Link
              href={`/blog/${latest.slug}`}
              className="panel group grid gap-[var(--gutter)] bg-panel lg:grid-cols-12"
            >
              <div className="panel-pad flex flex-col lg:col-span-6 lg:min-h-[520px]">
                <p className="t-label reveal flex items-center gap-2 text-ink-2">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                  Latest
                  <span className="text-ink-3" aria-hidden>
                    /
                  </span>
                  <time dateTime={latest.pubDate} className="text-ink-3">
                    {formatDate(latest.pubDate)}
                  </time>
                </p>
                <div className="mt-8 lg:mt-auto">
                  <h2 className="t-title reveal max-w-[20ch] decoration-1 underline-offset-[6px] group-hover:underline">
                    {latest.title}
                  </h2>
                  <p className="t-lead reveal mt-6 line-clamp-4 max-w-[52ch] text-ink-2">
                    {latest.description}
                  </p>
                  <span className="reveal mt-8 inline-flex items-center gap-2 text-[1rem] text-ink">
                    Read the post
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
              <div className="relative order-first m-[var(--gutter)] mb-0 aspect-[3/2] overflow-hidden rounded-[16px] bg-tone lg:order-none lg:mb-[calc(var(--gutter)*1.5)] lg:col-span-6 lg:m-[calc(var(--gutter)*1.5)] lg:ml-0 lg:aspect-auto">
                <PostCover
                  post={latest}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.02]"
                />
              </div>
            </Link>
          </section>

          {/* Everything before it, as an index */}
          {earlier.length > 0 && (
            <section className="frame mt-[var(--gutter)]" aria-labelledby="earlier-title">
              <div className="panel panel-pad">
                <h2 id="earlier-title" className="t-label reveal text-ink-2">
                  Earlier posts
                </h2>
                <div className="mt-10 md:mt-14">
                  {byYear(earlier).map(([year, list]) => (
                    <div key={year} className="mb-8 last:mb-0">
                      <p className="t-num reveal border-b border-line pb-4 text-[1.05rem] tracking-[-0.01em] text-ink-3">
                        {year}
                      </p>
                      <ul data-stagger>
                        {list.map((p) => (
                          <li key={p.slug} className="reveal border-b border-line last:border-b-0">
                            <Link
                              href={`/blog/${p.slug}`}
                              className="group grid gap-3 py-7 md:grid-cols-12 md:gap-8 md:py-8"
                            >
                              <time
                                dateTime={p.pubDate}
                                className="t-mono pt-1.5 text-[0.78rem] text-ink-3 md:col-span-2"
                              >
                                {formatDate(p.pubDate)}
                              </time>
                              <div className="md:col-span-9">
                                <h3 className="max-w-[40ch] text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.18] tracking-[-0.022em] text-balance decoration-1 underline-offset-[5px] group-hover:underline">
                                  {p.title}
                                </h3>
                                <p className="mt-3 line-clamp-2 max-w-[72ch] text-[0.98rem] leading-relaxed text-ink-2">
                                  {p.description}
                                </p>
                              </div>
                              <span className="hidden justify-end pt-2 md:col-span-1 md:flex" aria-hidden>
                                <span className="grid size-9 place-items-center rounded-full bg-tone transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
                                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* Subscribe */}
      <section className="frame mt-[var(--gutter)]" aria-label="Subscribe">
        <div className="panel flex flex-col gap-6 bg-tone px-[var(--pad)] py-10 md:flex-row md:items-start md:justify-between">
          <p className="t-statement max-w-[36ch]">
            Follow new posts wherever you read.{" "}
            <span className="tone-2">On Bluesky or X, with RSS, or in any AT Protocol reader.</span>
          </p>
          <FollowSubscribe surface="tone" className="w-full md:w-[26rem] md:shrink-0" />
        </div>
      </section>
    </>
  );
}
