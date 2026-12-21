import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { JSDOM } from "jsdom";
import "tsx/cjs";

const require = createRequire(import.meta.url);
const dom = new JSDOM('<div id="root"></div>', { url: "https://clevercv.site/blog" });
const w = dom.window;
Object.assign(global, {
  window: w,
  document: w.document,
  self: w,
  HTMLElement: w.HTMLElement,
  HTMLImageElement: w.HTMLImageElement,
  Element: w.Element,
  IS_REACT_ACT_ENVIRONMENT: true,
});
require.extensions[".css"] = (m) => {
  m.exports = {};
};
const React = (global.React = require("react"));
const { act } = React;
const { createRoot } = require("react-dom/client");
const root = createRoot(document.querySelector("#root"));
const render = (component, props) => act(() => root.render(React.createElement(component, props)));
const find = (s) => document.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));
const click = (element) =>
  act(() => {
    element.click();
  });
const { privacyDocuments } = require("../src/lib/legal/privacy-data.ts");
const { TERMS_DOCUMENTS } = require("../src/lib/legal/terms-data.ts");
const LegalReader = require("../src/components/legal/LegalReader.tsx").default;
after(() => {
  act(() => root.unmount());
  w.close();
});

for (const [name, documents] of [
  ["privacy", privacyDocuments],
  ["terms", TERMS_DOCUMENTS],
]) {
  test(name + " preserves every legal section, block and language", () => {
    render(LegalReader, { documents, privacy: name === "privacy", key: name });
    for (const lang of ["id", "en", "id"]) {
      click(find('button[lang="' + lang + '"]'));
      const doc = documents[lang];
      assert.equal(find("h1").textContent, doc.pageTitle);
      assert.equal(find("article").closest("[lang]").lang, lang);
      assert.equal(all("article section").length, doc.sections.length);
      assert.equal(all("aside ol a").length, doc.sections.length);
      assert(find('article a[href^="mailto:"]'));
      for (const section of doc.sections) {
        const el = document.getElementById(section.id);
        assert(find('a[href="#' + section.id + '"]'));
        assert(el.textContent.includes(section.title));
        for (const block of section.blocks) {
          const texts =
            block.type === "list"
              ? block.items.flatMap((i) => [i.term, i.detail])
              : [block.title, block.text];
          for (const text of texts.filter(Boolean))
            assert(el.textContent.includes(text), section.id);
        }
      }
    }
  });
}

test("article categories, keyword filtering and empty state reset", () => {
  const BlogGrid = require("../src/components/BlogGrid.tsx").default;
  const articles = ["Tips Karir", "Fresh Graduate", "Tips Karir"].map((category, i) => ({
    category,
    title: ["CV", "Panduan", "Karier"][i],
    author: "Tester",
    slug: "artikel-" + i,
    tags: [i === 2 ? "ATS" : "CV"],
    cover: "",
  }));
  render(BlogGrid, { articles });
  assert.equal(all("a").length, 3);
  click(all("button")[1]);
  assert.equal(all("a").length, 2);
  const search = (text) =>
    act(() => {
      const input = find("input");
      Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set.call(input, text);
      input.dispatchEvent(new w.Event("input", { bubbles: true }));
    });
  search("ats");
  assert.equal(find("a").pathname, "/blog/artikel-2");
  search("xyz");
  assert.equal(all("a").length, 0);
  click(all("button").at(-1));
  assert.equal(all("a").length, 3);
  assert.equal(find("input").value, "");
});

test("native sharing, copy, clipboard denial and manual fallback", async () => {
  const Share = require("../src/components/blog/Share.tsx").default;
  const info = { title: "CV", url: "https://clevercv.site/blog/cv" };
  let shared, copied;
  Object.defineProperty(global, "navigator", {
    configurable: true,
    value: {
      share: async (value) => {
        shared = value;
      },
    },
  });
  render(Share, info);
  const share = () =>
    act(async () => {
      find("button").click();
    });
  await share();
  assert.deepEqual(shared, info);
  delete navigator.share;
  navigator.clipboard = {
    writeText: async (url) => {
      copied = url;
    },
  };
  await share();
  assert.equal(copied, info.url);
  assert.match(find("[role=status]").textContent, /disalin/);
  navigator.clipboard.writeText = async () => {
    throw new Error("Unavailable");
  };
  await act(async () => {
    find("button[aria-label]").click();
  });
  assert.equal(find("input").value, info.url);
});

test("mobile navigation points to homepage sections from supporting pages", () => {
  const { Menu } = require("../src/components/MobileMenu.tsx");
  render(Menu, {});
  click(find("summary"));
  assert.deepEqual(
    all("nav a").map((a) => a.getAttribute("href")),
    ["/#cara", "/#fitur", "/#pro", "/blog", "/support"],
  );
  act(() => {
    find("summary").dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  });
  assert(!find("details").open);
});

test("screenshot guide link follows publication state", () => {
  const { articleHref } = require("../src/lib/article-links.ts");
  const slug = "hack-lamar-kerja-cepat-pakai-ai";
  const path = "/blog/" + slug;
  const url = "https://clevercv.site" + path;
  assert.equal(articleHref(url, new Set()), "/#cara");
  assert.equal(articleHref(url, new Set([slug])), path);
  assert.equal(articleHref("https://example.org/guide", new Set()), "https://example.org/guide");
  assert.equal(articleHref("#heading", new Set()), "#heading");
});

test("homepage prioritizes ranked articles, keeps the curated path and fills gaps", () => {
  const { homeGuides } = require("../src/lib/guide-selection.ts");
  const posts = [
    { slug: "latest" },
    { slug: "cara-mencatat-dan-memantau-lamaran-kerja" },
    { slug: "cara-impor-cv-lama-ke-career-bank" },
    { slug: "pinned", homeRank: 1 },
    { slug: "other", homeRank: 3 },
  ];
  assert.deepEqual(homeGuides(posts), [posts[3], posts[4], posts[2]]);
  assert.deepEqual(homeGuides(posts.slice(0, 3)), [posts[2], posts[1], posts[0]]);
  assert.deepEqual(homeGuides([]), []);
});

test("related guides ignore missing, duplicate and self references before tag fallback", () => {
  const { relatedGuides } = require("../src/lib/guide-selection.ts");
  const article = {
    slug: "self",
    category: "cv",
    tags: ["import"],
    related: ["gone", "self", "c", "c"],
  };
  const cards = [
    { slug: "a", category: "cv", tags: [] },
    { slug: "b", category: "tools", tags: ["import"] },
    { slug: "c", category: "tools", tags: [] },
  ];
  assert.deepEqual(relatedGuides(article, [article, ...cards]), [cards[2], cards[1], cards[0]]);
});

test("a social preview can override the cover without changing the article card", () => {
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "fixture";
  process.env.NEXT_PUBLIC_SANITY_DATASET = "production";
  const { articlePreview, toStory } = require("../src/lib/articles.ts");
  const article = {
    title: "Guide",
    description: "Intro",
    mainImage: { asset: { _ref: "image-abc123-1600x900-png" }, alt: "Cover" },
  };
  const preview = articlePreview({
    ...article,
    seo: {
      title: " Search ",
      description: "  ",
      image: { asset: { _ref: "image-def456-1600x900-png" }, alt: "Share" },
    },
  });
  assert.equal(preview.title, "Search");
  assert.equal(preview.description, "Intro");
  assert.equal(preview.alt, "Share");
  assert.match(preview.image, /def456/);
  assert.equal(new URL(preview.image).searchParams.get("h"), "630");
  assert.match(toStory(article).cover, /abc123/);
  assert.equal(articlePreview({ ...article, seo: {} }).alt, "Cover");
  assert.equal(articlePreview({ title: "Guide" }).image, "");
});

test("article lookups revalidate published posts and handle missing or ambiguous slugs", async (t) => {
  const { sanityClient } = require("../src/lib/sanity.ts");
  const {
    previousArticlePath,
    getArticleBySlug,
    getAllArticles,
  } = require("../src/lib/articles.ts");
  const { previousSlugQuery, allPostsQuery } = require("../src/lib/queries.ts");
  const client = sanityClient.config();
  assert.equal(client.perspective, "published");
  assert.equal(client.useCdn, false);
  t.mock.method(sanityClient, "fetch", async (query, params, opts) => {
    assert.deepEqual(opts.next.tags, ["posts"]);
    assert(opts.next.revalidate > 0);
    if (query === previousSlugQuery)
      return { old: ["current"], conflict: ["a", "b"], same: ["same"] }[params.slug] ?? [];
    if (query === allPostsQuery) return [{ title: "A", slug: "a" }, { title: "B" }];
    return null;
  });
  assert.equal((await getAllArticles()).length, 1);
  assert.equal(await getArticleBySlug("unknown"), null);
  assert.equal(await previousArticlePath("old"), "/blog/current");
  assert.equal(await previousArticlePath("conflict"), null);
  assert.equal(await previousArticlePath("same"), null);
  assert.equal(await previousArticlePath("unknown"), null);
  assert.equal(await previousArticlePath("hack-lamar-kerja-cepat-pakai-ai"), "/#cara");
});

test("feed text stays in its own XML node and Markdown link", () => {
  const { rss, llms } = require("../src/lib/feeds.ts");
  const item = {
    title: "CV [PDF] & <contoh>\nuntukmu",
    slug: "cv-pdf",
    description: "A & B </description>\u0001",
    dateISO: "2026-12-20T09:24:00.000Z",
  };
  const feed = new JSDOM(rss([item]), { contentType: "application/xml" });
  const node = feed.window.document.querySelector("item");
  assert.equal(node.querySelector("title").textContent, item.title);
  assert.equal(node.querySelector("description").textContent, item.description.slice(0, -1));
  assert.equal(node.querySelector("pubDate").textContent, "Sun, 20 Dec 2026 09:24:00 GMT");
  assert.equal(node.querySelector("link").textContent, "https://clevercv.site/blog/cv-pdf");
  feed.window.close();
  assert(
    llms([item]).includes("[CV \\[PDF\\] & <contoh> untukmu](https://clevercv.site/blog/cv-pdf)"),
  );
  assert(!rss([]).includes("<item>"));
});

test("Sanity titles cannot close the structured data script", () => {
  const { renderToStaticMarkup } = require("react-dom/server");
  const StructuredData = require("../src/components/StructuredData.tsx").default;
  const title = "</script><script>alert(1)</script>";
  const markup = renderToStaticMarkup(
    React.createElement(StructuredData, { page: "blog", articles: [{ slug: "sample", title }] }),
  );
  const fragment = JSDOM.fragment(markup);
  assert.equal(fragment.querySelectorAll("script").length, 1);
  const graph = JSON.parse(fragment.querySelector("script").textContent)["@graph"];
  const collection = graph.find((node) => node["@type"] === "CollectionPage");
  assert.equal(collection.mainEntity.itemListElement[0].name, title);
});

test("revalidation rejects missing, empty and incorrect credentials", async () => {
  const { POST } = require("../src/app/api/revalidate/route.ts");
  const saved = process.env.SANITY_REVALIDATE_SECRET;
  try {
    for (const [expected, actual] of [
      ["", ""],
      ["test", null],
      ["test", ""],
      ["test", "fake"],
    ]) {
      process.env.SANITY_REVALIDATE_SECRET = expected;
      const headers = actual === null ? {} : { "x-revalidate-secret": actual };
      const response = await POST(
        new Request("https://clevercv.site/api/revalidate", { method: "POST", headers }),
      );
      assert.equal(response.status, 401);
    }
  } finally {
    if (saved === undefined) delete process.env.SANITY_REVALIDATE_SECRET;
    else process.env.SANITY_REVALIDATE_SECRET = saved;
  }
});

test("unknown share cards return a cacheable non-empty 404", async (t) => {
  const { sanityClient } = require("../src/lib/sanity.ts");
  t.mock.method(sanityClient, "fetch", async () => []);
  const { GET } = require("../src/app/share/[...path]/route.tsx");
  const response = await GET(new Request("https://clevercv.site/share/blog/missing"), {
    params: Promise.resolve({ path: ["blog", "missing"] }),
  });
  assert.equal(response.status, 404);
  assert((await response.text()).length > 0);
});
