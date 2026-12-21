import StructuredData from "@/components/StructuredData";
import { pages, pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import BlogGrid from "@/components/BlogGrid";
import { getAllArticles, toStory } from "@/lib/articles";
import Image from "next/image";
import s from "@/components/public.module.css";

export const revalidate = 60;
export const metadata = pageMetadata(pages.blog);

async function PublishedArticles() {
  const articles = await getAllArticles();
  return (
    <>
      <StructuredData page="blog" articles={articles} />
      <BlogGrid articles={articles.map(toStory)} />
    </>
  );
}

// Keep the loading boundary on the index. Streaming before a slug resolves
// would commit a 200 status for retired URLs and missing articles.
export default function BlogPage() {
  return (
    <div className={s.wrap}>
      <header className={s.head}>
        <div>
          <p className={s.kicker}>Blog CleverCV</p>
          <h1>Bekal cari kerja.</h1>
        </div>
        <Image src="/home/sticker-pencil.png" width={145} height={136} alt="" />
      </header>
      <Suspense
        fallback={
          <div className={s.loading} role="status">
            Memuat artikel.
          </div>
        }
      >
        <PublishedArticles />
      </Suspense>
    </div>
  );
}
