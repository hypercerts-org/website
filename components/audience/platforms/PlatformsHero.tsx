import { Button } from "@/components/ui/Button";
import { GradientField } from "@/components/visual/GradientField";
import { Label } from "@/components/ui/Section";

/*
  One organization, three products. Each frame is a different platform with
  its own look; the profile and the badge in it are the same record.
  Names and domains are illustrative.
*/

function Chrome({ host, accent }: { host: string; accent: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-ink/[0.06] px-3 py-2">
      <span className="flex gap-1" aria-hidden>
        <span className="size-[7px] rounded-full bg-ink/15" />
        <span className="size-[7px] rounded-full bg-ink/15" />
        <span className="size-[7px] rounded-full bg-ink/15" />
      </span>
      <span className="t-mono flex-1 truncate rounded-md bg-ink/[0.04] px-2 py-0.5 text-center text-[0.64rem] text-ink-2">
        {host}
      </span>
      <span className="size-2 rounded-full" style={{ background: accent }} aria-hidden />
    </div>
  );
}

function Badge({ children, tone = "#8b7fd6" }: { children: React.ReactNode; tone?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-ink/[0.045] px-2 py-0.5 text-[0.7rem] text-ink-2">
      <span className="size-1.5 rounded-full" style={{ background: tone }} aria-hidden />
      {children}
    </span>
  );
}

const glass =
  "overflow-hidden rounded-[14px] bg-white/[0.92] text-ink shadow-[0_0_0_1px_rgba(18,18,17,0.06),0_30px_60px_-30px_rgba(5,30,20,0.55),0_10px_20px_-12px_rgba(5,30,20,0.2)] backdrop-blur-md";

function FundingFrame() {
  return (
    <div className={glass}>
      <Chrome host="fund.example" accent="#e4572e" />
      <div className="p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-[10px] bg-[#f3d9b1] text-[0.9rem]" aria-hidden>
            NB
          </span>
          <div className="min-w-0">
            <p className="text-[0.95rem] leading-tight tracking-[-0.015em]">Northside Bakery Cooperative</p>
            <p className="t-mono truncate text-[0.62rem] text-ink-3">@northside.localfood.example</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          <Badge>Member, Local Food Network</Badge>
          <Badge tone="#f49a5b">Reviewed 2026</Badge>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
          <div className="h-full w-[64%] rounded-full bg-[#e4572e]" />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="t-mono text-[0.64rem] text-ink-3">$6,400 of $10,000</span>
          <span className="rounded-full bg-[#c8451f] px-3 py-1 text-[0.72rem] text-white">Back this</span>
        </div>
      </div>
    </div>
  );
}

function DirectoryFrame() {
  const rows = [
    ["Northside Bakery Cooperative", true],
    ["Harbor Tool Library", false],
    ["Greenway Care Collective", false],
  ] as const;
  return (
    <div className={glass}>
      <Chrome host="directory.example" accent="#1e7f86" />
      <ul className="divide-y divide-ink/[0.06]">
        {rows.map(([name, hl]) => (
          <li key={name} className={`flex items-center gap-3 px-4 py-2.5 ${hl ? "bg-[#e7f3f1]" : ""}`}>
            <span className={`size-6 shrink-0 rounded-md ${hl ? "bg-[#f3d9b1]" : "bg-ink/[0.06]"}`} aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.82rem] leading-tight">{name}</span>
              {hl ? (
                <span className="mt-0.5 flex gap-1">
                  <Badge>Member, Local Food Network</Badge>
                </span>
              ) : (
                <span className="mt-1 block h-1.5 w-20 rounded-full bg-ink/[0.06]" />
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MapFrame() {
  return (
    <div className={glass}>
      <Chrome host="map.example" accent="#6cbf5a" />
      <div className="relative h-[150px] bg-[#eef3e6]">
        <svg viewBox="0 0 300 150" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
          <path d="M0 95 C 60 70, 110 120, 170 92 S 260 60, 300 80" fill="none" stroke="#cfe0c2" strokeWidth="10" />
          <path d="M40 0 L 70 150 M 210 0 L 190 150" stroke="#dfe8d6" strokeWidth="3" />
        </svg>
        {[
          [18, 30],
          [72, 64],
          [40, 78],
          [86, 28],
        ].map(([l, t]) => (
          <span
            key={`${l}-${t}`}
            className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6cbf5a] ring-2 ring-white"
            style={{ left: `${l}%`, top: `${t}%` }}
            aria-hidden
          />
        ))}
        <div className="absolute left-[52%] top-[44%] -translate-x-1/2 -translate-y-full">
          <div className="whitespace-nowrap rounded-[10px] bg-white px-2.5 py-1.5 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.3)]">
            <p className="text-[0.74rem] leading-tight">Northside Bakery Cooperative</p>
            <div className="mt-1">
              <Badge>Member, Local Food Network</Badge>
            </div>
          </div>
          <span className="mx-auto block size-3 -translate-y-1.5 rotate-45 bg-white" aria-hidden />
        </div>
        <span className="absolute left-[52%] top-[44%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink ring-2 ring-white" aria-hidden />
      </div>
    </div>
  );
}

export function PlatformsHero() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="platforms-title">
      <div className="panel grain relative overflow-hidden text-white lg:min-h-[min(calc(100svh-56px-var(--gutter)*3),880px)]">
        <GradientField preset="deep" seed={7} speed={0.8} />
        {/* Scrims keep the white type on dark pixels wherever the field drifts */}
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,26,19,0.6),rgba(4,26,19,0.2)_55%,transparent_85%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,26,19,0.35),rgba(4,26,19,0.4)_45%,rgba(4,26,19,0.05)_80%)] lg:hidden"
          aria-hidden
        />
        <div className="relative z-10 grid h-full gap-14 p-[var(--pad)] lg:min-h-[inherit] lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col lg:col-span-6">
            <Label index="00" tone="dark" className="rise text-white/85!">
              For platforms and networks
            </Label>
            <div className="mt-20 lg:mt-auto">
              <h1
                id="platforms-title"
                className="t-hero rise max-w-[13ch]"
                style={{ ["--d" as string]: "80ms" }}
              >
                Keep your platform. Join a larger ecosystem
              </h1>
              <p className="t-lead rise mt-8 max-w-[44ch] text-white/85" style={{ ["--d" as string]: "160ms" }}>
                Give your members one profile that works across platforms. Issue badges and
                endorsements that travel under your name. Sign-in and organization accounts come
                ready to use.
              </p>
              <div className="rise mt-10 flex flex-wrap gap-2" style={{ ["--d" as string]: "240ms" }}>
                <Button href="/contact" variant="light" size="lg" arrow>
                  Start a conversation
                </Button>
                <Button href="#path" variant="outline-light" size="lg">
                  See the path
                </Button>
              </div>
            </div>
          </div>

          {/* Three products, one profile */}
          <div className="relative flex flex-col justify-center lg:col-span-6">
            <div className="relative mx-auto grid w-full max-w-[560px] gap-3 sm:grid-cols-2 sm:gap-4" aria-hidden>
              <div className="hero-float sm:col-span-1 sm:mt-6" style={{ animationDelay: "0s" }}>
                <FundingFrame />
              </div>
              <div className="hero-float max-sm:hidden" style={{ animationDelay: "-3s" }}>
                <DirectoryFrame />
              </div>
              <div className="hero-float sm:col-span-2 sm:mx-auto sm:w-[78%]" style={{ animationDelay: "-5s" }}>
                <MapFrame />
              </div>
            </div>
            <p className="t-mono mx-auto mt-6 w-full max-w-[560px] text-[0.72rem] text-white/80">
              One profile, many products. The cooperative owns it, and the network&apos;s badge
              shows wherever it goes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
