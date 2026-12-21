"use client";

import { useEffect } from "react";

const selector = "[data-reveal]";

// Scrolling triggers a complete entrance. Only rearm after leaving the
// viewport by a margin, so lifting a card cannot retrigger its own entrance.
export default function Entrances() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const root = document.getElementById("atas")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    const enter = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (reduced.matches || !target.isConnected) continue;
        if (!isIntersecting) {
          target.setAttribute("data-stage", "ready");
          continue;
        }
        enter.unobserve(target);
        // Keep the server-rendered hero's first animation running. On short
        // screens the buttons below the fold get their own scroll entrance.
        if (target.getAttribute("data-reveal") !== "hero" || target.hasAttribute("data-stage")) {
          target.setAttribute("data-stage", "in");
        }
        leave.observe(target);
      }
    });
    const leave = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (reduced.matches || !target.isConnected || isIntersecting) continue;
          leave.unobserve(target);
          target.setAttribute("data-stage", "ready");
          enter.observe(target);
        }
      },
      { rootMargin: "112px 0px" },
    );

    function track(node: Node, add: boolean) {
      if (!(node instanceof Element)) return;
      function update(el: Element) {
        if (add) enter.observe(el);
        else {
          enter.unobserve(el);
          leave.unobserve(el);
          el.removeAttribute("data-stage");
        }
      }
      if (node.matches(selector)) update(node);
      node.querySelectorAll(selector).forEach(update);
    }

    // The reviews and guides stream in separately. The CV and plan demos
    // also replace individual rows without remounting the page.
    const changes = new MutationObserver((records) => {
      for (const change of records) {
        change.removedNodes.forEach((node) => track(node, false));
        change.addedNodes.forEach((node) => track(node, true));
      }
    });
    function stop() {
      changes.disconnect();
      enter.disconnect();
      leave.disconnect();
      root.querySelectorAll("[data-stage]").forEach((el) => el.removeAttribute("data-stage"));
    }
    function start() {
      stop();
      if (reduced.matches) return;
      track(root, true);
      changes.observe(root, { childList: true, subtree: true });
    }
    start();
    reduced.addEventListener("change", start);
    return () => {
      reduced.removeEventListener("change", start);
      stop();
    };
  }, []);
  return null;
}
