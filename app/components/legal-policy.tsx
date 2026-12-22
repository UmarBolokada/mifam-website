import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import CookiePreferencesLink from "./cookie-preferences-link";

const policies = [
  ["Privacy Policy", "/privacy"],
  ["Terms of Service", "/terms"],
  ["Refund Policy", "/refunds"],
  ["Cookie Policy", "/cookies"],
] as const;

export default function LegalPolicy({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <Link className="legal-brand" href="/" aria-label="MiFam home">
          <Image
            src="/mifam-logo.png"
            alt="Mi-Fam — Smart Farming. Connected Communities."
            width={420}
            height={330}
          />
        </Link>
        <Link className="legal-home-link" href="/">
          Back to MiFam
        </Link>
      </header>

      <main className="legal-main">
        <div className="legal-kicker">MIFAM · LEGAL &amp; PRIVACY</div>
        <h1>{title}</h1>
        <p className="legal-updated">Last updated: 24 October 2026</p>
        <div className="legal-body">{children}</div>
        <Link className="legal-return" href="/">
          ← Return to MiFam
        </Link>
      </main>
      <footer className="legal-footer">
        <nav aria-label="Legal policies">
          {policies.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <CookiePreferencesLink />
        </nav>
      </footer>
    </div>
  );
}
