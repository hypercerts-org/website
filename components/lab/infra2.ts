/*
  Facts for the D2–D4 sketches on /lab/infrastructure. Same status as
  infra.ts (the docs' Services and tooling page and the protocol page's
  status list), with more detail on how data moves, taken from the docs'
  service pages:

  - the relay follows the PDSs and gathers every change (the firehose);
  - Jetstream reads the relay and serves only Hypercerts and Certified
    records as JSON, with backfill;
  - the API's indexer (HappyView) reads Jetstream;
  - the labelers follow the relay through Tap, not Jetstream;
  - the Feed Service reads indexed records and Orglabeler labels;
  - the group service writes to a group's repository for its members.

  "explore" is only for the idea from the 4 December call: the group service
  calling a labeler through hooks so that membership becomes a badge.
*/

export type Status2 = "live" | "dev" | "explore" | "shared";
export type Side2 = "apps" | "certified" | "hypercerts" | "network";

export type Node2 = {
  id: string;
  job: string;
  name: string;
  host?: string;
  status: Status2;
  side: Side2;
  runBy: string;
  does: string;
};

const FOUNDATION = "Hypercerts Foundation";
const CERTIFIED = "Hypercerts Foundation, as Certified";

export const N = {
  apps: {
    id: "apps",
    job: "Use the records",
    name: "Apps and networks",
    status: "live",
    side: "apps",
    runBy: "Partners, and anyone who builds",
    does: "Ma Earth, GainForest, Silvi, Good Market and your own app. Each keeps its own product and brand.",
  },
  certifiedApp: {
    id: "certifiedApp",
    job: "Manage your account",
    name: "certified.app",
    host: "certified.app",
    status: "live",
    side: "certified",
    runBy: CERTIFIED,
    does: "Where people create and manage their Certified account. It signs in with the same OAuth as any other app.",
  },
  sdk: {
    id: "sdk",
    job: "Build faster",
    name: "Hypercerts SDK",
    status: "dev",
    side: "hypercerts",
    runBy: FOUNDATION,
    does: "A client library for working with records and the API.",
  },
  signin: {
    id: "signin",
    job: "Sign in with Certified",
    name: "AT Protocol OAuth",
    host: "certified.one",
    status: "live",
    side: "certified",
    runBy: CERTIFIED,
    does: "A standard AT Protocol OAuth flow with an email and a one-time code. Today the Certified PDSs handle it.",
  },
  entryway: {
    id: "entryway",
    job: "One sign-in for any server",
    name: "Entryway",
    status: "dev",
    side: "certified",
    runBy: CERTIFIED,
    does: "Will sign people in and connect them to whichever server keeps their records, so partners can host their own.",
  },
  cgs: {
    id: "cgs",
    job: "Act for an organization",
    name: "Certified Group Service",
    host: "groups.certified.app",
    status: "live",
    side: "certified",
    runBy: `${CERTIFIED}. Can be self-hosted`,
    does: "Shared organization accounts with roles (member, admin, owner) and an audit log. Members write to the organization's repository as themselves.",
  },
  certPds: {
    id: "certPds",
    job: "Keep the records",
    name: "Certified PDSs",
    host: "certified.one",
    status: "live",
    side: "certified",
    runBy: CERTIFIED,
    does: "Host Certified accounts, each with its own repository of signed records.",
  },
  ownPds: {
    id: "ownPds",
    job: "Or keep your own",
    name: "Your own PDS",
    host: "any AT Protocol host",
    status: "live",
    side: "network",
    runBy: "You, or any host you choose",
    does: "A self-hosted or Bluesky-hosted account can publish records too. The relay reads it once it follows that server.",
  },
  plc: {
    id: "plc",
    job: "Resolve identities",
    name: "PLC directory",
    host: "plc.directory",
    status: "shared",
    side: "network",
    runBy: "The AT Protocol network",
    does: "Maps each account's DID to its current server, keys and handle, so an account can move without breaking links.",
  },
  privateData: {
    id: "privateData",
    job: "Share privately",
    name: "Private data sharing",
    status: "dev",
    side: "certified",
    runBy: "In development",
    does: "Choose who sees a record, such as a report shared only with selected funders. Until then, everything published is public.",
  },
  relay: {
    id: "relay",
    job: "Collect every change",
    name: "Hypercerts Relay",
    host: "relay.hypercerts.dev",
    status: "live",
    side: "hypercerts",
    runBy: FOUNDATION,
    does: "Follows the repositories and gathers every change into one firehose, with full verification data.",
  },
  jetstream: {
    id: "jetstream",
    job: "Stream what matters",
    name: "Jetstream",
    host: "jetstream.hypercerts.dev",
    status: "live",
    side: "hypercerts",
    runBy: FOUNDATION,
    does: "Reads the relay and serves only Hypercerts and Certified records, as simple JSON, with replay and full backfill.",
  },
  labelers: {
    id: "labelers",
    job: "Flag and rate",
    name: "Labelers",
    host: "activitylabeler, orglabeler",
    status: "live",
    side: "hypercerts",
    runBy: FOUNDATION,
    does: "Follow the relay through Tap, score records and organizations, and publish signed labels such as likely test data. Each app picks whom to trust.",
  },
  api: {
    id: "api",
    job: "Search and read",
    name: "Hypercerts API and indexer",
    host: "api.hypercerts.dev",
    status: "live",
    side: "hypercerts",
    runBy: FOUNDATION,
    does: "The indexer, built on HappyView, reads Jetstream and keeps one searchable view across every account. An early version.",
  },
  feeds: {
    id: "feeds",
    job: "Ready-made feeds",
    name: "Feed Service",
    host: "feed.hypercerts.dev",
    status: "live",
    side: "hypercerts",
    runBy: FOUNDATION,
    does: "Reads indexed records and Orglabeler labels, and returns finished feeds of recent activity.",
  },
  lexicons: {
    id: "lexicons",
    job: "Speak one language",
    name: "Lexicons",
    host: "org.hypercerts.* · app.certified.*",
    status: "live",
    side: "hypercerts",
    runBy: FOUNDATION,
    does: "The shared record formats, so a project, an evaluation or a grant means the same thing in every app.",
  },
} satisfies Record<string, Node2>;

export type NodeId = keyof typeof N;

export const HOOK = {
  label: "Membership as a badge",
  note: "Being explored: the group service calls a labeler through hooks, so a membership becomes a badge.",
};

export const TINT2: Record<Side2, string> = {
  apps: "bg-white",
  certified: "bg-[#e8eef4]",
  hypercerts: "bg-[#e3f1e9]",
  network: "bg-tone",
};
