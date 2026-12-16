"use client";

import { useEffect, useId, useRef, useState } from "react";

/* A value to paste somewhere else: read-only, selected on focus, with a copy
   button. Without JavaScript the value can still be selected and copied. */
export function CopyField({ label, value }: { label: string; value: string }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      input.current?.select();
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div>
      <label htmlFor={id} className="t-label text-ink-3">
        {label}
      </label>
      <div className="mt-1.5 flex items-center gap-2">
        <input
          id={id}
          ref={input}
          type="text"
          readOnly
          value={value}
          onFocus={(e) => e.currentTarget.select()}
          className="t-mono h-9 min-w-0 flex-1 rounded-[8px] bg-panel px-3 text-ink ring-1 ring-line ring-inset"
        />
        <button
          type="button"
          onClick={copy}
          className="h-9 shrink-0 rounded-full bg-ink/[0.06] px-4 text-[0.88rem] text-ink transition-colors hover:bg-ink/10"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied` : ""}
      </span>
    </div>
  );
}
