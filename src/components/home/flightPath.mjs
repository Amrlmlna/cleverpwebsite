const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

// Each stop is expressed in page coordinates. Keep the plane in the outer
// margin past the phone, with larger arcs in the gaps between sections.
export function flightStops(start, end, sections, width, height) {
  const small = width <= 760;
  const size = Math.min(small ? 28 : 54, width * (small ? 0.066 : 0.047));
  const rail = width - size * 0.56;
  const distance = end.y - start.y;
  const takeoff = Math.min(distance * 0.09, height * 0.31);
  const stops = [
    { ...start, angle: 0 },
    { x: rail, y: start.y + takeoff, size, angle: 63 },
  ];
  for (const boundary of sections) {
    const gap = small ? 35 : 54;
    if (boundary - gap <= stops.at(-1).y || boundary + gap >= end.y - 150) continue;
    stops.push(
      { x: rail, y: boundary - gap, size: size * 0.85, angle: 100 },
      { x: width - size * 1.55, y: boundary, size: size * 1.22, angle: 138 },
      { x: rail, y: boundary + gap, size, angle: 75 },
    );
  }
  stops.push({ x: rail, y: end.y - 105, size, angle: 95 }, { ...end, angle: 0 });
  return stops;
}

export function atDistance(stops, y) {
  if (y <= stops[0].y) return stops[0];
  const index = stops.findIndex((stop) => stop.y > y);
  if (index < 0) return stops.at(-1);
  const a = stops[index - 1],
    b = stops[index];
  const t = (y - a.y) / (b.y - a.y);
  const eased = smooth(t);
  const takingOff = index === 1;
  const landing = index === stops.length - 1;
  return {
    x: mix(a.x, b.x, takingOff ? 1 - (1 - t) ** 3 : eased),
    y,
    size: mix(a.size, b.size, takingOff ? 1 - (1 - t) ** 3 : landing ? t * t : eased),
    angle: mix(a.angle, b.angle, eased) + (landing ? 56 : 9) * Math.sin(Math.PI * t),
  };
}
