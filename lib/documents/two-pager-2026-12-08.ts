/* The two-pager, version 2026-12-08: a verbatim copy of the text of
   public/documents/hypercerts-two-pager-2026-12-08.pdf, shown on /two-pager
   as its text version. The site's copy rules don't apply here, and nobody
   edits it except with a new PDF version. lib/documents.test.mjs checks it
   against the PDF both ways. The title and subtitle are in lib/documents.ts. */
import type { DocumentText } from "../documents";

const text: DocumentText = {
  blocks: [
    {
      kind: "paragraph",
      text: "Today, organizations, funders, and support networks work in disconnected systems. Each platform collects information separately, making project profiles and assessments difficult to reuse elsewhere. Data on the world’s estimated 10 million social enterprises alone sits in hundreds of directories that rarely connect. A project, for instance, enters the same information for every funder it applies to. Each funder checks the same project on its own. Preparing separate reports takes time away from the work itself.",
    },
    {
      kind: "paragraph",
      text: "When information flows freely between these systems, a project enters its details once for every funder and partner to use. They build on existing assessments, coordinate, and fund together instead of repeating the same checks. Projects reuse reports on their work to stay accountable. Knowledge gathered in one place informs decisions elsewhere, whether about funding, procurement, or collaboration.",
    },
    {
      kind: "paragraph",
      text: "To connect these platforms and networks without putting one platform in control, the Hypercerts Foundation builds open digital infrastructure: accounts that work across platforms, shared record formats, and services for publishing and finding information. A project’s profile, an evaluator’s assessment, a funder’s grant record: each can be reused across connected platforms and still belongs to whoever created it, not to any platform.",
    },
    { kind: "heading", text: "Platforms and networks already use this infrastructure" },
    {
      kind: "paragraph",
      text: "[Ma Earth](https://maearth.com) is a collective funding platform for regenerative land projects, and a partner that helped shape this infrastructure. In its July 2026 round, more than 11,700 donors gave almost $1 million to about 200 projects from 56 countries, and matching funds added $1.2 million, for almost $2.2 million in total.",
    },
    {
      kind: "paragraph",
      text: "The accounts, the project profiles, and the endorsements ran on our infrastructure. Donors and projects sign in with their own accounts. Each project’s profile belongs to the project, and each endorsement shows under the name of the organization that issued it. Because the records are public and follow shared formats, other platforms can use them too, while their authors still own them. Platforms like [GainForest](https://gainforest.app), [Silvi](https://silvi.earth), and [Restor](https://restor.eco) have already connected or are on their way.",
    },
    {
      kind: "paragraph",
      text: "Thousands of social enterprises, cooperatives, responsible businesses, community initiatives, and networks in more than 130 countries are coming onto the shared infrastructure through the [Good Market](https://goodmarket.global) digital commons. Participating networks are adding their members and building a global map of the emerging people and planet economy. The [Schwab Foundation](https://www.schwabfound.org/), in partnership with the World Economic Forum, aims to turn it into action, opening new opportunities for impact funding, social procurement, and social innovation.",
    },
    { kind: "heading", text: "The trust platforms built, without the lock-in" },
    {
      kind: "paragraph",
      text: "Digital platforms have shown how far connection and trust can go. On Airbnb and Uber, ratings and reviews help us trust someone enough to stay in their home or ride in their car. But leave the platform, and your reputation stays behind.",
    },
    {
      kind: "paragraph",
      text: "Anyone deciding whether to fund or work with an unknown organization needs the same kind of trust: who vouches for the organization and what else is known about its work. With AI producing, reading, and acting on information at scale, the source of that trust matters more than ever.",
    },
    {
      kind: "paragraph",
      text: "On an open network, every profile, endorsement, and assessment shows who made it and can be reused across platforms, so trust can form between many more parties. What you create stays yours, and no single platform should control where you can use it.",
    },
    { kind: "heading", text: "What the Hypercerts Foundation does" },
    { kind: "paragraph", text: "As a nonprofit, we do three things:" },
    {
      kind: "list",
      items: [
        "**Build and run.** We provide accounts that organizations use across connected platforms. We run a relay that gathers published records from connected servers, and host records for organizations that don’t want to run their own server.",
        "**Coordinate.** We define shared data formats together with partners, so profiles, endorsements, and other records mean the same thing on every platform.",
        "**Make it practical.** Teams building on the infrastructure get software development tools (e.g., an SDK and API) and hands-on help. Organizations without a tech team can use the basic features in our apps, such as [certified.app](https://certified.app/), or we can run a platform on their behalf.",
      ],
    },
    {
      kind: "paragraph",
      text: "This infrastructure runs on AT Protocol, the open protocol behind the Atmosphere, a growing family of apps with more than 40 million users. Records published on the protocol are public, for anyone to read. Private data sharing, now in development, will let an organization choose who sees a record, such as a due diligence report shared only with selected funders. As with email or the web, anyone can build on the protocol without asking anyone’s permission, including ours.",
    },
    {
      kind: "paragraph",
      text: "What we don’t do matters as much as what we do. We don’t decide who to trust; organizations, funders, networks, and evaluators do. We don’t own the data; its authors do. And we’re stewards, not gatekeepers: our role is to support an open ecosystem where anyone can run what we run, so it can stand on its own.",
    },
    {
      kind: "paragraph",
      text: "**Connect your platform or network to the growing ecosystem, so information can flow freely between organizations, helping them find partners, coordinate support, and build on one another’s work.**",
    },
  ],
  pdfOnly: [
    "Hypercerts Foundation · November 2026",
    "Holke Brammer, Hypercerts Foundation · team@hypercerts.org · hypercerts.org",
  ],
};

export default text;
