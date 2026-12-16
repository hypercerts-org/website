import type { ReactNode } from "react";
import type { DocumentBlock, DocumentText as Text } from "@/lib/documents";

/* The text version of a document: its own words, block by block, with its
   headings as h3 under the page's "Text version" h2. Bold lead-ins stay in
   the sentence, set in darker ink as the PDF does. */

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`/g;

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const key = at;
    if (m[1] !== undefined) {
      out.push(
        <strong key={key} className="font-[500] text-ink">
          {inline(m[1])}
        </strong>,
      );
    } else if (m[2] !== undefined) {
      out.push(
        <a
          key={key}
          href={m[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/30 decoration-1 underline-offset-[4px] transition-colors hover:decoration-ink"
        >
          {m[2]}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>,
      );
    } else {
      out.push(
        <code key={key} className="t-mono text-ink">
          {m[4]}
        </code>,
      );
    }
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Block({ block }: { block: DocumentBlock }) {
  switch (block.kind) {
    case "heading":
      return (
        <h3 className="mt-12 text-[1.32rem] font-[450] leading-snug tracking-[-0.015em] text-ink first:mt-0">
          {block.text}
        </h3>
      );
    case "paragraph":
      return <p className="t-body mt-4 text-ink-2">{inline(block.text)}</p>;
    case "list":
      return (
        <ul className="t-body mt-4 list-disc space-y-3 pl-5 text-ink-2 marker:text-ink-3">
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {inline(item)}
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="t-body mt-4 list-decimal space-y-2 pl-6 text-ink-2 marker:text-ink-3">
          {block.items.map((s) => (
            <li key={s.name} className="pl-1">
              <span className="font-[500] text-ink">{s.name}</span>
              {s.runByUs ? " (run by us)" : ""}: {inline(s.text)}
            </li>
          ))}
        </ol>
      );
    case "table": {
      /* The first column names the row, the last is a status. On a phone
         the status moves under the cell before it, so the descriptions keep
         room to read. */
      const status = block.head.length - 1;
      return (
        <div className="mt-6 overflow-x-auto">
          <table className="t-small w-full border-collapse text-left text-ink-2">
            <thead>
              <tr className="border-b border-ink/20">
                {block.head.map((h, i) =>
                  h ? (
                    <th
                      key={h}
                      scope="col"
                      className={`t-label py-2 pr-4 font-normal text-ink-3 ${i === status ? "hidden sm:table-cell" : ""}`}
                    >
                      {h}
                    </th>
                  ) : (
                    <td key={i} />
                  ),
                )}
              </tr>
            </thead>
            {block.groups.map((g) => (
              <tbody key={g.name}>
                <tr>
                  <th
                    scope="colgroup"
                    colSpan={block.head.length}
                    className="border-b border-ink/20 pb-2 pr-4 pt-5 font-[500] text-ink"
                  >
                    {g.name}
                  </th>
                </tr>
                {g.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-line align-top">
                    {row.map((c, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="py-2.5 pr-4 font-normal text-ink">
                          {inline(c)}
                        </th>
                      ) : i === status ? (
                        <td key={i} className="hidden whitespace-nowrap py-2.5 pr-4 sm:table-cell">
                          {inline(c)}
                        </td>
                      ) : (
                        <td key={i} className="py-2.5 pr-4">
                          {inline(c)}
                          {i === status - 1 ? (
                            <span className="t-mono mt-1 block text-ink-3 sm:hidden">{inline(row[status])}</span>
                          ) : null}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      );
    }
  }
}

export function DocumentText({ text }: { text: Text }) {
  return (
    <div className="[&>*:first-child]:mt-0">
      {text.blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  );
}
