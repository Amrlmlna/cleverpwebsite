import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Share from "@/components/blog/Share";
import { ArticleCard, Cover } from "@/components/blog/ArticleCard";
import s from "@/components/blog/blog.module.css";
import p from "@/components/public.module.css";
import PortableText from "@/components/blog/PortableText";
import {
  getAllArticles,
  getArticleBySlug,
  toStory,
  articlePreview,
  previousArticlePath,
  relatedArticles,
} from "@/lib/articles";
import { siteConfig } from "@/lib/site-config";
import type { Metadata } from "next";

export const revalidate = 3600;

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Artikel tidak ditemukan" };

  const preview = articlePreview(article);
  const images = preview.image
    ? [{ url: preview.image, alt: preview.alt, width: 1200, height: 630 }]
    : [siteConfig.ogImage];
  return {
    title: `${preview.title} | CleverCV Blog`,
    description: preview.description,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: preview.title,
      description: preview.description,
      type: "article",
      url: "/blog/" + article.slug,
      images,
      publishedTime: article.dateISO,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      images,
      title: preview.title,
      description: preview.description,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    const next = await previousArticlePath(slug);
    if (next) permanentRedirect(next);
    notFound();
  }

  const story = toStory(article);
  const articles = await getAllArticles();
  const related = relatedArticles(article, articles);
  const articleUrl = `${siteConfig.url}/blog/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    image: story.cover || undefined,
    description: article.description,
    datePublished: article.dateISO,
    dateModified: article.updatedAt || article.dateISO,
    author: {
      "@type": article.author === "Tim CleverCV" ? "Organization" : "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
      { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className={p.wrap}>
        <Link href="/blog" className={p.textLink}>
          <ArrowLeft size={18} aria-hidden />
          Semua artikel
        </Link>
        <article>
          <header className={s.reader}>
            <div>
              <p className={s.meta}>
                {article.category} · {article.readTime}
              </p>
              <h1>{article.title}</h1>
              <p>{article.description}</p>
              <div className={s.author}>
                <strong>{article.author}</strong> · {article.role}
                {article.date && <time dateTime={article.dateISO}>{article.date}</time>}
              </div>
              <Share key={articleUrl} title={article.title} url={articleUrl} />
            </div>
            <Cover story={story} priority />
          </header>
          <div className={s.body}>
            {article.body?.length ? (
              <PortableText
                body={article.body}
                published={new Set(articles.map((item) => item.slug))}
              />
            ) : (
              <p>
                Isi artikel belum tersedia. <Link href="/blog">Lihat panduan lain</Link>
              </p>
            )}
          </div>
        </article>
        <aside className={s.cta}>
          <h2>Sesuaikan CV dengan lowonganmu.</h2>
          <a href={siteConfig.links.playStore} className={p.button}>
            Unduh di Google Play ↗
          </a>
        </aside>
        {related.length > 0 && (
          <section className={s.related}>
            <h2>Artikel terkait</h2>
            <div className={s.grid}>
              {related.map((item) => (
                <ArticleCard related key={item.slug} story={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
