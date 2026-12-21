import type { Metadata } from "next";
import { Figtree, Bricolage_Grotesque } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import WebAnalytics from "@/components/WebAnalytics";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${figtree.variable} ${bricolage.variable} antialiased h-full`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <WebAnalytics />
      </body>
    </html>
  );
}
