import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import { JSDOM } from "jsdom";
import "tsx/cjs";
const require = createRequire(import.meta.url);
const { envelope } = require("../src/lib/analytics/schema.ts");
const { openPage } = require("../src/lib/analytics/browser.ts");
const origin = "https://clevercv.site";

test("views, CTA attribution, keyboard FAQ and mail are explicit, deduplicated and anonymous", async (t) => {
  const dom = new JSDOM(
    `<main id="atas"><div id="root"></div>
    <a data-download="hero" href="https://play.google.com/store/apps/details?id=com.clevermaster.app"><span>Play</span></a>
    <details data-topic="pdf" open><summary>PDF</summary><p>body</p></details>
    <a data-contact href="mailto:help@example.org">Support</a></main>`,
    {
      url: origin + "/?utm_campaign=launch&utm_source=blog&utm_medium=a%40b.com&search=secret",
      referrer: "https://www.google.com/search?q=personal",
    },
  );
  const w = dom.window;
  const React = (global.React = require("react"));
  Object.assign(global, {
    window: w,
    document: w.document,
    Element: w.Element,
    self: w,
    IS_REACT_ACT_ENVIRONMENT: true,
  });
  const { act } = React;
  const root = require("react-dom/client").createRoot(document.querySelector("#root"));
  const { PathnameContext } = require("next/dist/shared/lib/hooks-client-context.shared-runtime");
  const Component = require("../src/components/WebAnalytics.tsx").default;
  const records = [];
  w.fetch = async (url, options) => {
    records.push({ url, ...options });
  };
  const render = (path) => {
    if (path) w.history.pushState(null, "", path);
    act(() =>
      root.render(
        React.createElement(
          React.StrictMode,
          null,
          React.createElement(
            PathnameContext.Provider,
            { value: w.location.pathname },
            React.createElement(Component),
          ),
        ),
      ),
    );
  };
  t.after(() => {
    act(() => root.unmount());
    dom.window.close();
  });
  render();
  render();
  const activate = (selector) => {
    const el = document.querySelector(selector);
    // Cancel navigation after the delegated listener has observed the click.
    if (el.closest("a")) w.addEventListener("click", (e) => e.preventDefault(), { once: true });
    el.click();
  };
  activate("span");
  const tags = new URLSearchParams(
    new URL(document.querySelector("a").href).searchParams.get("referrer"),
  );
  assert.equal(tags.get("utm_campaign"), "launch");
  assert.equal(tags.get("utm_content"), "hero");
  assert.equal(
    new URL(document.querySelector("a").href).searchParams.get("utm_campaign"),
    "launch",
  );
  activate("summary");
  activate("summary");
  activate("details p");
  document
    .querySelector("main")
    .insertAdjacentHTML("beforeend", '<article data-slug="contoh-cv"></article>');
  render("/blog/contoh-cv");
  const cta = document.querySelector("a");
  cta.dataset.download = "article";
  activate("span");
  document.querySelector("article").remove();
  render("/blog/unknown");
  activate("span");
  render("/studio");
  activate("span");
  render("/support");
  activate("[data-contact]");
  render("/");
  const data = records.map((row) => envelope.parse(JSON.parse(row.body)));
  assert.deepEqual(
    data.map((p) => p.action.event),
    [
      "landing_viewed",
      "download_clicked",
      "faq_expanded",
      "article_viewed",
      "article_download_clicked",
      "support_contact_clicked",
      "landing_viewed",
    ],
  );
  assert.equal(data[4].article_slug, "contoh-cv");
  assert.equal(new Set(data.map((p) => p.visit)).size, 1);
  for (const p of data) {
    assert.equal(p.referrer, "search");
    assert.equal(p.utm_source, "blog");
    assert.equal(p.utm_medium, undefined);
  }
  assert(records.every((r) => r.url === "/api/events" && r.keepalive && r.credentials === "omit"));
  assert(!/secret|personal|@|mailto/.test(JSON.stringify(records)));
  for (const [key, value] of [
    ["doNotTrack", "1"],
    ["globalPrivacyControl", true],
  ]) {
    Object.defineProperty(w.navigator, key, { value, configurable: true });
    openPage({ page: "home" });
    delete w.navigator[key];
  }
  dom.reconfigure({ url: "http://127.0.0.1:3232/" });
  openPage({ page: "home" });
  assert.equal(records.length, 7);
  dom.reconfigure({ url: origin });
  w.fetch = () => {
    throw Error("blocked");
  };
  assert.doesNotThrow(() => openPage({ page: "home" }));
});

test("ingestion rejects unknown properties, invalid origins and opt-outs before PostHog", async (t) => {
  const pending = [],
    events = [];
  t.mock.method(require("next/server"), "after", (callback) => pending.push(callback));
  t.mock.method(require("posthog-node").PostHog.prototype, "captureImmediate", async (payload) =>
    events.push(payload),
  );
  const { POST } = require("../src/app/api/events/route.ts");
  const env = {
    NODE_ENV: "production",
    VERCEL_ENV: "production",
    POSTHOG_HOST: "https://mock.invalid",
    POSTHOG_PROJECT_TOKEN: "mock",
  };
  for (const [k, v] of Object.entries(env)) {
    const prev = process.env[k];
    process.env[k] = v;
    t.after(() => {
      if (prev === undefined) delete process.env[k];
      else process.env[k] = prev;
    });
  }
  const valid = {
    visit: crypto.randomUUID(),
    page: "home",
    referrer: "direct",
    device: "mobile",
    action: { event: "landing_viewed", placement: "home" },
  };
  const send = async (fields = {}, headers = {}) => {
    const body = JSON.stringify({ ...valid, ...fields });
    const res = await POST(
      new Request(origin + "/api/events", {
        method: "POST",
        headers: {
          origin,
          host: "clevercv.site",
          "content-type": "application/json",
          "content-length": String(Buffer.byteLength(body)),
          ...headers,
        },
        body,
      }),
    );
    return res.status;
  };
  assert.equal(await send({}, { origin: "https://example.org" }), 403);
  assert.equal(await send({}, { host: "localhost:3232" }), 403);
  assert.equal(await send({}, { "sec-gpc": "1" }), 204);
  assert.equal(await send({}, { dnt: "1" }), 204);
  assert.equal(await send({}, { "content-length": "4096" }), 413);
  assert.equal(await send({ text: "private CV" }), 400);
  assert.equal(await send({ utm_source: "foo@example.com" }), 400);
  assert.equal(await send({ action: { ...valid.action, text: "private CV" } }), 400);
  assert.equal(await send({ action: { event: "article_viewed", placement: "article" } }), 400);
  process.env.VERCEL_ENV = "preview";
  assert.equal(await send(), 204);
  process.env.VERCEL_ENV = "production";
  assert.equal(pending.length, 0);
  assert.equal(await send(), 202);
  assert.equal(pending.length, 1);
  await pending[0]();
  assert.equal(events.length, 1);
  assert.equal(events[0].event, "landing_viewed");
  assert.equal(events[0].properties.analytics_schema, 2);
  assert.equal(events[0].properties.surface, "website");
  assert.equal(events[0].options.process_person_profile, false);
});
