import { Host, StatusDot } from "./bits";
import { TINT2, type Node2 } from "./infra2";

/*
  One piece of the system, for D2–D4. Live pieces sit on their side's tint;
  in-development pieces get a dashed amber edge, the idea being explored a
  dashed violet one, and both say so in words, not only in colour.

  `inline` renders spans, so the tile can sit inside a button. `muted` drops
  the tint but keeps the text colours, so a piece can step back without
  losing contrast.
*/

const EDGE = {
  dev: "border border-dashed border-[#c88a12]",
  explore: "border border-dashed border-[#7a6cd0]",
};

const WORD = { dev: "in development", explore: "being explored" } as const;

export function Tile2({
  n,
  dark = false,
  compact = false,
  showHost = true,
  inline = false,
  muted = false,
  className = "",
}: {
  n: Node2;
  dark?: boolean;
  compact?: boolean;
  showHost?: boolean;
  inline?: boolean;
  muted?: boolean;
  className?: string;
}) {
  const Box = inline ? "span" : "div";
  const Line = inline ? "span" : "p";
  const special = n.status === "dev" || n.status === "explore" ? n.status : null;
  const surface = dark
    ? special
      ? `bg-night ${EDGE[special]}`
      : "bg-night-2 ring-1 ring-inset ring-white/10"
    : muted
      ? `bg-[#fbfbf9] ${special ? EDGE[special] : "ring-1 ring-inset ring-ink/[0.08]"}`
      : special
        ? `bg-white ${EDGE[special]}`
        : `${TINT2[n.side]} ring-1 ring-inset ring-ink/[0.06]`;
  const host = !special && showHost && n.host && n.host !== n.name ? n.host : null;
  return (
    <Box
      className={`flex flex-col justify-center rounded-[12px] transition-colors duration-300 motion-reduce:transition-none ${
        compact ? "px-3 py-2.5" : "px-3.5 py-3"
      } ${surface} ${className}`}
    >
      <Line
        className={`flex items-center gap-2 leading-tight tracking-[-0.01em] ${compact ? "text-[0.86rem]" : "text-[0.94rem]"} ${
          dark ? "text-white" : muted ? "text-ink-2" : "text-ink"
        }`}
      >
        <StatusDot status={n.status} className={dark && n.status === "live" ? "bg-[#5fd3a5]" : ""} />
        {n.job}
      </Line>
      <Line className={`t-mono mt-1 block text-[0.66rem] leading-snug ${dark ? "text-mist" : "text-ink-3"}`}>
        {n.name}
        {special ? `, ${WORD[special]}` : null}
        {host ? (
          <>
            {" · "}
            <Host>{host}</Host>
          </>
        ) : null}
      </Line>
    </Box>
  );
}
