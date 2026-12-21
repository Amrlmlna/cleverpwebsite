import type { Article } from "./articles";
import { absolute, articlePath, pages, rssUrl } from "./seo";
import { siteConfig as site } from "./site-config";

function xml(value: string) {
  return value
    .replace(/[^\t\n\r\u0020-\ud7ff\ue000-\ufffd\u{10000}-\u{10ffff}]/gu, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function rss(articles: Article[]) {
  const items = articles.map(({ slug, title, description, dateISO }) => {
    const url = xml(absolute(articlePath(slug)));
    return `<item>
      <title>${xml(title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${xml(description)}</description>
      ${dateISO ? "<pubDate>" + new Date(dateISO).toUTCString() + "</pubDate>" : ""}
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog ${xml(site.name)}</title>
    <link>${absolute(pages.blog.path)}</link>
    <description>${xml(pages.blog.description)}</description>
    <language>id</language>
    <atom:link href="${rssUrl}" rel="self" type="application/rss+xml" />
    ${items.join("\n    ")}
  </channel>
</rss>`;
}

function guide({ slug, title }: Article) {
  const label = title.replace(/\s+/g, " ").replace(/[\\[\]]/g, "\\$&");
  return "- [" + label + "](" + absolute(articlePath(slug)) + ")";
}

export function llms(articles: Article[]) {
  return `# ${site.name}

> ${site.name} adalah aplikasi Android dari ${site.publisher} untuk menyusun CV sesuai lowongan dan memantau lamaran kerja.

Pengguna dapat mengimpor CV lama atau mencatat pengalaman di Career Bank. CleverCV menggunakan deskripsi atau tangkapan layar lowongan untuk menyusun draf CV dengan bantuan AI. Pengguna dapat meninjau dan mengubah draf, memilih tampilan, lalu mengunduh PDF.

## Produk

- [CleverCV](${absolute("/")}): contoh penyesuaian CV, fitur, akses Gratis dan Pro, serta pertanyaan umum.
- [Google Play](${site.links.playStore}): unduh aplikasi Android resmi.
- [Pusat bantuan](${absolute(pages.support.path)})
- [Kebijakan privasi](${absolute(pages.privacy.path)})
- [Syarat dan ketentuan](${absolute(pages.terms.path)})

## Panduan

- [Blog CleverCV](${absolute(pages.blog.path)})
${articles.map(guide).join("\n")}
`;
}
