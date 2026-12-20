import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pusat Bantuan | CleverCV",
  description: "Temukan jawaban atas pertanyaan seputar CleverCV dan cara menghubungi tim dukungan.",
  alternates: { canonical: "/support" },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
