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
