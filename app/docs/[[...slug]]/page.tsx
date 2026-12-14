import type { Metadata } from "next";
import { NoticePanel } from "@/components/notice/NoticePanel";
import { Button } from "@/components/ui/Button";
import { links } from "@/lib/site";

/*
  Catch-all for old hypercerts.org/docs/... URLs (search engines still have
  /docs/guide/start and friends). The bare /docs redirects in next.config.ts;
  deeper paths land here. The new docs were reorganized, so old paths rarely
  exist there: we show the old path and send people to the docs home and the
  Guide instead of a likely 404. Static files in public/docs (the introduction
  deck) are served first.

  noindex, because every URL here renders the same notice; follow, so the
  link onward still counts.
*/

export const metadata: Metadata = {
  title: "The docs have moved",
  description:
    "The hypercerts.org documentation has moved to docs.hypercerts.org. Follow the link to continue reading.",
  robots: { index: false, follow: true },
};

/* A rare legacy route, so it may block on its URL: the root layout reads
   the pathname, and this path is only known at request time. */
export const instant = false;

export default async function DocsMovedPage({ params }: PageProps<"/docs/[[...slug]]">) {
  const { slug } = await params;
  return (
    <NoticePanel
      label="Documentation"
      title="The docs have moved"
      preset="dusk"
      actions={
        <>
          <Button href={links.docs} external size="lg">
            Open the new docs
          </Button>
          <Button href={links.guide} variant="soft" size="lg" external>
            Read the Guide
          </Button>
        </>
      }
    >
      <p className="t-lead text-ink-2">
        Hypercerts documentation now lives at{" "}
        <a
          href={links.docs}
          className="text-ink underline decoration-ink/25 underline-offset-[5px] hover:decoration-ink"
        >
          docs.hypercerts.org
        </a>
        .
      </p>
      {slug?.length ? (
        <p className="t-body mt-5 text-ink-2">
          You followed a link to{" "}
          <code className="t-mono break-all rounded-md bg-tone px-1.5 py-0.5 text-[0.86em] text-ink">
            /docs/{slug.join("/")}
          </code>
          . The docs were reorganized in the move, so that page may have a new address. Start from
          the docs home or the Guide.
        </p>
      ) : null}
    </NoticePanel>
  );
}
