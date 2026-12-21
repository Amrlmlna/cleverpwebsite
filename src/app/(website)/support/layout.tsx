import { pages, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(pages.support);

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
