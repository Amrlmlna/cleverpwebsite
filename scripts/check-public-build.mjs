// Run after a production build. Inspect server HTML without executing page scripts.
import fs from "node:fs";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
const dir = ".next/server/app/";
const routes = new Map();
// The running server also caches redirects and 404s as .html files. Count
// only article URLs produced by generateStaticParams at build time.
const manifest = JSON.parse(fs.readFileSync(".next/prerender-manifest.json", "utf8"));
const articlePaths = Object.keys(manifest.routes)
  .filter((p) => p.startsWith("/blog/"))
  .map((p) => p.slice(1) + ".html");
assert(articlePaths.length, "Expected at least one published article");
for (const file of [
  "index.html",
  "_not-found.html",
  "blog.html",
  "support.html",
  "terms.html",
  "privacy.html",
  ...articlePaths,
]) {
  const path = file === "index.html" ? "/" : "/" + file.slice(0, -5);
  const html = fs.readFileSync(dir + file, "utf8");
  const doc = new JSDOM(html, { url: "https://clevercv.site" + path }).window.document;
  // Reassemble React streamed HTML boundaries before checking anchors.
  for (const el of doc.querySelectorAll('div[hidden][id^="S:"]')) {
    const target = doc.getElementById(el.id.replace("S:", "B:"));
    if (target) {
      target.nextSibling?.remove();
      target.replaceWith(...el.childNodes);
    }
  }
  assert.equal(doc.querySelectorAll("main").length, 1, path + " main");
  assert.equal(doc.querySelectorAll("h1").length, 1, path + " h1");
  assert(doc.querySelector('footer a[href="/privacy"]'), path + " privacy");
  assert(doc.querySelector("header summary"), path + " menu");
  if (path !== "/_not-found")
    assert.equal(
      doc.querySelector("link[rel=canonical]")?.href,
      "https://clevercv.site" + path,
      path + " canonical",
    );
  if (file.startsWith("blog/")) {
    assert(doc.querySelector("article header img"), path + " cover");
    assert(doc.querySelector("article time[datetime]"), path + " date");
    assert(doc.querySelector("article button[aria-label]"), path + " share");
    assert(doc.querySelectorAll("article p").length > 2, path + " body");
    assert.equal(
      doc.querySelectorAll('main section a[href^="/blog/"]').length,
      Math.min(3, articlePaths.length - 1),
      path + " related",
    );
    assert(!doc.querySelector('main section a[href="' + path + '"]'), path + " self");
    const ld = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) =>
      JSON.parse(s.textContent),
    );
    assert(ld.some((o) => o["@type"] === "Article"));
  }
  if (path === "/support") assert(doc.querySelector('a[href^="mailto:cvfast-contact@gmail.com"]'));
  if (path === "/privacy") assert.equal(doc.querySelectorAll("article section").length, 12);
  if (path === "/") {
    assert(doc.querySelector("[data-handheld] button"));
    assert.equal(doc.querySelectorAll("#judul > span").length, 2);
    assert.equal(doc.querySelectorAll("#pro [data-pro] img").length, 3);
    assert(!html.includes("pro-folder.png"));
    // Each row must reveal independently, including the streamed content.
    for (const selector of [
      "#judul > span",
      "main h2",
      "#cara [role=group]",
      "#fitur > div:first-child > p",
      "#fitur article h3",
      "#fitur article p",
      "#fitur article button",
      "#fitur [data-sticker]",
      "#reviews > div > p",
      "#reviews a",
      "#pro li",
      "#pro [data-pro]",
      "#faq details",
      "#guides a",
      "main [data-cta]",
    ]) {
      const parts = doc.querySelectorAll(selector);
      assert(parts.length, "missing homepage element " + selector);
      for (const part of parts)
        assert(part.hasAttribute("data-reveal"), "missing reveal on " + selector);
    }
    for (const heading of doc.querySelectorAll("main h1, main h2, #fitur h3")) {
      assert(heading.querySelectorAll("[data-word]").length >= 2, heading.textContent);
    }
    const css = Array.from(doc.querySelectorAll("link[rel=stylesheet]"), (node) =>
      fs.readFileSync(node.getAttribute("href").split("?")[0].replace("/_next/", ".next/"), "utf8"),
    ).join("");
    assert(
      !/data-reveal[^{]*\{[^}]*animation-timeline/.test(css),
      "Entrances must finish after scrolling stops",
    );
    for (const marker of [
      "prefers-reduced-motion",
      "data-flying",
      "animation-timeline",
      "data-reveal",
      "animation-range",
      "data-stage",
      "data-word",
      "var(--word)",
      "blur(12px)",
      "::details-content",
      "--tilt",
      "--cloud-y",
      "--phone-y",
    ])
      assert(css.includes(marker), marker);
  }
  if (path === "/blog")
    assert.equal(doc.querySelectorAll('main a[href^="/blog/"]').length, articlePaths.length);
  routes.set(path, doc);
}
let count = 0;
for (const [page, doc] of routes) {
  for (const a of doc.querySelectorAll("a[href]")) {
    if (a.origin !== "https://clevercv.site") continue;
    if (a.pathname === "/studio" || a.pathname.startsWith("/studio/")) continue;
    if (fs.existsSync("public" + a.pathname) && fs.statSync("public" + a.pathname).isFile())
      continue;
    assert(routes.has(a.pathname), page + " has bad link " + a.href);
    if (a.hash)
      assert(
        routes.get(a.pathname).getElementById(a.hash.slice(1)),
        page + " has bad anchor " + a.href,
      );
    count++;
  }
  for (const img of doc.querySelectorAll("img")) {
    const src = new URL(img.src);
    const path = src.searchParams.get("url") || src.pathname;
    if (path.startsWith("/home/")) assert(fs.existsSync("public" + path), path);
  }
}
for (const doc of routes.values()) doc.defaultView.close();
const sitemap = fs.readFileSync(dir + "sitemap.xml.body", "utf8");
assert(sitemap.includes("https://clevercv.site/privacy"));
for (const path of articlePaths) {
  assert(
    sitemap.includes("https://clevercv.site/" + path.slice(0, -5) + "</loc>"),
    path + " sitemap",
  );
}
assert(fs.readFileSync(dir + "robots.txt.body", "utf8").includes("sitemap.xml"));
assert(
  Object.keys(JSON.parse(fs.readFileSync(".next/server/app-paths-manifest.json"))).some((p) =>
    p.includes("/studio/"),
  ),
);
console.log(
  "PASS",
  routes.size,
  "pages,",
  articlePaths.length,
  "articles,",
  count,
  "internal links and anchors, canonical URLs, covers, schema, sitemap and Studio route",
);
