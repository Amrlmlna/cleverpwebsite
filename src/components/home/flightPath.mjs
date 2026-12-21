const mix = (a, b, t) => a + (b - a) * t;
const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi));
const smooth = (t) => t * t * (3 - 2 * t);

// "at" is scroll travel, separate from the plane's page-space x and y.
// Holding y nearly level during a crossing gives the plane room to fly
// horizontally without racing through the gap in a few pixels of scroll.
export function flightStops(start, end, sections, width) {
  const mobile = width <= 760;
  const size = mobile ? Math.min(50, width * 0.116) : Math.min(116, width * 0.079);
  const stops = [{ at: start.y, x: start.x, y: start.y, size: start.size }];
  const add = (at, x, y, scale = 1) => {
    if (at <= stops.at(-1).at || at >= end.y) return;
    stops.push({ at, x: x * width, y, size: size * scale });
  };
  const section = (id) => sections.find((item) => item.id === id);
  const example = section("cara"),
    features = section("fitur"),
    ticket = section("reviews");
  const pro = section("pro"),
    faq = section("faq"),
    guides = section("guides");
  const finish = end.top ?? end.y - width * (mobile ? 0.7 : 0.11);

  if (example) {
    const span = example.top - start.y;
    const hero = (t, x, y, scale) => add(start.y + span * t, x, start.y + span * y, scale);
    if (mobile) {
      hero(0.25, 0.68, 0.16, 1.14);
      hero(0.49, 0.14, 0.37, 1);
      hero(0.64, 0.07, 0.52, 0.78);
      hero(0.82, 0.6, 0.68, 0.92);
      hero(1, 0.935, 0.87, 0.65);
    } else {
      hero(0.14, 0.77, 0.18, 1.28);
      hero(0.56, 0.16, 0.32, 1.04);
      hero(0.69, 0.1, 0.48, 0.92);
      hero(0.9, 0.37, 0.76, 0.86);
      hero(1, 0.395, 1, 0.79);
    }
  }
  if (example && features) {
    const h = features.top - example.top;
    const cv = (t, x, v, scale) => add(example.top + h * t, x, example.top + h * v, scale);
    if (mobile) {
      cv(0.12, 0.932, 0.1, 0.68);
      cv(0.26, 0.66, 0.29, 0.85);
      cv(0.39, 0.09, 0.32, 0.9);
      cv(0.58, 0.23, 0.54, 0.86);
      cv(0.72, 0.88, 0.62, 0.84);
      cv(0.82, 0.91, 0.88, 0.72);
      cv(0.975, 0.2, 0.97, 1);
    } else {
      cv(0.2, 0.51, 0.15, 0.92);
      cv(0.39, 0.43, 0.36, 0.68);
      cv(0.57, 0.31, 0.56, 0.85);
      cv(0.78, 0.22, 0.81, 0.98);
      cv(0.97, 0.066, 0.95, 0.83);
    }
  }
  if (features) {
    const { top, cards = [] } = features;
    const bottom = ticket?.top ?? top + features.height;
    const h = bottom - top;
    const row = cards[0]?.top ?? top + h * 0.32;
    const heading = features.headingBottom ?? row - width * 0.064;
    if (mobile) {
      // On phones the cards stack. Cross the seams in alternating directions.
      add(top, 0.123, top, 0.86);
      for (const [i, card] of cards.entries()) {
        const right = i % 2 === 0;
        const startX = right ? 0.075 : 0.925,
          exitX = 1 - startX;
        const gap = i === 0 ? heading : cards[i - 1].bottom;
        add(card.top - card.height * 0.12, startX, gap + 12, 0.7);
        add(card.top + card.height * 0.09, 0.5, (gap + card.top) / 2, 0.94);
        add(card.top + card.height * 0.3, exitX, card.top - 12, 0.75);
        add(
          card.top + card.height * 0.52,
          right ? 0.943 : 0.057,
          card.top + card.height * 0.46,
          0.55,
        );
        add(card.top + card.height * 0.75, right ? 0.859 : 0.141, card.bottom - 54, 0.85);
      }
    } else {
      // The centre card is raised. Measure its actual top, including that offset.
      const crest = Math.min(row, ...cards.map((card) => card.top));
      const gap = (heading + crest) / 2;
      const scale = clamp((crest - heading) / (size * 0.75), 0.65, 1);
      add(top + h * 0.11, 0.038, heading - 32, 0.68);
      add(top + h * 0.26, 0.145, (heading + row) / 2, 0.91);
      add(top + h * 0.48, 0.52, gap, scale);
      add(top + h * 0.66, 0.866, (heading + row) / 2, 0.9);
      add(top + h * 0.78, 0.949, row + (bottom - row) * 0.32, 0.81);
      add(top + h * 0.875, 0.913, bottom - width * 0.065, 0.91);
    }
  }
  if (ticket && pro) {
    const h = pro.top - ticket.top;
    const cross = (t, x, y, scale) => add(ticket.top + t * h, x, ticket.top + y, scale);
    cross(-0.02, 0.72, -width * (mobile ? 0.08 : 0.026), 0.97);
    cross(0.335, 0.257, width * (mobile ? 0.02 : 0.009), 0.85);
    cross(0.5, mobile ? 0.066 : 0.117, h * 0.39, mobile ? 0.65 : 0.93);
    cross(0.69, mobile ? 0.124 : 0.217, h * 0.81, 0.96);
    cross(1.07, 0.65, h - width * (mobile ? 0.069 : 0.032), 1.07);
  }
  if (pro && faq) {
    const h = faq.top - pro.top;
    const plan = (t, x, y, scale) => add(pro.top + t * h, x, pro.top + y * h, scale);
    if (mobile) {
      plan(0.2, 0.856, 0.13, 0.92);
      plan(0.35, 0.21, 0.37, 1.06);
      plan(0.54, 0.065, 0.49, 0.7);
      plan(0.8, 0.066, 0.88, 0.59);
      plan(0.98, 0.56, 1.04, 0.98);
    } else {
      plan(0.225, 0.852, 0.017, 0.86);
      plan(0.418, 0.497, 0.225, 0.88);
      plan(0.58, 0.482, 0.525, 0.79);
      plan(0.77, 0.18, 0.76, 0.92);
      plan(0.91, 0.117, 0.94, 0.93);
    }
  }
  if (faq && guides) {
    const h = guides.top - faq.top;
    const help = (t, x, y, scale) => add(faq.top + t * h, x, faq.top + y * h, scale);
    if (mobile) {
      help(0.15, 0.94, 0.055, 0.7);
      help(0.36, 0.94, 0.4, 0.5);
      help(0.63, 0.93, 0.87, 0.65);
      help(0.89, 0.33, 1.035, 0.97);
    } else {
      help(0.15, 0.365, 0.09, 1.03);
      help(0.44, 0.405, 0.42, 0.78);
      help(0.69, 0.26, 0.76, 0.97);
      help(0.88, 0.113, 0.85, 0.81);
    }
  }
  if (guides) {
    const h = finish - guides.top;
    const read = (t, x, y, scale) => add(guides.top + t * h, x, guides.top + y * h, scale);
    if (mobile) {
      read(0.07, 0.062, 0.04, 0.76);
      read(0.36, 0.07, 0.42, 0.65);
      read(0.64, 0.19, 0.7, 0.71);
      read(0.91, 0.67, 0.93, 1.04);
    } else {
      read(0.09, 0.374, 0.015, 0.96);
      read(0.34, 0.406, 0.35, 0.81);
      read(0.64, 0.237, 0.735, 1.01);
      read(0.82, 0.161, 0.884, 0.85);
      read(0.99, 0.47, 0.963, 1.04);
    }
  }
  const finalSpan = end.y - finish;
  if (mobile) {
    add(finish + finalSpan * 0.34, 0.929, finish + finalSpan * 0.22, 0.77);
    add(finish + finalSpan * 0.74, 0.902, finish + finalSpan * 0.83, 0.8);
  } else add(finish + finalSpan * 0.45, 0.602, finish + finalSpan * 0.19, 0.9);
  stops.push({ at: end.y, x: end.x, y: end.y, size: end.size });

  // Monotone cubic interpolation keeps every segment inside the bounds of
  // its anchors. Share the tangent at each join, including on reverse scroll.
  for (const [i, p] of stops.entries()) {
    const prev = stops[i - 1],
      next = stops[i + 1];
    for (const key of ["x", "y"]) {
      const left = prev ? (p[key] - prev[key]) / (p.at - prev.at) : 0;
      const right = next ? (next[key] - p[key]) / (next.at - p.at) : 0;
      p[key + "Slope"] = left * right > 0 ? (2 * left * right) / (left + right) : 0;
    }
    p.nose = mobile ? 47 : 26;
  }
  return stops;
}

function position(stops, at) {
  const index = stops.findIndex((stop) => stop.at >= at);
  if (index <= 0) return index === 0 ? stops[0] : stops.at(-1);
  const a = stops[index - 1],
    b = stops[index];
  const span = b.at - a.at,
    t = (at - a.at) / span,
    u = smooth(t);
  const curve = (start, end, left, right) =>
    mix(start, end, u) + span * t * (1 - t) * ((1 - t) * left - t * right);
  return {
    x: curve(a.x, b.x, a.xSlope, b.xSlope),
    y: curve(a.y, b.y, a.ySlope, b.ySlope),
    size: mix(a.size, b.size, u),
  };
}

export function atDistance(stops, travel) {
  const start = stops[0],
    end = stops.at(-1);
  const at = clamp(travel, start.at, end.at);
  const { x, y, size } = position(stops, at);
  // Average the local headings over a short scroll interval. At a bend,
  // a single point tangent can flip abruptly as the plane changes direction.
  const radius = start.nose === 47 ? 53 : 72;
  let heading = 0;
  let before = position(stops, at - radius);
  for (let i = 1; i <= 10; i++) {
    const after = position(stops, at + radius * (i / 5 - 1));
    heading += Math.atan2(Math.max(0.1, after.y - before.y), after.x - before.x);
    before = after;
  }
  const blend = smooth(clamp(Math.min(at - start.at, end.at - at) / 165, 0, 1));
  return { x, y, size, at, angle: (start.nose + (heading * 18) / Math.PI) * blend };
}

// Trace backwards by actual path length, not vertical displacement. This
// keeps the dashes short even during a wide, almost horizontal pass.
export function flightTrail(stops, pose, length) {
  if (pose.at <= stops[0].at || length <= 0) return "";
  const points = [];
  let previous = pose;
  for (let at = pose.at; at > stops[0].at && length > 0 && points.length < 48; ) {
    at = Math.max(stops[0].at, at - 6);
    const sample = position(stops, at);
    const step = Math.hypot(sample.x - previous.x, sample.y - previous.y);
    const t = step > length ? length / step : 1;
    const x = mix(previous.x, sample.x, t) - pose.x,
      y = mix(previous.y, sample.y, t) - pose.y;
    points.push(x.toFixed(1) + " " + y.toFixed(1));
    length -= step;
    previous = sample;
  }
  return "M" + points.reverse().join(" L") + " L0 0";
}
