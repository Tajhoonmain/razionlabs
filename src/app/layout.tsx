import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/Primitives";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import { site } from "@/content/site";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";
import "./home.css";

// Inter at light weights for display and body; Geist Mono for small labels.
const body = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | AI engineering, process mining & automation`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_GB", url: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFCFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0B" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.locale} className={`${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before paint so no-JS fallbacks only apply without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" + themeInitScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <div className="frame">
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </div>
        <AnalyticsProvider />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            legalName: site.legalName,
            url: site.url,
            email: site.email,
            description: site.description,
            logo: new URL("/icon.svg", site.url).toString(),
          }}
        />
      </body>
    </html>
  );
}
