export const listing =
  "https://play.google.com/store/apps/details?id=com.clevermaster.app&hl=id&gl=ID";

// Confirmed on the public Play listing on 2026-12-20.
// Add only anonymized quotes checked against the latest Play Console export.
const verified = { downloads: 1000, rating: null, reviews: [] };

function score(value) {
  const number = Number(String(value).replace(",", "."));
  return number >= 1 && number <= 5 ? number : null;
}

function appSchema(html) {
  for (const [, source] of html.matchAll(
    /<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    try {
      const doc = JSON.parse(source);
      const items = [doc].flat().flatMap((item) => item?.["@graph"] ?? [item]);
      const app = items.find(
        (item) =>
          ["SoftwareApplication", "MobileApplication"].includes(item?.["@type"]) &&
          /^clever\s*cv\b/i.test(item.name ?? "") &&
          (!item.url ||
            !/[?&]id=/.test(item.url) ||
            /[?&]id=com\.clevermaster\.app(?:&|$)/.test(item.url)),
      );
      if (app) return app;
    } catch {
      /* An unrelated JSON-LD block can be malformed. */
    }
  }
  return null;
}

function downloadFloor(html) {
  const text = html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>|&(?:nbsp|#160|#xa0);/gi, " ")
    .replace(/\s+/g, " ");
  const match = text.match(
    /(?:^|\s)(\d{1,3}(?:[.,]\d{3})*)\s*(rb|jt|k|m)?\s*\+\s*(?:download(?:s)?|unduhan)\b/i,
  );
  if (!match) return null;
  const scale = { rb: 1000, k: 1000, jt: 1e6, m: 1e6 };
  const n = Number(match[1].replace(/[.,]/g, "")) * (scale[match[2]?.toLowerCase()] ?? 1);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

export function readProof(html, backup = verified) {
  const app = appSchema(html);
  const rating = app?.aggregateRating;
  const value = Number(rating?.bestRating ?? 5) === 5 ? score(rating?.ratingValue) : null;
  const downloads = downloadFloor(html);
  const quotes = new Set();
  for (const review of backup.reviews) {
    const body = review.text?.trim();
    if (review.stars === 5 && body && body.length <= 160) quotes.add(body);
  }
  for (const item of [app?.review ?? []].flat()) {
    const stars = item?.reviewRating;
    const body = typeof item?.reviewBody === "string" ? item.reviewBody.trim() : "";
    if (Number(stars?.bestRating ?? 5) !== 5 || score(stars?.ratingValue) !== 5) continue;
    if (
      body.length < 12 ||
      body.length > 160 ||
      /@|https?:|www\.|[<>]|\d(?:[\s().-]*\d){6}/i.test(body)
    )
      continue;
    quotes.add(body);
  }
  return {
    downloads: downloads ?? backup.downloads,
    rating: value ?? score(backup.rating),
    quotes: [...quotes].slice(0, 3),
  };
}

export async function getPlayProof(request = fetch) {
  try {
    const response = await request(listing, {
      next: { revalidate: 86400 },
      redirect: "error",
      signal: AbortSignal.timeout(3500),
    });
    if (response.ok && response.headers.get("content-type")?.includes("text/html")) {
      const html = await response.text();
      if (/<(?:title|h1)\b[^>]*>\s*clever\s*cv\b/i.test(html)) return readProof(html);
    }
  } catch {
    // The marketing page must remain available when Play is unreachable.
  }
  return readProof("");
}
