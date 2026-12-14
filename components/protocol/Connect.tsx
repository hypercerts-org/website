import type { ReactNode } from "react";
import { Label } from "@/components/ui/Section";
import { CodeBlock } from "./CodeBlock";

const READ = `
# Any record, from any repository. No key needed.
GET https://{pds}/xrpc/com.atproto.repo.listRecords
    ?repo=did:plc:riverbank…
    &collection=org.hypercerts.funding.receipt

# Or every new record, as it is written
wss://{jetstream}/subscribe?wantedCollections=org.hypercerts.*
`;

const SIGNIN = `
// Any AT Protocol account works, Certified included
const url = await oauth.authorize("riverbank.example", {
  scope: "atproto include:org.hypercerts.authWrite",
});

// The user signs in with an email code and returns with a DID
`;

const PUBLISH = `
import { Client, currentDatetimeString } from "@atproto/lex";
import { org } from "@hypercerts-org/lexicon";

const client = new Client(session); // the user's own session

await client.create(org.hypercerts.claim.activity, {
  title: "Riverbank food forest",
  shortDescription: "Native trees along 40 km of river edge",
  createdAt: currentDatetimeString(),
});
`;

function HostDiagram() {
  const hosts = ["Certified hosting", "Your own server", "Any AT Protocol host"];
  return (
    <div className="rounded-[14px] bg-night p-4 text-white ring-1 ring-inset ring-white/[0.06] md:p-5" aria-hidden>
      <div className="grid grid-cols-3 gap-1.5">
        {hosts.map((h, i) => (
          <div
            key={h}
            className={`rounded-[10px] px-2.5 py-3 text-center text-[0.78rem] leading-tight ${
              i === 1 ? "bg-[#b9e886]/15 text-[#d9f26b] ring-1 ring-inset ring-[#b9e886]/30" : "bg-white/[0.06] text-white/75"
            }`}
          >
            {h}
            <span className="t-mono mt-1 hidden text-[0.62rem] text-white/55 sm:block">repositories</span>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 300 36" className="block h-9 w-full" preserveAspectRatio="none">
        {[50, 150, 250].map((x) => (
          <path
            key={x}
            d={`M${x} 0 C ${x} 20, 150 14, 150 36`}
            fill="none"
            stroke="#b9e886"
            strokeOpacity="0.45"
            strokeDasharray="3 4"
            className="orbit-flow"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="rounded-[10px] bg-white/[0.06] px-3 py-2.5 text-center text-[0.8rem] text-white/80">
        Relay and live stream
      </div>
      <div className="mx-auto h-5 w-px bg-[repeating-linear-gradient(to_bottom,#b9e886_0_3px,transparent_3px_7px)] opacity-50" />
      <div className="rounded-[10px] bg-white px-3 py-2.5 text-center text-[0.8rem] text-ink">
        Every app that reads Hypercerts
      </div>
    </div>
  );
}

const ways: {
  n: string;
  title: string;
  need: string;
  body: ReactNode;
  visual: ReactNode;
}[] = [
  {
    n: "01",
    title: "Read",
    need: "No key, no permission",
    body: "Every record is public. Fetch it from the author's repository, query the Hypercerts API, or subscribe to the live stream and index what you need.",
    visual: <CodeBlock title="read" meta="HTTP" code={READ} />,
  },
  {
    n: "02",
    title: "Sign in",
    need: "An OAuth client",
    body: "Let people sign in with the account they already have. Newcomers get a Certified account with an email code. You get a portable identity, not a password to look after.",
    visual: <CodeBlock title="sign-in.ts" meta="TypeScript" code={SIGNIN} />,
  },
  {
    n: "03",
    title: "Publish",
    need: "The user's consent",
    body: "Write profiles, activities, evaluations, badges and receipts into the user's own repository, with types from the lexicon package. The record is theirs, so it outlives your app.",
    visual: <CodeBlock title="publish.ts" meta="TypeScript" code={PUBLISH} />,
  },
  {
    n: "04",
    title: "Host",
    need: "A server, or ours",
    body: "Run your own server so your members' repositories live with you, under your domain. Or let Certified host them. Either way, every app reads the same records.",
    visual: <HostDiagram />,
  },
];

export function Connect() {
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby="connect-title">
      <div className="panel panel-pad bg-tone">
        <Label index="03" className="reveal">
          Ways to connect
        </Label>
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12">
          <h2 id="connect-title" className="t-display reveal lg:col-span-7">
            Four ways in. Start with one, add the rest later
          </h2>
          <p className="t-lead reveal text-ink-2 lg:col-span-5 lg:pt-3">
            Most teams start by reading, then add sign-in, then write. Each step works on its own,
            and each one makes your app part of a bigger picture.
          </p>
        </div>

        <ol className="mt-14 grid gap-[var(--gutter)] md:mt-20 lg:grid-cols-2" data-stagger>
          {ways.map((w) => (
            <li key={w.n} className="reveal flex min-w-0 flex-col rounded-[18px] bg-panel p-6 md:p-8">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <span className="t-mono text-[0.72rem] text-ink-3">{w.n}</span>
                <h3 className="t-title">{w.title}</h3>
                <span className="t-label ml-auto rounded-[6px] bg-tone px-2.5 py-1 text-[0.66rem] text-ink-2">
                  {w.need}
                </span>
              </div>
              <p className="mt-5 max-w-[52ch] text-[1rem] leading-relaxed text-ink-2">{w.body}</p>
              <div className="mt-auto min-w-0 pt-8">{w.visual}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
