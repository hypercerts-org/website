import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ArrowUpRight } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { serializeJsonLd } from "@/lib/jsonLd";
import { pageOpenGraph } from "@/lib/metadata";
import { links, siteUrl } from "@/lib/site";

const description =
  "Get in touch with the Hypercerts Foundation, whether you fund valuable work, run a platform or network, or build on the protocol.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...pageOpenGraph("contact"),
    title: "Contact | Hypercerts",
    description,
    url: "/contact",
  },
};

const ext = "text-ink underline decoration-ink/25 underline-offset-[4px] transition-colors hover:decoration-ink";

const faqs: { question: string; answer: string; rich?: ReactNode }[] = [
  {
    question: "What is Hypercerts?",
    answer:
      "Hypercerts is an open protocol to connect projects with those who review them, vouch for them, and back them, creating the trust it takes to fund what matters. Shared data formats, usage guidance, and supporting infrastructure make project records and the signals around them reusable across compatible applications and agents, rather than keeping them inside one platform.",
  },
  {
    question: "What problem does it solve?",
    answer:
      "Applying for funding is bureaucratic: projects explain the same work again and again, on each funder's own forms, and even the most effective projects often don't know where next year's money will come from. Funders and networks struggle to reuse what others already know. Hypercerts makes that information attributable and reusable, so evidence and trust can accumulate over time instead of starting from scratch with every funding process.",
  },
  {
    question: "What is a hypercert?",
    answer:
      "A hypercert is a record of work: who did what, when and where. Evidence, evaluations, endorsements and funding records from other people and organizations can point to it over time. Publishing a hypercert does not, by itself, verify the work or its impact.",
  },
  {
    question: "Who decides whether the information is trustworthy?",
    answer:
      "Hypercerts does not impose a single evaluator or universal impact score. Communities, experts, certifiers, and other organizations can contribute evidence and assessments, and each application or funder decides which signals to trust. Attribution helps readers understand where information came from; it does not automatically make a claim true.",
  },
  {
    question: "What role does AI play?",
    answer:
      "A polished proposal now takes minutes to write, so a strong application no longer proves much, and funders need signals from outside it. At the same time, funders and platforms are starting to use AI to screen applications, rank projects and recommend where funding goes. That can help, if these systems know what to trust. Hypercerts records are structured and attributable: people and AI agents alike can read them, inspect the evidence behind them, and see who contributed each assessment. Hypercerts does not verify impact or make funding decisions itself. It provides open, shared context for the people and systems that do.",
  },
  {
    question: "Do we need to replace our existing platform?",
    answer:
      "No. An integration can begin with a limited set of public records while your existing systems continue to manage private and operational data. The goal is to make useful information reusable across applications, not require every organization to adopt the same platform or move its entire database.",
  },
  {
    question: "Do I need a blockchain or cryptocurrency to use Hypercerts?",
    answer:
      "No. Hypercerts was previously built on blockchain technology, but it isn't needed anymore. Hypercerts records are built on AT Protocol, the open protocol also used by Bluesky, which provides portable identities and signed data repositories. Applications can use different payment systems where needed; blockchain transactions and cryptocurrency are not required to publish or use Hypercerts records.",
    rich: (
      <>
        No. Hypercerts was previously built on blockchain technology, but it isn&apos;t needed anymore.
        Hypercerts records are built on{" "}
        <a href={links.atproto} target="_blank" rel="noopener noreferrer" className={ext}>
          AT Protocol
        </a>
        , the open protocol also used by Bluesky, which provides portable identities and signed data
        repositories. Applications can use different payment systems where needed; blockchain
        transactions and cryptocurrency are not required to publish or use Hypercerts records.
      </>
    ),
  },
  {
    question: "What kinds of work can use Hypercerts?",
    answer:
      "Hypercerts is designed to support valuable work such as local energy, community land regeneration, journalism, and AI safety research. The relevant evidence and evaluation methods differ by domain. Ma Earth's regenerative-land funding rounds provide a concrete example of the infrastructure in use.",
  },
  {
    question: "Is Hypercerts free to use?",
    answer:
      "Hypercerts is open and free to build on. Running an application may still involve costs for hosting, third-party services, payment processing, or integration support. Those costs depend on the services and providers you choose.",
  },
  {
    question: "How can I get started?",
    answer:
      "If you're building an application, start with the documentation to understand the protocol and the available integration paths. If you're a project, funder, network, or evaluator, contact us about your workflow and what you want to achieve. We can help identify whether an existing application or a focused integration is the right starting point.",
    rich: (
      <>
        If you&rsquo;re building an application, start with the{" "}
        <a href={links.docs} target="_blank" rel="noopener noreferrer" className={ext}>
          documentation
        </a>{" "}
        to understand the protocol and the available integration paths. If you&rsquo;re a project,
        funder, network, or evaluator, contact us about your workflow and what you want to achieve.
        We can help identify whether an existing application or a focused integration is the right
        starting point.
      </>
    ),
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteUrl}/contact#faq`,
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const elsewhere = [
  {
    label: "Community",
    title: "Join the Telegram group",
    body: "Updates, questions and help from the team and the people building with Hypercerts.",
    href: links.telegram,
  },
  {
    label: "Code",
    title: "Follow along on GitHub",
    body: "Lexicons, the Hypercerts API, Certified services and more, developed in the open.",
    href: links.github,
  },
  {
    label: "Docs",
    title: "Read the Guide",
    body: "How the records fit together, and the integration paths for apps and platforms.",
    href: links.guide,
  },
];

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }} />
      <p className="sr-only">
        Contact the Hypercerts Foundation to fund, integrate with, or build on Hypercerts. Write to
        team@hypercerts.org, join the Telegram community, or explore the GitHub repositories.
      </p>

      <section className="frame mt-[var(--gutter)]" aria-labelledby="contact-title">
        <div className="grid gap-[var(--gutter)] lg:grid-cols-12">
          {/* Who it's for */}
          <div className="panel panel-pad flex flex-col lg:col-span-5">
            <Label index="00" className="rise">
              Contact
            </Label>
            <h1 id="contact-title" className="t-display rise mt-14 md:mt-20">
              Start a conversation
            </h1>
            <p className="t-lead rise mt-6 max-w-[38ch] text-ink-2" style={{ ["--d" as string]: "80ms" }}>
              Tell us a little about your work, and we&rsquo;ll help find a useful next step.
            </p>

            <p className="rise mt-12 border-t border-line pt-5 text-[0.95rem] text-ink-2 lg:mt-auto" style={{ ["--d" as string]: "140ms" }}>
              Prefer email?{" "}
              <a href={`mailto:${links.email}`} className={ext}>
                {links.email}
              </a>
            </p>
          </div>

          {/* The form, on a field */}
          {/* Small screens: a plain tone panel, so the form card doesn't sit in a thin ring of colour. */}
          <div className="panel relative flex flex-col justify-center bg-tone sm:grain lg:col-span-7">
            <div className="absolute inset-0 hidden sm:block" aria-hidden>
              <GradientField preset="canopy" seed={11} speed={0.6} />
            </div>
            <div className="relative z-10 p-3 sm:p-[calc(var(--pad)*0.75)]">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Other ways in */}
      <section className="frame mt-[var(--gutter)]" aria-label="Other ways to reach us">
        <ul className="grid gap-[var(--gutter)] md:grid-cols-3" data-stagger>
          {elsewhere.map((e) => (
            <li key={e.title} className="reveal">
              <a
                href={e.href}
                target="_blank"
                rel="noopener noreferrer"
                className="panel group flex h-full flex-col gap-4 p-7 transition-colors duration-300 hover:bg-[#fbfbf9] md:p-8"
              >
                <span className="flex items-center justify-between">
                  <span className="t-label text-ink-3">{e.label}</span>
                  <span className="grid size-9 place-items-center rounded-full bg-tone transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </span>
                <span className="mt-6 text-[1.35rem] leading-[1.2] tracking-[-0.02em]">{e.title}</span>
                <span className="text-[0.97rem] leading-relaxed text-ink-2">{e.body}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="frame mt-[var(--gutter)]" aria-labelledby="faq-title">
        <div className="panel panel-pad">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
                <Label className="reveal">Questions</Label>
                <h2 id="faq-title" className="t-title reveal mt-8">
                  Common questions
                </h2>
                <p className="t-body reveal mt-5 max-w-[34ch] text-ink-2">
                  Something else on your mind? Ask it in the form above, or in the{" "}
                  <a href={links.telegram} target="_blank" rel="noopener noreferrer" className={ext}>
                    Telegram group
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="border-b border-line">
                {faqs.map((f) => (
                  <details key={f.question} className="group reveal border-t border-line">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.3] tracking-[-0.015em] text-ink transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                      {f.question}
                      <span
                        className="relative mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-tone text-ink transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-white"
                        aria-hidden
                      >
                        <svg viewBox="0 0 12 12" className="size-3" fill="none">
                          <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </span>
                    </summary>
                    <p className="t-body max-w-[64ch] pb-7 pr-12 text-ink-2">{f.rich ?? f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
