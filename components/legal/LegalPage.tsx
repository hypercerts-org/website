import type { ReactNode } from "react";
import { Label } from "@/components/ui/Section";

/* A calm reading layout for legal text: the title and contents on the
   left, the text on the right. The text itself is passed in untouched. */
export function LegalPage({
  title,
  note,
  context,
  sections,
  children,
}: {
  title: string;
  note: ReactNode;
  /* A plain-language note on how the text relates to the current service. */
  context?: ReactNode;
  sections: { id: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="legal-title">
      <div className="panel panel-pad">
        <Label className="rise">Legal</Label>
        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
              <h1 id="legal-title" className="t-title rise">
                {title}
              </h1>
              <p className="t-small rise mt-5 max-w-[34ch] text-ink-3">{note}</p>
              {context ? (
                <p className="t-small rise mt-5 max-w-[36ch] rounded-[14px] bg-tone px-4 py-3 text-ink-2">
                  {context}
                </p>
              ) : null}
              <nav aria-label="Sections" className="rise mt-10 hidden lg:block">
                <SectionList sections={sections} />
              </nav>
              {/* Narrow screens: the same list, closed until asked for */}
              <details className="group rise mt-8 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-2 text-[0.92rem] text-ink-2 transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden="true"
                    className="inline-block text-ink-3 transition-transform group-open:rotate-90"
                  >
                    &#9656;
                  </span>
                  Contents
                </summary>
                <nav aria-label="Sections" className="mt-4">
                  <SectionList sections={sections} />
                </nav>
              </details>
            </div>
          </div>
          <div className="legal-text lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-5 [&_h2]:scroll-mt-[calc(var(--header-h)+32px)] [&_h2]:text-[clamp(1.2rem,1.6vw,1.4rem)] [&_h2]:leading-[1.25] [&_h2]:tracking-[-0.015em] [&_h2]:text-ink [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-6 [&_p+p]:mt-4 [&_section+section]:mt-12 [&_section+section]:border-t [&_section+section]:border-line [&_section+section]:pt-12 [&_section>*+*]:mt-4 [&_strong]:font-[550] [&_strong]:text-ink text-[1.03rem] leading-[1.7] text-ink-2">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionList({ sections }: { sections: { id: string; label: string }[] }) {
  return (
    <ol className="space-y-2.5 border-l border-line pl-5">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="flex gap-3 text-[0.92rem] text-ink-2 transition-colors hover:text-ink"
          >
            <span className="t-mono t-num w-5 text-[0.75rem] leading-[1.6] text-ink-3">
              {String(i + 1).padStart(2, "0")}
            </span>
            {s.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
