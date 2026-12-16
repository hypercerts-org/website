/* The technical one-pager, version 2026-12-09: a verbatim copy of the text
   of public/documents/hypercerts-technical-one-pager-2026-12-09.pdf, shown
   on /technical-one-pager as its text version. The site's copy rules don't
   apply here, and nobody edits it except with a new PDF version.
   lib/documents.test.mjs checks it against the PDF both ways. The title and
   subtitle are in lib/documents.ts. The PDF shades the steps we run; here
   they say "(run by us)" instead (runByUs). */
import type { DocumentText } from "../documents";

const text: DocumentText = {
  blocks: [
    {
      kind: "paragraph",
      text: "Networks, evaluators, funders and the organizations they support publish records: profiles, badges, evaluations, grants. Each record lives in its author’s own account, not in a platform’s database, and any platform can read it.",
    },
    {
      kind: "paragraph",
      text: "This runs on AT Protocol, the open protocol behind Bluesky and its more than 40 million accounts. We adapt it for organizations and for the funding platforms, directories and support networks they work with.",
    },
    { kind: "heading", text: "How a record travels" },
    {
      kind: "steps",
      items: [
        { name: "The author", text: "signs in to an app and publishes" },
        { name: "Their repository", text: "on our server or any other they choose" },
        { name: "Relay", text: "passes new records on", runByUs: true },
        { name: "Hypercerts API", text: "indexes them for search", runByUs: true },
        { name: "Any platform", text: "shows them, under the author’s name" },
      ],
    },
    {
      kind: "paragraph",
      text: "A network’s badge for a member shows up on a funding platform that has never worked with either.",
    },
    { kind: "heading", text: "AT Protocol in four ideas" },
    {
      kind: "list",
      items: [
        "**Repositories.** Each account keeps its records in a signed repository on a server it chooses (a PDS). Anyone can read them; writing needs consent.",
        "**Identifiers.** Each account has a permanent ID (a DID), apart from its server and its readable name (handle). If the account changes servers, links to it still work.",
        "**Lexicons.** Record formats tell every app what a record means. They are shared and open: any app can add its own, or build on the shared ones.",
        "**Relays and indexes.** Relays gather new records from many servers into one stream; indexes make it searchable, so apps run as fast as any web app.",
      ],
    },
    { kind: "heading", text: "What we add" },
    {
      kind: "paragraph",
      text: "AT Protocol was first built for people using social apps. For organizations and our use cases, we add:",
    },
    {
      kind: "table",
      head: ["", "What it does", "Status"],
      groups: [
        {
          name: "Shared record formats",
          rows: [
            ["`org.hypercerts.*`", "The work and what is known about it: evidence, evaluations, funding", "In use"],
            ["`app.certified.*`", "Who is who and who vouches for whom: profiles, organizations, badges", "In use"],
          ],
        },
        {
          name: "Accounts that work across platforms",
          rows: [
            ["Certified accounts", "AT Protocol OAuth sign-in: email and code; other Atmosphere accounts too", "Running"],
            ["Certified Group Service", "A team manages one organization account, each member with a role", "Running"],
            ["Entryway", "The same simple sign-in in front of many servers, yours included", "In beta"],
          ],
        },
        {
          name: "Services for publishing and finding records",
          rows: [
            ["Hypercerts SDK", "Publishes records in the shared formats from your app", "In beta"],
            ["Relay", "Follows servers we approve, yours on request, and passes on their records", "Running"],
            ["Hypercerts API", "Searches those records, and some from Bluesky and others; no sign-in", "Running"],
          ],
        },
      ],
    },
    { kind: "heading", text: "Good to know" },
    {
      kind: "list",
      items: [
        "**Private, shareable data is in development.** Right now every record is public; soon you can share one only with those you choose.",
        "**Anyone can run this infrastructure.** The code is open source, and switching to another provider is easy.",
        "**The server holds the keys.** It signs every change with the account’s key, so anyone can check who published what. Like an email provider, it acts for the account.",
        "**Accounts can move.** Any account on any server can move to another server and keep its identifier.",
      ],
    },
    {
      kind: "paragraph",
      text: "**Where to start.** Our [documentation](https://docs.hypercerts.org) covers the concepts, formats, API and services; technical teams start with the [client integration guide](https://docs.hypercerts.org/client-integration). No technical team, or need support, from a first question to hands-on help? Reach out to us.",
    },
  ],
  pdfOnly: [
    "Hypercerts Foundation · November 2026",
    "Hypercerts Foundation · team@hypercerts.org · docs.hypercerts.org",
    "→",
    "Shaded: run by us.",
  ],
};

export default text;
