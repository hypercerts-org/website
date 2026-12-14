"use client";

import { useEffect, useRef, useState } from "react";
import { SEAL_INNER, SEAL_MID, SEAL_OUTER } from "@/components/brand/seal-paths";
import { ChapterField } from "./ChapterField";
import { chapters } from "./chapters";

const palettes = chapters.map((c) => c.palette);

/*
  The tall panel beside the essay. It follows the reader: the colour field
  drifts to each chapter's palette, the index turns over, and a hairline
  fills as the essay is read. On small screens it is a short band above the
  essay, and the chapter list is left out.
*/
export function VisionAside({ className = "" }: { className?: string }) {
  const [active, setActive] = useState(0);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const essay = document.getElementById("vision-essay");
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.42;
      let idx = 0;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
      if (essay && bar.current) {
        const r = essay.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height));
        bar.current.style.transform = `scaleX(${p})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const current = chapters[active];

  return (
    <div
      className={`lg:sticky lg:top-[calc(3.5rem+var(--gutter)*2)] lg:h-[calc(100svh-3.5rem-var(--gutter)*3)] ${className}`}
    >
      <div className="panel grain relative h-[clamp(200px,52vw,320px)] text-white lg:h-full">
        <ChapterField palettes={palettes} active={active} />

        <svg
          viewBox="30 30 280 280"
          aria-hidden
          className="seal-spin pointer-events-none absolute left-1/2 top-1/2 w-[46%] max-w-[260px] -translate-x-1/2 -translate-y-1/2 text-white/45 mix-blend-soft-light lg:top-[34%] lg:w-[46%] lg:max-w-[340px]"
        >
          <path d={SEAL_OUTER + SEAL_MID + SEAL_INNER} fill="currentColor" fillRule="evenodd" />
        </svg>

        {/* reading progress */}
        <div className="absolute inset-x-0 top-0 hidden h-[3px] bg-white/20 lg:block" aria-hidden>
          <div ref={bar} className="h-full origin-left scale-x-0 bg-white/90" />
        </div>

        <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <p aria-hidden className="t-label rounded-[6px] bg-white/75 px-3 py-1.5 text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] backdrop-blur-md">
              Hypercerts vision
            </p>
            <p
              className="t-num hidden rounded-full bg-white/75 px-3 py-1.5 text-[0.78rem] text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] backdrop-blur-md lg:block"
              aria-hidden
            >
              {current.index} / {chapters[chapters.length - 1].index}
            </p>
          </div>

          <nav
            aria-label="Chapters of the vision"
            className="hidden rounded-[16px] bg-white/[0.78] p-1.5 shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_0_0_1px_rgba(18,18,17,0.05),0_24px_48px_-24px_rgba(10,30,20,0.35)] backdrop-blur-xl lg:block"
          >
            <ol>
              {chapters.map((c, i) => {
                const on = i === active;
                return (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      aria-current={on ? "location" : undefined}
                      className={`group flex items-baseline gap-3 rounded-[10px] px-3 py-[0.42rem] text-[0.92rem] tracking-[-0.01em] transition-colors duration-500 ${
                        on ? "bg-ink text-white" : "text-ink-2 hover:bg-ink/[0.05] hover:text-ink"
                      }`}
                    >
                      <span className={`t-num text-[0.72rem] transition-colors duration-500 ${on ? "text-white/60" : "text-ink-3"}`}>{c.index}</span>
                      <span>{c.nav}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </div>
    </div>
  );
}
