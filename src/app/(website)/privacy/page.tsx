import LegalReader from "@/components/legal/LegalReader";
import { privacyDocuments } from "@/lib/legal/privacy-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi | CleverCV",
  description:
    "Baca kebijakan privasi CleverCV dalam Bahasa Indonesia atau bahasa Inggris, termasuk cara menghubungi Clever Labs.",
  alternates: { canonical: "/privacy" },
};
export default function PrivacyPage() {
  return <LegalReader documents={privacyDocuments} privacy />;
}
