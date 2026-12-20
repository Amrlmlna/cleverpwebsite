"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { atDistance, flightStops } from "./flightPath.mjs";
import s from "./Flight.module.css";

function PlaneArt() {
  return (
    <picture>
      <source media="(max-width:760px)" width={140} height={132} srcSet="/home/mobile-plane.png" />
      <Image src="/home/plane.png" width={354} height={220} alt="" loading="eager" unoptimized />
    </picture>
  );
}

export function Plane({ dock = false }: { dock?: boolean }) {
  return (
    <span
      data-plane={dock ? "landing" : "launch"}
      aria-hidden="true"
      className={dock ? s.landing : s.launch}
    >
      <PlaneArt />
    </span>
  );
}

// offsetParent geometry excludes the reveal, tilt and idle transforms.
function box(el: HTMLElement, root: HTMLElement) {
  let x = 0,
    y = 0;
  for (let n: HTMLElement | null = el; n && n !== root; n = n.offsetParent as HTMLElement | null) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2, size: el.offsetWidth, top: y };
}

export default function Flight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const plane = ref.current!;
    const root = plane.closest<HTMLElement>("#atas")!;
    const main = root.querySelector("main")!;
    const launch = root.querySelector<HTMLElement>('[data-plane="launch"]')!;
    const landing = root.querySelector<HTMLElement>('[data-plane="landing"]')!;
    const stage = root.querySelector<HTMLElement>("[data-handheld]")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      needsLayout = true,
      painted = false;
    let route: ReturnType<typeof flightStops> = [];
    let lastScroll = 0,
      deviceHeight = 0,
      endScroll = 1,
      origin = 0;
    let aimX = 0,
      aimY = 0;

    function draw() {
      frame = 0;
      if (reduce.matches) return;
      if (needsLayout) {
        const start = box(launch, main);
        const end = box(landing, main);
        const sections = Array.from(main.querySelectorAll<HTMLElement>(":scope > section"))
          .map((el) => box(el, main).top)
          .filter((y) => y > start.y && y < end.top);
        const rect = main.getBoundingClientRect();
        origin = rect.top + scrollY;
        endScroll = Math.max(
          1,
          Math.min(end.y - innerHeight * 0.66, root.offsetHeight - innerHeight),
        );
        route = flightStops(start, end, sections, main.offsetWidth, innerHeight);
        deviceHeight = stage.offsetHeight;
        needsLayout = false;
      }
      const scroll = Math.max(0, scrollY - origin);
      const progress = Math.min(1, scroll / endScroll);
      const position = atDistance(route, route[0].y + (route.at(-1)!.y - route[0].y) * progress);
      plane.style.transform = `translate3d(${position.x}px,${position.y}px,0) rotate(${position.angle}deg) scale(${position.size / 160})`;
      if (!painted || (lastScroll !== scroll && Math.min(scroll, lastScroll) <= deviceHeight)) {
        const hero = Math.min(1, scroll / Math.max(1, deviceHeight));
        stage.style.setProperty("--phone-y", `${hero * deviceHeight * 0.095}px`);
        stage.style.setProperty("--cloud-y", `${hero * deviceHeight * 0.035}px`);
        stage.style.setProperty("--tilt", `${hero * 4 + aimX}deg`);
        stage.style.setProperty("--lean", `${aimY}px`);
      }
      painted = true;
      lastScroll = scroll;
      if (!root.dataset.flying) root.dataset.flying = "true";
    }
    function schedule() {
      if (!frame && !reduce.matches) frame = requestAnimationFrame(draw);
    }
    function measure() {
      needsLayout = true;
      painted = false;
      schedule();
    }
    function tilt(e: PointerEvent) {
      if (
        reduce.matches ||
        e.pointerType !== "mouse" ||
        lastScroll > deviceHeight ||
        innerWidth <= 760
      )
        return;
      aimX = (e.clientX / innerWidth - 0.5) * 3;
      aimY = (e.clientY / innerHeight - 0.5) * 12;
      painted = false;
      schedule();
    }
    function reset() {
      delete root.dataset.flying;
      for (const key of ["--phone-y", "--cloud-y", "--tilt", "--lean"])
        stage.style.removeProperty(key);
      aimX = aimY = 0;
      measure();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(main);
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", tilt, { passive: true });
    reduce.addEventListener("change", reset);
    draw();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", tilt);
      reduce.removeEventListener("change", reset);
      cancelAnimationFrame(frame);
      delete root.dataset.flying;
    };
  }, []);
  return (
    <div className={s.flight} ref={ref} aria-hidden="true">
      <span className={s.glider}>
        <PlaneArt />
      </span>
    </div>
  );
}
