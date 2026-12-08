import { FAQ, type FaqItem } from "../FAQ";
import { Label } from "@/components/ui/Section";

export const fundersFaq: FaqItem[] = [
  {
    q: "Does Hypercerts move money?",
    a: "No. Your platform or payment provider handles the money, as it does today. A funding receipt records that a payment happened: who funded what, when and how much. Donors can stay anonymous.",
  },
  {
    q: "Who decides what counts as impact?",
    a: "The Foundation doesn't decide who to trust or what counts. Organizations, funders, networks and evaluators say what they know under their own names, and you choose whose word you rely on.",
  },
  {
    q: "Is this a credit score for good causes?",
    a: "No. There is no single score and no approved list. Every signal carries the name of whoever issued it, and two funders can read the same records and weigh them differently.",
  },
  {
    q: "What about our grantees' data?",
    a: "Records published today are public, like a website. Keep sensitive material, such as due diligence reports, in your own systems. Private data sharing, which will let an organization choose who sees a record, is in development.",
  },
  {
    q: "Isn't this one more platform to feed?",
    a: "It is the opposite. A project keeps one record that many funders can read, instead of filling in the same form for each of them. You keep your own grant-making tools and process.",
  },
  {
    q: "Is this crypto?",
    a: "No. Hypercerts was previously built on blockchain technology, but it isn't needed anymore. Records live on AT Protocol, an open network with more than 40 million users, and their authors can correct or delete them.",
  },
  {
    q: "Who else is here?",
    a: "Ma Earth ran its July 2026 round on Certified accounts and Hypercerts records. GainForest, Silvi and Restor have connected or are on their way, and networks of social enterprises are joining through the Good Market digital commons. It is early, and every funder who records grants makes the next decision easier.",
  },
];

export function FundersFaq() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="f-faq">
      <div className="panel panel-pad">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label index="05" className="reveal">
              Questions
            </Label>
            <h2 id="f-faq" className="t-title reveal mt-10 max-w-[12ch] md:mt-14">
              What funders ask us first
            </h2>
            <p className="t-body reveal mt-6 max-w-[34ch] text-ink-2">
              Something else on your mind? Write to{" "}
              <a href="mailto:team@hypercerts.org" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                team@hypercerts.org
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <FAQ items={fundersFaq} />
          </div>
        </div>
      </div>
    </section>
  );
}
