import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader, BusinessFooter, ReadingProvider } from "@/components/site-shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tejas Parjane | Applied AI Engineer",
  description:
    "Applied AI Engineer building AI agents, intelligent applications, and decision systems for real business workflows.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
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
