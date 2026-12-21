"use client";

import { track } from "@/lib/analytics/browser";
import { BriefcaseBusiness, Check, CirclePlay } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

import Image from "next/image";
import { useRef, useState } from "react";
import SentenceEditor from "./SentenceEditor";
import Words from "./Words";
import Portfolio from "./Portfolio";
import Handheld from "./Handheld";
import { Plane } from "./Flight";
import s from "./home.module.css";

const play = siteConfig.links.playStore;
export function Demo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(false);
  return (
    <>
      <button
        data-reveal="hero"
        className={s.demo}
        onClick={() => {
          setActive(true);
          dialog.current?.showModal();
          track({ event: "demo_opened", placement: "hero" });
        }}
      >
        <Image src="/home/demo.png" width={68} height={68} alt="" />
        <CirclePlay aria-hidden /> Tonton demo
      </button>
      <dialog
        className={s.dialog}
        aria-label="Demo CleverCV"
        ref={dialog}
        onClose={() => setActive(false)}
      >
        <button onClick={() => dialog.current?.close()}>Tutup ×</button>
        {active && (
          <iframe
            title="Demo CleverCV"
            src="https://www.youtube-nocookie.com/embed/RzeYjZ_eVbs"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
        <a href="https://www.youtube.com/watch?v=RzeYjZ_eVbs">Buka di YouTube ↗</a>
      </dialog>
    </>
  );
}
function Switch({
  label,
  values,
  selected,
  onChange,
}: {
  label: string;
  values: string[];
  selected: number;
  onChange: (index: number) => void;
}) {
  return (
    <div
      data-reveal="control"
      className={s.switcher}
      data-choice={selected}
      role="group"
      aria-label={label}
    >
      {values.map((value, i) => (
        <button
          key={value}
          aria-pressed={selected === i}
          onClick={() => onChange(i)}
          onKeyDown={(e) => {
            const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!dir) return;
            e.preventDefault();
            const next = (i + dir + values.length) % values.length;
            e.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
            onChange(next);
          }}
        >
          {value}
        </button>
      ))}
    </div>
  );
}
const jobs = [
  [
    "Admin Penjualan",
    "Merekap pesanan di Excel",
    "Mencatat 40 pesanan per hari di Excel dan memeriksa kelengkapan data pesanan.",
  ],
  [
    "Customer Service",
    "Menjawab pertanyaan pelanggan",
    "Menjawab pertanyaan pelanggan tentang produk dan status pesanan melalui WhatsApp.",
  ],
];
export function Journey({ children }: { children: React.ReactNode }) {
  const [role, select] = useState(0);
  const [sentences, setSentences] = useState(() => jobs.map((job) => job[2]));
  const [name, task, original] = jobs[role];
  const sentence = sentences[role];
  return (
    <>
      <section className={s.hero} aria-labelledby="judul">
        {children}
        <Handheld role={name} task={task} sentence={sentence} />
        <Plane />
      </section>
      <section className={s.example} id="cara">
        <div className={s.job}>
          <BriefcaseBusiness aria-hidden />
          <div data-reveal="swap" key={role}>
            <small>Lowongan dari screenshot</small>
            <strong>{name}</strong>
            {task}
          </div>
          <b aria-hidden="true">✓</b>
        </div>
        <div className={s.left}>
          <h2 data-reveal="title">
            <Words>Satu pengalaman,</Words> <br />
            <Words start={2}>dua versi CV.</Words>
          </h2>
          <p data-reveal="copy">
            <span>
              <Words>
                Pilih posisi yang ingin dilamar Dina. Lihat bagaimana CleverCV menyesuaikan isi CV
                dari catatan yang sama.
              </Words>
            </span>
            <span>
              <Words>Pilih posisi. Lihat bagian pengalaman Dina yang masuk ke CV.</Words>
            </span>
          </p>
          <Switch
            label="Posisi Dina"
            values={jobs.map((j) => j[0])}
            selected={role}
            onChange={(i) => {
              if (i === role) return;
              select(i);
              track({
                event: "career_demo_interacted",
                placement: "role",
                action: i ? "customer_service" : "sales_admin",
              });
            }}
          />
          <aside data-reveal="note" className={s.note}>
            <Image src="/home/clip.png" width={54} height={103} alt="" />
            <small>Dari Career Bank</small>Setiap hari aku{" "}
            <mark data-selected={role === 0}>mencatat 40 pesanan di Excel</mark> dan{" "}
            <mark data-selected={role === 1}>menjawab pertanyaan pelanggan lewat WhatsApp</mark>.
          </aside>
        </div>
        <div data-reveal="folder" className={s.folder}>
          <article data-reveal="sheet" data-role={role} className={s.sheet} aria-live="polite">
            <Image src="/home/sticker-clip.png" width={88} height={88} alt="" />
            <h3 data-reveal="title">
              <Words>Dina Putri</Words>
            </h3>
            <p data-reveal="swap" key={name}>
              {name}
            </p>
            <hr />
            <small data-reveal="">Pengalaman kerja</small>
            <strong data-reveal="">Staf Toko</strong>
            <SentenceEditor
              key={role}
              original={original}
              value={sentence}
              onSave={(text) =>
                setSentences((current) =>
                  current.map((saved, index) => (index === role ? text : saved)),
                )
              }
            />
          </article>
          <Image src="/home/sticker-pencil.png" width={104} height={104} alt="" />
        </div>
      </section>
    </>
  );
}
const plans = [
  [
    "Mulai dari satu CV.",
    "Impor CV lama ke Career Bank",
    "Sesuaikan CV dengan lowongan",
    "Ekspor PDF sesuai kuota gratis",
  ],
  [
    "Lebih leluasa melamar kerja.",
    "Buka semua template profesional",
    "Unduh PDF tanpa batas selama aktif",
    "Buat CV tanpa iklan",
  ],
];
export function Plans() {
  const [choice, choose] = useState(1);
  return (
    <section id="pro" className={s.plans}>
      <Portfolio pro={choice === 1} />
      <div>
        <Switch
          label="Pilihan akses"
          values={["Gratis", "CleverCV Pro"]}
          selected={choice}
          onChange={(i) => {
            if (i === choice) return;
            choose(i);
            track({ event: "plan_compared", placement: i ? "pro" : "free" });
          }}
        />
        <div aria-live="polite">
          <h2 data-reveal="title" key={choice}>
            <Words>{plans[choice][0]}</Words>
          </h2>
          <ul key={"benefits-" + choice}>
            {plans[choice].slice(1).map((line) => (
              <li data-reveal="benefit" key={line}>
                <Check aria-hidden />
                {line}
              </li>
            ))}
          </ul>
          <a
            data-reveal="control"
            className={s.action}
            data-download={choice ? "pro" : "free"}
            href={play}
          >
            {choice ? "Lihat paket di aplikasi ↗" : "Mulai gratis ↗"}
          </a>
        </div>
      </div>
    </section>
  );
}
