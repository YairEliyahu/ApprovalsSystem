"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandMark } from "@/components/brand-mark";
import { useLocale } from "@/components/locale-provider";
import { dictionary } from "@/i18n/dictionary";
import { localeLabels, locales, type Locale } from "@/i18n/locale";
import { cn } from "@/lib/utils";

const localeFont: Record<Locale, string> = {
  he: "var(--font-heebo), sans-serif",
  ar: "var(--font-cairo), sans-serif",
  en: "var(--font-inter), sans-serif",
};

export function AppHeader({ name }: { name: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, setLocale } = useLocale();
  const copy = dictionary[locale];
  const links = [
    { href: "/documents", label: copy.navDocuments },
    { href: "/share", label: copy.navShare },
    { href: "/settings", label: copy.navSettings },
  ];

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-20 border-b border-white/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-3">
          <Link href="/documents" aria-label={copy.brand}>
            <BrandMark name={copy.brand} />
          </Link>
          <div className="flex items-center gap-2 md:hidden">
            <LocaleSwitch locale={locale} onChange={setLocale} label={copy.languageLabel} />
            <button type="button" onClick={logout} className="text-sm text-blue-600">
              {copy.logout}
            </button>
          </div>
        </div>
        <nav className="flex flex-wrap gap-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition-colors",
                  active ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-blue-50",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <span className="max-w-40 truncate text-sm text-gray-600">{name}</span>
          <LocaleSwitch locale={locale} onChange={setLocale} label={copy.languageLabel} />
          <button type="button" onClick={logout} className="text-sm text-blue-600 hover:text-blue-700">
            {copy.logout}
          </button>
        </div>
      </div>
    </header>
  );
}

function LocaleSwitch({
  locale,
  onChange,
  label,
}: {
  locale: Locale;
  onChange: (locale: Locale) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1 rounded-full bg-blue-50 p-1">
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          lang={item}
          aria-pressed={item === locale}
          onClick={() => onChange(item)}
          style={{ fontFamily: localeFont[item] }}
          className={cn(
            "rounded-full px-2 py-0.5 text-xs transition-colors",
            item === locale ? "bg-white text-blue-700 shadow-sm" : "text-gray-500",
          )}
        >
          {localeLabels[item]}
        </button>
      ))}
    </div>
  );
}
