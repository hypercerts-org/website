import type { Metadata } from "next";
import { NoticePanel } from "@/components/notice/NoticePanel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <NoticePanel
      index="404"
      label="Page not found"
      title="This page could not be found"
      preset="dusk"
      actions={
        <>
          <Button href="/" arrow>
            Go home
          </Button>
          <Button href="/blog" variant="soft">
            Read the blog
          </Button>
        </>
      }
    >
      <p className="t-lead text-ink-2">
        The link may be old, or the page may have moved. Everything on hypercerts.org starts from the
        home page.
      </p>
    </NoticePanel>
  );
}
