import Link from "next/link";
import { ArrowRight } from "@/components/ui/Button";

const ways = [
  {
    who: "For funders",
    what: "See who reviewed, vouched for and funded a project, and share due diligences between trusted partners.",
    href: "/funders",
    dot: "#f08548",
  },
  {
    who: "For platforms and networks",
    what: "Integrate with your platform. Give members one profile and badges that travel, with sign-in ready to use.",
    href: "/platforms",
    dot: "#1e9a7a",
  },
  {
    who: "For builders",
    what: "Open record formats on AT Protocol. Read funding and impact data directly, write to repositories users own.",
    href: "/protocol",
    dot: "#121211",
  },
];

/* Right under the hero: three ways in, one per audience. */
export function Router() {
  return (
    <nav aria-label="Find your way in" className="frame mt-[var(--gutter)]">
      <ul className="grid gap-[var(--gutter)] md:grid-cols-3" data-stagger>
        {ways.map((w) => (
          <li key={w.href} className="reveal">
            <Link
              href={w.href}
              className="panel group flex h-full flex-col gap-4 p-6 transition-colors duration-300 hover:bg-[#fbfbf8] md:p-7"
            >
              <span className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2.5 text-[1.12rem] tracking-[-0.018em] text-ink">
                  <span className="size-2 rounded-full" style={{ background: w.dot }} aria-hidden />
                  {w.who}
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-tone text-ink transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-ink group-hover:text-white">
                  <ArrowRight className="size-3.5" />
                </span>
              </span>
              <span className="max-w-[42ch] text-[0.95rem] leading-relaxed text-ink-2">{w.what}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
