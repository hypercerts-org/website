import type { Metadata } from "next";
import { SubscribeResult } from "@/components/blog/SubscribeResult";
import { Label } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Subscribe to the blog",
  description: "Follow the Hypercerts Foundation's blog on Bluesky or X, with RSS, or in any AT Protocol reader.",
  alternates: { canonical: "/blog/subscribe" },
  robots: { index: false },
};

export default function SubscribePage() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="subscribe-title">
      <div className="panel panel-pad">
        <Label index="00">Blog</Label>
        <div className="mt-14 md:mt-20">
          <SubscribeResult />
        </div>
      </div>
    </section>
  );
}
