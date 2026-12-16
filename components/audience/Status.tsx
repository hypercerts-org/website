/* What is live and what is not, said plainly. */
export type StatusKind = "live" | "beta" | "dev" | "planned";

const STATUS: Record<StatusKind, { label: string; cls: string }> = {
  live: { label: "Live", cls: "bg-accent-soft text-accent" },
  beta: { label: "In beta", cls: "bg-[#e4eff4] text-[#1d5a75]" },
  dev: { label: "In development", cls: "bg-[#fbf0cf] text-[#7a5a00]" },
  planned: { label: "Planned", cls: "bg-tone text-ink-2" },
};

export function Status({
  kind,
  children,
  className = "",
}: {
  kind: StatusKind;
  children?: React.ReactNode;
  className?: string;
}) {
  const s = STATUS[kind];
  return (
    <span className={`t-label inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 ${s.cls} ${className}`}>
      {kind === "live" ? (
        <span className="inline-block size-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" aria-hidden />
      ) : null}
      {children ?? s.label}
    </span>
  );
}

/* A short dash used as a list marker across the audience pages. */
export function Dash({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`mt-[0.72em] h-px w-3 shrink-0 ${dark ? "bg-white/40" : "bg-ink/30"}`} aria-hidden />
  );
}
