import { TextLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { links } from "@/lib/site";

const milestones = [
  {
    when: "2022",
    title: "Started at Protocol Labs",
    body: "Hypercerts began as a way to represent claims about impactful work, so that work could be recognized and funded, even after the fact.",
    link: { href: "/history", label: "Early documents" },
  },
  {
    when: "September 2025",
    title: "Moved to AT Protocol",
    body: "We moved Hypercerts from blockchain technology to AT Protocol, the open protocol behind Bluesky. Anyone can now sign in with an email, and records live in accounts their authors control.",
    link: { href: "/v1-retired", label: "What happened to v1" },
  },
  {
    when: "July 2026",
    title: "The first round in production",
    body: "Ma Earth's round moved almost $2.2 million to 201 grassroots nature projects in 56 countries, on Certified accounts and Hypercerts records.",
    link: { href: links.maEarthCase, label: "Read the case study" },
  },
  {
    when: "Now",
    title: "Beyond funding",
    body: "Through the Good Market digital commons, thousands of social enterprises, cooperatives and networks in more than 130 countries are coming onto the shared infrastructure.",
    now: true,
  },
];

export function AboutOrigins() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="origins-title">
      <div className="panel panel-pad bg-[#f6f7ef]">
        <Label index="03" className="reveal">
          Where we come from
        </Label>
        <h2 id="origins-title" className="t-display reveal mt-10 max-w-[18ch] md:mt-14">
          Started at Protocol Labs, <span className="tone-2">built on AT Protocol</span>
        </h2>

        <ol className="relative mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-x-6 xl:grid-cols-4" data-stagger>
          <span
            aria-hidden
            className="absolute left-[5px] top-2 bottom-2 w-px bg-line-2 md:hidden xl:block xl:bottom-auto xl:left-0 xl:right-0 xl:top-[5px] xl:h-px xl:w-auto"
          />
          {milestones.map((m) => (
            <li key={m.title} className="reveal relative pl-8 xl:pl-0 xl:pt-10">
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 size-[11px] rounded-full border xl:top-0 ${
                  m.now ? "border-accent bg-accent shadow-[0_0_0_5px_rgba(12,122,94,0.15)]" : "border-ink/40 bg-[#f6f7ef]"
                }`}
              />
              <p className="t-label text-ink-3">{m.when}</p>
              <h3 className="mt-3 text-[1.4rem] leading-tight tracking-[-0.022em]">{m.title}</h3>
              <p className="t-body mt-3 max-w-[40ch] text-ink-2">{m.body}</p>
              {m.link ? (
                <div className="mt-4 text-[0.95rem]">
                  <TextLink href={m.link.href}>{m.link.label}</TextLink>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
