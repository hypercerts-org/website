"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { HeroRecords } from "@/components/records/HeroRecords";
import { Button, TextLink } from "@/components/ui/Button";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";
import { DOMAINS } from "./heroDomains";

const REST = "valuable work";
const PHRASES = [REST, ...DOMAINS.map((d) => d.phrase)];
const FIRST_STEP_MS = 3200;
const STEP_MS = 3800;

/*
  One headline, five fields. Picking a field changes the end of the headline
  and the four records beside it together: the same kinds of record, pointed
  at different work. On its own it makes one slow pass through the fields and
  comes back to "valuable work"; it waits while the pointer or focus is on the
  chips, and never moves by itself under reduced motion. Once someone picks a
  field, it stays where they put it.
*/
export function Hero() {
  const [active, setActive] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  /* time left on the current step when the pass pauses, so it resumes where it stopped */
  const remaining = useRef<number | null>(null);
  const hold = hover || focused;
  const changed = step > 0 || touched;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const passing = !touched && !reduced && step <= DOMAINS.length;

  useEffect(() => {
    if (!passing || hold || !inView || !tabVisible) return;
    const duration = remaining.current ?? (step === 0 ? FIRST_STEP_MS : STEP_MS);
    const started = performance.now();
    let fired = false;
    const id = window.setTimeout(() => {
      fired = true;
      const next = step + 1;
      setStep(next);
      setActive(next <= DOMAINS.length ? next - 1 : null);
    }, duration);
    return () => {
      window.clearTimeout(id);
      remaining.current = fired ? null : Math.max(0, duration - (performance.now() - started));
    };
  }, [passing, hold, inView, tabVisible, step]);

  const pick = (i: number) => {
    setTouched(true);
    setActive((a) => (a === i ? null : i));
  };

  const domain = DOMAINS[active ?? 0];

  return (
    <section ref={ref} className="frame mt-[var(--gutter)]" aria-labelledby="hero-title">
      <div className="grid gap-[var(--gutter)] lg:min-h-[min(calc(100svh-56px-var(--gutter)*3),920px)] lg:grid-cols-12">
        {/* Statement */}
        <div className="panel panel-pad order-1 flex min-h-[600px] flex-col lg:col-span-7 lg:min-h-0">
          <p className="t-label rise flex items-center gap-2 text-ink-2">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            Hypercerts Foundation
          </p>

          <div className="my-auto pt-14 lg:pt-8">
            <h1
              id="hero-title"
              className="rise text-[clamp(2.1rem,7vw,3.6rem)] leading-[1] tracking-[-0.04em] font-[420] lg:text-[clamp(3rem,5.1vw,5.4rem)]"
              style={{ ["--d" as string]: "80ms" }}
            >
              <span className="sr-only">Open infrastructure for funding valuable work</span>
              <span aria-hidden className="block">
                Open infrastructure
                <br />
                for funding
              </span>
              <Phrase index={active === null ? 0 : active + 1} />
            </h1>

            <div className="rise mt-7" style={{ ["--d" as string]: "140ms" }}>
              <div
                role="group"
                aria-label="Show an example from a field"
                className="flex flex-wrap gap-1.5"
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
                onPointerLeave={() => setHover(false)}
                onFocus={() => setFocused(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
                }}
              >
                {DOMAINS.map((d, i) => {
                  const on = active === i;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => pick(i)}
                      className={`relative h-7 overflow-hidden rounded-full px-3 text-[0.8rem] tracking-[-0.01em] transition-colors duration-300 sm:h-8 sm:px-3.5 sm:text-[0.86rem] ${
                        on ? "bg-ink text-white" : "bg-tone text-ink-2 hover:bg-tone-2 hover:text-ink"
                      }`}
                    >
                      {d.chip}
                      {on && passing ? (
                        <span
                          key={`p-${step}`}
                          aria-hidden
                          className="chip-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-white/45"
                          style={{
                            animationDuration: `${STEP_MS}ms`,
                            animationPlayState: hold || !inView || !tabVisible ? "paused" : "running",
                          }}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
              <p className="sr-only" aria-live="polite">
                {touched && active !== null ? `Example records for ${domain.chip}: ${domain.summary}` : ""}
              </p>
            </div>

            <p className="t-lead rise mt-7 max-w-[40ch] text-ink-2" style={{ ["--d" as string]: "200ms" }}>
              Hypercerts links each project to the people who review it, vouch for it and back it, so
              trust builds up instead of starting over with every funder.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ ["--d" as string]: "260ms" }}>
              <Button href="/vision" size="lg" arrow>
                Read the vision
              </Button>
              <div className="flex flex-col gap-1.5">
                <p className="inline-flex items-center gap-2.5 text-[0.98rem] text-ink-2">
                  <span className="relative flex size-2" aria-hidden>
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/50 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent" />
                  </span>
                  <span>
                    Live with Ma Earth:{" "}
                    <span className="text-ink">
                      $2.2M to <span aria-hidden>&gt;</span>
                      <span className="sr-only">more than </span>200 projects
                    </span>
                  </span>
                </p>
                {/* indented to line up with the text after the dot */}
                <p className="flex flex-wrap items-center gap-x-5 gap-y-1 pl-[1.125rem] text-[0.92rem]">
                  <TextLink href={links.maEarthCase}>Read the case study</TextLink>
                  <TextLink href={links.maEarthProjects} external>
                    Fund a project<span className="sr-only"> on Ma Earth</span>
                  </TextLink>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Records on a living field */}
        <div className="panel grain relative order-2 min-h-[480px] sm:min-h-[580px] lg:col-span-5 lg:min-h-0">
          <GradientField preset="canopy" seed={3} />
          <HeroRecords d={domain} animate={changed && !reduced} />
          <p className="t-mono absolute bottom-5 left-5 right-5 z-10 text-[0.72rem] text-white/85 md:bottom-7 md:left-7">
            One piece of work. Four authors. Any app can read it.
          </p>
        </div>
      </div>
    </section>
  );
}

/* The end of the headline. Every phrase sits in the same grid cell; the new
   one rises in as the old one leaves upward. */
function Phrase({ index }: { index: number }) {
  const [shown, setShown] = useState(index);
  const [prev, setPrev] = useState<number | null>(null);
  if (index !== shown) {
    setPrev(shown);
    setShown(index);
  }
  return (
    <span aria-hidden className="phrase-stack">
      {PHRASES.map((p, i) => (
        <span key={p} className="text-living" data-state={i === index ? "on" : i === prev ? "out" : "off"}>
          {p}
        </span>
      ))}
    </span>
  );
}
