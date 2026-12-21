import assert from "node:assert/strict";
import test from "node:test";
import { flightStops, atDistance, flightTrail } from "./flightPath.mjs";

// Synthetic page geometry. The middle desktop card sits 29px higher,
// while phone cards are separated by 48px of open paper.
function layout(w, phone = w <= 760) {
  const start = phone
    ? { x: 0.85 * w, y: 0.335 * w, size: w * 0.18 }
    : { x: w * 0.86225, y: 0.297 * w, size: w * 0.1815 };
  const cardHeight = phone ? Math.max(412, Math.min(480, 1.12 * w)) : 480;
  const tops = phone
    ? [825, 1880, 3620, 4008, 4980, 5640, 6230].map((y, i) =>
        i < 2 ? y : y - 3 * (480 - cardHeight),
      )
    : [
        0.644 * w,
        0.644 * w + 1002,
        0.644 * w + 1842,
        0.644 * w + 2234,
        0.644 * w + 2938,
        0.644 * w + 3568,
        0.644 * w + 4168,
      ];
  const end = phone
    ? { x: 0.77 * w, y: tops[6] + 0.72 * w, top: tops[6], size: 0.237 * w }
    : { x: 0.714 * w, y: tops[6] + 0.103 * w, top: tops[6], size: 0.109 * w };
  const sections = ["cara", "fitur", "reviews", "pro", "faq", "guides"].map((id, i) => ({
    id,
    top: tops[i],
    height: tops[i + 1] - tops[i],
  }));
  const header = tops[1] + (phone ? 120 : 186);
  sections[1].headingBottom = header;
  sections[1].cards = [0, 1, 2].map((i) => {
    const top = header + (phone ? 48 + i * (cardHeight + 48) : 100 - (i === 1 ? 29 : 0));
    return { top, bottom: top + cardHeight, height: cardHeight };
  });
  return [start, end, sections, w];
}

for (const width of [320, 390, 520, 760, 768, 1024, 1280, 1440]) {
  const [start, end, sections] = layout(width);
  const stops = flightStops(start, end, sections, width);
  const mobile = width <= 760;
  const pose = (at) => atDistance(stops, at);

  test(`Flight stays in bounds, turns continuously and uses the page at ${width}px`, () => {
    for (const endpoint of [start, end]) {
      const p = pose(endpoint === start ? start.y - 1 : end.y + 1);
      assert.equal(p.angle, 0);
      for (const key of ["x", "y", "size"]) assert.equal(p[key], endpoint[key]);
    }
    for (const [i, stop] of stops.entries()) {
      if (i) assert(stop.at > stops[i - 1].at);
      for (const key of ["x", "y", "size"]) assert(Math.abs(pose(stop.at)[key] - stop[key]) < 1e-8);
    }
    let previous = pose(start.y),
      left = 0,
      middle = 0,
      edge = 0,
      total = 0;
    for (let at = start.y; at < end.y; at++) {
      const p = pose(at);
      total++;
      if (p.x < width / 3) left++;
      else if (p.x < (2 * width) / 3) middle++;
      if (p.x > 0.9 * width) edge++;
      assert(p.size > 0);
      assert(Math.abs(p.x - previous.x) < 6, "no teleport at " + at);
      assert(Math.abs(p.angle - previous.angle) < 3, "no sudden yaw at " + at);
      const rad = (p.angle * Math.PI) / 180;
      const halfWidth =
        0.5 *
        p.size *
        (Math.abs(Math.cos(rad)) + (mobile ? 132 / 140 : 220 / 354) * Math.abs(Math.sin(rad)));
      assert(Math.min(p.x, width - p.x) >= halfWidth, "rotated plane inside canvas at " + at);
      if (total % 71 === 0) {
        const path = flightTrail(stops, p, 110);
        assert.match(path, /^M.* L0 0$/);
        assert.doesNotMatch(path, /NaN|Infinity/);
      }
      previous = p;
    }
    assert(
      left / total > 0.2 && middle / total > 0.12,
      "must travel through the left and middle thirds",
    );
    assert(edge / total < (mobile ? 0.25 : 0.1), "must not track the right margin");
  });

  test(`Flight crosses open space around the feature cards at ${width}px`, () => {
    const { top, height, headingBottom, cards } = sections[1];
    if (mobile) {
      for (const [i, card] of cards.entries()) {
        const gapTop = i === 0 ? headingBottom : cards[i - 1].bottom;
        const center = pose(card.top + 0.09 * card.height);
        assert(Math.abs(center.x - width / 2) < width * 0.05);
        assert(center.y > gapTop && center.y < card.top);
        const dx = pose(card.top + 0.3 * card.height).x - pose(card.top - 0.12 * card.height).x;
        assert((i % 2 === 0 ? dx : -dx) > 0.7 * width);
        for (let at = card.top - 0.12 * card.height; at <= card.top + 0.3 * card.height; at++) {
          const { y } = pose(at);
          assert(y > gapTop && y < card.top, "stay in the gap for the whole crossing");
        }
      }
    } else {
      const rowTop = Math.min(...cards.map((card) => card.top));
      const from = pose(top + 0.26 * height),
        to = pose(top + 0.66 * height);
      assert(from.x < width * 0.2 && to.x > width * 0.8);
      for (let at = from.at; at <= to.at; at++) {
        const p = pose(at);
        assert(p.y > headingBottom && p.y < rowTop);
      }
      const center = pose(top + 0.48 * height);
      assert(Math.abs(center.x - width / 2) < width * 0.06);
      assert.equal(center.y, (headingBottom + rowTop) / 2);
    }
  });
}
