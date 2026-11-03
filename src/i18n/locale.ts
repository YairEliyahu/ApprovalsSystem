export const locales = ["he", "ar", "en"] as const;

export type Locale = (typeof locales)[number];

export const localeCookieName = "locale";

export function parseLocale(value: string | undefined): Locale {
  if (value === "he" || value === "ar" || value === "en") {
    return value;
  }
  return "he";
}

export function direction(locale: Locale): "rtl" | "ltr" {
  return locale === "en" ? "ltr" : "rtl";
}

export const localeLabels: Record<Locale, string> = {
  he: "עברית",
  ar: "العربية",
  en: "English",
};
