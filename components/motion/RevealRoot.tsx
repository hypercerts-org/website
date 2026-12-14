"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
  One observer for the whole site. Anything with the `reveal` class fades and
  rises into place the first time it enters the viewport. Children of a
  `data-stagger` parent arrive one after another.

  It animates with the Web Animations API and never writes attributes on the
  animated elements, so it can run before every streamed section has hydrated
  without upsetting React. Only <html> gets a class: .reveal-ready when it
  takes over from the CSS failsafe in globals.css, or .reveal-off when it
  arrives after the failsafe has already shown the page.
*/
const FAILSAFE_MS = 2300;
let mode: "on" | "off" | null = null;

const KEYFRAMES: Keyframe[] = [
  { opacity: 0, transform: "translate3d(0, 12px, 0)" },
  { opacity: 1, transform: "none" },
];

export function RevealRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (mode === null) {
      mode = performance.now() < FAILSAFE_MS ? "on" : "off";
      root.classList.add(mode === "on" ? "reveal-ready" : "reveal-off");
    }
    if (mode === "off") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet<Element>();

    const play = (el: HTMLElement) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (reduced || typeof el.animate !== "function") {
        el.animate?.([{ opacity: 1 }, { opacity: 1 }], { duration: 1, fill: "forwards" });
        return;
      }
      let delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
      const group = el.parentElement?.closest("[data-stagger]");
      if (group) {
        const items = Array.from(group.querySelectorAll(".reveal")).filter(
          (n) => n.parentElement?.closest("[data-stagger]") === group,
        );
        delay += Math.max(0, items.indexOf(el)) * 70;
      }
      el.animate(KEYFRAMES, {
        duration: 700,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            play(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    const scan = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (!seen.has(el)) io.observe(el);
      });

    scan(document);
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        m.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.classList.contains("reveal") && !seen.has(n)) io.observe(n);
            scan(n);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
