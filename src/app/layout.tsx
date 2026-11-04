import type { Metadata, Viewport } from "next";
import { Cairo, Heebo, Inter } from "next/font/google";
import { cookies } from "next/headers";
import Script from "next/script";
import { AccessibilityWidget } from "@/components/a11y/AccessibilityWidget";
import { HomeScreenPrompt } from "@/components/home-screen-prompt";
import { InstallServiceWorker } from "@/components/install-service-worker";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16132B",
};

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(localeCookieName)?.value);
  return {
    title: dictionary[locale].title,
    description: dictionary[locale].description,
    appleWebApp: { capable: true, title: "ApproveFlow", statusBarStyle: "default" },
    icons: { apple: "/icons/apple-touch-icon.png" },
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
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Script id="ys-a11y" strategy="beforeInteractive">
          {`(function(){try{var raw=localStorage.getItem("ys-a11y");if(!raw)return;var prefs=JSON.parse(raw);var root=document.documentElement;if(prefs.text===1)root.classList.add("a11y-text-1");if(prefs.text===2)root.classList.add("a11y-text-2");if(prefs.contrast)root.classList.add("a11y-contrast");if(prefs.links)root.classList.add("a11y-links");}catch(e){}})();`}
        </Script>
        <LocaleProvider locale={locale}>
          {children}
          <InstallServiceWorker />
          <HomeScreenPrompt />
          <AccessibilityWidget />
        </LocaleProvider>
      </body>
    </html>
  );
}
