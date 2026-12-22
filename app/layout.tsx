import type { Metadata } from "next";
import CookieConsent from "./components/cookie-consent";
import "./globals.css";

export const metadata: Metadata = {
  title: "MiFam: Grow Smarter, Rooted in Sierra Leone",
  description:
    "Practical farming guidance, crop insights and local market connections for growers across Sierra Leone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
