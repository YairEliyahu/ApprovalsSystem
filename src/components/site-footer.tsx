"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { legalCopy } from "@/i18n/legal";

export function SiteFooter() {
  const { locale } = useLocale();
  const copy = legalCopy[locale];
  const links = [
    { href: "/terms", label: copy.termsLink },
    { href: "/privacy", label: copy.privacyLink },
    { href: "/accessibility", label: copy.accessibilityLink },
  ];

  return (
    <footer className="border-t border-white/80 bg-white/80">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 px-4 py-5 text-sm text-gray-600 sm:flex-row sm:justify-between">
        <nav aria-label={copy.footerNav} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="underline-offset-4 hover:text-indigo-700 hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
        <p>
          {copy.builtBy}{" "}
          <a href="https://yetech.dev/" className="font-medium text-indigo-700 underline-offset-4 hover:underline">
            {copy.builtByName}
          </a>
        </p>
      </div>
    </footer>
  );
}
