import { TextLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { links } from "@/lib/site";
import { FAQ, type FaqItem } from "../FAQ";

export const platformsFaq: FaqItem[] = [
  {
    q: "We don't have a platform yet. Where do we start?",
    a: "Start with our documentation, or reach out to us directly. If you don't have a tech team, we can help you build a platform, or run one on your behalf.",
    more: (
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <TextLink href={links.docs} external>
          Read the documentation
        </TextLink>
        <TextLink href="/contact">Get in touch</TextLink>
      </div>
    ),
  },
  {
    q: "We already have a platform. Do we have to rebuild it?",
    a: "No. Start with read: show what others have published about your members, with an API call. When you're ready, add sign-in, then write your badges and assessments from the app you already have.",
  },
  {
    q: "Our members won't sign up for another account.",
    a: "They don't have to. We can create accounts for your members in bulk, from data you already hold. Members taking over those accounts themselves is planned. Anyone who signs in uses an email and a one-time code, with no password.",
  },
  {
    q: "Do our users have to see Hypercerts or Certified?",
    a: "No. Your members use your product. Handles can sit on your own domain, and the shared records work behind the scenes. Certified is the name of our accounts and services, not a certification scheme.",
  },
  {
    q: "What about data protection?",
    a: "Records published today are public, so personal and sensitive data stays in your own database. A data processing agreement is available. Private data sharing, which will let an organization choose who sees a record, is in development.",
  },
  {
    q: "What does it cost?",
    a: "Certified accounts are free, and reading public records needs no key. Hosting, help with building, or running a platform on your behalf are arranged individually.",
  },
  {
    q: "Is this a blockchain?",
    a: "No. Hypercerts was previously built on blockchain technology, but it isn't needed anymore. Records live on AT Protocol, an open network with more than 40 million users, and their authors can correct or delete them.",
  },
  {
    q: "Who else is connected?",
    a: "Ma Earth ran its July 2026 round on Certified accounts and Hypercerts records. GainForest, Silvi and Restor have connected or are on their way, and networks of social enterprises are joining through the Good Market digital commons.",
  },
];

export function PlatformsFaq() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="p-faq">
      <div className="panel panel-pad">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label index="07" className="reveal">
              Questions
            </Label>
            <h2 id="p-faq" className="t-title reveal mt-10 max-w-[14ch] md:mt-14">
              What operators ask us first
            </h2>
            <p className="t-body reveal mt-6 max-w-[34ch] text-ink-2">
              Technical questions? The{" "}
              <a
                href={links.guide}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                Guide
              </a>{" "}
              covers the details, and{" "}
              <a href="mailto:team@hypercerts.org" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                team@hypercerts.org
              </a>{" "}
              covers the rest.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FAQ items={platformsFaq} />
          </div>
        </div>
      </div>
    </section>
  );
}
