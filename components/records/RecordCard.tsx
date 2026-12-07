import type { ReactNode } from "react";

/*
  A record, drawn as UI. Every card names its lexicon and its author, because
  that is the point: each record lives in the repository of whoever wrote it,
  and any app can read it. Contents are illustrative.
*/

export type RecordKind =
  | "activity"
  | "receipt"
  | "evaluation"
  | "measurement"
  | "badge"
  | "attachment"
  | "contribution"
  | "profile";

export const KIND_META: Record<
  RecordKind,
  { nsid: string; label: string; dot: string }
> = {
  activity: { nsid: "org.hypercerts.claim.activity", label: "Activity", dot: "#1e9a7a" },
  contribution: { nsid: "org.hypercerts.claim.contribution", label: "Contribution", dot: "#6cbf5a" },
  attachment: { nsid: "org.hypercerts.context.attachment", label: "Evidence", dot: "#9ccbe6" },
  measurement: { nsid: "org.hypercerts.context.measurement", label: "Measurement", dot: "#f7c948" },
  evaluation: { nsid: "org.hypercerts.context.evaluation", label: "Evaluation", dot: "#f49a5b" },
  receipt: { nsid: "org.hypercerts.funding.receipt", label: "Funding receipt", dot: "#e4572e" },
  badge: { nsid: "app.certified.badge.award", label: "Badge", dot: "#8b7fd6" },
  profile: { nsid: "app.certified.actor.organization", label: "Organization", dot: "#121211" },
};

export function RecordCard({
  kind,
  author,
  children,
  className = "",
  style,
  compact,
  swapKey,
  swapDelay = 0,
}: {
  kind: RecordKind;
  author: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  compact?: boolean;
  /* when set, a change of key fades the contents in again; the card itself stays */
  swapKey?: string;
  swapDelay?: number;
}) {
  const meta = KIND_META[kind];
  const swap = swapKey
    ? { className: "record-in", style: { animationDelay: `${swapDelay}ms` } as React.CSSProperties }
    : { className: "", style: undefined };
  return (
    <div
      className={`rounded-[16px] bg-white/[0.86] text-ink shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_0_0_1px_rgba(18,18,17,0.06),0_24px_48px_-24px_rgba(10,30,20,0.35),0_8px_16px_-8px_rgba(10,30,20,0.12)] backdrop-blur-md ${
        compact ? "p-3.5" : "p-4 md:p-5"
      } ${className}`}
      style={style}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2">
          <span className="size-2 shrink-0 rounded-full" style={{ background: meta.dot }} aria-hidden />
          <span className="t-mono min-w-0 break-words text-[0.7rem] leading-snug text-ink-2">
            {meta.nsid.split(".").map((part, i, all) => (
              <span key={i}>
                {part}
                {i < all.length - 1 ? (
                  <>
                    .<wbr />
                  </>
                ) : null}
              </span>
            ))}
          </span>
        </span>
      </div>
      <div key={swapKey} className={`${compact ? "mt-2.5" : "mt-3.5"} ${swap.className}`} style={swap.style}>
        {children}
      </div>
      <div className="mt-3.5 flex items-center gap-2 border-t border-ink/[0.07] pt-3">
        <span key={swapKey} className={`t-mono truncate text-[0.7rem] text-ink-2 ${swap.className}`} style={swap.style}>
          @{author}
        </span>
      </div>
    </div>
  );
}

export function Field({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-[0.82rem] leading-snug">
      <span className="t-mono shrink-0 text-[0.7rem] text-ink-2">{k}</span>
      <span className="truncate text-right text-ink">{v}</span>
    </div>
  );
}
