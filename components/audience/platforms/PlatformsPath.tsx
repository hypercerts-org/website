import { Label } from "@/components/ui/Section";
import { Status, type StatusKind } from "../Status";

const stages: {
  name: string;
  t: string;
  b: string;
  takes: string;
  status: { kind: StatusKind; text?: string }[];
}[] = [
  {
    name: "Read",
    t: "Show what's already known",
    b: "Pull profiles, endorsements and funding records from the shared network into your product. Your users simply see more.",
    takes: "An API call. Public records need no key.",
    status: [{ kind: "live", text: "Live, early version" }],
  },
  {
    name: "Sign in",
    t: "Let members bring their account",
    b: "Members sign in with one account that works across platforms: an email and a one-time code, no password.",
    takes: "A standard sign-in flow in your app.",
    status: [{ kind: "live" }],
  },
  {
    name: "Publish",
    t: "Write under your own name",
    b: "Issue badges, memberships, assessments and funding receipts from your platform. What you know can be read wherever your members' profiles appear.",
    takes: "Records written from your app, in shared formats.",
    status: [{ kind: "live" }],
  },
  {
    name: "Host",
    t: "Run the accounts yourself",
    b: "Host your members' accounts on your own servers, with handles on your own domain. Or let us host them for you.",
    takes: "Your server, or ours.",
    status: [{ kind: "live", text: "Hosting, live" }, { kind: "dev", text: "Shared sign-in, in development" }],
  },
];

export function PlatformsPath() {
  return (
    <section id="path" className="frame mt-[var(--gutter)] scroll-mt-24" aria-labelledby="p-path">
      <div className="panel panel-pad">
        <Label index="02" className="reveal">
          The path
        </Label>
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 id="p-path" className="t-display reveal lg:col-span-7">
            Reading is easy. Writing is what connects you
          </h2>
          <p className="t-lead reveal text-ink-2 lg:col-span-5">
            Start by showing what others already know. Each step after that lets more of your work
            count elsewhere. Go as far as suits you, at your own pace.
          </p>
        </div>

        {/* The track */}
        <div className="relative mt-16 md:mt-24">
          <div className="absolute left-0 right-0 top-[19px] hidden h-[3px] overflow-hidden rounded-full bg-tone lg:block" aria-hidden>
            <div className="h-full w-full bg-[linear-gradient(90deg,#cfe9dc_0%,#8fd16b_40%,#1e9a7a_70%,#0b3b2e_100%)]" />
          </div>
          <ol className="relative grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8" data-stagger>
            {stages.map((s, i) => (
              <li key={s.name} className="reveal flex flex-col">
                <span className="flex items-center gap-3">
                  <span
                    className={`grid size-10 place-items-center rounded-full text-[0.95rem] ring-4 ring-white ${
                      i < 1 ? "bg-[#cfe9dc] text-ink" : i < 2 ? "bg-[#8fd16b] text-ink" : i < 3 ? "bg-teal text-white" : "bg-forest text-white"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="t-label text-ink-2 lg:hidden">{i < 1 ? "Read" : "Write"}</span>
                </span>
                <p className="mt-6 text-[clamp(2rem,3vw,2.75rem)] leading-none tracking-[-0.035em]">{s.name}</p>
                <h3 className="mt-3 text-[1.18rem] leading-snug tracking-[-0.015em]">{s.t}</h3>
                <p className="t-body mt-3 text-ink-2">{s.b}</p>
                <div className="mt-auto pt-6">
                  <p className="border-t border-line pt-4 text-[0.92rem] text-ink-2 lg:min-h-[4.6rem]">
                    <span className="t-label mr-2 text-ink-3">It takes</span>
                    {s.takes}
                  </p>
                  <div className="mt-4 flex flex-wrap content-start gap-1.5 lg:min-h-[3.9rem]">
                    {s.status.map((st) => (
                      <Status key={st.text ?? st.kind} kind={st.kind}>
                        {st.text}
                      </Status>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          {/* What the two halves mean */}
          <div className="mt-14 hidden grid-cols-4 gap-8 lg:grid" aria-hidden>
            <div className="col-span-1 border-t border-dashed border-ink/25 pt-3">
              <p className="t-label text-ink-3">Read: the easy value</p>
            </div>
            <div className="col-span-3 border-t border-dashed border-ink/40 pt-3">
              <p className="t-label text-ink-2">Write: what makes it all interoperable</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
