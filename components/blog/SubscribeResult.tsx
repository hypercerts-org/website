"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Button } from "@/components/ui/Button";
import type { SubscribeOutcome } from "@/lib/atproto-subscribe";
import { FollowSubscribe, ReaderAddress } from "./FollowSubscribe";

type View = { status: "loading" | "working" } | { status: "form" } | SubscribeOutcome;

/* /blog/subscribe: where the account server sends a reader back after they
   sign in. Opened on its own, it shows the ways to follow the blog. */
export function SubscribeResult() {
  const [view, setView] = useState<View>({ status: "loading" });

  useEffect(() => {
    let live = true;
    const update = (next: View) => {
      // The detail of a failure goes to the console, never onto the page: it
      // can carry text from the link (an unknown OAuth `state`) or from a
      // server, and the page must only show what the site itself wrote.
      if (next.status === "failed" && next.message) console.error("Subscribe failed:", next.message);
      if (live) setView(next);
    };
    const returning = /[#&]state=/.test(location.hash);
    const task: Promise<View> = returning
      ? import("@/lib/atproto-subscribe").then(async ({ finishSubscribe }) => {
          update({ status: "working" });
          return (await finishSubscribe()) ?? { status: "form" };
        })
      : Promise.resolve({ status: "form" });
    task.then(update, (err) => update({ status: "failed", back: "/blog", message: String(err) }));
    return () => {
      live = false;
    };
  }, []);

  if (view.status === "loading") return <div className="min-h-[40vh]" aria-busy />;

  const back =
    "back" in view ? (
      <Button href={view.back} variant="soft" className="mt-8">
        <span className="inline-flex items-center gap-2">
          <ArrowRight className="size-3.5 rotate-180" />
          {view.back.startsWith("/blog/") ? "Back to the post" : "Back to the blog"}
        </span>
      </Button>
    ) : null;

  const copy: Record<View["status"], { title: string; text?: string }> = {
    loading: { title: "" },
    form: {
      title: "Follow the blog",
      text: "On Bluesky or X, with RSS, or in any AT Protocol reader.",
    },
    working: { title: "Subscribing…", text: "Saving the subscription in your account." },
    subscribed: {
      title: "You're subscribed",
      text: "New posts will show up in your AT Protocol reader, such as Leaflet, Skyreader or Pckt. The site has signed you out again and keeps no access to your account.",
    },
    already: {
      title: "You're already subscribed",
      text: "Your account already follows the blog, so nothing changed. The site has signed you out again.",
    },
    cancelled: {
      title: "Not subscribed",
      text: "The sign-in was cancelled, so nothing was saved. You can try again below.",
    },
    failed: {
      title: "Something went wrong",
      text: "The subscription wasn't saved. You can try again below.",
    },
  };
  const { title, text } = copy[view.status];
  const retry = view.status === "form" || view.status === "cancelled" || view.status === "failed";

  return (
    <div className="grid gap-10 lg:grid-cols-12" aria-live="polite">
      <div className="lg:col-span-6">
        <h1 id="subscribe-title" className="t-title">
          {title}
        </h1>
        {text && <p className="t-lead mt-6 max-w-[44ch] text-ink-2">{text}</p>}
        {back}
      </div>
      {retry && (
        <div className="lg:col-span-5 lg:col-start-8">
          <FollowSubscribe open />
          <ReaderAddress className="mt-10 border-t border-line pt-8" />
        </div>
      )}
    </div>
  );
}
