import type { Metadata } from "next";
import LegalPolicy from "../components/legal-policy";

export const metadata: Metadata = {
  title: "Privacy Policy | MiFam",
  description: "How the MiFam website prototype handles information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPolicy title="Privacy Policy">
      <p>
        This policy describes the MiFam website in this repository, which is a
        prototype. It does not describe any separate mobile app or service. The
        website currently has a contact form, illustrative crop cards, and a
        local farming-guidance demo; it does not provide account registration,
        live marketplace listings, payments, or image uploads.
      </p>

      <section>
        <h2>Information this website handles</h2>
        <ul>
          <li>
            <strong>Contact form:</strong> if you send a message, the form
            submits the email address you enter and your message (up to 5,000
            characters) so MiFam can respond. The form does not publish this
            information on the website.
          </li>
          <li>
            <strong>Farming-guidance demo:</strong> the question you type is
            matched against a small set of example responses in your browser.
            It is not sent to an AI provider or saved by this website. This
            prototype has no crop-image upload feature.
          </li>
          <li>
            <strong>Location:</strong> the site displays general location
            references such as Freetown as page content. It does not request
            device location or use browser geolocation.
          </li>
          <li>
            <strong>Technical requests:</strong> the hosting platform and
            network services needed to deliver the site may process standard
            connection data, such as an IP address, browser details, and
            request time. The deployment provider and its log settings are not
            identified in this repository, so its exact data and retention
            practices must be checked in the live deployment.
          </li>
        </ul>
      </section>

      <section>
        <h2>How contact messages are handled</h2>
        <p>
          The contact endpoint sends your email address and message to EmailJS
          through its email API for delivery to MiFam. EmailJS and the
          receiving email service therefore handle this information as part of
          delivery. The application does not include a contact-message
          database or define a deletion schedule. Provider-side retention,
          mailbox access, and deletion depend on the relevant account settings
          and provider terms and have not been verified in the codebase.
        </p>
        <p>
          Do not include passwords, financial details, sensitive personal
          information, or information about someone else unless it is needed
          to handle your request. MiFam uses contact details to respond to the
          enquiry and does not use the form as marketing consent.
        </p>
      </section>

      <section>
        <h2>Third-party services and transfers</h2>
        <p>
          The site stylesheet requests the Manrope font from Google Fonts.
          This is a third-party resource request, not an analytics or
          advertising integration. Google may receive technical connection
          information when the font is requested. The website code does not
          control Google&apos;s processing or establish where that request is
          handled.
        </p>
        <p>
          EmailJS processes contact form submissions for delivery. The hosting
          and deployment provider may process request data as described above.
          These providers may process information in countries other than
          Sierra Leone; the exact locations, transfer arrangements, and
          provider terms must be confirmed by MiFam before production use. The
          site has no connected AI provider, analytics SDK, advertising
          tracker, or payment processor in this codebase.
        </p>
        <p>
          If you follow the WhatsApp contact link, WhatsApp receives your
          connection and any information you choose to send there under its
          own terms and privacy practices. The link is optional.
        </p>
      </section>

      <section>
        <h2>Storage, security, and retention</h2>
        <p>
          The prototype does not maintain user accounts, marketplace
          submissions, uploaded crop images, or a server-side database of
          farming questions. The cookie preference control stores your
          category choices, policy version, and choice time in first-party
          browser storage. A saved choice is honored for 180 days; an expired
          record is ignored the next time you visit. See the{" "}
          <a href="/cookies">Cookie Policy</a>.
        </p>
        <p>
          The contact route validates form input and keeps the EmailJS private
          key in server-side environment configuration. This does not establish
          the security or retention settings of EmailJS, the receiving mailbox,
          or the hosting provider. Production operators must review those
          controls, limit access, configure deletion practices, and serve the
          site securely. No claim is made here that information is
          end-to-end encrypted or anonymous.
        </p>
      </section>

      <section>
        <h2>Your requests and choices</h2>
        <p>
          You may ask MiFam to provide, correct, or delete contact information
          you supplied, subject to applicable law and information the
          providers still hold. Use the{" "}
          <a href="/#join">contact form</a> and describe the request. The
          website does not have account records or profile controls. You can
          change or withdraw optional cookie preferences using the persistent
          Cookie Preferences link in the footer.
        </p>
        <p>
          The rights available to you depend on the law that applies to the
          processing and your circumstances. This policy does not claim that a
          particular privacy law applies to every visitor.
        </p>
      </section>

      <section>
        <h2>Policy review and contact</h2>
        <p>
          For privacy questions or requests, use the{" "}
          <a href="/#join">MiFam contact form</a>. This policy is a product
          disclosure for the current prototype, not a legal compliance
          certification. Before public launch, MiFam should confirm its legal
          operating entity, service-provider contracts, deployment logs,
          retention periods, transfer safeguards, and response process.
        </p>
        <p>
          A qualified lawyer familiar with Sierra Leone should verify the
          current status and applicability of relevant Sierra Leonean
          consumer, cyber-security, electronic-transactions, and privacy rules,
          including the statutes named in the project brief. Counsel should
          also assess GDPR, UK GDPR, or other overseas rules only where the
          users and processing make them applicable.
        </p>
      </section>
    </LegalPolicy>
  );
}
