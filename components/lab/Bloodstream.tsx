import type { ReactNode } from "react";
import { APPS } from "./infra";
import { HOOK, N, type Node2 } from "./infra2";
import s from "./lab.module.css";
import { Tile2 } from "./Tile2";

/*
  D3: two vessels, ordered by depth. What people touch is at the top, the
  repositories at the bottom. Writes run down the left vessel into the
  author's repository; reads run up the right one. The right vessel is wide
  below Jetstream (the relay's firehose, which the labelers follow) and thin
  above it (the filtered stream the indexer reads). The same layout works on
  a phone: two columns and the vessels between them.
*/

const hookNode: Node2 = {
  id: "hook",
  job: HOOK.label,
  name: "Group service calls a labeler",
  status: "explore",
  side: "certified",
  runBy: "",
  does: HOOK.note,
};

function Side({ children, side, row }: { children: ReactNode; side: "l" | "r"; row: number }) {
  return (
    <div className="relative" style={{ gridRow: row, gridColumn: side === "l" ? 1 : 3 }}>
      {children}
      {/* the stub that joins the card to its vessel */}
      <span
        className={`absolute top-1/2 h-[2px] w-3 -translate-y-1/2 ${side === "l" ? "-right-3 bg-[#ff8a5c]/80" : "-left-3 bg-[#5fd3a5]/80"}`}
        aria-hidden
      />
    </div>
  );
}

function Vessel({ from, to, side, width, color, up }: { from: number; to: number; side: "l" | "r"; width: number; color: string; up?: boolean }) {
  return (
    <span
      aria-hidden
      className={`${up ? s.vesselUp : s.vesselDown} rounded-full`}
      style={{
        gridColumn: 2,
        gridRow: `${from} / ${to}`,
        justifySelf: side === "l" ? "start" : "end",
        margin: side === "l" ? "0 0 0 12px" : "0 12px 0 0",
        width,
        backgroundColor: `${color}55`,
        backgroundImage: `repeating-linear-gradient(to bottom, ${color} 0 12px, transparent 12px 44px)`,
      }}
    />
  );
}

export function Bloodstream() {
  return (
    <figure>
      <div className="mx-auto max-w-[760px]" aria-hidden>
        <div className="grid grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] gap-y-2.5">
          {/* the vessels */}
          <Vessel from={1} to={9} side="l" width={6} color="#ff8a5c" />
          <Vessel from={1} to={6} side="r" width={4} color="#5fd3a5" up />
          <Vessel from={5} to={9} side="r" width={10} color="#5fd3a5" up />

          {/* top: what people touch */}
          <div className="relative z-10 rounded-[14px] bg-white px-4 py-3.5 text-ink" style={{ gridRow: 1, gridColumn: "1 / 4" }}>
            <p className="t-label text-[0.6rem] text-ink-3">Apps</p>
            <p className="mt-1.5 text-[0.95rem] leading-snug">{[...APPS, "certified.app"].join(", ")}, and yours</p>
          </div>

          <Side side="l" row={2}>
            <Tile2 n={N.signin} dark compact showHost={false} />
          </Side>
          <Side side="r" row={2}>
            <Tile2 n={N.sdk} dark compact showHost={false} />
          </Side>
          <Side side="l" row={3}>
            <Tile2 n={N.entryway} dark compact showHost={false} />
          </Side>
          <Side side="r" row={3}>
            <Tile2 n={N.feeds} dark compact showHost={false} />
          </Side>
          <Side side="l" row={4}>
            <Tile2 n={N.cgs} dark compact showHost={false} />
          </Side>
          <Side side="r" row={4}>
            <Tile2 n={N.api} dark compact showHost={false} />
          </Side>
          <Side side="l" row={5}>
            <Tile2 n={hookNode} dark compact showHost={false} />
          </Side>
          <Side side="r" row={5}>
            <div className="rounded-[12px] ring-2 ring-[#5fd3a5]/60">
              <Tile2 n={N.jetstream} dark compact showHost={false} />
            </div>
          </Side>
          <div className="self-center pr-2" style={{ gridRow: "6 / 8", gridColumn: 1 }}>
            <p className="text-[0.84rem] leading-snug text-mist">Writes land in the author&apos;s own repository, signed by its account.</p>
          </div>
          <Side side="r" row={6}>
            <Tile2 n={N.labelers} dark compact showHost={false} />
          </Side>
          <Side side="r" row={7}>
            <Tile2 n={N.relay} dark compact showHost={false} />
          </Side>

          {/* bottom: where the records live */}
          <div className="relative z-10 rounded-[14px] bg-night-3 p-3 ring-1 ring-inset ring-white/10" style={{ gridRow: 8, gridColumn: "1 / 4" }}>
            <p className="t-label px-1 text-[0.6rem] text-white/70">Repositories</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 md:grid-cols-3">
              <Tile2 n={N.certPds} dark compact showHost={false} />
              <Tile2 n={N.ownPds} dark compact showHost={false} />
              <Tile2 n={N.plc} dark compact showHost={false} className="col-span-2 md:col-span-1" />
            </div>
          </div>
          <div className="rounded-[14px] border border-dashed border-white/25 px-4 py-3" style={{ gridRow: 9, gridColumn: "1 / 4" }}>
            <p className="text-[0.9rem] text-white">Every record speaks the same lexicons</p>
            <p className="t-mono mt-1 text-[0.68rem] text-mist">org.hypercerts.* · app.certified.*</p>
          </div>
        </div>

        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.84rem] text-mist">
          <li className="flex items-center gap-2">
            <span className="h-[5px] w-6 rounded-full bg-[#ff8a5c]" />
            Down: writes
          </li>
          <li className="flex items-center gap-2">
            <span className="h-[9px] w-6 rounded-full bg-[#5fd3a5]" />
            Up: the relay&apos;s firehose
          </li>
          <li className="flex items-center gap-2">
            <span className="h-[4px] w-6 rounded-full bg-[#5fd3a5]" />
            Up: Jetstream&apos;s filtered stream
          </li>
        </ul>
      </div>
      <figcaption className="sr-only">
        Writes go down: apps sign people in with Certified (an entryway for any server is in development), the
        Certified Group Service lets members act for an organization, and every record lands in its author&apos;s
        repository, on a Certified PDS or the author&apos;s own. The PLC directory resolves each account&apos;s identity.
        Reads come up: the Hypercerts Relay collects every change as a firehose, which the labelers follow. Jetstream
        filters it to Hypercerts and Certified records for the API&apos;s indexer, which also feeds the Feed Service; the
        SDK, in development, sits on top for the apps. Being explored: the group service calling a labeler so that a
        membership becomes a badge. Every record uses the shared lexicons, org.hypercerts and app.certified.
      </figcaption>
    </figure>
  );
}
