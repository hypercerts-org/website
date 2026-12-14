import { Field, RecordCard } from "@/components/records/RecordCard";
import { Label } from "@/components/ui/Section";

/* Which fields go to the shared layer, and which stay home. Illustrative. */
const fields: { k: string; v: string; shared: boolean; as?: string }[] = [
  { k: "Name", v: "Northside Bakery Cooperative", shared: true, as: "profile" },
  { k: "Location", v: "Leeds, United Kingdom", shared: true, as: "profile" },
  { k: "Logo and description", v: "logo.png, 2 lines", shared: true, as: "profile" },
  { k: "Membership", v: "Since May 2024", shared: true, as: "badge" },
  { k: "Contact person", v: "Maria, maria@…", shared: false },
  { k: "Internal notes", v: "Renewal call in March", shared: false },
];

function Lock() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden>
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

const steps = [
  { t: "Seed once", b: "Create an account for each member, seeded from data you already hold." },
  { t: "Keep your database", b: "Sync it from the records. For shared fields, the shared record becomes the source of truth." },
  { t: "Private stays private", b: "Contact details, notes and anything sensitive stay in your own systems." },
  { t: "Publish what you know", b: "Badges, memberships and assessments, under your name, readable by anyone." },
];

export function PlatformsDatabase() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="p-db">
      <div className="panel panel-pad bg-tone">
        <Label index="03" className="reveal">
          Joining without migrating
        </Label>
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 id="p-db" className="t-display reveal lg:col-span-6">
            Nobody gives up a database
          </h2>
          <p className="t-lead reveal text-ink-2 lg:col-span-6">
            You don&apos;t move your data anywhere. You add a shared layer next to the systems you
            already run, decide which fields belong in it, and keep the rest at home.
          </p>
        </div>

        {/* The split */}
        <div className="mt-14 grid gap-[var(--gutter)] md:mt-20 lg:grid-cols-12">
          <div className="reveal rounded-[18px] bg-white p-5 md:p-7 lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <p className="t-label text-ink-2">Your database</p>
              <p className="t-mono text-[0.7rem] text-ink-3">stays where it is</p>
            </div>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {fields.map((f) => (
                <li key={f.k} className="grid grid-cols-[1fr_auto] items-center gap-4 py-3 sm:grid-cols-[150px_1fr_auto]">
                  <span className="t-mono text-[0.74rem] text-ink-3">{f.k}</span>
                  <span className={`hidden truncate text-[0.94rem] sm:block ${f.shared ? "text-ink" : "text-ink-2"}`}>{f.v}</span>
                  {f.shared ? (
                    <span className="inline-flex items-center gap-1.5 justify-self-end rounded-[6px] bg-accent-soft px-2.5 py-1 text-[0.74rem] text-accent">
                      Shared as {f.as}
                      <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden>
                        <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 justify-self-end rounded-[6px] bg-tone px-2.5 py-1 text-[0.74rem] text-ink-2">
                      <Lock />
                      Stays with you
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal relative flex flex-col justify-center gap-3 overflow-hidden rounded-[18px] bg-[linear-gradient(160deg,#e3f1e9,#cfe9dc_55%,#b9dfc9)] p-5 md:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <p className="t-label text-ink-2">Shared records</p>
              <p className="t-mono text-[0.7rem] text-ink-3">any platform can read</p>
            </div>
            <RecordCard kind="profile" author="northside.localfood.example" compact>
              <p className="text-[1rem] leading-tight tracking-[-0.015em]">Northside Bakery Cooperative</p>
              <div className="mt-2 space-y-1">
                <Field k="location" v="Leeds, United Kingdom" />
                <Field k="logo" v="logo.png" />
              </div>
            </RecordCard>
            <RecordCard kind="badge" author="localfood.example" compact>
              <p className="text-[0.92rem] leading-snug">Member, Local Food Network</p>
              <div className="mt-2">
                <Field k="validFrom" v="2024-05-01" />
              </div>
            </RecordCard>
          </div>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:mt-20 lg:grid-cols-4" data-stagger>
          {steps.map((s, i) => (
            <li key={s.t} className="reveal border-t border-ink/15 pt-5">
              <span className="t-mono text-[0.72rem] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-[1.22rem] leading-tight tracking-[-0.018em]">{s.t}</h3>
              <p className="t-body mt-2 text-ink-2">{s.b}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
