"use client";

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

  useEffect(() => {
    if (interacted.current || step === screens.length - 1) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    function schedule() {
      clearTimeout(timer);
      if (document.hidden || media.matches || interacted.current) return;
      timer = window.setTimeout(
        () => {
          if (!interacted.current) setStep(step + 1);
        },
        step === 0 ? 2750 : 3100,
      );
    }
    schedule();
    media.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearTimeout(timer);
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
          onFocus={() => {
            interacted.current = true;
          }}
          className={s.screen}
          aria-label={`Simulasi CleverCV. ${screens[step]}. ${detail} Tampilkan ${screens[(step + 1) % screens.length]}`}
          onClick={() => {
            interacted.current = true;
            setStep((n) => (n + 1) % screens.length);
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
                    <span key={label} data-lit={i < step} />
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
