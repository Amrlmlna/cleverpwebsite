import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { absolute, articlePath, pages } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles();
  return [
    ...Object.values(pages).map(({ path }) => ({ url: absolute(path) })),
    ...articles.map(({ slug, updatedAt, dateISO }) => ({
      url: absolute(articlePath(slug)),
      lastModified: updatedAt || dateISO || undefined,
    })),
  ];
}
