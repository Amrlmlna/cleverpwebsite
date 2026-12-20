"use client";

import { BriefcaseBusiness, Check, CirclePlay, Menu as MenuIcon } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import SentenceEditor from "./SentenceEditor";
import Handheld from "./Handheld";
import { Plane } from "./Flight";
import s from "./home.module.css";

const play = siteConfig.links.playStore;
export function Menu() {
  const menu = useRef<HTMLDetailsElement>(null);
  return (
    <div className={s.mobile}>
      <a className={s.action} href={play}>
        Unduh ↗
      </a>
      <details
        ref={menu}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            if (menu.current) menu.current.open = false;
            menu.current?.querySelector("summary")?.focus();
          }
        }}
      >
        <summary aria-label="Menu utama">
          <MenuIcon aria-hidden />
        </summary>
        <nav
          aria-label="Navigasi seluler"
          onClick={() => {
            if (menu.current) menu.current.open = false;
          }}
        >
          <a href="#cara">Cara kerja</a>
          <a href="#fitur">Fitur</a>
          <a href="#pro">Pro</a>
          <Link href="/blog">Blog</Link>
          <Link href="/support">Bantuan</Link>
        </nav>
      </details>
    </div>
  );
}
export function Demo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(false);
  return (
    <>
      <button
        className={s.demo}
        onClick={() => {
          setActive(true);
          dialog.current?.showModal();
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
    <div className={s.switcher} data-choice={selected} role="group" aria-label={label}>
      {values.map((value, i) => (
        <button key={value} aria-pressed={selected === i} onClick={() => onChange(i)}>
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
          <div key={role}>
            <small>Lowongan dari screenshot</small>
            <strong>{name}</strong>
            {task}
          </div>
          <b aria-hidden="true">✓</b>
        </div>
        <div className={s.left}>
          <h2>
            Satu pengalaman,
            <br />
            dua versi CV.
          </h2>
          <p>
            <span>
              Pilih posisi yang ingin dilamar Dina. Lihat bagaimana CleverCV menyesuaikan isi CV
              dari catatan yang sama.
            </span>
            <span>Pilih posisi. Lihat bagian pengalaman Dina yang masuk ke CV.</span>
          </p>
          <Switch
            label="Posisi Dina"
            values={jobs.map((j) => j[0])}
            selected={role}
            onChange={select}
          />
          <aside className={s.note}>
            <Image src="/home/clip.png" width={54} height={103} alt="" />
            <small>Dari Career Bank</small>Setiap hari aku{" "}
            <mark data-selected={role === 0}>mencatat 40 pesanan di Excel</mark> dan{" "}
            <mark data-selected={role === 1}>menjawab pertanyaan pelanggan lewat WhatsApp</mark>.
          </aside>
        </div>
        <div className={s.folder}>
          <article data-role={role} className={s.sheet} aria-live="polite">
            <Image src="/home/sticker-clip.png" width={88} height={88} alt="" />
            <h3>Dina Putri</h3>
            <p key={name}>{name}</p>
            <hr />
            <small>Pengalaman kerja</small>
            <strong>Staf Toko</strong>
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
      <Image
        key={choice}
        src={choice ? "/home/pro-folder.png" : "/home/single-column.png"}
        width={490}
        height={465}
        alt=""
      />
      <div>
        <Switch
          label="Pilihan akses"
          values={["Gratis", "CleverCV Pro"]}
          selected={choice}
          onChange={choose}
        />
        <div aria-live="polite">
          <h2 key={choice}>{plans[choice][0]}</h2>
          <ul key={"benefits-" + choice}>
            {plans[choice].slice(1).map((line) => (
              <li key={line}>
                <Check aria-hidden />
                {line}
              </li>
            ))}
          </ul>
          <a className={s.action} href={play}>
            {choice ? "Lihat paket di aplikasi ↗" : "Mulai gratis ↗"}
          </a>
        </div>
      </div>
    </section>
  );
}
