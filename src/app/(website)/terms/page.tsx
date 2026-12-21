import type { Metadata } from "next";
import LegalReader from "@/components/legal/LegalReader";
import { TERMS_DOCUMENTS } from "@/lib/legal/terms-data";
import { siteConfig } from "@/lib/site-config";

const TITLE = "Syarat & Ketentuan | CleverCV";
const DESCRIPTION =
  "Syarat dan Ketentuan penggunaan aplikasi CleverCV oleh Clever Labs — hak pengguna, keluaran AI, langganan Job Hunter Pass, dan penyelesaian sengketa.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/terms`,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function TermsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/terms`,
    inLanguage: ["id", "en"],
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LegalReader documents={TERMS_DOCUMENTS} />
    </>
  );
}
