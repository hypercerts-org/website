/*
  The pieces that run Hypercerts and Certified, for the diagram sketches on
  /lab/infrastructure. Status follows the docs' Services and tooling page and
  the protocol page's status list (December 2026): "live" is running in
  production, "dev" is in development. Nothing here is a number or a claim
  that those two sources don't make.
*/

export type Status = "live" | "dev";

/* Who the piece belongs to: the account side (Certified), the shared
   services named Hypercerts, or the wider AT Protocol network. */
export type Side = "certified" | "hypercerts" | "network";

export type Piece = {
  /* the job, in plain words: what people get from it */
  job: string;
  /* the component's own name, for people who know AT Protocol */
  name: string;
  host?: string;
  status: Status | "shared";
  side: Side;
  note: string;
};

export const P = {
  manage: {
    job: "Manage your account",
    name: "certified.app",
    host: "certified.app",
    status: "live",
    side: "certified",
    note: "Where people create and manage their Certified account.",
  },
  signin: {
    job: "Sign in",
    name: "Certified accounts",
    host: "certified.one",
    status: "live",
    side: "certified",
    note: "An email and a one-time code. No password or wallet.",
  },
  entryway: {
    job: "One sign-in for any server",
    name: "Entryway",
    status: "dev",
    side: "certified",
    note: "So partners can host their own accounts and keep the same sign-in.",
  },
  groups: {
    job: "Act as an organization",
    name: "Group service",
    host: "groups.certified.app",
    status: "live",
    side: "certified",
    note: "Shared organization accounts with roles for the team.",
  },
  pds: {
    job: "Keep the records",
    name: "Certified PDSs",
    host: "certified.one",
    status: "live",
    side: "certified",
    note: "Each account's own repository. Any AT Protocol server works too.",
  },
  relay: {
    job: "Collect every change",
    name: "Hypercerts Relay",
    host: "relay.hypercerts.dev",
    status: "live",
    side: "hypercerts",
    note: "Follows the repositories and gathers new records as they are written.",
  },
  jetstream: {
    job: "Stream and replay",
    name: "Jetstream",
    host: "jetstream.hypercerts.dev",
    status: "live",
    side: "hypercerts",
    note: "Hypercerts and Certified records as one stream, with full backfill.",
  },
  api: {
    job: "Search and read",
    name: "Hypercerts API",
    host: "api.hypercerts.dev",
    status: "live",
    side: "hypercerts",
    note: "One searchable view across every account. An early version.",
  },
  labelers: {
    job: "Flag and rate",
    name: "Labelers",
    host: "orglabeler, activitylabeler",
    status: "live",
    side: "hypercerts",
    note: "Signed labels, such as likely test data. Each app picks whom to trust.",
  },
  feeds: {
    job: "Ready-made feeds",
    name: "Feed Service",
    host: "feed.hypercerts.dev",
    status: "live",
    side: "hypercerts",
    note: "Recent activity, ready to show.",
  },
  sdk: {
    job: "Build faster",
    name: "SDK",
    status: "dev",
    side: "hypercerts",
    note: "A client library for records and the API.",
  },
  privateData: {
    job: "Share privately",
    name: "Private data sharing",
    status: "dev",
    side: "certified",
    note: "Choose who sees a record, such as a report shared only with selected funders.",
  },
  otherPds: {
    job: "Your own server",
    name: "Independent PDSs",
    status: "shared",
    side: "network",
    note: "Any AT Protocol host the relay follows.",
  },
  plc: {
    job: "Resolve identities",
    name: "PLC directory",
    status: "shared",
    side: "network",
    note: "Where account identities resolve. Shared by the whole network.",
  },
} satisfies Record<string, Piece>;

/* Apps named on the homepage's "Apps and networks" layer. */
export const APPS = ["Ma Earth", "GainForest", "Silvi", "Good Market"];

export const SIDE_TINT: Record<Side, string> = {
  certified: "bg-[#e8eef4]",
  hypercerts: "bg-[#e3f1e9]",
  network: "bg-tone",
};
