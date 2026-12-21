"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { atDistance, flightStops, flightTrail } from "./flightPath.mjs";
import s from "./Flight.module.css";

function PlaneArt() {
  return (
    <picture>
      <source media="(max-width:760px)" width={140} height={132} srcSet="/home/mobile-plane.webp" />
      <Image src="/home/plane.webp" width={354} height={220} alt="" loading="eager" unoptimized />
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
  return {
    x: x + el.offsetWidth / 2,
    y: y + el.offsetHeight / 2,
    size: el.offsetWidth,
    top: y,
    bottom: y + el.offsetHeight,
    height: el.offsetHeight,
  };
}

export default function Flight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const plane = ref.current!;
    const trail = plane.querySelector("path")!;
    const attitude = plane.querySelector("div")!;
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
    let flightScroll = 0,
      lastScroll = 0,
      deviceHeight = 0,
      endScroll = 1,
      origin = 0;
    let aimX = 0,
      aimY = 0,
      tiltX = 0,
      tiltY = 0,
      lastTime = 0,
      tailLength = 0;
    let flightDirty = true;

    function draw(now = performance.now()) {
      frame = 0;
      if (reduce.matches) return;
      if (needsLayout) {
        const start = box(launch, main);
        const end = box(landing, main);
        const sections = Array.from(main.querySelectorAll<HTMLElement>(":scope > section"))
          .map((el) => {
            const { top, height } = box(el, main);
            const header = el.id === "fitur" ? (el.firstElementChild as HTMLElement) : null;
            return {
              top,
              height,
              id: el.id,
              headingBottom: header ? box(header, main).bottom : undefined,
              cards: header
                ? Array.from(el.querySelectorAll<HTMLElement>("article"), (card) => box(card, main))
                : [],
            };
          })
          .filter(({ top }) => top > start.y && top < end.top);
        const rect = main.getBoundingClientRect();
        origin = rect.top + scrollY;
        endScroll = Math.max(
          1,
          Math.min(end.y - innerHeight * 0.66, root.offsetHeight - innerHeight),
        );
        route = flightStops(start, end, sections, main.offsetWidth);
        tailLength = Math.min(226, main.offsetWidth * (main.offsetWidth <= 760 ? 0.24 : 0.18));
        if (innerWidth <= 760) aimX = aimY = tiltX = tiltY = 0;
        deviceHeight = stage.offsetHeight;
        flightDirty = true;
        needsLayout = false;
      }
      const scroll = Math.max(0, scrollY - origin);
      const elapsed = now - lastTime;
      const dt = elapsed > 80 ? 16 : Math.min(40, Math.max(1, elapsed));
      lastTime = now;
      const target = Math.min(scroll, endScroll);
      if (flightDirty || flightScroll !== target) {
        // Ease wheel steps along the curve. Snap on reflow and long jumps
        // so following an anchor never makes the plane chase the viewport.
        const distance = target - flightScroll;
        flightScroll =
          flightDirty ||
          Math.abs(scroll - lastScroll) > innerHeight * 0.45 ||
          Math.abs(distance) < 0.35
            ? target
            : target - Math.sign(distance) * Math.min(120, Math.abs(distance) * Math.exp(-dt / 48));
        const progress = flightScroll / endScroll;
        const position = atDistance(
          route,
          route[0].at + (route.at(-1)!.at - route[0].at) * progress,
        );
        plane.style.transform = "translate3d(" + position.x + "px," + position.y + "px,0)";
        attitude.style.transform =
          "rotate(" + position.angle + "deg) scale(" + position.size / 160 + ")";
        const fade =
          tailLength > 0
            ? Math.min(
                1,
                (position.at - route[0].at) / tailLength,
                (route.at(-1)!.at - position.at) / tailLength,
              )
            : 0;
        trail.setAttribute("d", flightTrail(route, position, tailLength));
        trail.style.opacity = String(Math.max(0, fade) * 0.55);
        const phase = progress === 1 ? "landed" : progress > 0 ? "flying" : "launch";
        if (root.dataset.flying !== phase) root.dataset.flying = phase;
        flightDirty = false;
        if (flightScroll !== target) schedule();
      }
      const blend = 1 - Math.exp(-dt / 80);
      tiltX += (aimX - tiltX) * blend;
      tiltY += (aimY - tiltY) * blend;
      if (!painted || (lastScroll !== scroll && Math.min(scroll, lastScroll) <= deviceHeight)) {
        const hero = Math.min(1, scroll / Math.max(1, deviceHeight));
        stage.style.setProperty(
          "--phone-y",
          `${hero * deviceHeight * (innerWidth <= 760 ? 0.032 : 0.075)}px`,
        );
        stage.toggleAttribute("data-away", scroll >= deviceHeight);
        stage.style.setProperty("--cloud-y", `${hero * deviceHeight * 0.035}px`);
        stage.style.setProperty("--tilt", `${hero * 4 + tiltX}deg`);
        stage.style.setProperty("--lean", `${tiltY}px`);
      }
      painted = true;
      lastScroll = scroll;
      if (
        scroll < deviceHeight &&
        (Math.abs(aimX - tiltX) > 0.01 || Math.abs(aimY - tiltY) > 0.05)
      ) {
        painted = false;
        schedule();
      }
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
    function center() {
      aimX = aimY = 0;
      painted = false;
      schedule();
    }
    function reset() {
      delete root.dataset.flying;
      stage.removeAttribute("data-away");
      for (const key of ["--phone-y", "--cloud-y", "--tilt", "--lean"])
        stage.style.removeProperty(key);
      aimX = aimY = tiltX = tiltY = 0;
      measure();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(main);
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", tilt, { passive: true });
    document.addEventListener("pointerleave", center);
    window.addEventListener("blur", center);
    reduce.addEventListener("change", reset);
    draw();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", tilt);
      document.removeEventListener("pointerleave", center);
      window.removeEventListener("blur", center);
      reduce.removeEventListener("change", reset);
      cancelAnimationFrame(frame);
      delete root.dataset.flying;
    };
  }, []);
  return (
    <div className={s.flight} ref={ref} aria-hidden="true">
      <svg className={s.trail} width="1" height="1" fill="none">
        <path />
      </svg>
      <div className={s.attitude}>
        <span className={s.glider}>
          <PlaneArt />
        </span>
      </div>
    </div>
  );
}
