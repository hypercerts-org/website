import Link from "next/link";
import { Mark } from "@/components/brand/Logo";
import { ArrowUpRight } from "@/components/ui/Button";
import { footerNav, links } from "@/lib/site";

export async function Footer() {
  "use cache";
  const year = new Date().getFullYear();
  return (
    <footer className="frame pb-[var(--gutter)] pt-[var(--gutter)]">
      <div className="panel bg-night text-white">
        <div className="panel-pad grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Mark className="size-11" tile="#ffffff" ink="#0d1210" />
            <p className="t-statement mt-8 max-w-[22ch] text-white">
              Open infrastructure for funding valuable work.
              <span className="text-mist"> Stewarded by an independent nonprofit.</span>
            </p>
            <a
              href={`mailto:${links.email}`}
              className="mt-8 inline-flex items-center gap-2 text-[0.98rem] text-white/80 underline decoration-white/25 underline-offset-[5px] transition-colors hover:text-white hover:decoration-white"
            >
              {links.email}
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 md:col-span-7">
            {footerNav.map((col) => (
              <div key={col.header}>
                <h2 className="t-label text-mist">{col.header}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[0.98rem] text-white/85 transition-colors hover:text-white"
                        >
                          {l.label}
                          <ArrowUpRight className="size-3 opacity-50" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link
                          href={l.href}
                          className="text-[0.98rem] text-white/85 transition-colors hover:text-white"
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>
      <div className="flex flex-col gap-3 px-2 pb-3 pt-5 sm:flex-row sm:items-center sm:gap-6 md:px-[calc(var(--pad)-var(--gutter))]">
        <span className="t-mono text-ink-2">Hypercerts Foundation</span>
        <span className="hidden h-px flex-1 bg-line-2 sm:block" aria-hidden />
        <ul className="t-mono flex flex-wrap gap-x-5 gap-y-1 text-ink-2">
          <li>
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
          </li>
          <li>
            <Link href="/terms" className="hover:text-ink">
              Terms
            </Link>
          </li>
          <li>
            <Link href="/imprint" className="hover:text-ink">
              Imprint
            </Link>
          </li>
          <li>
            <a href={links.bluesky} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              @hypercerts.org<span className="sr-only"> on Bluesky (opens in a new tab)</span>
            </a>
          </li>
          <li>© {year}</li>
        </ul>
      </div>
    </footer>
  );
}
