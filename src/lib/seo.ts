import type { Metadata } from "next";
import type { Article } from "./articles";
import { siteConfig as site } from "./site-config";

export const pages = {
  home: {
    path: "/",
    title: site.title,
    description: site.description,
    label: "Beranda",
    headline: "Beda loker, beda CV.",
  },
  blog: {
    path: "/blog",
    title: "Blog & Tips Karier | CleverCV",
    label: "Blog",
    headline: "Bekal cari kerja.",
    description:
      "Panduan praktis untuk menulis CV, memilih pengalaman yang relevan, dan memantau lamaran kerja.",
  },
  support: {
    path: "/support",
    title: "Pusat Bantuan | CleverCV",
    label: "Pusat bantuan",
    headline: "Pusat bantuan",
    description:
      "Temukan jawaban atas pertanyaan seputar CleverCV dan cara menghubungi tim dukungan.",
  },
  privacy: {
    path: "/privacy",
    title: "Kebijakan Privasi | CleverCV",
    label: "Kebijakan privasi",
    headline: "Kebijakan privasi",
    description:
      "Baca kebijakan privasi CleverCV dalam bahasa Indonesia atau bahasa Inggris, termasuk cara menghubungi Clever Labs.",
  },
  terms: {
    path: "/terms",
    title: "Syarat & Ketentuan | CleverCV",
    label: "Syarat dan ketentuan",
    headline: "Syarat dan ketentuan",
    description:
      "Pelajari syarat penggunaan aplikasi CleverCV dari Clever Labs, termasuk hak pengguna, keluaran AI, langganan, dan penyelesaian sengketa.",
  },
};

export type Page = typeof pages.home;
export const absolute = (path: string) => new URL(path, site.url).href;
export const articlePath = (slug: string) => "/blog/" + encodeURIComponent(slug);
export const rssUrl = absolute("/rss.xml");

export function pageMetadata(
  page: Pick<Page, "title" | "description" | "path" | "headline">,
  post?: { article: Article; image: string; alt: string },
): Metadata {
  const { title, description, path, headline } = page;
  const url = absolute(path);
  const images = [
    {
      url: post?.image || absolute(path === "/" ? site.ogImage : "/share" + path),
      width: 1200,
      height: 630,
      alt: post?.image ? post.alt || headline : site.name + " — " + headline,
    },
  ];
  const social = { title, description, images };
  return {
    title: post ? title + " | CleverCV Blog" : title,
    description,
    alternates: { canonical: url, types: { "application/rss+xml": rssUrl } },
    openGraph: {
      ...social,
      locale: "id_ID",
      siteName: site.name,
      url,
      ...(post
        ? {
            type: "article" as const,
            publishedTime: post.article.dateISO || undefined,
            modifiedTime: post.article.updatedAt,
            authors: [post.article.author],
            section: post.article.category,
          }
        : { type: "website" as const }),
    },
    twitter: { ...social, card: "summary_large_image" },
  };
}
