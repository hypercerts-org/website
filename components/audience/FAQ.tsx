import type { ReactNode } from "react";

export type FaqItem = { q: string; a: string; more?: ReactNode };

/*
  Questions as native disclosure widgets: keyboard and screen-reader friendly
  without JS. Where the browser supports ::details-content, the answer opens
  with a height transition; elsewhere it simply appears.
*/
export function FAQ({ items, dark = false }: { items: FaqItem[]; dark?: boolean }) {
  const line = dark ? "border-night-line" : "border-line";
  return (
    <div className={`border-t ${line}`} data-stagger>
      {items.map((it) => (
        <details
          key={it.q}
          className={`reveal group border-b ${line} [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:duration-500 [&::details-content]:ease-[var(--ease-soft)] [&::details-content]:[transition-behavior:allow-discrete] open:[&::details-content]:h-auto`}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-md py-6 text-[clamp(1.12rem,1.5vw,1.36rem)] leading-snug tracking-[-0.018em] md:py-7 [&::-webkit-details-marker]:hidden">
            <span>{it.q}</span>
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-500 ease-[var(--ease-soft)] group-open:rotate-45 ${
                dark
                  ? "bg-white/10 text-white group-open:bg-white group-open:text-ink"
                  : "bg-tone text-ink group-open:bg-ink group-open:text-white"
              }`}
              aria-hidden
            >
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none">
                <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <div className={`t-body max-w-[62ch] pb-8 pr-12 ${dark ? "text-mist" : "text-ink-2"}`}>
            <p>{it.a}</p>
            {it.more ? <div className="mt-4">{it.more}</div> : null}
          </div>
        </details>
      ))}
    </div>
  );
}

/* FAQPage structured data from the same items, so the page and the markup agree. */
export function faqJsonLd(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}
