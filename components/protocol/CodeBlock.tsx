import type { ReactNode } from "react";

/*
  A small, dependency-free highlighter for the snippets on the protocol page.
  It knows just enough to colour comments, strings, keywords, HTTP verbs and
  lexicon NSIDs, which is all these examples use.
*/
const TOKEN =
  /(\/\/ .*$|^# .*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(import|from|const|await|new|export|let|return|async|for|of)\b|((?:org|app|com)\.[a-zA-Z]+(?:\.[a-zA-Z*]+)+)|\b(GET|POST|npm|npx|wss)\b/g;

const COLORS = {
  comment: "text-white/50",
  string: "text-[#f6d38a]",
  keyword: "text-[#7fd6c0]",
  nsid: "text-[#b9e886]",
  verb: "text-[#9ccbe6]",
};

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of line.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(line.slice(last, at));
    const [whole, comment, str, kw, nsid] = m;
    const cls = comment
      ? COLORS.comment
      : str
        ? COLORS.string
        : kw
          ? COLORS.keyword
          : nsid
            ? COLORS.nsid
            : COLORS.verb;
    // NSIDs inside strings keep the NSID colour, so the record type stands out.
    if (str && /^["'](?:org|app|com)\.[a-zA-Z]+\./.test(str)) {
      out.push(
        <span key={i++} className={COLORS.nsid}>
          {whole}
        </span>,
      );
    } else {
      out.push(
        <span key={i++} className={cls}>
          {whole}
        </span>,
      );
    }
    last = at + whole.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

export function CodeBlock({
  code,
  title,
  meta,
  className = "",
  wrap,
}: {
  code: string;
  title?: string;
  meta?: string;
  className?: string;
  wrap?: boolean;
}) {
  const lines = code.replace(/^\n+|\n+$/g, "").split("\n");
  return (
    <div
      className={`overflow-hidden rounded-[14px] bg-night text-white ring-1 ring-inset ring-white/[0.06] ${className}`}
    >
      {title ? (
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
          </span>
          <span className="t-mono truncate text-[0.7rem] text-white/55">{title}</span>
          {meta ? <span className="t-mono ml-auto shrink-0 text-[0.66rem] text-white/55">{meta}</span> : null}
        </div>
      ) : null}
      {/* Wide screens scroll long lines sideways, so the block takes focus
          and a name for keyboard and screen reader users. */}
      <pre
        tabIndex={wrap ? undefined : 0}
        role={wrap ? undefined : "region"}
        aria-label={wrap ? undefined : title ? `Code: ${title}` : "Code example"}
        className={`t-mono px-4 py-4 text-[0.74rem] leading-[1.8] text-white/80 focus-visible:[outline-offset:-3px] md:text-[0.76rem] ${
          wrap
            ? "whitespace-pre-wrap break-words"
            : "whitespace-pre-wrap break-words md:overflow-x-auto md:whitespace-pre md:break-normal"
        }`}
      >
        <code>
          {lines.map((l, n) => (
            <span key={n} className="block min-h-[1.8em]">
              {highlight(l)}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
