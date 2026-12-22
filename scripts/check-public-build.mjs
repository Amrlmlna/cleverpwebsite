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
  assert(doc.querySelector("header:has(summary) + main"), path + " navigation outside scrolling sections");
  // A generic launcher icon here can override the transparent tab marks.
  const tabIcons = [...doc.querySelectorAll('link[rel="icon"]')];
  assert.equal(tabIcons.length, 2, path + " tab icons");
  assert(doc.querySelector('link[rel="apple-touch-icon"][href^="/apple-icon.png"]'), path + " Apple icon");
  for (const mode of ["light", "dark"]) {
    const icon = tabIcons.find((link) => link.media === `(prefers-color-scheme: ${mode})`);
    assert.equal(icon?.getAttribute("href"), `/favicon-${mode}.png`, path + " " + mode);
  }
  if (path !== "/_not-found")
    assert.equal(
      doc.querySelector("link[rel=canonical]")?.href,
      "https://clevercv.site" + path,
      path + " canonical",
    );
  const url = doc.URL;
  const meta = (key) => doc.querySelector(`meta[property="${key}"],meta[name="${key}"]`)?.content;
  if (path === "/_not-found") {
    assert(!doc.querySelector("link[rel=canonical]"));
    assert(!meta("og:url"));
  } else {
    const downloads = [...doc.querySelectorAll("a[data-download]")];
    const expected = ["nav", "mobile_nav"];
    if (path === "/") expected.push("hero", "hero_qr", "closing", "closing_qr", "pro");
    if (path.startsWith("/blog/")) {
      expected.push("article");
      assert.equal(doc.querySelector("article[data-slug]")?.dataset.slug, path.slice(6));
    }
    if (path === "/support") {
      expected.push("support");
      assert(doc.querySelector('a[data-contact][href^="mailto:"]'));
    }
    assert.deepEqual(
      downloads.map((a) => a.dataset.download).sort(),
      expected.sort(),
      path + " download placements",
    );
    for (const link of downloads)
      assert.equal(new URL(link.href).searchParams.get("id"), "com.clevermaster.app");
    assert(!doc.querySelector("#reviews a[data-download]"));
    assert.equal(doc.documentElement.lang, "id");
    assert.equal(doc.querySelectorAll("link[rel=canonical]").length, 1);
    assert.equal(new URL(meta("og:url")).href, url);
    assert.equal(meta("og:locale"), "id_ID");
    assert.equal(meta("og:type"), path.startsWith("/blog/") ? "article" : "website");
    assert(meta("description") && meta("og:title"));
    assert.equal(meta("og:description"), meta("description"));
    assert.equal(meta("twitter:title"), meta("og:title"));
    assert.equal(meta("twitter:image"), meta("og:image"));
    assert.equal(meta("og:image:width"), "1200");
    assert.equal(meta("og:image:height"), "630");
    assert(meta("og:image:alt"));
    const image = new URL(meta("og:image"));
    if (image.origin === doc.location.origin) {
      assert.equal(image.pathname, path === "/" ? "/share/home" : "/share" + path);
      const png = fs.readFileSync(dir + image.pathname.slice(1) + ".body");
      assert.equal(png.toString("ascii", 1, 4), "PNG");
      assert.equal(png.readUInt32BE(16), 1200);
      assert.equal(png.readUInt32BE(20), 630);
    } else {
      assert.equal(image.origin, "https://cdn.sanity.io");
      assert.equal(image.searchParams.get("w"), "1200");
      assert.equal(image.searchParams.get("h"), "630");
    }
    assert.equal(
      doc.querySelector('link[type="application/rss+xml"]')?.href,
      doc.location.origin + "/rss.xml",
    );
    const graph = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent)[
      "@graph"
    ];
    const entity = (type) => graph.find((node) => node["@type"] === type);
    const page = graph.find((node) => node["@id"] === url);
    assert.equal(entity("Organization").name, "Clever Labs");
    assert.equal(page.publisher["@id"], entity("Organization")["@id"]);
    assert.equal(page.isPartOf["@id"], entity("WebSite")["@id"]);
    if (path !== "/") {
      assert.equal(page.breadcrumb["@type"], "BreadcrumbList");
      assert.equal(page.breadcrumb.itemListElement.at(-1).item, url);
    } else {
      const app = entity("SoftwareApplication");
      assert.equal(app.operatingSystem, "Android");
      assert.equal(app.downloadUrl, doc.querySelector("main [data-cta]").href);
    }
    if (page["@type"] === "FAQPage") {
      const details = [...doc.querySelectorAll("details[name=faq],details[name=pertanyaan]")];
      assert(details.length);
      assert(details.every((d) => d.dataset.topic));
      assert.equal(new Set(details.map((d) => d.dataset.topic)).size, details.length);
      assert.deepEqual(
        page.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
        details.map((d) => [
          d.querySelector("summary").textContent,
          d.querySelector("p").textContent,
        ]),
      );
    }
    if (path === "/blog") {
      assert.equal(page["@type"], "CollectionPage");
      assert.equal(page.mainEntity["@type"], "ItemList");
      assert.deepEqual(
        page.mainEntity.itemListElement.map((item) => item.url),
        [...doc.querySelectorAll('main a[href^="/blog/"]')].map((a) => a.href),
      );
    }
    if (path.startsWith("/blog/")) {
      const post = entity("BlogPosting");
      assert.equal(post.mainEntityOfPage["@id"], url);
      assert.equal(post.headline, doc.querySelector("h1").textContent);
      assert.equal(post.datePublished, doc.querySelector("article time").dateTime);
    }
  }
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
const expectedPages = [...routes.values()]
  .filter((d) => !d.URL.endsWith("/_not-found"))
  .map((d) => d.URL)
  .sort();
const expectedPosts = expectedPages.filter((url) => url.includes("/blog/"));
function xmlValues(file, selector) {
  const dom = new JSDOM(fs.readFileSync(dir + file + ".body", "utf8"), {
    contentType: "application/xml",
  });
  const values = [...dom.window.document.querySelectorAll(selector)].map((el) => el.textContent);
  dom.window.close();
  return values;
}
assert.deepEqual(xmlValues("sitemap.xml", "loc").sort(), expectedPages);
// Every generated catalogue must be invalidated by the Sanity posts webhook.
for (const file of ["sitemap.xml", "rss.xml", "llms.txt"]) {
  const { headers } = JSON.parse(fs.readFileSync(dir + file + ".meta", "utf8"));
  assert(headers["x-next-cache-tags"].split(",").includes("posts"), file + " cache tag");
}
const postLinks = xmlValues("rss.xml", "item > link");
assert.deepEqual(postLinks.slice().sort(), expectedPosts);
assert.deepEqual(xmlValues("rss.xml", "item > guid"), postLinks);
const llms = fs.readFileSync(dir + "llms.txt.body", "utf8");
assert.deepEqual(
  [...llms.matchAll(/\]\((https:\/\/clevercv\.site\/blog\/[^)]+)\)/g)].map((m) => m[1]),
  postLinks,
);
const icons = JSON.parse(fs.readFileSync(dir + "manifest.webmanifest.body", "utf8")).icons;
for (const { src, sizes } of icons) {
  const png = fs.readFileSync("public" + src);
  assert.equal(sizes, png.readUInt32BE(16) + "x" + png.readUInt32BE(20));
}
const robots = fs.readFileSync(dir + "robots.txt.body", "utf8");
assert(robots.includes("User-Agent: OAI-SearchBot"));
assert(robots.includes("User-Agent: *"));
assert(robots.includes("Allow: /"));
assert(robots.includes("Sitemap: https://clevercv.site/sitemap.xml"));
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
  "internal links and anchors, canonical URLs, share cards, schema, sitemap, RSS, llms.txt, icons and Studio route",
);
