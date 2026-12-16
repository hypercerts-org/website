"use client";

import { useId, useState } from "react";
import { CertifiedGlyph } from "@/components/brand/Logo";
import { CERTIFIED_PDS } from "@/lib/atproto-oauth";

/* Subscribe with an AT Protocol account: "Sign in with Certified", or a
   handle. Either one sends the reader to their account server to allow
   one thing, saving a subscription; /blog/subscribe finishes the job. The
   sign-in code loads only when someone uses the form. */
export function SubscribeForm({ onWhite = false }: { onWhite?: boolean }) {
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
      {/* Certified's glyph straight on the button, no tile: 18px (about 1.6x the
          cap height), on whole pixels in the 44px pill, its centre level with
          the capitals' centre, and 8px from the text since the C's opening
          adds its own air. The labels stay the same while busy, so nothing
          shifts. */}
      <button
        type="button"
        disabled={busy !== null}
        onClick={() => start(CERTIFIED_PDS, "certified")}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink px-5 text-[0.98rem] font-[450] tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[background-color,transform,opacity] duration-300 ease-[var(--ease-soft)] hover:bg-[#2a2a27] active:scale-[0.98] disabled:opacity-70"
      >
        <CertifiedGlyph className="h-[18px] w-[18.81px] shrink-0" />
        <span>Sign in with Certified</span>
      </button>
      <p className="t-label my-4 flex items-center gap-3 text-ink-3" aria-hidden>
        <span className="h-px flex-1 bg-line" />
        or your handle
        <span className="h-px flex-1 bg-line" />
      </p>
      <label htmlFor={id} className="sr-only">
        Your handle
      </label>
      <div className="flex items-center gap-2">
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
          className={`h-11 w-0 min-w-0 flex-1 rounded-[10px] px-4 text-[1rem] text-ink ring-1 ring-line ring-inset placeholder:text-ink-3 ${onWhite ? "bg-[#f7f6f2] focus:bg-panel" : "bg-panel"}`}
        />
        <button
          type="submit"
          disabled={busy !== null}
          className="h-11 shrink-0 rounded-full bg-ink/[0.08] px-5 text-[0.98rem] font-[450] tracking-[-0.01em] text-ink transition-[background-color,opacity] hover:bg-ink/[0.14] disabled:opacity-70"
        >
          Subscribe
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        {busy ? "Opening sign-in…" : ""}
      </span>
      {error && (
        <p role="alert" className="mt-3 text-[0.88rem] text-ink">
          {error}
        </p>
      )}
    </form>
  );
}
