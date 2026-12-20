import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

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
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
