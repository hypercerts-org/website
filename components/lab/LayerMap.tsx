import { CertifiedMark, Mark } from "@/components/brand/Logo";
import { Host, StatusTag } from "./bits";
import { APPS, P, SIDE_TINT, type Piece, type Side } from "./infra";

/*
  Variant B: the stack as bands, top (apps) to bottom (the open network),
  every piece with its status. The rails at the sides say which way data
  goes: writes go down into the author's repository, reads come up through
  the shared services.
*/

type Band = {
  name: string;
  note: string;
  side: Side | "apps";
  owner?: string;
  pieces: Piece[];
};

const bands: Band[] = [
  {
    name: "Apps and networks",
    note: "Each keeps its own product and brand.",
    side: "apps",
    pieces: [],
  },
  {
    name: "Read and build",
    note: "Find records across every account, with signals attached.",
    side: "hypercerts",
    owner: "Hypercerts",
    pieces: [P.api, P.feeds, P.labelers, P.sdk],
  },
  {
    name: "Carry",
    note: "Every new record collected once, for everyone.",
    side: "hypercerts",
    owner: "Hypercerts",
    pieces: [P.relay, P.jetstream],
  },
  {
    name: "Accounts and records",
    note: "Records stay in their author's repository.",
    side: "certified",
    owner: "Certified",
    pieces: [P.signin, P.groups, P.pds, P.entryway, P.privateData],
  },
  {
    name: "AT Protocol",
    note: "The open network underneath, shared with Bluesky and many other apps.",
    side: "network",
    pieces: [P.otherPds, P.plc],
  },
];

function Tile({ p }: { p: Piece }) {
  const dev = p.status === "dev";
  return (
    <li
      className={`flex min-h-[104px] flex-col rounded-[12px] bg-white p-3.5 md:min-h-[118px] md:p-4 ${
        dev ? "border border-dashed border-[#c88a12]" : "ring-1 ring-inset ring-ink/[0.06]"
      }`}
    >
      <p className="text-[1rem] leading-snug tracking-[-0.015em] text-ink">{p.job}</p>
      <p className="t-mono mt-1 break-words text-[0.68rem] leading-snug text-ink-3">
        {p.name}
        {p.host && p.host !== p.name ? (
          <span className="block">
            <Host>{p.host}</Host>
          </span>
        ) : null}
      </p>
      <div className="mt-auto pt-3">
        <StatusTag status={p.status} />
      </div>
    </li>
  );
}

function Rail({ dir }: { dir: "down" | "up" }) {
  const label = dir === "down" ? "Write: into your own repository" : "Read: from every repository at once";
  return (
    <div className="relative hidden w-8 shrink-0 xl:block" aria-hidden>
      <div className={`absolute inset-y-3 left-1/2 w-px -translate-x-1/2 ${dir === "down" ? "bg-[#e4572e]/60" : "bg-accent/60"}`} />
      <span
        className={`absolute left-1/2 size-2.5 -translate-x-1/2 rotate-45 ${
          dir === "down" ? "bottom-2 border-b border-r border-[#e4572e]" : "top-2 border-l border-t border-accent"
        }`}
      />
      <span
        className={`t-label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-panel px-2 py-1 text-[0.6rem] ${
          dir === "down" ? "text-[#b23a17]" : "text-accent"
        } [writing-mode:vertical-rl] ${dir === "down" ? "" : "rotate-180"}`}
      >
        {label}
      </span>
    </div>
  );
}

export function LayerMap() {
  return (
    <div className="flex gap-3">
      <Rail dir="down" />
      <ol className="grid min-w-0 flex-1 gap-1.5">
        {bands.map((b) => (
          <li
            key={b.name}
            className={`grid gap-4 rounded-[16px] p-4 ring-1 ring-inset ring-ink/[0.05] md:p-5 lg:grid-cols-[210px_1fr] lg:gap-6 ${
              b.side === "apps" ? "bg-[#f5f4f0]" : SIDE_TINT[b.side]
            }`}
          >
            <div className="flex flex-col">
              <p className="text-[1.08rem] tracking-[-0.015em] text-ink">{b.name}</p>
              <p className="mt-1 text-[0.9rem] leading-snug text-ink-2">{b.note}</p>
              {b.owner ? (
                <p className="mt-auto hidden items-center gap-2 pt-4 text-[0.84rem] text-ink-2 lg:flex">
                  {b.owner === "Certified" ? <CertifiedMark className="size-4" /> : <Mark className="size-4" />}
                  {b.owner}
                </p>
              ) : null}
            </div>
            {b.side === "apps" ? (
              <ul className="flex flex-wrap content-center gap-1.5">
                {[...APPS, "certified.app", "Your app"].map((a) => (
                  <li
                    key={a}
                    className={`rounded-[8px] bg-white px-3 py-2 text-[0.94rem] text-ink ring-1 ring-inset ring-ink/[0.07] ${
                      a === "Your app" ? "border border-dashed border-ink/30 bg-transparent ring-0" : ""
                    }`}
                  >
                    {a}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="grid grid-cols-2 gap-1.5 md:grid-cols-3 xl:grid-cols-5">
                {b.pieces.map((p) => (
                  <Tile key={p.name} p={p} />
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <Rail dir="up" />
    </div>
  );
}
