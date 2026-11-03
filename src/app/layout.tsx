import type { Metadata } from "next";
import { Cairo, Heebo, Inter } from "next/font/google";
import { cookies } from "next/headers";
import { LocaleProvider } from "@/components/locale-provider";
import { dictionary } from "@/i18n/dictionary";
import { direction, localeCookieName, parseLocale } from "@/i18n/locale";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(localeCookieName)?.value);
  return {
    title: dictionary[locale].title,
    description: dictionary[locale].description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(localeCookieName)?.value);

  return (
    <html
      lang={locale}
      dir={direction(locale)}
      className={`${heebo.variable} ${cairo.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
