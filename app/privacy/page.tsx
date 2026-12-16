import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import {
  CERTIFIED_PRIVACY_URL,
  EuRepresentativeAddress,
  FoundationAddress,
  Mail,
  NetworkServicesList,
} from "@/components/legal/foundation";
import { sharedOpenGraph } from "@/lib/metadata";

/* Draft for legal review, December 2026. It replaces the v1 privacy policy.
   The section order follows certified.app's Privacy Policy, and passages
   marked "Certified §n" in the comments below are copied from it word for
   word; keep them identical on both sites. Change the substance only with
   legal review. */

const description =
  "How the Hypercerts Foundation processes personal data on hypercerts.org, docs.hypercerts.org and the Hypercerts network services.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    ...sharedOpenGraph,
    title: "Privacy Policy | Hypercerts",
    description,
    url: "/privacy",
  },
};

const sections = [
  { id: "introduction", label: "Introduction" },
  { id: "data-controller", label: "Data controller" },
  { id: "personal-data-we-process", label: "Personal data we process" },
  { id: "how-we-use-personal-data", label: "How we use personal data" },
  { id: "legal-basis", label: "Legal basis for processing" },
  { id: "data-storage", label: "Data storage and infrastructure" },
  { id: "federated-network", label: "Federated network architecture" },
  { id: "data-sharing", label: "Data sharing" },
  { id: "cookies", label: "Cookies and tracking technologies" },
  { id: "data-retention", label: "Data retention" },
  { id: "security", label: "Security" },
  { id: "childrens-data", label: "Children’s data" },
  { id: "your-rights", label: "Your rights" },
  { id: "international-users", label: "International users" },
  { id: "changes", label: "Changes to this policy" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={sections}
      note={<>Last updated: December 16, 2026</>}
    >
      <section>
        <h2 id="introduction">1. Introduction</h2>
        <p>
          This Privacy Policy explains how the Hypercerts Foundation (&ldquo;Hypercerts
          Foundation&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) processes
          personal data in connection with:
        </p>
        <ul>
          <li>the websites hypercerts.org and docs.hypercerts.org (the &ldquo;Websites&rdquo;)</li>
          <li>
            the network services we run under the Hypercerts name, including their staging versions
            (the &ldquo;Network Services&rdquo;):
            <NetworkServicesList />
          </li>
        </ul>
        <p>Together, we call them our &ldquo;services&rdquo;.</p>
        <p>
          The Network Services make public Hypercerts and Certified records easier to find and use.
          Applications built on Hypercerts call them; most people never use them directly.
        </p>
        <p>
          Certified accounts, and the Personal Data Servers that host them, are covered by the
          separate <a href={CERTIFIED_PRIVACY_URL}>Certified Privacy Policy</a>.
        </p>
        {/* Certified §1, list */}
        <p>This Privacy Policy explains:</p>
        <ul>
          <li>what personal data we process</li>
          <li>how we use that data</li>
          <li>how data is stored and shared</li>
          <li>your rights under applicable data protection laws</li>
        </ul>
      </section>

      {/* Certified §2, verbatim, except "Email:" for "Contact:" */}
      <section>
        <h2 id="data-controller">2. Data controller</h2>
        <p>
          For the purposes of the EU General Data Protection Regulation (GDPR), the data controller
          is:
        </p>
        <FoundationAddress withEmail />
        <h3>EU representative</h3>
        <p>
          In accordance with Article 27 of the GDPR, the Hypercerts Foundation has designated the
          following representative in the European Union:
        </p>
        <EuRepresentativeAddress />
      </section>

      <section>
        <h2 id="personal-data-we-process">3. Personal data we process</h2>
        <p>
          The personal data we process depends on how you use our services. The Network Services
          also process the public records of people who have never used our services at all.
        </p>

        <h3>When you contact us</h3>
        <p>
          If you write to us through the contact form on hypercerts.org, we process your email
          address and your message, and, if you give them, your name, your organization, and the
          topic you choose. We also process what you send us by email.
        </p>
        <p>
          When you send the form, Vercel BotID runs an invisible check in your browser to tell
          people from automated programs. It processes technical signals from your browser and asks
          nothing of you.
        </p>

        <h3>When you visit the Websites</h3>
        <p>
          To deliver the pages, our hosting provider processes technical data: IP addresses, device
          or browser information, the pages requested, referrers, and timestamps.
        </p>
        <p>
          On both Websites, we also collect usage statistics: page views, referrers, browser and
          device type, approximate location, and some actions, such as file downloads (see Section
          9).
        </p>
        <p>
          Blog posts on hypercerts.org can embed content from other services, such as videos. When
          you open such a post, your browser loads that content directly from its provider (see
          Section 8).
        </p>

        {/* The blog's "Subscribe on the Atmosphere" box (#59): a browser-only
            AT Protocol OAuth client (lib/atproto-subscribe.ts) with the scope
            repo:site.standard.graph.subscription?action=create. Handles are
            resolved through certified.one; the callback uses the URL fragment,
            so the code never reaches our servers; the session is signed out
            after the record is written. */}
        <h3>When you subscribe to the blog</h3>
        <p>
          You can subscribe to the hypercerts.org blog with an AT Protocol account, such as a
          Certified or Bluesky account. Your browser then signs in to your account, saves one
          subscription record in it, and signs out again. The sign-in takes place between your
          browser and your account&rsquo;s server: we don&rsquo;t receive your password or email
          code and get no access to your account. What the browser needs for the sign-in stays on
          your device.
        </p>
        <p>
          To find your account, your browser sends the handle you type to certified.one, the server
          that hosts Certified accounts, which the{" "}
          <a href={CERTIFIED_PRIVACY_URL}>Certified Privacy Policy</a> covers. We don&rsquo;t keep
          a record of who subscribes.
        </p>
        <p>
          The subscription record is public, like everything in an AT Protocol account, so anyone
          can see that your account subscribes to the blog. Readers such as Leaflet use it to show
          you new posts. It stays in your account until you delete it.
        </p>

        <h3>Public records in the Network Services</h3>
        <p>
          People and organizations publish Hypercerts and Certified records in their own public AT
          Protocol repositories.
        </p>
        <p>
          The Hypercerts Relay receives all public repository events from the servers it follows and
          passes them on unfiltered. These servers currently include Bluesky&rsquo;s, Eurosky,
          Blacksky and Certified&rsquo;s, with more than a million accounts, so the events include
          posts, likes and follows as well as Hypercerts records, and account and identity changes.
          The Relay keeps these events for up to 72 hours, and keeps a list of the accounts it has
          seen (their DID, server, status and latest revision) with no time limit.
        </p>
        <p>
          Jetstream, the Hypercerts API index, the Feed Service and the labelers keep only
          Hypercerts and Certified records. These are copies taken from the network, not from you
          directly, of records their authors have already made public. They include:
        </p>
        <ul>
          <li>
            Hypercerts records, such as activities, contributions, evaluations, and funding receipts
          </li>
          <li>
            Certified records, such as profiles, organization details, badges, follows, locations,
            and links to wallet addresses
          </li>
          <li>
            profile information of the accounts that publish them, such as display name, avatar,
            website, and location, and for organizations a public email address
          </li>
          <li>account identifiers: DIDs (permanent account IDs) and handles</li>
          <li>
            anything else authors put in their records, which can include the names of contributors,
            images, and places
          </li>
        </ul>
        <p>
          This applies whether or not the author has a Certified account. We also process the labels
          our labelers publish about these records and accounts (see Section 4).
        </p>
        <p>
          We do not tell each of these people individually that we process their public records.
          Most of them we could reach only through the network itself, and doing so for every
          account would take a disproportionate effort (Article 14(5)(b) GDPR). This policy is our
          notice to them, and it is public.
        </p>

        <h3>Requests to the Network Services</h3>
        <p>
          When an application calls a Network Service, we process technical data about the request:
          IP addresses, the request itself, timestamps, and logs.
        </p>
        <p>
          To build a personal feed, the Feed Service needs to know whose feed it is. The request
          carries that account&rsquo;s DID, or a token from its server, and the Feed Service uses
          it to look up the accounts it follows.
        </p>

        <h3>The v1 indexer</h3>
        <p>
          Until it is shut down, the v1 API at api.hypercerts.org serves public blockchain data
          about hypercerts created in Hypercerts v1, including wallet addresses, and the profiles,
          boards, collections, blueprints, allowlists and marketplace orders that people created in
          the v1 app.
        </p>
      </section>

      <section>
        <h2 id="how-we-use-personal-data">4. How we use personal data</h2>
        <p>We process personal data to:</p>
        <ul>
          <li>
            answer messages you send us, and confirm by email that we received a message sent
            through the contact form
          </li>
          <li>deliver the Websites</li>
          <li>understand how the Websites are used, so we can improve them</li>
          <li>
            collect public records from the network and pass them on as streams (the Relay and
            Jetstream)
          </li>
          <li>
            keep a searchable index of Hypercerts and Certified records and serve it through the
            Hypercerts API
          </li>
          <li>build feeds of recent activity from the accounts a viewer follows</li>
          <li>score records and organization accounts, and publish the results as labels</li>
          <li>keep the Websites and Network Services stable and secure, and prevent abuse</li>
          <li>comply with legal obligations</li>
        </ul>

        <h3>How labels are made</h3>
        <p>Labels are produced automatically.</p>
        <p>
          Each application decides whether and how to use labels, for example to leave test data out
          of a list. The Feed Service can leave organizations out of a feed by their label, and
          certified.app uses labels to decide what it shows by default. If you think a label is
          wrong, tell us (see Section 13), and a person on our team will review it.
        </p>
      </section>

      <section>
        <h2 id="legal-basis">5. Legal basis for processing</h2>
        <p>Where the GDPR applies, personal data is processed on the following legal bases:</p>
        <h3>Legitimate interests</h3>
        <p>Processing necessary to:</p>
        <ul>
          <li>answer your messages and monitor email delivery</li>
          <li>deliver the Websites and Network Services, and keep them secure</li>
          <li>prevent abuse</li>
          <li>understand how the Websites are used</li>
          <li>
            make public Hypercerts and Certified records findable and usable across applications,
            which is what their authors publish them for
          </li>
          <li>help applications tell well-formed records apart from drafts and test data</li>
        </ul>
        <p>
          The Network Services process only data that is already public. When a record is deleted at
          its source, we remove our copy of its content; Section 10 says when, and what we keep.
        </p>
        {/* Certified §5, legal obligations, narrowed: Art. 6(1)(c) covers only
            EU and member-state law */}
        <h3>Legal obligations</h3>
        <p>
          Processing required to comply with legal obligations under the law of the European Union
          or its Member States. Where other law, such as US law, requires us to process personal
          data, we rely on our legitimate interest in complying with it.
        </p>
        <p>
          You can object at any time to processing based on our legitimate interests (see Section
          13).
        </p>
      </section>

      <section>
        <h2 id="data-storage">6. Data storage and infrastructure</h2>
        <p>
          The Websites are hosted by Vercel Inc. The Network Services are hosted by Railway
          Corporation, and the Relay and Jetstream also use Cloudflare, Inc. Our email runs on
          Google Workspace.
        </p>
        {/* Certified §6, second paragraph, adapted: the first sentence names
            the United States instead of the email provider. */}
        <p>
          Some of these providers process data outside the European Union, including in the United
          States. Transfers to providers acting on our behalf are protected by Standard Contractual
          Clauses (SCCs) approved by the European Commission, in accordance with Article 46 GDPR.
          Ask us for a copy.
        </p>
        <p>The Network Services run in the European Union.</p>
      </section>

      <section>
        <h2 id="federated-network">7. Federated network architecture</h2>
        <p>
          Hypercerts runs on the AT Protocol, a federated network. Records published to it are
          public: independent servers and applications can replicate, cache, index, and display
          them, as our Network Services do.
        </p>
        <p>
          The original of each record stays in its author&rsquo;s repository, on the Personal Data
          Server that hosts the account. Only the author, or the operator of that server, can change
          or delete it. Our Network Services hold copies, which follow the original as described in
          Section 10.
        </p>
        <p>
          The streams, index, feeds, and labels the Network Services publish are public too, and so
          are the labelers&rsquo; websites, which show each label with the score behind it. Anyone
          can read them, and applications that receive them keep their own copies.
        </p>
        {/* Certified §7, third paragraph, verbatim */}
        <p>
          Once data is shared through the federated network, the Hypercerts Foundation cannot
          control how third-party services process or store that information. The legal status of
          those operators under data protection law depends on their specific activities; in many
          cases they will themselves be data controllers for their own processing.
        </p>
      </section>

      <section>
        <h2 id="data-sharing">8. Data sharing</h2>
        {/* Certified §8, structure and wording; the provider list differs */}
        <p>We do not sell personal data.</p>
        <p>Personal data may be shared only in limited circumstances, including:</p>
        <ul>
          <li>
            with service providers that support the operation of the services and process data on
            our behalf, including:
            <ul>
              <li>
                Vercel Inc. (website hosting, web analytics, and the contact form&rsquo;s bot check)
              </li>
              <li>Railway Corporation (Network Services hosting, and hosting of our web analytics)</li>
              <li>Cloudflare, Inc. (network and security services)</li>
              <li>
                Plus Five Five, Inc. (d/b/a Resend) (delivery of contact form messages and
                confirmations)
              </li>
              <li>Google LLC (Google Workspace, for our email)</li>
            </ul>
          </li>
          <li>
            with the providers of content embedded in blog posts, such as Google (YouTube), when
            your browser loads that content. They process this as independent controllers under
            their own privacy policies.
          </li>
          <li>
            with the directories and servers of the AT Protocol network, such as plc.directory,
            when the Network Services look up an account&rsquo;s DID, handle, or server
          </li>
          <li>where required by law or legal process</li>
          <li>where necessary to protect the security or integrity of the services</li>
        </ul>
        <p>
          The Network Services publish public records and labels to anyone who asks for them. That
          is how they work, not sharing with chosen recipients.
        </p>
      </section>

      <section>
        <h2 id="cookies">9. Cookies and tracking technologies</h2>
        <p>
          The Websites do not set cookies, and we use no advertising, tracking pixels, or tracking
          across websites.
        </p>
        <p>
          docs.hypercerts.org stores a few settings in your browser, such as light or dark mode and
          whether the sidebar is collapsed. They stay on your device and are not sent to us.
        </p>
        {/* Certified §9, verbatim for the next three paragraphs, except "the
            service" is "the documentation", the opening sentence names
            docs.hypercerts.org, and its sentence on advertising cookies is
            merged into our first one */}
        <p>
          On docs.hypercerts.org, we use Vercel Web Analytics to collect usage data such as page
          views, referrer information, and general device or browser type. Vercel Web Analytics does
          not use cookies and does not store persistent identifiers in your browser. Instead, it
          derives an ephemeral session identifier by hashing request metadata (including the IP
          address and user agent). These hashes are retained for no longer than 24 hours and are not
          used to track individuals across sessions, websites, or applications.
        </p>
        <p>
          The legal basis for this processing is our legitimate interest under Article 6(1)(f) GDPR
          in understanding usage of the documentation to maintain and improve it. You have the right
          to object to this processing on grounds relating to your particular situation (see Section
          13).
        </p>
        <p>
          This data is processed by Vercel Inc. (United States) under Standard Contractual Clauses
          (SCCs) as the legal mechanism for international data transfers.
        </p>
        {/* Plausible Analytics Community Edition, self-hosted on Railway in
            the EU (like all our Railway servers) at analytics.hypercerts.org
            (TECH-979), proxied through /m/s.js and /m/e on each site. Its
            script on both sites has file downloads, outbound links and form
            submissions switched on (Plausible dashboard, not this repo). */}
        <p>
          On hypercerts.org and docs.hypercerts.org, we also use Plausible Analytics, open-source
          software that we run ourselves. It counts page views and collects the page address, the
          referrer, the browser, operating system and device type, and an approximate location
          (country, region or city) derived from the IP address. It also records some actions:
          clicks on links to other websites, file downloads, and that a form was sent (not what it
          contained). Plausible does not use cookies and stores no IP addresses and no identifier in
          your browser. To count unique visitors, it hashes the IP address and user agent together
          with a random value that changes every 24 hours and is then deleted, so a visitor
          can&rsquo;t be recognized from one day to the next or across websites.
        </p>
        <p>
          We run Plausible on servers in the European Union, rented from Railway Corporation
          (United States), with the safeguards described in Section 6. The legal basis is our
          legitimate interest under Article 6(1)(f) GDPR in understanding how the Websites are used,
          to maintain and improve them. You have the right to object to this processing on grounds
          relating to your particular situation (see Section 13).
        </p>
        <p>
          YouTube videos in blog posts load from youtube-nocookie.com. Loading one sends your IP
          address and browser details to Google; YouTube sets cookies only once you play the video.
          Content embedded from other providers loads from them, and they may set their own cookies.
        </p>
        <p>
          If our use of cookies or analytics changes in the future, we will update this policy and
          provide appropriate notice and controls.
        </p>
      </section>

      <section>
        <h2 id="data-retention">10. Data retention</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Data</th>
              <th scope="col">How long</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Emails and messages you send us, and our replies</td>
              <td>As long as needed to deal with your request</td>
            </tr>
            <tr>
              <td>Copies of contact form emails at Resend, our email delivery provider</td>
              <td>30 days</td>
            </tr>
            <tr>
              <td>Logs, security data and backups, for the Websites and Network Services</td>
              <td>Up to 90 days</td>
            </tr>
            <tr>
              <td>Web analytics page views on docs.hypercerts.org</td>
              <td>
                12 months. The session identifiers behind them are kept for no longer than 24 hours.
              </td>
            </tr>
            <tr>
              <td>Usage statistics from Plausible on hypercerts.org and docs.hypercerts.org</td>
              {/* 24 months: Holke, 16 December 2026. Needs the matching cleanup
                  on the Plausible server (TECH-979) before this goes live. */}
              <td>
                24 months. They contain no IP addresses, and the random values behind the visitor
                counts are deleted after 24 hours.
              </td>
            </tr>
            <tr>
              <td>Copies of public records in the Hypercerts API index</td>
              <td>
                Until the record is deleted at its source. We remove it shortly after the deletion
                reaches us. Deleting a whole account does not yet remove its records from the index;
                ask us and we will remove them.
              </td>
            </tr>
            <tr>
              <td>Labels</td>
              <td>
                When a record changes, we score it again and replace the label if the result
                differs. When an organization account is deleted, the Orglabeler withdraws its
                label. Withdrawn labels stay in the labeler&rsquo;s public history, marked as
                withdrawn.
              </td>
            </tr>
            <tr>
              <td>Raw events in the Relay</td>
              <td>72 hours</td>
            </tr>
            <tr>
              <td>Jetstream&rsquo;s archive, which applications use to catch up</td>
              <td>
                When a record, or an account, is deleted, its content leaves the archive at the next
                compaction, within about a day. Notices that the deletion happened, and account and
                identity notices, are kept.
              </td>
            </tr>
            <tr>
              <td>Data in the v1 indexer</td>
              <td>Until the v1 indexer is shut down</td>
            </tr>
          </tbody>
        </table>
        <p>
          To remove a record from our Network Services, delete it from your repository. For a
          Certified account, you can do this at certified.app. Our copies follow on the schedule
          above. A legal duty or claim can extend these periods.
        </p>
      </section>

      <section>
        <h2 id="security">11. Security</h2>
        {/* Certified §11, first two sentences, verbatim */}
        <p>
          We implement reasonable technical and organizational measures to protect the security of
          the services and the data stored on them.
        </p>
        <p>However, no system can guarantee complete security.</p>
      </section>

      <section>
        <h2 id="childrens-data">12. Children&rsquo;s data</h2>
        {/* Certified §12, verbatim */}
        <p>
          The services are not directed at individuals under the age of 16. The Hypercerts
          Foundation does not knowingly collect personal data from individuals under 16 years of
          age, or under the minimum age required to consent to data processing under applicable law
          in the user&rsquo;s jurisdiction.
        </p>
        <p>
          If we become aware that personal data has been collected from an individual under the
          applicable minimum age without appropriate authorization, we will take steps to delete
          that data.
        </p>
      </section>

      <section>
        <h2 id="your-rights">13. Your rights</h2>
        {/* Certified §13, verbatim, with one paragraph added on the Network
            Services */}
        <p>
          Where applicable under data protection laws such as the GDPR, individuals may have the
          right to:
        </p>
        <ul>
          <li>access their personal data</li>
          <li>request correction of inaccurate data</li>
          <li>request deletion of personal data</li>
          <li>restrict or object to certain types of processing</li>
          <li>request portability of data they have provided</li>
          <li>withdraw consent, where processing is based on consent</li>
          <li>lodge a complaint with a data protection supervisory authority</li>
        </ul>
        <p>
          You may lodge a complaint with the supervisory authority in the EU Member State of your
          habitual residence, place of work, or the place of the alleged infringement. Where our EU
          representative is established (Berlin, Germany), the competent authority is the Berliner
          Beauftragte für Datenschutz und Informationsfreiheit (BlnBDI),{" "}
          <a href="https://www.datenschutz-berlin.de" target="_blank" rel="noopener noreferrer">
            https://www.datenschutz-berlin.de
          </a>
          .
        </p>
        <p>
          Requests may be submitted to: <Mail />
        </p>
        <p>
          We will respond to requests within one month, or inform you if an extension is necessary
          in accordance with applicable law.
        </p>
        <h3>Your right to object</h3>
        <p>
          You can object at any time to processing based on our legitimate interests. This
          includes the Network Services processing your records, and the labels about your record
          or account. Tell us the handle or DID of the account it concerns.
        </p>
        <h3>Your public records</h3>
        <p>
          For your public records in the Network Services, deleting a record from your repository
          removes its content from our services too, on the schedule in Section 10.
        </p>
        <h3>Records that mention you</h3>
        <p>
          If someone else&rsquo;s record names or shows you, ask its author to change or delete
          it. Only the author can change the original. You can also tell us: we will look at it
          and, where your interests outweigh ours, remove our copy from the Network Services.
        </p>
      </section>

      <section>
        <h2 id="international-users">14. International users</h2>
        <p>
          The Websites and Network Services can be accessed globally. If you access them from
          outside the European Union, your data may be processed in jurisdictions outside your
          country of residence, subject to the safeguards described in Section 6.
        </p>
      </section>

      <section>
        <h2 id="changes">15. Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The date at the top shows the latest
          revision. When changes are material, we will also announce them on the Websites.
        </p>
      </section>

      <section>
        <h2 id="contact">16. Contact</h2>
        {/* Certified §16, verbatim, plus a pointer to the Certified Privacy Policy */}
        <p>
          For privacy inquiries, data protection requests, or questions about this policy, contact:
        </p>
        <FoundationAddress withEmail />
        <p>
          For your Certified account, see the{" "}
          <a href={CERTIFIED_PRIVACY_URL}>Certified Privacy Policy</a>.
        </p>
      </section>
    </LegalPage>
  );
}
