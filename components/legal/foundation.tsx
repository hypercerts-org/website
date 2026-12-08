import Link from "next/link";

/* The Hypercerts Foundation's legal core, shared by the privacy policy, the
   terms and the imprint. The wording and details match certified.app's legal
   pages (certified-app, main, December 2, 2026), so the two sites name the
   same controller and representative in the same words. Change them on both
   sites together. */

export const LEGAL_EMAIL = "legal@hypercerts.org";

export const CERTIFIED_PRIVACY_URL = "https://certified.app/privacy";
export const CERTIFIED_TERMS_URL = "https://certified.app/terms";

export function Mail({ to = LEGAL_EMAIL }: { to?: string }) {
  return <a href={`mailto:${to}`}>{to}</a>;
}

export function FoundationAddress({ withEmail = false }: { withEmail?: boolean }) {
  return (
    <p>
      Hypercerts Foundation
      <br />
      1209 Orange St.
      <br />
      Wilmington, DE 19801
      <br />
      United States
      <br />
      {/* No phone: +1 302 658 7581, which Certified lists, reaches the
          registered agent, not the Foundation. The contact form is the
          second direct channel. */}
      Contact form: <Link href="/contact">hypercerts.org/contact</Link>
      {withEmail ? (
        <>
          <br />
          Email: <Mail />
        </>
      ) : null}
    </p>
  );
}

export function EuRepresentativeAddress() {
  return (
    <p>
      Holke Brammer
      <br />
      Holzmarktstraße 25
      <br />
      10243 Berlin
      <br />
      Germany
      <br />
      <Mail />
    </p>
  );
}

/* The network services the Foundation runs under the Hypercerts name, as
   listed under "Running services" in the documentation. The privacy policy
   and the terms both use this list, so they cover the same services. */
export function NetworkServicesList() {
  return (
    <ul>
      <li>
        the Hypercerts API and its indexer, which collect Hypercerts records from the network so
        applications can search them, at <code>api.hypercerts.dev</code>
      </li>
      <li>
        the Hypercerts Relay and Jetstream, which pass on new records from the network as they
        appear, at <code>relay.hypercerts.dev</code> and <code>jetstream.hypercerts.dev</code>
      </li>
      <li>
        the Feed Service, which builds lists of records for applications, such as the newest
        activities, at <code>feed.hypercerts.dev</code>
      </li>
      <li>
        the Activity Labeler and the Orglabeler, which label records and organization accounts
        automatically, at <code>activitylabeler.hypercerts.dev</code> and{" "}
        <code>orglabeler.hypercerts.dev</code>, which sign their labels as{" "}
        <code>activitylabeler.certified.one</code> and <code>orglabeler.certified.one</code>
      </li>
      <li>
        until it is shut down, the v1 GraphQL indexer, which serves data from Hypercerts v1, at{" "}
        <code>api.hypercerts.org</code>
      </li>
    </ul>
  );
}
