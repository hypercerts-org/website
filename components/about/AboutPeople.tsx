import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { collaborators, team } from "./data";
import { SocialLinks } from "./SocialLinks";

export function AboutTeam() {
  return (
    <section id="team" className="frame mt-[var(--gutter)] scroll-mt-24" aria-labelledby="team-title">
      <div className="panel panel-pad">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Label index="04" className="reveal">
              The team
            </Label>
            <h2 id="team-title" className="t-display reveal mt-10 max-w-[14ch] md:mt-14">
              The people behind the Foundation
            </h2>
          </div>
          <p className="t-lead reveal max-w-[36ch] text-ink-2">
            A small team, building in the open with many collaborators and the partners who use the
            protocol every day.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-2 md:mt-20 lg:grid-cols-4" data-stagger>
          {team.map((m) => (
            <li key={m.name} className="reveal group flex flex-col rounded-[18px] bg-[#f5f4f0] p-2">
              <div className="overflow-hidden rounded-[13px]">
                <Image
                  src={m.photo}
                  alt={m.name}
                  width={480}
                  height={480}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/4] w-full object-cover grayscale transition-[filter,transform] duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.02] group-hover:grayscale-0"
                />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
                <p className="text-[1.2rem] leading-tight tracking-[-0.02em]">{m.name}</p>
                <p className="t-label mt-1.5 text-ink-3">{m.role}</p>
                {m.bio ? <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{m.bio}</p> : null}
                <SocialLinks name={m.name} social={m} className="-ml-2 mt-auto pt-4" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutCollaborators() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="collab-title">
      <div className="panel panel-pad bg-tone">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label index="05" className="reveal">
              Collaborators
            </Label>
            <h2 id="collab-title" className="t-display reveal mt-10 max-w-[14ch] md:mt-14">
              Built with the teams who use it
            </h2>
          </div>
          <p className="t-lead reveal max-w-[44ch] text-ink-2 lg:col-span-6 lg:mt-[4.6rem]">
            The protocol is shaped by the teams that build with it, and by the lab where it began. They
            helped design the records and keep us honest about what is actually needed.
          </p>
        </div>

        <ul className="mt-14 grid gap-2 md:mt-20 md:grid-cols-2" data-stagger>
          {collaborators.map((c) => (
            <li key={c.name} className="reveal flex flex-col rounded-[18px] bg-white p-6 md:p-8">
              <div className="flex items-start justify-between gap-6">
                <div className="flex h-9 min-w-0 items-center">
                  <Image
                    src={c.logo}
                    alt=""
                    width={c.logoWidth}
                    height={c.logoHeight}
                    className={`h-full w-auto max-w-[180px] object-contain object-left ${c.invert ? "invert" : ""}`}
                  />
                </div>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[0.95rem] text-ink ring-1 ring-inset ring-line-2 transition-colors hover:bg-ink/[0.04]"
                >
                  {c.name}
                  <ArrowUpRight className="size-3 opacity-60 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <p className="t-statement mt-8 max-w-[30ch] text-ink md:mt-10">{c.description}</p>
              <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-8">
                {c.people.map((p) => (
                  <li key={p.name} className="flex items-center gap-3">
                    <Image
                      src={p.photo}
                      alt=""
                      width={80}
                      height={80}
                      className="size-10 rounded-full object-cover grayscale"
                    />
                    <div>
                      <p className="text-[0.95rem] leading-tight">{p.name}</p>
                      <SocialLinks name={p.name} social={p} className="-ml-2 mt-0.5 [&_a]:size-7" />
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
