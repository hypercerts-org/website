"use client";

import { useEffect } from "react";
import { NoticePanel } from "@/components/notice/NoticePanel";
import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error.message);
  }, [error]);

  return (
    <NoticePanel
      label="Error"
      title="Something went wrong"
      preset="ember"
      still
      actions={
        <>
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-[0.98rem] text-white transition-colors hover:bg-[#2a2a27]"
          >
            Try again
          </button>
          <Button href="/" variant="soft">
            Go home
          </Button>
        </>
      }
    >
      <p className="t-lead text-ink-2">An unexpected error occurred. Please try again.</p>
      {process.env.NODE_ENV === "development" && error.message ? (
        <p className="t-mono mt-5 rounded-[12px] bg-[#fbeee9] px-4 py-3 text-[#a3331a]">{error.message}</p>
      ) : null}
    </NoticePanel>
  );
}
