"use client";

import { track } from "@/lib/analytics/browser";
import Image from "next/image";
import { BriefcaseBusiness, Check, ChevronRight, FileText, ScanLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SnapMark from "./SnapMark";
import s from "./Handheld.module.css";

const screens = ["CleverCV", "Lowongan", "Career Bank", "Draf CV"];

type Props = { role: string; task: string; sentence: string };

export default function Handheld({ role, task, sentence }: Props) {
  const [step, setStep] = useState(0);
  const interacted = useRef(false);
  const screen = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number; pointer: number } | null>(null);
  const swiped = useRef(false);
  const [direction, setDirection] = useState(1);
  function advance(delta: number) {
    interacted.current = true;
    setDirection(delta);
    track({
      event: "career_demo_interacted",
      placement: "phone",
      action: delta > 0 ? "next" : "previous",
    });
    setStep((current) => (current + delta + screens.length) % screens.length);
  }

  useEffect(() => {
    if (interacted.current || step === screens.length - 1) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const element = screen.current!;
    let visible = true,
      hovered = false;
    let timer: number | undefined;
    function schedule() {
      clearTimeout(timer);
      if (!visible || hovered || document.hidden || media.matches || interacted.current) return;
      timer = window.setTimeout(
        () => {
          if (!interacted.current) setStep(step + 1);
        },
        step === 0 ? 2750 : 3100,
      );
    }
    function hover(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      hovered = e.type === "pointerenter";
      schedule();
    }
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              visible = entry.intersectionRatio >= 0.4;
              schedule();
            },
            { threshold: 0.4 },
          )
        : null;
    observer?.observe(element);
    element.addEventListener("pointerenter", hover);
    element.addEventListener("pointerleave", hover);
    schedule();
    media.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearTimeout(timer);
      observer?.disconnect();
      element.removeEventListener("pointerenter", hover);
      element.removeEventListener("pointerleave", hover);
      media.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [step]);
  const detail = [
    "",
    role + ". " + task,
    "Staf Toko. Excel dan layanan pelanggan via WhatsApp",
    role + ". " + sentence,
  ][step];

  return (
    <div className={s.stage} data-handheld="">
      <div className={s.window} aria-hidden="true">
        <div className={s.clouds} />
      </div>
      <div className={s.holder}>
        <Image
          className={s.photo}
          src="/home/handheld.png"
          width={1024}
          height={1536}
          sizes="(max-width: 760px) min(82vw, 424px), (max-width:1440px) 46vw, 652px"
          loading="eager"
          fetchPriority="high"
          alt=""
          draggable={false}
        />
        <button
          type="button"
          ref={screen}
          data-direction={direction}
          data-step={step}
          onFocus={() => {
            interacted.current = true;
          }}
          className={s.screen}
          aria-label={`Simulasi CleverCV. ${screens[step]}. ${detail} Tampilkan ${screens[(step + 1) % screens.length]}`}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            advance(e.key === "ArrowLeft" ? -1 : 1);
          }}
          onPointerDown={(e) => {
            swiped.current = false;
            start.current =
              e.isPrimary && e.pointerType !== "mouse"
                ? { x: e.clientX, y: e.clientY, pointer: e.pointerId }
                : null;
          }}
          onPointerCancel={() => {
            start.current = null;
          }}
          onPointerUp={(e) => {
            const origin = start.current;
            start.current = null;
            if (!origin || origin.pointer !== e.pointerId) return;
            const dx = e.clientX - origin.x,
              dy = e.clientY - origin.y;
            // A cancelled or vertical swipe can be followed by a compatibility click.
            swiped.current = Math.hypot(dx, dy) > 12;
            if (Math.abs(dx) < Math.max(28, Math.abs(dy) * 1.4)) return;
            advance(dx < 0 ? 1 : -1);
          }}
          onClick={(e) => {
            if (!swiped.current || e.detail === 0) advance(1);
            swiped.current = false;
          }}
        >
          <span className={s.camera} />
          <span className={s.content} key={step + role} aria-hidden="true">
            {step === 0 ? (
              <span className={s.logo}>
                <SnapMark />
              </span>
            ) : (
              <>
                <span className={s.bar}>
                  <SnapMark /> CleverCV
                </span>
                <span className={s.progress}>
                  {screens.slice(1).map((label, i) => (
                    <span key={label} data-lit={i < step} data-current={i === step - 1} />
                  ))}
                </span>
                <span className={s.caption}>{screens[step]}</span>
                <span className={s.preview}>
                  {step === 1 && (
                    <>
                      <BriefcaseBusiness />
                      <strong>{role}</strong>
                      <span>{task}</span>
                      <span className={s.scan} />
                      <span className={s.tag}>
                        <ScanLine /> Loker terbaca
                      </span>
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <Check />
                      <strong>Staf Toko</strong>
                      <span>40 pesanan per hari di Excel</span>
                      <span>Layanan pelanggan via WhatsApp</span>
                    </>
                  )}
                  {step === 3 && (
                    <>
                      <FileText />
                      <strong>Dina Putri</strong>
                      <b>{role}</b>
                      <span>{sentence}</span>
                    </>
                  )}
                </span>
              </>
            )}
            <span className={s.next}>
              {step === 3 ? "Ulangi" : step ? "Lanjut" : "Coba di sini"} <ChevronRight />
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
