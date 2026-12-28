import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader, BusinessFooter, ReadingProvider } from "@/components/site-shell";
import { siteConfig } from "@/src/data/site";
import { StructuredData } from "@/components/structured-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Applied AI Engineer`,
    template: `%s | ${siteConfig.name}`,
  },
  description: "AI Engineer with 3+ years across analytics, machine learning and applied AI, building intelligent applications, AI agents and decision-support products.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Applied AI Engineer`,
    description: "AI Engineer building intelligent applications, AI agents and practical AI products.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tejas Parjane — Applied AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Applied AI Engineer`,
    description: "AI Engineer building intelligent applications, AI agents and practical AI products.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <StructuredData />
        <ReadingProvider>
          <div className="min-h-screen">
            <SiteHeader />
            {children}
            <BusinessFooter />
          </div>
        </ReadingProvider>
      </body>
    </html>
  );
}
