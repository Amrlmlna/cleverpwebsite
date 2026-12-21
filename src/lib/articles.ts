import type { Story } from "@/components/blog/ArticleCard";
import { sanityClient } from "./sanity";
import { allPostsQuery, postBySlugQuery, allSlugsQuery } from "./queries";
import { urlFor } from "./image";
import type { PortableTextBlock } from "@portabletext/types";

export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateISO: string;
  author: string;
  role: string;
  category: string;
  readTime: string;
  tags: string[];
  content: string; // for backwards compat during migration
  body?: PortableTextBlock[];
  mainImage?: unknown;
}

function formatArticle(raw: Record<string, unknown>): Article {
  const publishedAt = raw.publishedAt as string;
  const d = new Date(publishedAt);
  const hasDate = Boolean(publishedAt) && Number.isFinite(d.getTime());
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  return {
    slug: raw.slug as string,
    title: raw.title as string,
    description: raw.description as string,
    date: hasDate ? `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}` : "",
    dateISO: hasDate ? d.toISOString().slice(0, 10) : "",
    author: (raw.author as string) ?? "Amirul",
    role: (raw.authorRole as string) ?? "Creator, CleverCV",
    category: (raw.category as string) ?? "Tips Karir",
    readTime: (raw.readTime as string) ?? "5 menit baca",
    tags: (raw.tags as string[]) ?? [],
    content: "", // not used when body is present
    body: raw.body as PortableTextBlock[] | undefined,
    mainImage: raw.mainImage,
  };
}

export async function getAllArticles(): Promise<Article[]> {
  const posts = await sanityClient.fetch<Record<string, unknown>[]>(
    allPostsQuery,
    {},
    { next: { tags: ["posts"] } },
  );
  return posts.filter((p) => p.title && p.slug).map(formatArticle);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const post = await sanityClient.fetch<Record<string, unknown> | null>(
    postBySlugQuery,
    { slug },
    { next: { tags: ["posts"] } },
  );
  if (!post) return null;
  return formatArticle(post);
}

export async function getAllSlugs(): Promise<string[]> {
  const slugs = await sanityClient.fetch<{ slug: string }[]>(
    allSlugsQuery,
    {},
    { next: { tags: ["posts"] } },
  );
  return slugs.map((s) => s.slug);
}

export function getArticleImageUrl(image: unknown, width = 800): string {
  if (!image) return "";
  return urlFor(image).width(width).url();
}

export function toStory(article: Article): Story {
  const { slug, title, description, category, date, dateISO, readTime, author, tags, mainImage } =
    article;
  const image = mainImage as { asset?: { _ref?: string }; alt?: string } | undefined;
  return {
    slug,
    title,
    description,
    category,
    date,
    dateISO,
    readTime,
    author,
    tags,
    cover: image?.asset?._ref ? getArticleImageUrl(image, 1200) : "",
    alt: image?.alt ?? "",
  };
}

export function relatedArticles(article: Article, articles: Article[]) {
  const relevance = (item: Article) =>
    Number(item.category === article.category) +
    item.tags.filter((tag) => article.tags.includes(tag)).length * 2;
  return articles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 3)
    .map(toStory);
}
