import type { Metadata } from "next";
import LegalPolicy from "../components/legal-policy";

export const metadata: Metadata = {
  title: "Refund Policy | MiFam",
  description: "Refund and cancellation information for MiFam services.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPolicy title="Refund and Cancellation Policy">
      <p>
        The MiFam website currently offers a free prototype. It has no paid
        subscriptions, paid services, order placement, checkout, or
        marketplace-payment feature. The example crop cards are not purchase
        offers. This policy does not create a paid product, charge, refund
        period, or guarantee that is not part of the current service.
      </p>

      <section>
        <h2>Free website features</h2>
        <p>
          There is no charge to use the informational pages or local
          farming-guidance demo in this prototype, so there is no website
          subscription to cancel and no website fee to refund.
        </p>
      </section>

      <section>
        <h2>Marketplace and other payments</h2>
        <p>
          The current website does not accept marketplace orders or payments,
          and does not collect payment details. No buyer-seller transaction or
          marketplace refund can be requested through this site.
        </p>
        <p>
          If you make a separate payment directly to a farmer, buyer, or
          another provider outside this website, contact that party or the
          payment provider handling the transaction. Their agreed terms and
          any consumer rights that apply govern the cancellation or refund.
          MiFam cannot promise a refund or intervene in a transaction it did
          not handle.
        </p>
      </section>

      <section>
        <h2>Future paid services</h2>
        <p>
          If MiFam introduces a paid product, subscription, or marketplace
          payment feature, it must publish the applicable price, cancellation
          procedure, eligibility, refund timing, payment provider, and
          transaction responsibilities before accepting payment. Any
          mandatory consumer rights remain unaffected.
        </p>
      </section>

      <section>
        <h2>Questions or payment disputes</h2>
        <p>
          For a question about MiFam, use the{" "}
          <a href="/#join">contact form</a> and include only enough information
          to identify the issue. Do not send full card numbers, security codes,
          passwords, or other payment credentials. For a third-party or
          direct buyer-seller transaction, contact the relevant seller or
          payment provider as well.
        </p>
        <p className="legal-review-note">
          Legal review required before introducing paid features: MiFam should
          confirm applicable refund rights, cancellation deadlines, payment
          provider terms, seller-versus-platform responsibilities, and
          consumer complaint procedures with qualified counsel. No specific
          statutory status or legal compliance is asserted by this policy.
        </p>
      </section>
    </LegalPolicy>
  );
}
