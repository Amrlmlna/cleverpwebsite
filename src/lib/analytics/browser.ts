import { siteConfig } from "../site-config";
import type { Action, Payload, Placement } from "./schema";

type Page = Pick<Payload, "page" | "article_slug">;
let current: Page | undefined;
let visit: string | undefined;
let acquisition: ReturnType<typeof attribution> | undefined;

function referral(): Payload["referrer"] {
  if (!document.referrer) return "direct";
  let url: URL;
  try {
    url = new URL(document.referrer);
  } catch {
    return "other";
  }
  const { hostname, origin } = url;
  if (origin === siteConfig.url) return "internal";
  if (/(^|\.)(google\.(com|co\.id)|bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(hostname))
    return "search";
  if (
    /(^|\.)(instagram\.com|tiktok\.com|facebook\.com|linkedin\.com|x\.com|t\.co|youtube\.com)$/.test(
      hostname,
    )
  )
    return "social";
  return "other";
}

function attribution() {
  const params = new URLSearchParams(window.location.search);
  function tag(name: string) {
    const value = params.get(name);
    return value && /^[a-zA-Z0-9_-]{1,64}$/.test(value) ? value : undefined;
  }
  return {
    referrer: referral(),
    utm_source: tag("utm_source"),
    utm_campaign: tag("utm_campaign"),
    utm_medium: tag("utm_medium"),
  };
}

function allowed() {
  const nav = window.navigator as Navigator & { globalPrivacyControl?: boolean };
  return (
    window.location.origin === siteConfig.url && nav.doNotTrack !== "1" && !nav.globalPrivacyControl
  );
}

// One anonymous visit per document. No local storage, cookies, text or arbitrary URLs.
export function track(action: Action) {
  if (!current || !allowed()) return;
  try {
    visit ??= window.crypto.randomUUID();
    acquisition ??= attribution();
    const width = window.innerWidth;
    const payload: Payload = {
      visit,
      ...current,
      ...acquisition,
      device: width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop",
      action,
    };
    void window
      .fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "omit",
        keepalive: true,
        referrerPolicy: "origin",
      })
      .catch(() => {});
  } catch {
    // Navigation and editing must still work when analytics is blocked.
  }
}

export function openPage(page: Page | undefined) {
  current = page;
  // Remember campaigns that start on a guide index or help page, before SPA navigation.
  if (page && allowed() && !acquisition) acquisition = attribution();
  if (page?.page === "home") track({ event: "landing_viewed", placement: "home" });
  if (page?.page === "article") track({ event: "article_viewed", placement: "article" });
}

export function onActivation(e: MouseEvent) {
  if (!current || !(e.target instanceof Element) || e.defaultPrevented || e.button > 1) return;
  const link = e.target.closest<HTMLAnchorElement>("a[data-download]");
  if (link) {
    const placement = link.dataset.download as Placement;
    track({
      event: current.page === "article" ? "article_download_clicked" : "download_clicked",
      placement,
    });
    if (allowed()) {
      const url = new URL(siteConfig.links.playStore);
      const tags = new URLSearchParams({
        utm_source: "clevercv.site",
        utm_medium: "referral",
        utm_campaign: acquisition?.utm_campaign || "website",
        utm_content: placement,
      });
      tags.forEach((value, key) => url.searchParams.set(key, value));
      url.searchParams.set("referrer", tags.toString());
      link.href = url.href;
    } else link.href = siteConfig.links.playStore;
  } else if (e.target.closest("a[data-contact]")) {
    track({ event: "support_contact_clicked", placement: "support" });
  } else if (e.button === 0 && (current.page === "home" || current.page === "support")) {
    const details = e.target.closest<HTMLDetailsElement>(
      "details[data-topic] > summary",
    )?.parentElement;
    if (details && !details.hasAttribute("open")) {
      const topic = details.dataset.topic as Extract<Action, { event: "faq_expanded" }>["topic"];
      track({ event: "faq_expanded", placement: current.page, topic });
    }
  }
}
