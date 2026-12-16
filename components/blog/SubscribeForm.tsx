"use client";

import { useId, useState } from "react";
import { CERTIFIED_PDS } from "@/lib/atproto-oauth";

/* Subscribe with an AT Protocol account: a handle, or "Sign in with
   Certified". Either one sends the reader to their account server to allow
   one thing, saving a subscription; /blog/subscribe finishes the job. The
   sign-in code loads only when someone uses the form. */
export function SubscribeForm() {
  const id = useId();
  const [handle, setHandle] = useState("");
  const [busy, setBusy] = useState<"handle" | "certified" | null>(null);
  const [error, setError] = useState("");

  async function start(input: string, via: "handle" | "certified") {
    setBusy(via);
    setError("");
    try {
      const { startSubscribe } = await import("@/lib/atproto-subscribe");
      await startSubscribe(input, location.pathname);
    } catch (err) {
      setBusy(null);
      setError(
        via === "handle" && /resolve|handle|identity/i.test(String(err))
          ? "We couldn't find that account. Check the handle, for example you.bsky.social."
          : "Sign-in didn't start. Please try again.",
      );
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const input = handle.trim().replace(/^@/, "").replace(/\s+/g, "");
        if (input) start(input, "handle");
      }}
    >
      <label htmlFor={id} className="t-label text-ink-3">
        Your handle
      </label>
      <div className="mt-1.5 flex items-center gap-2">
        <input
          id={id}
          type="text"
          name="handle"
          required
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder="you.bsky.social"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
          className="h-9 min-w-0 flex-1 rounded-[8px] bg-panel px-3 text-[0.92rem] text-ink ring-1 ring-line ring-inset placeholder:text-ink-3"
        />
        <button
          type="submit"
          disabled={busy !== null}
          className="h-9 shrink-0 rounded-full bg-ink px-4 text-[0.88rem] text-white transition-colors hover:bg-[#2a2a27] disabled:opacity-60"
        >
          {busy === "handle" ? "Opening…" : "Subscribe"}
        </button>
      </div>
      <p className="t-label my-3 flex items-center gap-3 text-ink-3" aria-hidden>
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </p>
      <button
        type="button"
        disabled={busy !== null}
        onClick={() => start(CERTIFIED_PDS, "certified")}
        className="block w-full rounded-[4px] transition-opacity hover:opacity-85 disabled:opacity-60"
      >
        {/* The official button, as certified.app publishes it. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/certified/certified_signinwith_black.svg"
          alt="Sign in with Certified"
          width={267}
          height={40}
          className="mx-auto h-10 w-auto"
        />
      </button>
      {error && (
        <p role="alert" className="mt-3 text-[0.88rem] text-ink">
          {error}
        </p>
      )}
    </form>
  );
}
