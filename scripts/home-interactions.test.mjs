import { JSDOM } from "jsdom";
import { createRequire } from "node:module";
import { test } from "node:test";
import "tsx/cjs";
const require = createRequire(import.meta.url);
const assert = require("node:assert/strict");
test("CleverCV landing page walkthrough and controls", async (t) => {
  const dom = new JSDOM('<div id="root"></div>', {
    url: "https://clevercv.site/",
    pretendToBeVisual: true,
  });
  const w = dom.window;
  let reduced = true;
  Object.assign(global, {
    window: w,
    document: w.document,
    HTMLElement: w.HTMLElement,
    HTMLImageElement: w.HTMLImageElement,
    Element: w.Element,
    self: w,
    IS_REACT_ACT_ENVIRONMENT: true,
    matchMedia: () => ({ matches: reduced, addEventListener() {}, removeEventListener() {} }),
    requestAnimationFrame: w.requestAnimationFrame.bind(w),
    cancelAnimationFrame: w.cancelAnimationFrame.bind(w),
  });
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new w.Event("close"));
  };
  require.extensions[".css"] = (m) => (m.exports = {});
  const React = (global.React = require("react"));
  const { act } = React;
  // JSDOM has no layout engine. This suite checks rendered state and event handlers only.
  const { createRoot } = require("react-dom/client");
  const { Menu } = require("../src/components/MobileMenu.tsx");
  const { Journey, Plans, Demo } = require("../src/components/home/Examples.tsx");
  const Features = require("../src/components/home/Features.tsx").default;
  const root = createRoot(document.querySelector("#root"));
  t.after(() => {
    act(() => root.unmount());
    dom.window.close();
  });
  const find = (s) => document.querySelector(s);
  const click = (s) =>
    act(() => {
      assert(find(s), s);
      find(s).click();
    });
  act(() =>
    root.render(
      React.createElement(
        "main",
        null,
        ...[Journey, Features, Plans, Menu, Demo].map((c) => React.createElement(c)),
      ),
    ),
  );
  const { openPage } = require("../src/lib/analytics/browser.ts");
  const captures = [];
  w.fetch = async (_, options) => captures.push(JSON.parse(options.body));
  openPage({ page: "home" });
  const screen = "[data-handheld] button";
  assert(find("[data-plane=launch]"));
  assert(find("[data-handheld] svg path"));
  const checkPhone = (label, next) => {
    const button = find(screen);
    assert(!button.hasAttribute("aria-label"), "Use the visible screen as the button name");
    const action = [...button.querySelectorAll("span")].find(
      (el) => el.textContent.trim() === label,
    );
    assert(action && !action.closest('[aria-hidden="true"]'), label + " must be accessible");
    assert(button.textContent.includes("Tampilkan " + next));
  };
  checkPhone("Coba di sini", "Lowongan");
  click(screen);
  assert.match(find(screen).textContent, /Admin Penjualan/);
  checkPhone("Lanjut", "Career Bank");
  click(screen);
  assert.match(find(screen).textContent, /Career Bank/);
  checkPhone("Lanjut", "Draf CV");
  click(screen);
  assert.match(find(screen).textContent, /Dina Putri/);
  checkPhone("Ulangi", "CleverCV");
  t.diagnostic("PASS manual phone walkthrough with reduced motion");
  const key = (selector, key) =>
    act(() => {
      find(selector).dispatchEvent(new w.KeyboardEvent("keydown", { key, bubbles: true }));
    });
  key(screen, "ArrowLeft");
  assert.equal(find(screen).dataset.step, "2");
  key(screen, "ArrowRight");
  assert.equal(find(screen).dataset.step, "3");
  const pointer = (type, x, y) =>
    act(() => {
      const ev = new w.MouseEvent(type, { clientX: x, clientY: y, bubbles: true });
      Object.assign(ev, { pointerId: 1, isPrimary: true, pointerType: "touch" });
      find(screen).dispatchEvent(ev);
    });
  pointer("pointerdown", 20, 60);
  pointer("pointerup", 112, 65);
  assert.equal(find(screen).dataset.step, "2");
  act(() => {
    find(screen).dispatchEvent(new w.MouseEvent("click", { bubbles: true, detail: 1 }));
  });
  assert.equal(find(screen).dataset.step, "2", "swipe does not double-advance");
  pointer("pointerdown", 118, 50);
  pointer("pointerup", 60, 162);
  assert.equal(find(screen).dataset.step, "2", "vertical movement stays with page");
  act(() => find(screen).dispatchEvent(new w.MouseEvent("click", { bubbles: true, detail: 1 })));
  assert.equal(find(screen).dataset.step, "2", "a vertical drag cannot trigger a tap");
  pointer("pointerdown", 118, 50);
  pointer("pointerup", 25, 52);
  assert.equal(find(screen).dataset.step, "3");
  t.diagnostic("PASS previous and next by arrow keys and touch, vertical gesture ignored");
  click("#cara button:nth-child(2)");
  assert.match(find("#cara article").textContent, /Customer Service/);
  assert.match(find(screen).textContent, /Customer Service/);
  assert.match(find("aside [data-selected=true]").textContent, /WhatsApp/);
  click("#cara article button");
  const enter = (text) =>
    act(() => {
      const input = find("textarea");
      Object.getOwnPropertyDescriptor(w.HTMLTextAreaElement.prototype, "value").set.call(
        input,
        text,
      );
      input.dispatchEvent(new w.Event("input", { bubbles: true }));
    });
  enter("  ");
  assert(find("button[type=submit]").disabled);
  enter("Menjawab pertanyaan pelanggan secara langsung.");
  click("button[type=submit]");
  assert.match(find(screen).textContent, /secara langsung/);
  click("#cara button:first-child");
  assert.match(find("#cara article").textContent, /Admin Penjualan/);
  assert.match(find("#cara article").textContent, /Ubah kalimat/);
  assert.doesNotMatch(find(screen).textContent, /secara langsung/);
  click("#cara button:nth-child(2)");
  assert.match(find(screen).textContent, /secara langsung/);
  click("#cara article button");
  enter("Batal");
  click("form button[type=button]");
  assert.match(find(screen).textContent, /secara langsung/);
  click('[aria-label="Kembalikan kalimat awal"]');
  assert.doesNotMatch(find(screen).textContent, /secara langsung/);
  t.diagnostic("PASS job context, highlight, CV edit, validation, isolation, cancel, reset");
  for (const i of [1, 2, 3]) {
    const s = "#fitur article:nth-child(" + i + ") button";
    const prev = find(s).textContent;
    click(s);
    assert.notEqual(find(s).textContent, prev);
    assert(find("#fitur article:nth-child(" + i + ") [data-active=true]"));
    click(s);
    assert.equal(find(s).textContent, prev);
  }
  assert.equal(document.querySelectorAll("#pro [data-pro=true] img").length, 3);
  key("#pro button:nth-child(2)", "ArrowLeft");
  assert.equal(document.activeElement, find("#pro button:first-child"));
  assert(find("#pro [data-pro=false]"));
  assert.match(find("#pro").textContent, /Mulai gratis/);
  click("#pro button:nth-child(2)");
  assert.match(find("#pro").textContent, /Lihat paket/);
  t.diagnostic("PASS all 3 feature toggles both directions, Free/Pro plans");
  click("summary");
  assert(find("details").open);
  act(() => {
    find("summary").dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  });
  assert(!find("details").open);
  click("button:has(img)");
  assert(find("dialog").open);
  assert.match(find("dialog iframe").src, /youtube-nocookie/);
  click("dialog button");
  assert(!find("dialog").open);
  assert(!find("dialog iframe"));
  t.diagnostic("PASS menu Escape, demo opens and removes iframe on close");
  act(() => root.render(null));
  reduced = false;
  const timers = [];
  w.setTimeout = (fn, ms) => {
    if (ms >= 2500) timers.push(fn);
    return 0;
  };
  const manualCount = captures.length;
  act(() => root.render(React.createElement(Journey)));
  for (const label of ["Admin Penjualan", "Career Bank", "Dina Putri"]) {
    act(() => {
      timers.shift()();
    });
    assert(find(screen).textContent.includes(label));
  }
  assert.equal(captures.length, manualCount, "autoplay must never count as an interaction");
  const actions = captures.map((x) => x.action);
  assert.deepEqual(
    actions.filter((x) => x.placement === "phone").map((x) => x.action),
    ["next", "next", "next", "previous", "next", "previous", "next"],
  );
  assert.deepEqual(
    actions.filter((x) => x.placement === "role").map((x) => x.action),
    ["customer_service", "sales_admin", "customer_service"],
  );
  assert.deepEqual(
    actions.filter((x) => x.placement === "editor").map((x) => x.action),
    ["edit", "save", "edit", "cancel", "reset"],
  );
  assert.deepEqual(
    actions.filter((x) => x.event === "feature_demo_interacted").map((x) => x.placement),
    ["import", "import", "template", "template", "tracker", "tracker"],
  );
  assert.deepEqual(
    actions.filter((x) => x.event === "plan_compared").map((x) => x.placement),
    ["free", "pro"],
  );
  assert.equal(actions.filter((x) => x.event === "demo_opened").length, 1);
  assert(!JSON.stringify(captures).includes("secara langsung"));
  const { envelope } = require("../src/lib/analytics/schema.ts");
  for (const payload of captures) envelope.parse(payload);
  assert.equal(timers.length, 0);
  click(screen);
  assert.match(find(screen).textContent, /Coba di sini/);
  assert.equal(timers.length, 0);
  t.diagnostic("PASS automatic phone walkthrough, stops after CV, manual replay");

  // Give the flight controller deterministic section geometry without a browser.
  const Flight = require("../src/components/home/Flight.tsx").default;
  const motion = new w.EventTarget();
  motion.matches = false;
  let frame,
    resize,
    disconnected = false;
  Object.assign(global, {
    innerWidth: 1440,
    innerHeight: 900,
    scrollY: 0,
    matchMedia: () => motion,
    requestAnimationFrame: (callback) => {
      frame = callback;
      return 1;
    },
    ResizeObserver: class {
      constructor(callback) {
        resize = callback;
      }
      observe() {}
      disconnect() {
        disconnected = true;
      }
    },
  });
  const el = React.createElement;
  const anchor = (name, left, top, width, height) =>
    el("span", {
      "data-plane": name,
      ref: (node) => {
        if (!node) return;
        Object.defineProperties(node, {
          offsetLeft: { value: left },
          offsetTop: { value: top },
          offsetWidth: { value: width },
          offsetHeight: { value: height },
        });
      },
    });
  act(() =>
    root.render(
      el(
        "div",
        { id: "atas" },
        el(
          "main",
          null,
          el(Flight),
          el("div", { "data-handheld": "" }),
          anchor("launch", 1110, 345, 260, 160),
          el(Features),
          anchor("landing", 950, 5200, 160, 100),
        ),
      ),
    ),
  );
  const scene = find("#atas"),
    main = find("main"),
    plane = main.firstElementChild;
  Object.defineProperty(scene, "offsetHeight", { value: 5700 });
  Object.defineProperty(main, "offsetWidth", { value: 1440 });
  Object.defineProperty(find("[data-handheld]"), "offsetHeight", { value: 900 });
  const feature = find("#fitur");
  const measure = (node, top, height, parent) =>
    Object.defineProperties(node, {
      offsetParent: { value: parent },
      offsetTop: { value: top },
      offsetHeight: { value: height },
    });
  measure(feature, 1930, 840, main);
  measure(feature.firstElementChild, 0, 186, feature);
  feature.querySelectorAll("article").forEach((card, i) => {
    measure(card, i === 1 ? 257 : 286, 480, feature);
  });
  resize();
  frame();
  assert.equal(scene.dataset.flying, "launch");
  assert.match(plane.style.transform, /1240px,425px/);
  let clock = performance.now();
  function tick() {
    const draw = frame;
    frame = undefined;
    draw((clock += 16));
  }
  const scrollTo = (y, settle = true) => {
    global.scrollY = y;
    w.dispatchEvent(new w.Event("scroll"));
    tick();
    if (settle) {
      for (let i = 0; frame && i < 32; i++) tick();
      assert.equal(frame, undefined, "stops scheduling frames when settled");
    }
  };
  scrollTo(350);
  assert.equal(scene.dataset.flying, "flying");
  assert.match(plane.querySelector("path").getAttribute("d"), /^M/);
  assert.doesNotMatch(plane.style.transform, /1240px,425px/);
  assert.notEqual(find("[data-handheld]").style.getPropertyValue("--phone-y"), "0px");
  // At this scroll depth the heading is near the top of a 900px viewport.
  const sample = (y) => {
    scrollTo(y);
    const [, x, top] = plane.style.transform.match(/^translate3d\(([\d.]+)px,\s*([\d.]+)px,/);
    assert(Number(top) > 2116 && Number(top) < 2187, "inside the gap above the raised card");
    return Number(x);
  };
  assert(sample(1665) < 288);
  scrollTo(1840, false);
  const moving = plane.style.transform;
  assert(frame, "wheel travel continues between scroll events");
  const center = sample(1840);
  assert.notEqual(plane.style.transform, moving);
  assert(center > 648 && center < 810);
  assert(sample(1990) > 1152);
  assert.equal(sample(1840), center, "reverse scroll retraces the crossing");
  scrollTo(4800);
  assert.equal(scene.dataset.flying, "landed");
  assert.match(plane.style.transform, /1030px,5250px/);
  scrollTo(0);
  assert.match(plane.style.transform, /1240px,425px/);
  motion.matches = true;
  motion.dispatchEvent(new w.Event("change"));
  assert.equal(scene.dataset.flying, undefined);
  assert.equal(find("[data-handheld]").style.getPropertyValue("--phone-y"), "");
  act(() => root.render(null));
  assert(disconnected);
  t.diagnostic("PASS scroll controller, docking, reverse flight, motion preference and cleanup");

  const Entrances = require("../src/components/home/Entrances.tsx").default;
  global.MutationObserver = w.MutationObserver;
  const entranceObservers = [];
  global.IntersectionObserver = class {
    nodes = new Set();
    constructor(deliver, options) {
      this.deliver = deliver;
      this.options = options;
      entranceObservers.push(this);
    }
    observe(node) {
      this.nodes.add(node);
    }
    unobserve(node) {
      this.nodes.delete(node);
    }
    disconnect() {
      this.nodes.clear();
    }
    send(target, isIntersecting) {
      assert(this.nodes.has(target));
      this.deliver([{ target, isIntersecting }]);
    }
  };
  act(() => root.render(el("div", { id: "atas" }, el(Entrances), el(Demo), el(Features))));
  const [entrance, exit] = entranceObservers;
  const introTitle = find("#fitur h2");
  assert.equal(entrance.nodes.size, 0);
  assert.equal(introTitle.textContent, "Dari CV lama sampai panggilan interview.");
  assert.deepEqual(
    [...introTitle.querySelectorAll("[data-word]")].map((n) => n.style.getPropertyValue("--word")),
    ["0", "1", "2", "3", "4", "5"],
  );
  motion.matches = false;
  motion.dispatchEvent(new w.Event("change"));
  const demoButton = find('button[data-reveal="hero"]');
  entrance.send(demoButton, true);
  assert.equal(demoButton.dataset.stage, undefined, "hydration preserves an active hero intro");
  exit.send(demoButton, false);
  assert.equal(demoButton.dataset.stage, "ready");
  entrance.send(demoButton, true);
  assert.equal(demoButton.dataset.stage, "in", "scrolling back replays the hero control");
  entrance.send(introTitle, false);
  assert.equal(introTitle.dataset.stage, "ready");
  entrance.send(introTitle, true);
  assert.equal(introTitle.dataset.stage, "in");
  assert(!entrance.nodes.has(introTitle));
  assert.equal(exit.options.rootMargin, "112px 0px");
  exit.send(introTitle, true);
  assert.equal(introTitle.dataset.stage, "in");
  exit.send(introTitle, false);
  assert.equal(introTitle.dataset.stage, "ready");
  entrance.send(introTitle, true);
  const oldTitle = find("#fitur h3");
  click("#fitur button");
  await Promise.resolve();
  assert(!entrance.nodes.has(oldTitle));
  assert(entrance.nodes.has(find("#fitur h3")));
  motion.matches = true;
  motion.dispatchEvent(new w.Event("change"));
  assert(!introTitle.hasAttribute("data-stage"));
  assert.equal(entrance.nodes.size + exit.nodes.size, 0);
  act(() => root.render(null));
  t.diagnostic("PASS word order, entrance replay, dynamic content and reduced motion");
});
