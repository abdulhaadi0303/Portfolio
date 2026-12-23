import type { ReactNode } from "react";
import localFont from "next/font/local";
import { SiteHeader } from "./header";
import { SiteFooter } from "./links";
import { labels } from "@/content/labels";
import type { Locale } from "@/content/locale";
import { profile } from "@/content/profile";
import "@/app/globals.css";

const geist = localFont({
  src: "../app/fonts/geist-latin.woff2",
  display: "swap",
  weight: "100 900",
  variable: "--font-geist",
});

const initTheme = "try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}";

export function SiteDocument({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={locale} className={geist.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
        <a className="skip-link" href="#main">{labels[locale].skip}</a>
        <SiteHeader name={profile.shortName} locale={locale} />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
