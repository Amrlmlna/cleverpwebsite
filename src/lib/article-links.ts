import { siteConfig } from "./site-config";

// An older Sanity article links to a guide that may be absent from the published feed.
export function retiredGuide(slug: string) {
  return slug === "hack-lamar-kerja-cepat-pakai-ai" ? "/#cara" : null;
}
export function articleHref(href: string | undefined, published: ReadonlySet<string>) {
  if (!href) return undefined;
  let url: URL;
  try {
    url = new URL(href, siteConfig.url);
  } catch {
    return undefined;
  }
  if (!["http:", "https:", "mailto:"].includes(url.protocol)) return undefined;
  if (url.origin !== siteConfig.url) return href;
  if (url.pathname.startsWith("/blog/")) {
    const slug = url.pathname.slice(6);
    const fallback = retiredGuide(slug);
    if (fallback && !published.has(slug)) return fallback;
  }
  return href.startsWith("#") ? href : url.pathname + url.search + url.hash;
}
