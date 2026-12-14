import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { EuRepresentativeAddress, FoundationAddress, Mail } from "@/components/legal/foundation";
import { sharedOpenGraph } from "@/lib/metadata";

/* Draft for legal review, December 2026. The same content as certified.app's
   Imprint (certified-app, main, last updated May 11, 2026), without the
   pointer to Certified's DSA page, which applies to Certified's hosting. */

const description =
  "Imprint for hypercerts.org, docs.hypercerts.org, the Hypercerts network services and social media profiles: the operator, its authorized representative, and its EU representative.";

export const metadata: Metadata = {
  title: "Imprint",
  description,
  alternates: { canonical: "/imprint" },
  openGraph: {
    ...sharedOpenGraph,
    title: "Imprint | Hypercerts",
    description,
    url: "/imprint",
  },
};

const sections = [
  { id: "service-operator", label: "Service operator" },
  { id: "authorized-representatives", label: "Authorized representatives" },
  { id: "eu-representative", label: "Representative in the European Union" },
  { id: "legal-notices", label: "Legal notices and DSA contact" },
];

export default function ImprintPage() {
  return (
    <LegalPage
      title="Imprint"
      sections={sections}
      note={<>Last updated: December 7, 2026</>}
    >
      <section>
        <h2 id="service-operator">Service operator</h2>
        <p>
          hypercerts.org, docs.hypercerts.org, the Hypercerts network services, and the Hypercerts
          profiles on social media are operated by:
        </p>
        <FoundationAddress withEmail />
        <p>Legal form: Delaware nonstock corporation</p>
        <p>Registered with the Delaware Division of Corporations, file number 7276365</p>
      </section>

      <section>
        <h2 id="authorized-representatives">Authorized representatives</h2>
        <p>Holke Brammer (Chairman and Director)</p>
      </section>

      <section>
        <h2 id="eu-representative">Representative in the European Union</h2>
        <p>In accordance with Article 27 GDPR:</p>
        <EuRepresentativeAddress />
      </section>

      <section>
        <h2 id="legal-notices">Legal notices and DSA contact</h2>
        <p>
          Contact for legal notices, and our single point of contact under Articles 11 and 12 of
          the Digital Services Act, for authorities and for users: <Mail />. You can write to us in
          English or German.
        </p>
      </section>
    </LegalPage>
  );
}
