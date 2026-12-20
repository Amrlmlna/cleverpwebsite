import assert from "node:assert/strict";
import test from "node:test";
import { flightStops, atDistance } from "./flightPath.mjs";

for (const [width, height, start, end, sections] of [
  [
    1440,
    900,
    { x: 1240, y: 425, size: 260 },
    { x: 1031, y: 5252, size: 157 },
    [928, 1930, 2770, 3162, 3866, 4496],
  ],
  [
    390,
    844,
    { x: 330, y: 124, size: 84 },
    { x: 301, y: 6433, size: 94 },
    [825, 1880, 3680, 4070, 4980, 5640],
  ],
  [
    320,
    640,
    { x: 271, y: 100, size: 68 },
    { x: 245, y: 6030, size: 76 },
    [735, 1800, 3500, 3900, 4800, 5510],
  ],
]) {
  test(`Flight stays on the page and lands at ${width}px`, () => {
    const stops = flightStops(start, end, sections, width, height);
    assert.deepEqual(atDistance(stops, 0), stops[0]);
    assert.deepEqual(atDistance(stops, end.y + 1), stops.at(-1));
    for (const [index, stop] of stops.entries()) {
      if (index) assert.ok(stop.y > stops[index - 1].y);
      for (const key of ["x", "y", "angle", "size"])
        assert.equal(atDistance(stops, stop.y)[key], stop[key]);
    }
    let previous = start;
    for (let y = start.y; y <= end.y; y++) {
      const current = atDistance(stops, y);
      assert.ok(current.x > 0 && current.x < width && current.size > 0);
      assert.ok(Math.abs(current.x - previous.x) < 6, "no teleport");
      previous = current;
    }
  });
}
