import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { revalidateTag } from "next/cache";
import { notFound } from "next/navigation";
import { after, connection } from "next/server";
import { Suspense } from "react";
import { FollowStrip } from "@/components/blog/FollowSubscribe";
import { PostCover } from "@/components/blog/PostCover";
import { formatDate } from "@/components/home/Latest";
import { ArrowRight } from "@/components/ui/Button";
import { fetchBlogPost, fetchBlogPosts, fetchNewBlogPost, newestFirst } from "@/lib/blog";
import { serializeJsonLd } from "@/lib/jsonLd";
import { blogFeed, openGraphBase, sharedTwitter } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

export async function generateStaticParams() {
  const posts = await fetchBlogPosts();
  /* With Cache Components the list may not be empty. If the PDS was down
     during the build, prerender nothing real and let posts render on
     their first request (the placeholder itself is a 404). */
  if (!posts.length) return [{ slug: "__placeholder__" }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogPost(slug);
  if (!post) notFound();
  const url = `${siteUrl}/blog/${slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url, types: blogFeed },
    /* openGraphBase only: the card comes from opengraph-image.tsx, and Next
       copies it to twitter:image. */
    openGraph: {
      ...openGraphBase,
      title: `${post.title} | Hypercerts Blog`,
      description: post.description,
      url,
      type: "article",
      publishedTime: new Date(post.pubDate).toISOString(),
      authors: ["Hypercerts Foundation"],
    },
    twitter: {
      ...sharedTwitter,
      title: post.title,
      description: post.description,
    },
  };
}

/* A post page blocks on its own URL rather than sharing one prefetched
   shell across posts. That keeps a real 404 status for unknown slugs, and
   posts are prerendered and cached, so the wait is short. */
export const instant = false;

/* Marks the cached post list stale, so /blog, the feed and the sitemap
   list a post the page had to read from its record. Rendered for such a
   post only. revalidateTag may only run once a response is done, and
   after() breaks the background render that caches the page, so
   connection() keeps this out of that render: it runs at request time. */
async function RefreshPostList() {
  await connection();
  after(() => revalidateTag("blog", "max"));
  return null;
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  let posts = await fetchBlogPosts();
  let post = posts.find((p) => p.slug === slug);
  /* A post published after the list was cached is read from its record. */
  const isNew = !post;
  if (!post) {
    post = (await fetchNewBlogPost(slug)) ?? notFound();
    posts = [post, ...posts].sort(newestFirst);
  }
  const index = posts.indexOf(post);

  const isoDate = new Date(post.pubDate).toISOString();
  const url = `${siteUrl}/blog/${slug}`;

  /* Two more posts to keep reading: the nearest ones in time, newest first. */
  const more = posts
    .map((p, i) => ({ p, i, d: Math.abs(i - index) }))
    .filter((x) => x.d > 0)
    .sort((a, b) => a.d - b.d)
    .slice(0, 2)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.p);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      datePublished: isoDate,
      image: {
        "@type": "ImageObject",
        url: `${url}/opengraph-image`,
        width: 1200,
        height: 630,
      },
      author: {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Hypercerts Foundation",
        url: siteUrl,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Hypercerts Foundation",
        logo: { "@type": "ImageObject", url: `${siteUrl}/img/hypercerts_logo_horizontal.svg` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
        { "@type": "ListItem", position: 3, name: post.title },
      ],
    },
  ];

  return (
    <>
      {/* standard.site: names the post's record, so readers on AT Protocol
          can verify this page. React moves the tag into <head>. */}
      <link rel="site.standard.document" href={post.uri} />
      {isNew && (
        <Suspense fallback={null}>
          <RefreshPostList />
        </Suspense>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <article className="frame mt-[var(--gutter)]" aria-labelledby="post-title">
        <div className="panel px-[var(--pad)] pb-[calc(var(--pad)*1.5)] pt-[var(--pad)]">
          <nav aria-label="Breadcrumb" className="rise">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-[0.95rem] text-ink-2 transition-colors hover:text-ink"
            >
              <ArrowRight className="size-3.5 rotate-180 transition-transform group-hover:-translate-x-0.5" />
              All posts
            </Link>
          </nav>

          <header className="mx-auto mt-14 max-w-[720px] md:mt-20">
            <p className="t-label rise flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-3">
              <time dateTime={isoDate}>{formatDate(post.pubDate)}</time>
              <span aria-hidden>/</span>
              <span>Hypercerts Foundation</span>
            </p>
            <h1
              id="post-title"
              className="rise mt-6 text-[clamp(2rem,3.7vw,3.25rem)] leading-[1.05] tracking-[-0.032em] font-[420] text-balance"
              style={{ ["--d" as string]: "60ms" }}
            >
              {post.title}
            </h1>
            {post.description ? (
              <p
                className="t-lead rise mt-7 text-ink-2"
                style={{ ["--d" as string]: "120ms" }}
              >
                {post.description}
              </p>
            ) : null}
          </header>

          {post.image ? (
            <div
              className="rise relative mx-auto mt-12 aspect-[16/8] max-w-[1080px] overflow-hidden rounded-[18px] bg-tone md:mt-16"
              style={{ ["--d" as string]: "180ms" }}
            >
              <Image
                src={post.image}
                alt=""
                fill
                priority
                sizes="(max-width: 1120px) 100vw, 1080px"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="mx-auto mt-12 max-w-[720px] border-t border-line md:mt-16" />
          )}

          <div
            className="prose-hc mx-auto mt-12 max-w-[720px] md:mt-16 [&_iframe]:aspect-video [&_iframe]:h-auto [&_iframe]:w-full [&_iframe]:rounded-[14px] [&_iframe]:bg-tone [&_iframe]:my-[2em]"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <footer className="mx-auto mt-16 flex max-w-[720px] flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-[0.98rem] text-ink transition-colors"
            >
              <ArrowRight className="size-3.5 rotate-180 transition-transform group-hover:-translate-x-0.5" />
              All posts
            </Link>
            <a
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="t-mono text-[0.78rem] text-ink-3 transition-colors hover:text-ink"
            >
              Also on Leaflet <span aria-hidden>↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </footer>
        </div>
      </article>

      {more.length > 0 && (
        <section className="frame mt-[var(--gutter)]" aria-labelledby="more-title">
          {/* Not clipped: the Atmosphere box of FollowStrip opens over the page. */}
          <div className="panel panel-pad overflow-visible!">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="more-title" className="t-title reveal">
                Keep reading
              </h2>
              <FollowStrip />
            </div>
            <ul className="mt-10 grid gap-2 md:grid-cols-2" data-stagger>
              {more.map((p) => (
                <li key={p.slug} className="reveal">
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group grid h-full gap-0 overflow-hidden rounded-[18px] bg-[#f5f4f0] transition-colors duration-300 hover:bg-tone sm:grid-cols-5"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden sm:col-span-2 sm:aspect-auto sm:min-h-[200px]">
                      <PostCover
                        post={p}
                        sizes="(max-width: 640px) 100vw, 260px"
                        className="transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-col gap-4 p-6 sm:col-span-3 md:p-7">
                      <time dateTime={p.pubDate} className="t-mono text-[0.74rem] text-ink-3">
                        {formatDate(p.pubDate)}
                      </time>
                      <h3 className="text-[1.25rem] leading-[1.2] tracking-[-0.02em] text-balance decoration-1 underline-offset-4 group-hover:underline">
                        {p.title}
                      </h3>
                      <span className="mt-auto inline-flex items-center gap-1.5 text-[0.92rem] text-ink">
                        Read
                        <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
