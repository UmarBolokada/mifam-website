import type { Metadata } from "next";
import LegalPolicy from "../components/legal-policy";

export const metadata: Metadata = {
  title: "Terms of Service | MiFam",
  description: "Terms for using the MiFam website prototype.",
};

export default function TermsOfServicePage() {
  return (
    <LegalPolicy title="Terms of Service">
      <p>
        These terms describe use of the MiFam website. The site
        currently provides informational content, sample crop cards display, and a
        local farming-guidance detailing. It has no user accounts, live marketplace
        listings, checkout, or payment service yet. By using the site, you agree to
        use it lawfully and responsibly. If you do not agree, please stop using it.
      </p>

      <section>
        <h2>Using the website</h2>
        <p>
          You are responsible for the information you choose to send through
          the contact form and for using a device and connection you consider
          appropriate. Do not use the site to break the law, interfere with
          its operation, attempt unauthorized access, send malicious code,
          impersonate another person, or submit content that infringes
          someone else&apos;s rights.
        </p>
        <p>
          The website does not provide registration or sign-in. Do not send
          login credentials or other secrets through the contact form. If
          account features are introduced, their security requirements and
          terms must be provided before those features are offered.
        </p>
      </section>

      <section>
        <h2>Farming information and AI diagnostics demonstration</h2>
        <p>
          The guidance feature is a small local demonstration that returns
          prepared example text. The website AI algorithm is not connected to
           an AI model and therefor the site does not provide real-time AI responses like the Mobile App. 
           The content is for
          professional agricultural, pesticide, safety, legal, or financial
          advice. Information may be incomplete, out of date, or unsuitable
          for your farm, crop, location, or conditions. Verify important
          decisions with a qualified agricultural extension officer or other
          appropriate professional. Follow product labels and applicable
          safety requirements when handling crop treatments.
        </p>
      </section>

      <section>
        <h2>Marketplace and transactions</h2>
        <p>
          Crop images and descriptions on this website are illustrative
          examples of how our website as a service provider does, not verified offers or active seller listings. The site
          does not currently let farmers create listings, let buyers place
          orders, facilitate buyer-seller messages, process payments, or
          resolve marketplace disputes on our website, these features are avilable on our Mobile App. Do not rely on sample content as an
          offer to sell, evidence of stock, price, quality, or seller identity.
        </p>
        <p>
          If MiFam later enables a marketplace, separate terms must and will explain
          seller verification, listing accuracy, orders, payment flow, refunds,
          delivery, complaints, fraud handling, and each party&apos;s
          responsibilities before transactions are available. These terms do
          not shift consumer rights that cannot legally be waived.
        </p>
      </section>

      <section>
        <h2>Content and intellectual property</h2>
        <p>
          The MiFam name, logo, site design, and content are protected by
          applicable intellectual-property laws and belong to MiFam or the
          relevant rights holders. You may view and use the site for personal,
          lawful purposes. Do not reproduce or commercially exploit material
          unless permitted by the rights holder or applicable law. Third-party
          names and images remain subject to their respective rights.
        </p>
        <p>
          If you send a message(s), you keep rights in your own content and allow
          MiFam to use it only as reasonably needed to receive, review, and
          respond to that enquiry, subject to the{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>
      </section>

      <section>
        <h2>Availability and suspension</h2>
        <p>
          MiFam may change, pause, or discontinue the website, and may limit
          access where reasonably necessary to protect the site, users, or
          service providers, or to address misuse. There is no account
          suspension feature in the current website but might be applicable in due-time when and if necessary. 
          This section does not remove rights that applicable law gives you.
        </p>
      </section>

      <section>
        <h2>Liability and disputes</h2>
        <p>
          The website is provided for general information and demonstration.
          To the extent permitted by applicable law, MiFam is not responsible
          for indirect or consequential loss arising from use of the site or
          reliance on sample content. Nothing in these terms excludes or
          restricts liability or consumer rights that cannot lawfully be
          excluded or restricted, including any mandatory protections that
          apply to you. 
        </p>
        <p>
          If you have a concern, contact MiFam through the{" "}
          <a href="/#join">contact form</a> so it can be reviewed. No
          arbitration, exclusive court venue, or dispute deadline is created by
          these terms. Applicable law and any appropriate forum must be
          determined under mandatory rules and reviewed by qualified counsel.
        </p>
        <p className="legal-review-note">
          Legal review required before launch: counsel should confirm the
          contracting entity, governing-law wording, limitation language, and
          consumer dispute process, including the current status and
          applicability of relevant Sierra Leonean legislation. This page
          does not certify legal compliance.
        </p>
      </section>

      <section>
        <h2>Changes and contact</h2>
        <p>
          MiFam may update these terms as the product changes. The date above
          identifies this version. For questions, use the{" "}
          <a href="/#join">contact form</a>.
        </p>
      </section>
    </LegalPolicy>
  );
}
