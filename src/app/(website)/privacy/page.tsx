import StructuredData from "@/components/StructuredData";
import { pages, pageMetadata } from "@/lib/seo";
import LegalReader from "@/components/legal/LegalReader";
import { privacyDocuments } from "@/lib/legal/privacy-data";

export const metadata = pageMetadata(pages.privacy);

export default function PrivacyPage() {
  return (
    <>
      <StructuredData page="privacy" />
      <LegalReader documents={privacyDocuments} privacy />
    </>
  );
}
