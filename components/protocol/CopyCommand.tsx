"use client";

import { useState } from "react";

/* A shell command with a copy button. It wraps instead of truncating, so
   the whole command is always readable before someone copies it. */
export function CopyCommand({
  command,
  tone = "dark",
  className = "",
}: {
  command: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable: the text is still selectable */
    }
  };
  const dark = tone === "dark";
  return (
    <div
      className={`flex min-w-0 items-center gap-3 rounded-[20px] py-1.5 pr-1.5 pl-4 ${
        dark ? "bg-white/[0.06] ring-1 ring-inset ring-white/10" : "bg-tone ring-1 ring-inset ring-ink/[0.05]"
      } ${className}`}
    >
      <span className={`t-mono select-none self-start py-1 text-[0.74rem] leading-snug ${dark ? "text-white/50" : "text-ink-3"}`} aria-hidden>
        $
      </span>
      <code
        className={`t-mono min-w-0 flex-1 py-1 text-[0.76rem] leading-snug [overflow-wrap:anywhere] ${
          dark ? "text-white/85" : "text-ink"
        }`}
      >
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        className={`t-mono shrink-0 rounded-full px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.02em] transition-colors ${
          dark ? "bg-white/10 text-white/80 hover:bg-white/20" : "bg-white text-ink-2 hover:text-ink"
        }`}
        aria-label={copied ? "Copied" : `Copy command: ${command}`}
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
