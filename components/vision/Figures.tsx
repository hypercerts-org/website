import { AtprotoMark, CertifiedMark, Mark } from "@/components/brand/Logo";
import { RecordCard } from "@/components/records/RecordCard";
import { Figure } from "./Prose";

/* 01: what checking costs at each grant size. Mid-sized grants carry the
   heaviest share; large ones can afford it but pay again with every funder. */
export function DiligenceFigure() {
  const rows = [
    { amount: "$100", note: "Trust is enough", fill: 0, tone: "#1e9a7a", label: "No checks needed" },
    {
      amount: "$10,000 to $50,000",
      note: "A proper check is costly next to the grant",
      fill: 55,
      tone: "#e4572e",
      hot: true,
      label: "A large share of the grant",
    },
    {
      amount: "$30 million",
      note: "Diligence is affordable, but every funder repeats it",
      fill: 5,
      repeat: 3,
      tone: "#1e9a7a",
      label: "Small, but paid again by each funder",
    },
  ];
  return (
    <Figure caption="The cost of checking, relative to the size of the grant. Illustrative.">
      <ul className="grid gap-1.5 sm:grid-cols-3">
        {rows.map((r) => (
          <li
            key={r.amount}
            className={`flex flex-col justify-between gap-6 rounded-[14px] p-4 md:p-5 ${
              r.hot ? "bg-white shadow-[0_0_0_1px_rgba(228,87,46,0.25),0_18px_36px_-24px_rgba(228,87,46,0.55)]" : "bg-white/60"
            }`}
          >
            <div>
              <p className="t-num text-[1.35rem] leading-tight tracking-[-0.025em] text-ink">{r.amount}</p>
              <p className="mt-1.5 text-[0.92rem] leading-snug text-ink-2">{r.note}</p>
            </div>
            <div>
              <div className="flex h-1.5 gap-[3px] overflow-hidden rounded-full bg-ink/[0.07]" aria-hidden>
                {r.fill > 0 ? (
                  Array.from({ length: r.repeat ?? 1 }, (_, i) => (
                    <div key={i} className="h-full rounded-full" style={{ width: `${r.fill}%`, background: r.tone }} />
                  ))
                ) : (
                  <div className="h-full w-full bg-[repeating-linear-gradient(90deg,rgba(18,18,17,0.18)_0_3px,transparent_3px_8px)]" />
                )}
              </div>
              <p className="t-label mt-2 text-[0.64rem] text-ink-3">{r.label}</p>
            </div>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
      <path
        d="m8 1.5 1.9 4.1 4.4.5-3.3 3 .9 4.4L8 11.3l-3.9 2.2.9-4.4-3.3-3 4.4-.5z"
        fill="currentColor"
      />
    </svg>
  );
}

/* 02: a reputation that stays on the platform, and one that travels. */
export function TrustFigure() {
  return (
    <Figure caption="Left: a rating that only exists inside one app. Right: an endorsement as a record. Illustrative.">
      <div className="grid gap-1.5 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-8 rounded-[14px] bg-white/60 p-4 md:p-5">
          <p className="t-label text-ink-3">On a platform</p>
          <div>
            <div className="flex items-center gap-1 text-ink">
              <Star />
              <Star />
              <Star />
              <Star />
              <Star />
              <span className="t-num ml-2 text-[1.05rem]">4.9</span>
            </div>
            <p className="mt-1 text-[0.92rem] text-ink-2">30 reviews, readable on one site</p>
          </div>
          <div className="flex items-center gap-2 border-t border-ink/[0.07] pt-3 text-[0.85rem] text-ink-3">
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden>
              <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
              <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" strokeWidth="1.3" />
            </svg>
            Leave, and it stays behind
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 rounded-[14px] bg-[linear-gradient(160deg,#e3f1e8,#f4f1dc)] p-3 md:p-4">
          <p className="t-label px-1 pt-1 text-ink-3">On an open network</p>
          <RecordCard kind="badge" author="peer-network.example" compact>
            <p className="text-[0.98rem] leading-snug tracking-[-0.01em]">Endorsed: Riverbank food forest</p>
            <p className="mt-1 text-[0.8rem] text-ink-3">Visited twice in 2026. Strong community ties.</p>
          </RecordCard>
          <p className="flex items-center gap-2 px-1 pb-1 text-[0.85rem] text-ink-2">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            Any app can read it. It stays with its author.
          </p>
        </div>
      </div>
    </Figure>
  );
}

/* 03: the three layers, in one glance. */
export function StackFigure() {
  const layers = [
    {
      name: "Hypercerts",
      role: "The protocol",
      ns: "org.hypercerts.*",
      body: "Shared records for the work, its evidence, evaluations and funding",
      mark: true,
    },
    {
      name: "Certified",
      role: "The infrastructure",
      ns: "app.certified.*",
      body: "Accounts that work across platforms, organization accounts, profiles and sign-in",
      certified: true,
    },
    {
      name: "AT Protocol",
      role: "The open network",
      ns: "atproto.com",
      body: "Repositories their authors control, shared by apps with more than 40 million users",
    },
  ];
  return (
    <Figure caption="Hypercerts records work on any AT Protocol account. Nobody needs Certified to use Hypercerts.">
      <ol className="grid gap-1.5">
        {layers.map((l) => (
          <li
            key={l.name}
            className="grid grid-cols-[2.25rem_1fr] items-start gap-x-4 gap-y-1 rounded-[14px] bg-white p-4 md:grid-cols-[2.25rem_9.5rem_1fr] md:items-center md:p-5"
          >
            <span className="row-span-2 flex size-9 items-center justify-center md:row-span-1">
              {l.mark ? (
                <Mark className="size-9" />
              ) : "certified" in l && l.certified ? (
                <CertifiedMark className="size-9" />
              ) : (
                <AtprotoMark className="size-9" />
              )}
            </span>
            <div>
              <p className="text-[1.08rem] leading-tight tracking-[-0.015em] text-ink">{l.name}</p>
              <p className="t-label mt-1 text-[0.64rem] text-ink-3">{l.role}</p>
            </div>
            <div className="col-start-2 md:col-start-3">
              <p className="text-[0.93rem] leading-snug text-ink-2">{l.body}</p>
              <p className="t-mono mt-1 text-[0.72rem] text-ink-3">{l.ns}</p>
            </div>
          </li>
        ))}
      </ol>
    </Figure>
  );
}
