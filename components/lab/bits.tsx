import type { ReactNode } from "react";
import { Label } from "@/components/ui/Section";

/* Status colours match the protocol page's Status section. */
export const STATUS = {
  live: { text: "Live", dot: "bg-accent", tag: "bg-accent-soft text-accent" },
  dev: { text: "In development", dot: "bg-[#e0a526]", tag: "bg-[#fbeecb] text-[#8a5d00]" },
  shared: { text: "AT Protocol", dot: "bg-ink-3/60", tag: "bg-tone text-ink-2" },
  explore: { text: "Being explored", dot: "bg-[#8b7fd6]", tag: "bg-[#ece9fa] text-[#4c3fa0]" },
} as const;

export type StatusKey = keyof typeof STATUS;

export function StatusDot({ status, className = "" }: { status: StatusKey; className?: string }) {
  return (
    <span className={`inline-block size-1.5 shrink-0 rounded-full ${STATUS[status].dot} ${className}`} aria-hidden />
  );
}

export function StatusTag({ status, className = "" }: { status: StatusKey; className?: string }) {
  return (
    <span
      className={`t-label inline-flex items-center gap-1.5 rounded-[6px] px-2 py-0.5 text-[0.62rem] ${STATUS[status].tag} ${className}`}
    >
      <StatusDot status={status} />
      {STATUS[status].text}
    </span>
  );
}

export function Legend({ dark = false, items = ["live", "dev"] as StatusKey[] }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] ${dark ? "text-mist" : "text-ink-2"}`}>
      {items.map((s) => (
        <li key={s} className="flex items-center gap-2">
          <StatusDot status={s} className="size-2" />
          {STATUS[s].text}
        </li>
      ))}
    </ul>
  );
}

/* One variant: a label, the idea in a line, the figure, and its trade-offs. */
export function Variant({
  letter,
  name,
  idea,
  children,
  good,
  weak,
  dark = false,
  id,
}: {
  letter: string;
  name: string;
  idea: string;
  children: ReactNode;
  good: string;
  weak: string;
  dark?: boolean;
  id: string;
}) {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby={`${id}-title`}>
      <div className={`panel panel-pad ${dark ? "bg-night text-white" : ""}`}>
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label index={letter} tone={dark ? "dark" : "light"}>
              Variant
            </Label>
            <h2 id={`${id}-title`} className="t-title mt-8">
              {name}
            </h2>
          </div>
          <p className={`t-lead self-end lg:col-span-7 ${dark ? "text-mist" : "text-ink-2"}`}>{idea}</p>
        </div>
        <div className="mt-12 md:mt-16">{children}</div>
        <dl
          className={`mt-12 grid gap-6 border-t pt-8 text-[0.94rem] md:grid-cols-2 ${
            dark ? "border-night-line text-mist" : "border-line text-ink-2"
          }`}
        >
          <div>
            <dt className={`t-label ${dark ? "text-white/80" : "text-ink"}`}>Works well for</dt>
            <dd className="mt-2 max-w-[52ch] leading-relaxed">{good}</dd>
          </div>
          <div>
            <dt className={`t-label ${dark ? "text-white/80" : "text-ink"}`}>Weaker at</dt>
            <dd className="mt-2 max-w-[52ch] leading-relaxed">{weak}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* A hostname that may break after its dots, never inside a word. */
export function Host({ children }: { children: string }) {
  const parts = children.split(".");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 ? (
            <>
              .<wbr />
            </>
          ) : null}
        </span>
      ))}
    </>
  );
}

/* A record type, as the small mono chip the homepage uses. */
export function Nsid({ children, dot, dark = false }: { children: ReactNode; dot?: string; dark?: boolean }) {
  return (
    <span
      className={`t-mono inline-flex max-w-full items-center gap-1.5 rounded-[6px] px-2 py-1 text-[0.7rem] ${
        dark ? "bg-white/10 text-white/85" : "bg-white text-ink-2 ring-1 ring-inset ring-ink/[0.08]"
      }`}
    >
      {dot ? <span className="size-1.5 shrink-0 rounded-full" style={{ background: dot }} aria-hidden /> : null}
      <span className="min-w-0">{typeof children === "string" ? <Host>{children}</Host> : children}</span>
    </span>
  );
}
