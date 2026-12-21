import BlogGrid from "@/components/BlogGrid";
import { getAllArticles, toStory } from "@/lib/articles";
import type { Metadata } from "next";
import Image from "next/image";
import s from "@/components/public.module.css";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Blog & Tips Karier | CleverCV",
  description:
    "Panduan praktis untuk menulis CV, memilih pengalaman yang relevan, dan memantau lamaran kerja.",
  alternates: { canonical: "/blog" },
};
export default async function BlogPage() {
  const articles = await getAllArticles();
  return (
    <div className={s.wrap}>
      <header className={s.head}>
        <div>
          <p className={s.kicker}>Blog CleverCV</p>
          <h1>Bekal cari kerja.</h1>
        </div>
        <Image src="/home/sticker-pencil.png" width={145} height={136} alt="" />
      </header>
      <BlogGrid articles={articles.map(toStory)} />
    </div>
  );
}
