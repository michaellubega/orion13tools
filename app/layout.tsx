import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://orion13.us"),
  title: {
    default: "Orion13 Tools — Free tools. Instant answers.",
    template: "%s | Orion13 Tools",
  },
  description:
    "Simple, free online tools for everyday tasks. Compress images, work with PDFs, generate QR codes and use practical text and developer utilities.",
  applicationName: "Orion13 Tools",
  alternates: { canonical: "https://orion13.us/tools/" },
  openGraph: {
    type: "website",
    siteName: "Orion13 Tools",
    title: "Orion13 Tools — Free tools. Instant answers.",
    description: "A growing collection of fast, free online utilities.",
    url: "https://orion13.us/tools/",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta name="monetag" content="e153973360dda251aa578d987f7592d5" />
      </head>
      <body>
        <Script
          id="adsense-loader"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1484637934446516"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Script id="monetag-vignette" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12528550',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))}`
        </Script>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
