import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { links } from "@/lib/site";
import { CopyCommand } from "./CopyCommand";

type Item = {
  kind: string;
  title: string;
  body: ReactNode;
  href?: string;
  extra?: ReactNode;
  wide?: boolean;
};

const items: Item[] = [
  {
    kind: "Docs",
    title: "The Guide",
    body: "The fastest way in, from the first record to a working integration.",
    href: links.guide,
    wide: true,
    extra: (
      <ol className="mt-auto grid gap-1.5 pt-8 sm:grid-cols-3">
        {["Start here", "Core data model", "Common usage"].map((t, i) => (
          <li key={t} className="flex items-baseline gap-2.5 rounded-[12px] bg-white px-3.5 py-3 text-[0.92rem] text-ink">
            <span className="t-mono text-[0.68rem] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
            {t}
          </li>
        ))}
      </ol>
    ),
  },
  {
    kind: "GitHub",
    title: "Lexicons",
    body: "Every record type, with a changelog and the style guide we follow.",
    href: links.lexicon,
  },
  {
    kind: "npm",
    title: "@hypercerts-org/lexicon",
    body: "Types and validation for TypeScript. Needs Node 22 and @atproto/lex.",
    href: "https://www.npmjs.com/package/@hypercerts-org/lexicon",
    extra: (
      <p className="mt-4 rounded-[10px] bg-[#fbeecb] px-3 py-2 text-[0.8rem] leading-snug text-[#6e4a00]">
        Not <span className="t-mono text-[0.74rem]">@hypercerts-org/sdk</span>: that is the retired onchain SDK.
      </p>
    ),
  },
  {
    kind: "Agent skill",
    title: "Teach your coding agent",
    body: "Skills for Claude Code and similar tools, covering the lexicons, sign-in, the API and indexing. The catalog skill installs the ones your project needs.",
    extra: <CopyCommand tone="light" command="npx skills add hypercerts-org/skills --skill hypercerts" className="mt-5" />,
    wide: true,
  },
  {
    kind: "GitHub",
    title: "hypercerts-org",
    body: "Our open-source repositories.",
    href: links.github,
  },
  {
    kind: "Accounts",
    title: "certified.app",
    body: "Manage a Certified account, profile, groups and badges.",
    href: links.certified,
  },
  {
    kind: "Changes",
    title: "Release notes",
    body: "What shipped, and what changed, in every release.",
    href: links.releases,
    wide: true,
  },
  {
    kind: "Community",
    title: "Builders chat",
    body: "Ask questions and meet the people building on Hypercerts, on Telegram.",
    href: links.telegram,
    wide: true,
  },
];

function Card({ it }: { it: Item }) {
  const inner = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="t-label text-ink-3">{it.kind}</span>
        {it.href ? (
          <ArrowUpRight className="size-4 text-ink-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
        ) : null}
      </div>
      <p
        className={`mt-10 leading-tight tracking-[-0.02em] ${
          it.title.startsWith("@") ? "t-mono break-words text-[1rem]" : "text-[1.3rem]"
        }`}
      >
        {it.title}
      </p>
      <p className="mt-2.5 text-[0.94rem] leading-relaxed text-ink-2">{it.body}</p>
      {it.extra}
    </>
  );
  const cls = `reveal group flex h-full min-w-0 flex-col rounded-[18px] bg-[#f5f4f0] p-6 transition-colors duration-300 md:p-7 ${
    it.wide ? "xl:col-span-2" : ""
  } ${it.href ? "hover:bg-tone" : ""}`;
  return it.href ? (
    <li className={cls}>
      <a href={it.href} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col">
        {inner}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  ) : (
    <li className={cls}>{inner}</li>
  );
}

export function Resources() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="resources-title">
      <div className="panel panel-pad">
        <Label index="06" className="reveal">
          Resources
        </Label>
        <h2 id="resources-title" className="t-display reveal mt-10 max-w-[16ch] md:mt-14">
          Everything you need to start
        </h2>
        <ul className="mt-14 grid gap-2 sm:grid-cols-2 md:mt-20 xl:grid-cols-4" data-stagger>
          {items.map((it) => (
            <Card key={it.title} it={it} />
          ))}
        </ul>
      </div>
    </section>
  );
}
