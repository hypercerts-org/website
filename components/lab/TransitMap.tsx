import type { CSSProperties, ReactNode } from "react";
import { APPS, P, type Piece } from "./infra";

/*
  Variant C: a transit map. One loop with two lines on it: the write line
  (apps to repositories, along the top) and the read line (repositories back
  to apps, along the bottom), plus a signal branch through the labelers and
  feeds. Hollow stations are in development. Lines are SVG; labels are HTML,
  placed in % of the same box, so they stay crisp at any width. Below xl the
  map becomes a strip map, the way a route is drawn inside a train.
*/

const W = 1200;
const H = 520;
const WRITE = "#e4572e";
const READ = "#1e9a7a";
const SIGNAL = "#8b7fd6";

const pos = (x: number, y: number): CSSProperties => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

function Name({ job, name, align = "center" }: { job: string; name: string; align?: "center" | "left" | "right" }) {
  return (
    <span className={`block ${align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left"}`}>
      <span className="block text-[0.92rem] leading-tight tracking-[-0.01em] text-ink">{job}</span>
      <span className="t-mono mt-0.5 block text-[0.66rem] leading-tight text-ink-3">{name}</span>
    </span>
  );
}

/* A label anchored to a point: centred above, centred below, or to a side. */
function At({
  x,
  y,
  place,
  children,
  width = 170,
}: {
  x: number;
  y: number;
  place: "above" | "below" | "left" | "right";
  children: ReactNode;
  width?: number;
}) {
  const t = {
    above: "translate(-50%, calc(-100% - 16px))",
    below: "translate(-50%, 16px)",
    left: "translate(calc(-100% - 22px), -50%)",
    right: "translate(22px, -50%)",
  }[place];
  return (
    <div className="absolute" style={{ ...pos(x, y), transform: t, width: `${(width / W) * 100}%` }}>
      {children}
    </div>
  );
}

function Station({ x, y, dev = false }: { x: number; y: number; dev?: boolean }) {
  return dev ? (
    <circle cx={x} cy={y} r="9" fill="#fff" stroke="#c88a12" strokeWidth="3" strokeDasharray="4 3" />
  ) : (
    <circle cx={x} cy={y} r="9" fill="#fff" stroke="#121211" strokeWidth="3.5" />
  );
}

function Chevron({ x, y, angle, color }: { x: number; y: number; angle: number; color: string }) {
  return (
    <path
      d="M-5 -6 L3 0 L-5 6"
      transform={`translate(${x} ${y}) rotate(${angle})`}
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.9"
    />
  );
}

function LoopMap() {
  // the loop: left x=240, right x=980, top y=140, bottom y=360, corners r=50
  const write = "M240 215 V190 Q240 140 290 140 H930 Q980 140 980 190 V250";
  const read = "M980 250 V310 Q980 360 930 360 H290 Q240 360 240 310 V285";
  const signal = "M620 360 V410 Q620 440 590 440 H245 Q215 440 215 410 V285";
  const entry = "M430 140 V72";
  return (
    <div className="relative mx-auto w-full" style={{ aspectRatio: `${W} / ${H}` }} aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
        <path d={signal} fill="none" stroke={SIGNAL} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d={read} fill="none" stroke={READ} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d={write} fill="none" stroke={WRITE} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d={entry} fill="none" stroke={WRITE} strokeWidth="6" strokeDasharray="2 9" strokeLinecap="round" />

        <Chevron x={560} y={140} angle={0} color="#fff" />
        <Chevron x={720} y={360} angle={180} color="#fff" />
        <Chevron x={440} y={440} angle={180} color="#fff" />

        {/* write line */}
        <Station x={430} y={140} />
        <Station x={680} y={140} />
        <Station x={430} y={64} dev />
        {/* read line */}
        <Station x={820} y={360} />
        <Station x={620} y={360} />
        <Station x={430} y={360} />
        <Station x={322} y={360} dev />
        {/* signal branch */}
        <Station x={510} y={440} />
        <Station x={360} y={440} />

        {/* interchanges */}
        <rect x="199" y="214" width="58" height="72" rx="24" fill="#fff" stroke="#121211" strokeWidth="3.5" />
        <rect x="961" y="214" width="38" height="72" rx="19" fill="#fff" stroke="#121211" strokeWidth="3.5" />
      </svg>

      <At x={199} y={250} place="left" width={180}>
        <span className="block text-right">
          <span className="block text-[1.05rem] tracking-[-0.015em] text-ink">Apps</span>
          <span className="mt-1 block text-[0.82rem] leading-snug text-ink-2">{APPS.join(", ")}, and yours</span>
        </span>
      </At>
      <At x={999} y={250} place="right" width={180}>
        <span className="block">
          <span className="block text-[1.05rem] tracking-[-0.015em] text-ink">Repositories</span>
          <span className="mt-1 block text-[0.82rem] leading-snug text-ink-2">Certified PDSs, or any AT Protocol server</span>
        </span>
      </At>

      <At x={430} y={140} place="below">
        <Name job={P.signin.job} name={P.signin.host} />
      </At>
      <At x={680} y={140} place="below">
        <Name job={P.groups.job} name={P.groups.name} />
      </At>
      <At x={430} y={64} place="right" width={240}>
        <Name job={P.entryway.job} name="Entryway, in development" align="left" />
      </At>

      <At x={820} y={360} place="above">
        <Name job={P.relay.job} name={P.relay.name} />
      </At>
      <At x={620} y={360} place="above">
        <Name job={P.jetstream.job} name={P.jetstream.name} />
      </At>
      <At x={430} y={360} place="above">
        <Name job={P.api.job} name={P.api.name} />
      </At>
      <At x={322} y={360} place="below" width={150}>
        <Name job={P.sdk.job} name="SDK, in development" />
      </At>

      <At x={510} y={440} place="below">
        <Name job={P.labelers.job} name={P.labelers.name} />
      </At>
      <At x={360} y={440} place="below">
        <Name job={P.feeds.job} name={P.feeds.name} />
      </At>
    </div>
  );
}

/* The strip map: the same route as a vertical list. Also the text alternative. */
type Stop = { piece?: Piece; title?: string; sub?: string; line: "write" | "read" | "signal"; hub?: boolean };

const strip: Stop[] = [
  { title: "Apps", sub: `${APPS.join(", ")}, and yours`, line: "write", hub: true },
  { piece: P.signin, line: "write" },
  { piece: P.entryway, line: "write" },
  { piece: P.groups, line: "write" },
  { title: "Repositories", sub: "Certified PDSs, or any AT Protocol server", line: "write", hub: true },
  { piece: P.relay, line: "read" },
  { piece: P.jetstream, line: "read" },
  { piece: P.labelers, line: "signal" },
  { piece: P.feeds, line: "signal" },
  { piece: P.api, line: "read" },
  { piece: P.sdk, line: "read" },
  { title: "Back to the apps", sub: "Every addition starts the loop again", line: "read", hub: true },
];

const LINE = { write: WRITE, read: READ, signal: SIGNAL };
/* darker shades of the line colours, for text (4.5:1 on white) */
const LINE_TEXT = { write: "#b23a17", read: "#0a6e55", signal: "#5b4fb0" };
const LINE_NAME = { write: "Write line", read: "Read line", signal: "Signal branch" };

function Strip() {
  return (
    <ol className="xl:sr-only">
      {strip.map((s, i) => {
        const dev = s.piece?.status === "dev";
        const branch = s.line === "signal";
        const first = i === 0;
        const last = i === strip.length - 1;
        return (
          <li key={i} className={`relative flex gap-4 pb-6 last:pb-0 ${branch ? "pl-8" : ""}`}>
            {branch ? (
              <span className="absolute bottom-0 left-[11px] top-0 w-[6px]" style={{ background: READ }} aria-hidden />
            ) : null}
            <span className="relative w-6 shrink-0" aria-hidden>
              <span
                className={`absolute left-1/2 w-[6px] -translate-x-1/2 ${first ? "top-3" : "top-0"} ${last ? "h-3" : "bottom-[-24px]"}`}
                style={{ background: LINE[s.line] }}
              />
              <span
                className={`absolute left-1/2 top-1 -translate-x-1/2 bg-white ${
                  s.hub ? "h-5 w-6 rounded-[10px] border-[3px] border-ink" : "size-4 rounded-full border-[3px]"
                } ${dev ? "border-dashed border-[#c88a12]" : s.hub ? "" : "border-ink"}`}
              />
            </span>
            <span className="min-w-0">
              {first || strip[i - 1].line !== s.line ? (
                <span className="t-label mb-1 block text-[0.6rem]" style={{ color: LINE_TEXT[s.line] }}>
                  {LINE_NAME[s.line]}
                </span>
              ) : null}
              <span className="block text-[1rem] leading-snug tracking-[-0.01em] text-ink">{s.piece?.job ?? s.title}</span>
              <span className="t-mono mt-0.5 block text-[0.68rem] leading-snug text-ink-3">
                {s.piece ? `${s.piece.name}${dev ? ", in development" : ""}` : s.sub}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function TransitMap() {
  return (
    <div>
      <div className="hidden xl:block">
        <LoopMap />
      </div>
      <Strip />
      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.84rem] text-ink-2" aria-hidden>
        {(["write", "read", "signal"] as const).map((l) => (
          <li key={l} className="flex items-center gap-2">
            <span className="h-[5px] w-6 rounded-full" style={{ background: LINE[l] }} />
            {LINE_NAME[l]}
          </li>
        ))}
        <li className="flex items-center gap-2">
          <span className="size-3.5 rounded-full border-[3px] border-dashed border-[#c88a12] bg-white" />
          In development
        </li>
      </ul>
    </div>
  );
}
