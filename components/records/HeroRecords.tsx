"use client";

import { useEffect, useRef } from "react";
import type { HeroDomain } from "@/components/home/heroDomains";
import { Field, RecordCard } from "./RecordCard";

/*
  One piece of work, four authors. The activity sits in the middle; a funder,
  an evaluator and a peer network each attach their own record to it from
  their own repository. The cards drift a little with the pointer. When the
  hero switches field, the cards stay and only what they say changes.
*/
export function HeroRecords({ d, animate }: { d: HeroDomain; animate: boolean }) {
  const swap = (delay: number) => (animate ? { swapKey: d.id, swapDelay: delay } : {});
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const parent = el.parentElement ?? el;
    parent.addEventListener("pointermove", onMove);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const layer = (depth: number) => ({
    transform: `translate3d(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth}px), 0)`,
  });

  return (
    <div ref={ref} className="hero-records pointer-events-none absolute inset-0 select-none" aria-hidden>
      {/* link lines between the activity and the records that point at it */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <g stroke="rgba(255,255,255,0.55)" strokeWidth="0.25" fill="none" strokeDasharray="0.8 0.8" vectorEffect="non-scaling-stroke">
          <path d="M44 48 C 52 34, 60 30, 70 24" className="hero-link" />
          <path d="M44 56 C 36 66, 30 70, 24 76" className="hero-link" />
          <path d="M52 54 C 62 62, 70 66, 76 72" className="hero-link" />
        </g>
      </svg>

      <div className="absolute left-1/2 top-1/2 w-[min(78%,340px)] -translate-x-[58%] -translate-y-[54%] lg:max-xl:top-[60%]" style={layer(10)}>
        <div className="hero-float" style={{ animationDelay: "0s" }}>
          <RecordCard kind="activity" author={d.activity.author} {...swap(0)}>
            <p className="text-[1.12rem] leading-tight tracking-[-0.02em]">{d.activity.title}</p>
            <p className="mt-1.5 text-[0.84rem] leading-snug text-ink-2">{d.activity.body}</p>
            <div className="mt-3.5 space-y-1.5">
              <Field k="workScope" v={d.activity.scope} />
              <Field k="startDate" v={d.activity.start} />
              <Field k="contributors" v={<Avatars more={d.activity.more} />} />
            </div>
          </RecordCard>
        </div>
      </div>

      <div className="absolute right-[5%] top-[9%] w-[min(46%,236px)] max-md:hidden" style={layer(22)}>
        <div className="hero-float" style={{ animationDelay: "-2s" }}>
          <RecordCard kind="receipt" author={d.receipt.author} compact {...swap(90)}>
            <p className="t-num text-[1.5rem] leading-none tracking-[-0.03em]">{d.receipt.amount}</p>
            <p className="mt-1.5 text-[0.8rem] text-ink-2">{d.receipt.note}</p>
          </RecordCard>
        </div>
      </div>

      <div className="absolute bottom-[8%] left-[5%] w-[min(50%,250px)] max-md:hidden lg:max-xl:hidden" style={layer(28)}>
        <div className="hero-float" style={{ animationDelay: "-4s" }}>
          <RecordCard kind="evaluation" author={d.evaluation.author} compact {...swap(180)}>
            <p className="text-[0.86rem] leading-snug">{d.evaluation.text}</p>
          </RecordCard>
        </div>
      </div>

      <div className="absolute bottom-[12%] right-[6%] w-[min(44%,220px)] max-md:hidden lg:max-xl:hidden" style={layer(16)}>
        <div className="hero-float" style={{ animationDelay: "-6s" }}>
          <RecordCard kind="badge" author={d.badge.author} compact {...swap(270)}>
            <p className="text-[0.86rem] leading-snug">{d.badge.text}</p>
          </RecordCard>
        </div>
      </div>
    </div>
  );
}

function Avatars({ more }: { more: number }) {
  const c = ["#0b3b2e", "#1e9a7a", "#f49a5b", "#9ccbe6"];
  return (
    <span className="inline-flex items-center">
      {c.map((col, i) => (
        <span
          key={col}
          className="-ml-1 size-4 rounded-full ring-2 ring-white first:ml-0"
          style={{ background: col, zIndex: 4 - i }}
        />
      ))}
      <span className="t-mono ml-1.5 text-[0.7rem] text-ink-2">+{more.toLocaleString("en-US")}</span>
    </span>
  );
}
