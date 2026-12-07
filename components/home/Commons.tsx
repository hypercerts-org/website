import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

const sources = [
  "Directories and maps",
  "Surveys",
  "Certifications",
  "Accelerators",
  "Awards",
  "Funding portfolios",
  "Marketplaces",
  "Registries",
];

/*
  One profile at the center, the places that know the organization around it.
  Lines and nodes are SVG; labels are HTML so they stay readable at any size.
*/
function ProfileOrbit() {
  const r = 34; // % of the box, from the center
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[520px]"
      role="img"
      aria-label="One organization profile at the center, connected to the directories, surveys, certifications, accelerators, awards, funding portfolios, marketplaces and registries that know it."
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <defs>
          <radialGradient id="orb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d9f26b" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#9fd9c4" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#9fd9c4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="33" fill="url(#orb)" />
        {[21, r].map((rr) => (
          <circle key={rr} cx="50" cy="50" r={rr} fill="none" stroke="#121211" strokeOpacity="0.08" strokeWidth="0.2" />
        ))}
        {sources.map((s, i) => {
          const a = (i / sources.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <g key={s}>
              <line
                x1={50 + Math.cos(a) * 11}
                y1={50 + Math.sin(a) * 11}
                x2={50 + Math.cos(a) * r}
                y2={50 + Math.sin(a) * r}
                stroke="#0c7a5e"
                strokeOpacity="0.5"
                strokeWidth="0.25"
                strokeDasharray="0.6 1"
                className="orbit-flow"
                style={{ animationDelay: `${-i * 0.7}s` }}
              />
              <circle
                cx={50 + Math.cos(a) * r}
                cy={50 + Math.sin(a) * r}
                r="1"
                fill="#fff"
                stroke="#121211"
                strokeOpacity="0.5"
                strokeWidth="0.25"
              />
            </g>
          );
        })}
      </svg>
      {sources.map((s, i) => {
        const a = (i / sources.length) * Math.PI * 2 - Math.PI / 2;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const side = Math.abs(cos) < 0.2 ? "mid" : cos > 0 ? "right" : "left";
        const transform =
          side === "right"
            ? "translate(14px, -50%)"
            : side === "left"
              ? "translate(calc(-100% - 14px), -50%)"
              : sin < 0
                ? "translate(-50%, calc(-100% - 12px))"
                : "translate(-50%, 12px)";
        return (
          <span
            key={s}
            aria-hidden
            className={`absolute w-max max-w-[8.5rem] text-[0.92rem] leading-tight tracking-[-0.01em] text-ink ${
              side === "left" ? "text-right" : side === "mid" ? "text-center" : "text-left"
            }`}
            style={{ left: `${50 + cos * r}%`, top: `${50 + sin * r}%`, transform }}
          >
            {s}
          </span>
        );
      })}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 grid aspect-square w-[22%] min-w-[104px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[24px] bg-ink text-center text-white shadow-[0_0_0_6px_rgba(255,255,255,0.55)]"
      >
        <span>
          <span className="block text-[1.02rem] tracking-[-0.02em]">One profile</span>
          <span className="t-mono mt-0.5 block text-[0.7rem] text-mist">owned by the org</span>
        </span>
      </div>
    </div>
  );
}

/* Small screens: the same idea as a stack, so labels stay readable. */
function ProfileStack() {
  return (
    <div className="reveal sm:hidden" aria-hidden>
      <div className="flex flex-wrap justify-center gap-1.5">
        {sources.map((s) => (
          <span key={s} className="rounded-[6px] bg-white/80 px-2.5 py-1 text-[0.85rem] text-ink-2 shadow-[0_0_0_1px_rgba(18,18,17,0.06)]">
            {s}
          </span>
        ))}
      </div>
      <div className="mx-auto my-3 h-8 w-px bg-[repeating-linear-gradient(to_bottom,#0c7a5e_0_3px,transparent_3px_8px)] opacity-60" />
      <div className="mx-auto w-fit rounded-[16px] bg-ink px-5 py-3 text-center text-white shadow-[0_0_60px_10px_rgba(217,242,107,0.45)]">
        <p className="text-[1rem] tracking-[-0.02em]">One profile</p>
        <p className="t-mono text-[0.68rem] text-mist">owned by the org</p>
      </div>
    </div>
  );
}

export function Commons() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="commons-title">
      <div className="panel panel-pad bg-[#f6f7ef]">
        <Label index="06" className="reveal">
          Beyond funding
        </Label>
        <div className="mt-10 grid items-center gap-12 md:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="commons-title" className="t-display reveal">
              From funding rounds to the people and planet economy
            </h2>
            <p className="t-statement reveal mt-8 text-ink-3">
              <span className="text-ink">The world has an estimated 10 million social enterprises.</span>{" "}
              Their data sits in hundreds of directories that rarely connect, so every network asks
              for the same information again.
            </p>
          </div>
          <div className="reveal hidden px-[7%] sm:block lg:col-span-6">
            <ProfileOrbit />
          </div>
          <ProfileStack />
        </div>
      </div>

      <div className="mt-[var(--gutter)] grid gap-[var(--gutter)] lg:grid-cols-12">
        {/* Good Market */}
        <div className="panel grain relative min-h-[520px] overflow-hidden lg:col-span-7">
          <GradientField preset="meadow" seed={14} speed={0.8} />
          <div className="relative z-10 flex h-full min-h-[520px] flex-col p-[var(--pad)]">
            <p className="t-label reveal text-ink/70">Good Market digital commons</p>
            <div className="mt-auto pt-16">
              <p className="reveal t-num text-[clamp(5rem,11vw,10rem)] leading-[0.85] tracking-[-0.05em]">
                130+
              </p>
              <p className="t-lead reveal mt-4 text-ink">countries, one shared map</p>
              <p className="t-body reveal mt-6 max-w-[52ch] text-ink/75">
                Thousands of social enterprises, cooperatives, responsible businesses and networks in
                more than 130 countries are coming onto the shared infrastructure through the Good
                Market digital commons. Participating networks are adding their members and building a
                global map of the emerging people and planet economy.
              </p>
            </div>
          </div>
        </div>

        {/* Schwab Foundation + WEF */}
        <div className="panel panel-pad flex min-h-[520px] flex-col bg-night text-white lg:col-span-5">
          <p className="t-label reveal text-mist">Schwab Foundation and World Economic Forum</p>
          <p className="t-statement reveal mt-auto pt-16">
            From a map to action.{" "}
            <span className="text-white/60">
              The Schwab Foundation, in partnership with the World Economic Forum, aims to turn it into
              action, opening new opportunities for impact funding, social procurement and social
              innovation.
            </span>
          </p>
          <div className="reveal mt-10 border-t border-white/10 pt-6">
            <p className="text-[0.98rem] leading-relaxed text-mist">
              An organization keeps one profile. Each network adds what it knows under its own name.
              Nobody gives up their database, and nobody owns the whole.
            </p>
            <div className="mt-6">
              <Button href={links.shareDataPost} variant="light" size="sm" arrow>
                Read the announcement
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
