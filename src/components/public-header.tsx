"use client";

import Link from "next/link";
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

export function PublicHeader() {
  const { locale, setLocale } = useLocale();
  const copy = dictionary[locale];

  return (
    <header className="border-b border-white/80 bg-white/90">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" aria-label={copy.brand}>
          <BrandMark name={copy.brand} />
        </Link>
        <div role="group" aria-label={copy.languageLabel} className="flex items-center gap-1 rounded-full bg-blue-50 p-1">
          {locales.map((item) => (
            <button
              key={item}
              type="button"
              lang={item}
              aria-pressed={item === locale}
              onClick={() => setLocale(item)}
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
      </div>
    </header>
  );
}
