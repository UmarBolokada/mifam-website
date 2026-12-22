"use client";

import type { ReactNode } from "react";

export default function CookiePreferencesLink({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      className={className}
      href="/cookies#preferences"
      onClick={(event) => {
        event.preventDefault();
        window.dispatchEvent(new Event("mifam:open-cookie-preferences"));
      }}
    >
      {children ?? "Cookie Preferences"}
    </a>
  );
}
