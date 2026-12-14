import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { CERTIFIED_TERMS_URL, Mail, NetworkServicesList } from "@/components/legal/foundation";
import { sharedOpenGraph } from "@/lib/metadata";

/* Draft for legal review, December 2026. It replaces the v1 terms, which
   covered minting and trading hypercerts on blockchains. Passages marked
   "Certified §n" in the comments below are copied from certified.app's Terms
   of Service word for word, including the governing law; keep them identical
   on both sites. Change the substance only with legal review. */

const description =
  "The terms for using hypercerts.org, docs.hypercerts.org and the Hypercerts network services.";

export const metadata: Metadata = {
  title: "Terms of Use",
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    ...sharedOpenGraph,
    title: "Terms of Use | Hypercerts",
    description,
    url: "/terms",
  },
};

const sections = [
  { id: "about-these-terms", label: "About these Terms" },
  { id: "agreement", label: "Agreement to these Terms" },
  { id: "network-services", label: "The Network Services" },
  { id: "open-licences", label: "Protocol, software, and documentation" },
  { id: "intellectual-property", label: "Intellectual property" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "availability", label: "Availability, modification, and discontinuation" },
  { id: "third-party-services", label: "Third-party services" },
  { id: "feedback", label: "Feedback" },
  { id: "disclaimer-of-warranties", label: "Disclaimer of warranties" },
  { id: "limitation-of-liability", label: "Limitation of liability" },
  { id: "indemnification", label: "Indemnification" },
  { id: "consumer-protections", label: "Consumer protections" },
  { id: "validity-and-waiver", label: "Validity and waiver" },
  { id: "changes", label: "Changes to these Terms" },
  { id: "transfer-of-rights", label: "Transfer of rights" },
  { id: "governing-law", label: "Governing law" },
  { id: "entire-agreement", label: "Entire agreement" },
  { id: "contact", label: "Contact" },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      sections={sections}
      note={<>Last updated: December 7, 2026</>}
    >
      <section>
        <h2 id="about-these-terms">1. About these Terms</h2>
        <p>
          These Terms of Use govern your use of the websites hypercerts.org and
          docs.hypercerts.org (the &ldquo;Websites&rdquo;) and of the network services described
          in Section 3 (the &ldquo;Network Services&rdquo;; together with the Websites, the
          &ldquo;services&rdquo;).
        </p>
        {/* Certified §1, first sentence, with "Certified is operated by" as
            "The services are operated by" */}
        <p>
          The services are operated by the Hypercerts Foundation (&ldquo;Hypercerts
          Foundation&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), a Delaware
          nonstock corporation that develops and maintains open infrastructure for the
          hypercerts ecosystem.
        </p>
        <p>
          Certified, the account service at certified.app and certified.one, is also operated by
          the Hypercerts Foundation and has its own{" "}
          <a href={CERTIFIED_TERMS_URL}>Terms of Service</a>. These Terms do not cover it.
        </p>
      </section>

      <section>
        <h2 id="agreement">2. Agreement to these Terms</h2>
        <p>
          By using the services, you agree to these Terms. If you do not agree to these Terms,
          you may not use the services.
        </p>
        <p>
          If you use the services on behalf of an organization, you confirm that you are
          authorized to agree to these Terms for it.
        </p>
        <p>
          You must be at least 16 years old to use the Network Services or to contact us through
          the contact form.
        </p>
      </section>

      <section>
        <h2 id="network-services">3. The Network Services</h2>
        <p>
          We run network services that make public Hypercerts and Certified records easier to
          find and use:
        </p>
        <NetworkServicesList />
        <p>
          They serve public data, need no account, and are free of charge. Some features, such
          as downloads from the Jetstream archive, need a key from us. We decide who receives a
          key and can revoke it.
        </p>
        <p>
          The records the Network Services serve are published by their authors, who are
          responsible for them. The Hypercerts Foundation does not create, check, or endorse
          them.
        </p>
        <p>
          Do not rely on records or labels alone when you decide on funding or anything else of
          consequence.
        </p>
        {/* Certified §2, paragraphs 1, 2 and 4, with "Certified" as
            "Hypercerts" in the first */}
        <p>
          Hypercerts is part of an evolving technical ecosystem built on the AT Protocol, an open
          and developing standard.
        </p>
        <p>
          Features, interoperability, and functionality may change as the protocol evolves. The
          Hypercerts Foundation does not guarantee that the services will remain compatible with
          all future versions or implementations of the protocol.
        </p>
        <p>
          The Hypercerts Foundation is not a party to any agreements, interactions, or
          transactions between users or between users and third-party applications.
        </p>
      </section>

      <section>
        <h2 id="open-licences">4. Protocol, software, and documentation</h2>
        <p>
          The Hypercerts lexicons, and the software and documentation in our public repositories
          at{" "}
          <a href="https://github.com/hypercerts-org" target="_blank" rel="noopener noreferrer">
            github.com/hypercerts-org
          </a>
          , are published under the open licence stated in each repository. The documentation
          text on docs.hypercerts.org is licensed under the Creative Commons Attribution 4.0
          International licence (CC BY 4.0), and its code examples under the MIT or Apache 2.0
          licence, at your option. These licences do not cover logos, wordmarks, other images, or
          fonts, and content the documentation imports from other repositories keeps the licence
          of its source.
        </p>
        <p>Nothing in these Terms limits the rights those licences give you.</p>
      </section>

      <section>
        <h2 id="intellectual-property">5. Intellectual property</h2>
        {/* New wording. It replaces a paragraph from the v1 terms, which were
            marked CC BY-SA */}
        <p>
          The Hypercerts name, logos, and slogans, and the names and logos of our services, belong
          to the Hypercerts Foundation. You may use the names to refer to Hypercerts and its
          services accurately. Any other use, and any use of the logos, needs our written
          permission.
        </p>
        <p>
          Records served by the Network Services belong to their authors. We claim no rights in
          them.
        </p>
        {/* Certified §6, second paragraph, adapted to the Websites */}
        <p>
          Except for the open licences described in Section 4, nothing in these Terms grants you
          any right, title, or interest in the Hypercerts Foundation&apos;s intellectual property.
        </p>
      </section>

      <section>
        <h2 id="acceptable-use">6. Acceptable use</h2>
        {/* Certified §7, with "Certified" as "the services". Accounts are
            left out of the access item and the last paragraph, the storage
            item is left out, and the last three items are new */}
        <p>
          You may use the services only for lawful purposes and in a manner that does not
          interfere with their operation or stability.
        </p>
        <p>You agree not to:</p>
        <ul>
          <li>use the services in violation of applicable laws or regulations</li>
          <li>attempt unauthorized access to infrastructure or systems</li>
          <li>introduce malware or otherwise disrupt network functionality</li>
          <li>infringe intellectual property or privacy rights of others</li>
          <li>generate excessive automated traffic that disrupts or degrades the services</li>
          <li>conduct denial-of-service attacks or similar infrastructure abuse</li>
          <li>
            scrape, crawl, or access infrastructure in a manner that interferes with system
            performance or stability
          </li>
          <li>send spam or bulk messages through the contact form</li>
          <li>use the services to harass, stalk, or unlawfully profile individuals</li>
          <li>present labels or records from the services as an endorsement by us</li>
        </ul>
        <p>
          The Hypercerts Foundation may implement technical measures such as rate limiting,
          automated abuse detection, traffic filtering, or temporary access restrictions in order
          to protect the stability and security of the services.
        </p>
        <p>
          Where necessary to comply with law or protect infrastructure integrity, the Hypercerts
          Foundation may restrict access to the services or to certain data, or limit
          functionality.
        </p>
      </section>

      <section>
        <h2 id="availability">7. Availability, modification, and discontinuation</h2>
        {/* Certified §12, with "Certified services" as "The services"; the
            notice goes to the documentation, since there are no accounts */}
        <p>The services are provided on a best-effort basis.</p>
        <p>
          Maintenance, system updates, or security work may result in temporary interruptions.
        </p>
        <p>
          The Hypercerts Foundation may modify, suspend, or discontinue all or part of the
          services at any time. Where reasonably possible, we will announce material changes or
          discontinuation of a Network Service in advance on docs.hypercerts.org.
        </p>
      </section>

      <section>
        <h2 id="third-party-services">8. Third-party services</h2>
        {/* Certified §9, verbatim, except "These services" is "Third-party
            services" */}
        <p>
          The services may interact with or reference third-party applications, websites, or
          services.
        </p>
        <p>
          Third-party services are operated independently and governed by their own terms and
          policies. The Hypercerts Foundation does not control and is not responsible for the
          operation or content of third-party services.
        </p>
        <p>Your use of such services is at your own discretion.</p>
      </section>

      <section>
        <h2 id="feedback">9. Feedback</h2>
        {/* Certified §16, verbatim */}
        <p>
          If you provide suggestions, ideas, or feedback regarding the services, the Hypercerts
          Foundation may use such feedback for any purpose, without restriction or compensation.
        </p>
      </section>

      <section>
        <h2 id="disclaimer-of-warranties">10. Disclaimer of warranties</h2>
        {/* Certified §17, verbatim */}
        <p>The services are provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo;</p>
        <p>
          The Hypercerts Foundation makes no representations or warranties regarding the
          reliability, availability, or accuracy of the services.
        </p>
        <p>
          To the maximum extent permitted by law, we disclaim all warranties, express or implied,
          including warranties of merchantability, fitness for a particular purpose, and
          non-infringement.
        </p>
        <p>You understand that your use of the services is at your own discretion and risk.</p>
      </section>

      <section>
        <h2 id="limitation-of-liability">11. Limitation of liability</h2>
        {/* Certified §18, verbatim, except the first paragraph, which names
            the cases a standard clause cannot limit (§309 No. 7 BGB) */}
        <p>
          Nothing in these Terms limits liability where such limitation is prohibited by law,
          including liability for intent or gross negligence, for injury to life, body, or health,
          or under product liability law. The limits below apply only to other cases.
        </p>
        <p>
          To the maximum extent permitted by law, the Hypercerts Foundation is not liable for
          indirect, incidental, or consequential damages arising from the use of the services.
        </p>
        <p>
          Where liability cannot be excluded, the Hypercerts Foundation&apos;s total liability
          arising out of or relating to the services is limited to:
        </p>
        <ul>
          <li>
            the amount paid by you for the services during the 12 months preceding the claim, or
          </li>
          <li>USD 100, if the services were used free of charge.</li>
        </ul>
      </section>

      <section>
        <h2 id="indemnification">12. Indemnification</h2>
        {/* Certified §19, adapted: limited to business users and to breaches
            they are responsible for; the item on stored data has no
            counterpart here */}
        <p>
          If you use the services for a business or an organization, you agree to indemnify and
          hold harmless the Hypercerts Foundation from claims by third parties, and the damages,
          losses, and expenses (including reasonable legal fees) they cause, to the extent they
          arise from a breach you are responsible for:
        </p>
        <ul>
          <li>your use of the services in violation of these Terms</li>
          <li>your violation of applicable laws or the rights of third parties</li>
        </ul>
        <p>This section does not apply to consumers.</p>
      </section>

      <section>
        <h2 id="consumer-protections">13. Consumer protections</h2>
        {/* Certified §20, verbatim */}
        <p>
          If you use the services as a consumer, you may have mandatory rights under applicable
          consumer protection laws. Nothing in these Terms limits those rights.
        </p>
      </section>

      <section>
        <h2 id="validity-and-waiver">14. Validity and waiver</h2>
        {/* Certified §21, verbatim */}
        <p>
          If any provision of these Terms is found unenforceable by a court of competent
          jurisdiction, the remaining provisions will continue to apply.
        </p>
        <p>
          The failure of the Hypercerts Foundation to enforce any provision of these Terms does
          not constitute a waiver of that provision or any other provision.
        </p>
      </section>

      <section>
        <h2 id="changes">15. Changes to these Terms</h2>
        {/* Certified §22, adapted: there are no accounts to notify, so the
            30 days' notice is given on the Websites; no retroactive changes */}
        <p>
          The Hypercerts Foundation may update these Terms from time to time. The updated Terms
          will indicate the date of the most recent revision. We will announce material changes on
          the Websites at least 30 days before they take effect. Changes do not apply to anything
          that happened before they took effect. Earlier versions are available on request.
        </p>
        <p>
          Your continued use of the services after the effective date of the updated Terms
          constitutes acceptance of the changes, to the extent permitted by applicable law.
        </p>
      </section>

      <section>
        <h2 id="transfer-of-rights">16. Transfer of rights</h2>
        {/* Certified §23, verbatim */}
        <p>
          Users may not transfer their rights or obligations under these Terms without the prior
          written consent of the Hypercerts Foundation.
        </p>
        <p>
          The Hypercerts Foundation may assign or transfer its rights or obligations as part of
          organizational restructuring or transfer of the services.
        </p>
      </section>

      <section>
        <h2 id="governing-law">17. Governing law</h2>
        {/* Certified §24, verbatim, except the last paragraph, which covers
            the EEA, Switzerland, and the UK, not only the EU */}
        <p>
          These Terms are governed by the laws of the State of California, regardless of
          conflict of laws rules.
        </p>
        <p>
          Any disputes arising out of or relating to these Terms will be resolved exclusively in
          the federal or state courts located in San Francisco County, California, and you
          consent to the personal jurisdiction of those courts.
        </p>
        <p>
          If you are a consumer in the European Economic Area, Switzerland, or the United Kingdom,
          this section does not affect any mandatory consumer protections or jurisdictional rights
          available to you under the laws of your country of residence.
        </p>
      </section>

      <section>
        <h2 id="entire-agreement">18. Entire agreement</h2>
        {/* Certified §25, without the privacy policy, which is not part of
            an agreement on the Websites; it keeps the licences in Section 4
            and separate written agreements */}
        <p>
          These Terms, together with the licences in Section 4 and any separate written agreement
          between you and the Hypercerts Foundation, constitute the entire agreement regarding the
          services and supersede all prior understandings, communications, or agreements relating
          to the subject matter. Where a separate written agreement differs from these Terms, it
          prevails.
        </p>
      </section>

      <section>
        <h2 id="contact">19. Contact</h2>
        <p>
          For questions about these Terms and for legal notices, contact: <Mail />
        </p>
      </section>
    </LegalPage>
  );
}
