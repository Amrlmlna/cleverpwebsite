import type { Story } from "@/components/blog/ArticleCard";
import { retiredGuide } from "./article-links";
import { relatedGuides } from "./guide-selection";
import { sanityClient } from "./sanity";
import { allPostsQuery, postBySlugQuery, previousSlugQuery } from "./queries";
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
  updatedAt?: string;
  homeRank?: number;
  related?: string[];
  seo?: { title?: string; description?: string; image?: ArticleImage };
  body?: PortableTextBlock[];
  mainImage?: ArticleImage;
}

type ArticleImage = { asset?: { _ref?: string }; alt?: string };

const cacheOptions = { next: { tags: ["posts"], revalidate: 3600 } };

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
    description: (raw.description as string) ?? "",
    date: hasDate ? `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}` : "",
    dateISO: hasDate ? d.toISOString().slice(0, 10) : "",
    author: (raw.author as string) ?? "Tim CleverCV",
    role: (raw.authorRole as string) ?? "Clever Labs",
    category: (raw.category as string) ?? "Tips Karir",
    readTime: (raw.readTime as string) ?? "5 menit baca",
    tags: (raw.tags as string[]) ?? [],
    updatedAt: raw._updatedAt as string | undefined,
    homeRank: raw.homeRank as number | undefined,
    seo: raw.seo as Article["seo"],
    related: raw.related as string[] | undefined,
    body: raw.body as PortableTextBlock[] | undefined,
    mainImage: raw.mainImage as ArticleImage,
  };
}

export async function getAllArticles(): Promise<Article[]> {
  const posts = await sanityClient.fetch<Record<string, unknown>[]>(
    allPostsQuery,
    {},
    cacheOptions,
  );
  return posts.filter((p) => p.title && p.slug).map(formatArticle);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const post = await sanityClient.fetch<Record<string, unknown> | null>(
    postBySlugQuery,
    { slug },
    cacheOptions,
  );
  if (!post) return null;
  return formatArticle(post);
}

export async function previousArticlePath(slug: string) {
  const matches = await sanityClient.fetch<string[]>(previousSlugQuery, { slug }, cacheOptions);
  // Never guess between conflicting redirects or follow an alias chain.
  if (matches.length === 1 && matches[0] !== slug) return "/blog/" + encodeURIComponent(matches[0]);
  return matches.length ? null : retiredGuide(slug);
}

function imageUrl(image?: ArticleImage, social = false) {
  if (!image?.asset?._ref) return "";
  const builder = urlFor(image).width(1200);
  return social ? builder.height(630).fit("crop").url() : builder.fit("max").auto("format").url();
}

export function articlePreview(article: Article) {
  const seo = article.seo;
  const image = seo?.image?.asset?._ref ? seo.image : article.mainImage;
  return {
    title: seo?.title?.trim() || article.title,
    description: seo?.description?.trim() || article.description,
    image: imageUrl(image, true),
    alt: image?.alt ?? "",
  };
}

export function toStory(article: Article): Story {
  const { slug, title, description, category, date, dateISO, readTime, author, tags, mainImage } =
    article;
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
    cover: imageUrl(mainImage),
    alt: mainImage?.alt ?? "",
  };
}

export function relatedArticles(article: Article, articles: Article[]) {
  return relatedGuides(article, articles).map(toStory);
}
