import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import WebAnalytics from "@/components/WebAnalytics";
import "./globals.css";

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
    <html lang="id" className="antialiased h-full">
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <WebAnalytics />
      </body>
    </html>
  );
}
