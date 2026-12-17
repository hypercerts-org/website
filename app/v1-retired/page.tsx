import type { Metadata } from "next";
import { NoticePanel } from "@/components/notice/NoticePanel";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { sharedOpenGraph } from "@/lib/metadata";

/*
  Where the retired v1 app sends its visitors. app.hypercerts.org and
  testnet.hypercerts.org redirect here (a Cloudflare redirect rule), as does
  hypercert-app.vercel.app by way of app.hypercerts.org. Every old deep link
  lands on this one page, so it explains what happened, including what v2
  is: search engines and AI answers still describe v1. In the sitemap.
*/

const title = "Hypercerts has reached v2";
const description =
  "Hypercerts has reached v2, and the Hypercerts v1 app has been retired. Hypercerts created in v1 still exist on-chain, and the GraphQL indexer behind the app is retiring too.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/v1-retired" },
  openGraph: {
    ...sharedOpenGraph,
    title: `${title} | Hypercerts`,
    description,
    url: "/v1-retired",
  },
};

export default function V1RetiredPage() {
  return (
    <NoticePanel
      label="Announcement"
      title={title}
      preset="canopy"
      actions={
        <Button href="/" arrow size="lg">
          Explore Hypercerts v2
        </Button>
      }
    >
      <p className="t-lead text-ink-2">With v2 here, the Hypercerts v1 app has been retired.</p>
      <ul className="mt-8 space-y-5 border-t border-line pt-8">
        <li className="t-body text-ink-2">
          <strong className="font-[500] text-ink">What changed in v2:</strong> In v1, a hypercert was
          an ERC-1155 token on a blockchain. Since September 2025, hypercerts are records on AT
          Protocol, the open protocol behind Bluesky. No blockchain or tokens are needed.
        </li>
        <li className="t-body text-ink-2">
          <strong className="font-[500] text-ink">Your v1 hypercerts still exist:</strong> Hypercerts
          created in v1 are tokens on the blockchain networks where they were minted. Retiring the app
          doesn&apos;t remove them: they stay in the wallets that hold them.
        </li>
        <li className="t-body text-ink-2">
          <strong className="font-[500] text-ink">The indexer is retiring too:</strong> The GraphQL
          indexer behind the app will be retired as well. If you need access to its data,{" "}
          <Link
            href="/contact"
            className="text-ink underline decoration-ink/25 underline-offset-[5px] hover:decoration-ink"
          >
            contact us
          </Link>.
        </li>
      </ul>
    </NoticePanel>
  );
}
