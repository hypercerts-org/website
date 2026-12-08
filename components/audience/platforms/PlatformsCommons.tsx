import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";
import { GradientField } from "@/components/visual/GradientField";
import { links } from "@/lib/site";

/*
  "Gate the display, not the door": every dot is an organization that has
  registered; the filled ones carry at least one network's badge and so appear
  on the map. Deterministic, so server and client render the same field.
*/
function DotField() {
  const cols = 22;
  const rows = 12;
  const gap = 20;
  const dots: { x: number; y: number; on: boolean; big: boolean }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const n = Math.sin((c + 1) * 12.9898 + (r + 1) * 78.233) * 43758.5453;
      const f = n - Math.floor(n);
      // a soft band of density, like a map
      const band = Math.sin((c / cols) * Math.PI * 1.6 + r * 0.35) * 0.5 + 0.5;
      const exists = f > 0.18 - band * 0.12;
      if (!exists) continue;
      const g = (n * 7.13) % 1;
      const on = (g < 0 ? g + 1 : g) < 0.3 + band * 0.12;
      dots.push({ x: c * gap + 10, y: r * gap + 10, on, big: on && f > 0.86 });
    }
  }
  const total = dots.length;
  const shown = dots.filter((d) => d.on).length;
  return (
    <figure className="w-full">
      <svg viewBox={`0 0 ${cols * gap} ${rows * gap}`} className="h-auto w-full" role="img" aria-labelledby="dots-t">
        <title id="dots-t">
          {`${total} registered organizations, of which ${shown} carry at least one network's badge and appear on the map.`}
        </title>
        {dots.map((d) =>
          d.on ? (
            <g key={`${d.x}-${d.y}`}>
              {d.big ? <circle cx={d.x} cy={d.y} r="8" fill="#0c7a5e" fillOpacity="0.16" /> : null}
              <circle cx={d.x} cy={d.y} r="4.2" fill="#0c7a5e" />
            </g>
          ) : (
            <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r="3.4" fill="none" stroke="#121211" strokeOpacity="0.28" />
          ),
        )}
      </svg>
      <figcaption className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.86rem] text-ink-2">
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full border border-ink/40" aria-hidden />
          Registered: anyone can join
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-accent" aria-hidden />
          On the map: vouched for by a network
        </span>
      </figcaption>
    </figure>
  );
}

export function PlatformsCommons() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="p-commons">
      <div className="grid gap-[var(--gutter)] lg:grid-cols-12">
        <div className="panel panel-pad flex flex-col lg:col-span-5">
          <Label index="04" className="reveal">
            Under way
          </Label>
          <h2 id="p-commons" className="t-title reveal mt-10 md:mt-14">
            Good Market: a digital commons, not a platform
          </h2>
          <p className="t-body reveal mt-6 text-ink-2">
            Thousands of social enterprises, cooperatives, responsible businesses, community
            initiatives and networks in more than 130 countries are coming onto the shared
            infrastructure through the Good Market digital commons. Participating networks are adding
            their members and building a global map of the emerging people and planet economy.
          </p>
          <p className="t-body reveal mt-4 text-ink-2">
            The Schwab Foundation, in partnership with the World Economic Forum, aims to turn it into
            action, opening new opportunities for impact funding, social procurement and social
            innovation.
          </p>
          <div className="reveal mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-10 sm:gap-2">
            <Button href={links.shareDataPost} variant="soft" size="sm" arrow>
              Read the announcement
            </Button>
            <Button href={links.goodMarket} variant="ghost" size="sm" external className="max-sm:px-0">
              goodmarket.global
            </Button>
          </div>
        </div>

        <div className="panel grain relative overflow-hidden lg:col-span-7">
          <GradientField preset="meadow" seed={19} speed={0.7} />
          <div className="relative z-10 flex h-full flex-col p-[var(--pad)]">
            <p className="t-label reveal text-ink/70">The principle: gate the display, not the door</p>
            <div className="reveal mt-8 rounded-[18px] bg-white/80 p-5 shadow-[0_24px_48px_-30px_rgba(10,40,20,0.45)] backdrop-blur-md md:p-7">
              <DotField />
            </div>
            <p className="t-statement reveal mt-8 max-w-[34ch]">
              Anyone can register.{" "}
              <span className="text-ink/55">
                A shared map or directory shows the organizations that at least one network vouches
                for. Trust comes from the networks, not from a gatekeeper.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
