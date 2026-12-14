import Link from "next/link";
import { fetchBlogPosts } from "@/lib/blog";
import { ArrowRight } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export async function Latest() {
  let posts: Awaited<ReturnType<typeof fetchBlogPosts>> = [];
  try {
    posts = (await fetchBlogPosts()).slice(0, 3);
  } catch {
    posts = [];
  }
  if (!posts.length) return null;

  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="latest-title">
      <div className="panel panel-pad">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label index="08" className="reveal">
              From the blog
            </Label>
            <h2 id="latest-title" className="t-title reveal mt-8">
              Latest from the Foundation
            </h2>
          </div>
          <Link
            href="/blog"
            className="reveal group inline-flex items-center gap-2 text-[1rem] text-ink-2 transition-colors hover:text-ink"
          >
            All posts
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-2 md:grid-cols-3" data-stagger>
          {posts.map((p) => (
            <li key={p.slug} className="reveal">
              <Link
                href={`/blog/${p.slug}`}
                className="group flex h-full flex-col gap-5 rounded-[18px] bg-[#f5f4f0] p-6 transition-colors duration-300 hover:bg-tone md:min-h-[300px] md:p-7"
              >
                <time dateTime={p.pubDate} className="t-mono text-[0.74rem] text-ink-3">
                  {formatDate(p.pubDate)}
                </time>
                <h3 className="text-[1.3rem] leading-[1.2] tracking-[-0.02em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {p.title}
                </h3>
                <p className="line-clamp-3 text-[0.95rem] leading-relaxed text-ink-2">{p.description}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-[0.92rem] text-ink">
                  Read
                  <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
