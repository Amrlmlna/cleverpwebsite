import StructuredData from "@/components/StructuredData";
import { pages, pageMetadata } from "@/lib/seo";
import LegalReader from "@/components/legal/LegalReader";
import { TERMS_DOCUMENTS } from "@/lib/legal/terms-data";

export const metadata = pageMetadata(pages.terms);

export default function TermsPage() {
  return (
    <>
      <StructuredData page="terms" />
      <LegalReader documents={TERMS_DOCUMENTS} />
    </>
  );
}
