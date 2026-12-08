import type { ReactNode } from "react";

/* A full-width panel on the canvas. Every section of the site is one. */
export function Panel({
  children,
  tone = "white",
  className = "",
  innerClassName = "",
  id,
  as: Tag = "section",
  label,
}: {
  children: ReactNode;
  tone?: "white" | "tone" | "night" | "clear";
  className?: string;
  innerClassName?: string;
  id?: string;
  as?: "section" | "div" | "article" | "aside";
  label?: string;
}) {
  const tones = {
    white: "bg-panel text-ink",
    tone: "bg-tone text-ink",
    night: "bg-night text-white",
    clear: "bg-transparent text-ink",
  };
  return (
    <Tag id={id} aria-label={label} className={`frame mt-[var(--gutter)] ${className}`}>
      <div className={`panel ${tones[tone]} ${innerClassName}`}>{children}</div>
    </Tag>
  );
}

/* Section label: a mono index and a short name, e.g. "02  Why now". */
export function Label({
  index,
  children,
  tone = "light",
  className = "",
}: {
  index?: string;
  children: ReactNode;
  /* "color": dark text on a bright gradient field */
  tone?: "light" | "dark" | "color";
  className?: string;
}) {
  const tones = {
    light: ["text-ink-2", "text-ink-3"],
    dark: ["text-white/80", "text-white/70"],
    color: ["text-ink/80", "text-ink/70"],
  }[tone];
  return (
    <p className={`t-label flex items-center gap-3 ${tones[0]} ${className}`}>
      {index ? <span className={tones[1]}>{index}</span> : null}
      <span>{children}</span>
    </p>
  );
}

/* Ink first, then the continuation in grey. The house sentence. */
export function TwoTone({
  lead,
  rest,
  as: Tag = "p",
  className = "t-statement",
  dark,
}: {
  lead: ReactNode;
  rest?: ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  dark?: boolean;
}) {
  return (
    <Tag className={className}>
      <span>{lead}</span>
      {rest ? (
        <>
          {" "}
          <span className={dark ? "text-mist" : "tone-2"}>{rest}</span>
        </>
      ) : null}
    </Tag>
  );
}
