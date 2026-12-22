import type { Metadata } from "next";
import CookiePreferencesLink from "../components/cookie-preferences-link";
import LegalPolicy from "../components/legal-policy";

export const metadata: Metadata = {
  title: "Cookie Policy | MiFam",
  description: "Cookie and browser storage choices on the MiFam website.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPolicy title="Cookie Policy">
      <p>
        This policy covers cookies and similar browser technologies used by
        the current MiFam website prototype. The application code does not set
        browser cookies or load analytics, advertising, or marketing tracking
        tools. Deployment-provider behavior can differ and should be checked
        in the live environment.
      </p>

      <section>
        <h2>What the site currently uses</h2>
        <ul>
          <li>
            <strong>Necessary preference storage:</strong> the cookie
            preference panel saves your choices, the policy version, and the
            time of your choice in first-party local storage under
            &quot;mifam-cookie-consent&quot;. A saved choice is honored for 180
            days; expired records are ignored when you next visit. This is
            browser storage, not an HTTP cookie, and is used to remember your
            preference.
          </li>
          <li>
            <strong>External font request:</strong> the site requests Manrope
            from Google Fonts for its typography. This is a third-party
            resource request, not an analytics or advertising cookie. Google
            may receive technical connection information when the font is
            fetched. The request is part of the current stylesheet and is not
            controlled by the optional-category toggles.
          </li>
          <li>
            <strong>Hosting and security:</strong> the hosting provider may
            use technical storage or cookies to deliver or protect the site.
            The deployment provider and its configuration are not identified
            by the application source, so check that provider&apos;s policy
            and settings.
          </li>
        </ul>
      </section>

      <section>
        <h2>Optional categories</h2>
        <p>
          The current codebase has no functional preference cookies, analytics
          cookies, advertising cookies, or related tracking SDKs. The
          preference panel lets you record individual choices for functional,
          analytics, and advertising/marketing categories, but no optional
          technologies are connected to those choices in this prototype.
          Selecting a category therefore does not enable a tracker.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can select <strong>Accept Necessary Only</strong> or{" "}
          <strong>Reject Optional</strong> to keep optional categories off,
          choose categories through <strong>Manage Preferences</strong>, or
          select <strong>Accept All</strong>. Necessary browser storage is
          used to save your decision. Optional choices can be changed or
          withdrawn later using the persistent Cookie Preferences link in the
          site footer.
        </p>
        <p>
          If your browser sends a Global Privacy Control signal, the site
          records optional categories as off and does not allow them to be
          selected while that signal is active. You can also clear this
          site&apos;s stored data in your browser settings; doing so will make
          the banner appear again.
        </p>
        <p>
          <CookiePreferencesLink className="cookie-policy-open-preferences">
            Open Cookie Preferences
          </CookiePreferencesLink>
        </p>
      </section>

      <section id="preferences">
        <h2>Changes and deployment review</h2>
        <p>
          The site may ask for a new choice after the preference expires or
          this policy version changes. If analytics, advertising, or another
          optional technology is added, it must be described and technically
          held back until the required consent is recorded. The website
          operator should also review the actual deployment and legal
          requirements before publication; this policy is not a compliance
          certification.
        </p>
      </section>
    </LegalPolicy>
  );
}
