import { Field, RecordCard } from "@/components/records/RecordCard";
import { TextLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

type Rec = { nsid: string; note: string };

const questions: { q: string; recs: Rec[] }[] = [
  {
    q: "Who is this organization?",
    recs: [
      { nsid: "app.certified.actor.profile", note: "name, description, avatar" },
      { nsid: "app.certified.actor.organization", note: "legal name, type, locations, founding date" },
    ],
  },
  {
    q: "What did they do?",
    recs: [
      { nsid: "org.hypercerts.claim.activity", note: "the hypercert: title, scope, dates, places" },
      { nsid: "org.hypercerts.claim.contribution", note: "who did which part" },
      { nsid: "org.hypercerts.claim.rights", note: "rights and terms of use" },
    ],
  },
  {
    q: "Which project is it part of?",
    recs: [{ nsid: "org.hypercerts.collection", note: "projects, portfolios, rounds; they nest" }],
  },
  {
    q: "What's the evidence?",
    recs: [
      { nsid: "org.hypercerts.context.attachment", note: "updates, reports, documents" },
      { nsid: "org.hypercerts.context.measurement", note: "metric, unit, value, method" },
    ],
  },
  {
    q: "Who assessed it?",
    recs: [{ nsid: "org.hypercerts.context.evaluation", note: "evaluators, summary, optional score" }],
  },
  {
    q: "Who vouches for them?",
    recs: [
      { nsid: "app.certified.badge.definition", note: "what a badge means" },
      { nsid: "app.certified.badge.award", note: "who awarded it, valid from and until" },
      { nsid: "app.certified.badge.response", note: "the recipient accepts or declines" },
    ],
  },
  {
    q: "Who funded it?",
    recs: [{ nsid: "org.hypercerts.funding.receipt", note: "from, to, via, amount, what it was for" }],
  },
  {
    q: "Where?",
    recs: [
      { nsid: "app.certified.location", note: "coordinates, GeoJSON, H3" },
      { nsid: "org.hypercerts.entity.feature", note: "zones, plots, strata" },
    ],
  },
  {
    q: "How is it classified?",
    recs: [
      { nsid: "org.hypercerts.vocab.tag", note: "governed vocabulary terms" },
      { nsid: "org.hypercerts.workscope.tag", note: "scope of work" },
    ],
  },
  {
    q: "Do I agree with what others say about me?",
    recs: [{ nsid: "org.hypercerts.context.acknowledgement", note: "a two-way link, from your own repository" }],
  },
];

function Nsid({ nsid }: { nsid: string }) {
  const certified = nsid.startsWith("app.certified");
  const i = nsid.lastIndexOf(".");
  return (
    <span className="t-mono text-[0.8rem] tracking-[-0.01em]">
      <span className={certified ? "text-[#2a6f86]" : "text-accent"}>{nsid.slice(0, i + 1)}</span>
      <span className="text-ink">{nsid.slice(i + 1)}</span>
    </span>
  );
}

export function DataModel() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="model-title">
      <div className="panel panel-pad">
        <Label index="02" className="reveal">
          The records
        </Label>
        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+32px)]">
              <h2 id="model-title" className="t-display reveal max-w-[14ch]">
                A record for every question a funder asks
              </h2>
              <p className="t-lead reveal mt-8 max-w-[40ch] text-ink-2">
                Each record is written by the person who knows: the project, the evaluator, the
                network, the funder. Records point to each other, so an app can follow the links from
                a project to everything said about it.
              </p>
              <div className="reveal mt-8 flex flex-col gap-2.5 text-[0.86rem]">
                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="size-2 rounded-full bg-accent" aria-hidden />
                  <span className="t-mono text-accent">org.hypercerts.*</span>
                  <span className="text-ink-3">work, evidence, assessment, funding</span>
                </span>
                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="size-2 rounded-full bg-[#2a6f86]" aria-hidden />
                  <span className="t-mono text-[#2a6f86]">app.certified.*</span>
                  <span className="text-ink-3">identity and recognition</span>
                </span>
              </div>
              <div className="reveal mt-10">
                <TextLink href={`${links.lexicon}/blob/main/SCHEMAS.md`} external>
                  Every field, in the lexicon reference
                </TextLink>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7" data-stagger>
            {questions.map(({ q, recs }, n) => (
              <li
                key={q}
                className="reveal grid gap-4 border-t border-line py-6 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-8 lg:first:pt-1"
              >
                <p className="flex gap-3 text-[1.22rem] leading-snug tracking-[-0.018em]">
                  <span className="t-mono pt-[0.35em] text-[0.68rem] text-ink-3">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  {q}
                </p>
                <ul className="grid gap-2.5">
                  {recs.map((r) => (
                    <li key={r.nsid} className="min-w-0">
                      <span className="block truncate">
                        <Nsid nsid={r.nsid} />
                      </span>
                      <span className="block text-[0.88rem] leading-snug text-ink-3">{r.note}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Spotlight: funding receipts */}
      <div className="mt-[var(--gutter)] grid gap-[var(--gutter)] lg:grid-cols-12">
        <div className="panel panel-pad flex flex-col lg:col-span-6">
          <p className="t-label reveal text-ink-3">Spotlight</p>
          <h3 className="t-title reveal mt-8 max-w-[18ch]">Funding receipts: who funded what, and through whom</h3>
          <p className="t-body reveal mt-6 max-w-[52ch] text-ink-2">
            A receipt records a payment from a sender to a recipient. Any party may write it: the
            funder, the platform or the project. The sender may stay anonymous. Another funder&apos;s
            diligence then becomes a signal for the next one.
          </p>
          <ul className="mt-8 grid gap-3 text-[0.96rem] text-ink-2" data-stagger>
            {[
              "Gross and net amounts, in any currency, on any payment rail",
              "The platform or processor it went through, and what it was for",
              "Donations, matches and grants, told apart",
              "Regranting as two receipts: into the intermediary, and onward",
            ].map((t) => (
              <li key={t} className="reveal flex gap-3">
                <span className="mt-[0.62em] size-1 shrink-0 rounded-full bg-ember" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
          <p className="t-statement reveal mt-auto pt-12 text-[clamp(1.15rem,1.6vw,1.5rem)]">
            Hypercerts doesn&apos;t move money.{" "}
            <span className="tone-2">Payment platforms do. Receipts record it.</span>
          </p>
        </div>

        <div className="panel grain relative min-h-[520px] overflow-hidden lg:col-span-6">
          <GradientField preset="ember" seed={5} speed={0.6} />
          <div className="relative z-10 flex h-full items-center justify-center p-[var(--pad)]">
            <RecordCard kind="receipt" author="commons-round.example" className="reveal w-full max-w-[420px]">
              <p className="text-[1.15rem] leading-snug tracking-[-0.015em]">120.00 USD, matched</p>
              <div className="mt-4 grid gap-2">
                <Field k="from" v={<span className="text-ink-3">omitted, anonymous</span>} />
                <Field k="to" v={<span className="t-mono text-[0.74rem]">did:plc:riverbank…</span>} />
                <Field k="via" v={<span className="t-mono text-[0.74rem]">did:plc:commons-round…</span>} />
                <Field k="type" v="donation" />
                <Field k="amount" v="120.00 USD" />
                <Field k="netAmount" v="116.20 USD" />
                <Field k="paymentRail" v="card" />
                <Field k="for" v={<span className="t-mono text-[0.74rem]">→ claim.activity</span>} />
                <Field k="occurredAt" v={<span className="t-mono text-[0.74rem]">2026-07-14T09:12Z</span>} />
              </div>
            </RecordCard>
          </div>
        </div>
      </div>
    </section>
  );
}
