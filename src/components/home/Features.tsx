"use client";

import { track } from "@/lib/analytics/browser";
import { useState } from "react";
import Words from "./Words";
import Image from "next/image";
import { ArrowRight, ArrowLeftRight, Check, RotateCcw } from "lucide-react";
import s from "./home.module.css";
import styles from "./Features.module.css";

const examples = [
  {
    id: "import" as const,
    sticker: "folder",
    Preview: ImportPreview,
    initial: [
      "Punya CV lama?",
      "Ambil data dari CV lama tanpa perlu mengetik ulang.",
      "Impor contoh",
    ],
    result: [
      "Cek Career Bank",
      "Nama, pengalaman, dan keahlian Dina sudah terbaca.",
      "Ulangi contoh",
    ],
  },
  {
    id: "template" as const,
    sticker: "paperclip",
    Preview: Templates,
    initial: ["CV dua kolom", "Ganti tampilan PDF tanpa mengubah isi CV.", "Pilih satu kolom"],
    result: [
      "CV satu kolom",
      "Isi CV Dina tetap sama dalam tata letak satu kolom.",
      "Pilih dua kolom",
    ],
  },
  {
    id: "tracker" as const,
    sticker: "clock",
    Preview: Tracker,
    initial: [
      "Sudah kirim CV?",
      "Catat status lamaran dan tentukan kapan perlu follow-up.",
      "Ubah ke interview",
    ],
    result: [
      "Jadwal interview",
      "Pengingat berubah dari tindak lanjut menjadi persiapan wawancara.",
      "Kembali ke terkirim",
    ],
  },
];

type State = { active: boolean };

function ImportPreview({ active }: State) {
  return (
    <>
      <Image className={styles.scan} src="/home/import.png" width={450} height={371} alt="" />
      {active && (
        <div className={styles.bank}>
          <strong>Career Bank</strong>
          {["Dina Putri", "Staf Toko", "Excel dan WhatsApp"].map((item) => (
            <div key={item}>
              <Check aria-hidden size={16} />
              {item}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function Templates({ active }: State) {
  return (
    <>
      <Image
        className={styles.single}
        data-front={active}
        width={459}
        height={399}
        src="/home/single-column.png"
        alt=""
      />
      <Image
        className={styles.double}
        data-front={!active}
        width={508}
        height={390}
        src="/home/two-columns.png"
        alt=""
      />
    </>
  );
}

function Tracker({ active }: State) {
  return (
    <>
      <Image className={styles.tracker} src="/home/tracker.png" width={461} height={386} alt="" />
      <div className={styles.status} key={String(active)}>
        <span>{active ? "Interview" : "Terkirim"}</span>
        <b>Software Engineer · Telkomsel</b>
        {active ? "Besok, 09.00 · Wawancara" : "Jumat, 09.00 · Tindak lanjut"}
      </div>
    </>
  );
}

function Feature({ example }: { example: (typeof examples)[number] }) {
  const [active, setActive] = useState(false);
  const { Preview, sticker } = example;
  const [title, body, action] = active ? example.result : example.initial;
  const Icon = Preview === Templates ? ArrowLeftRight : active ? RotateCcw : ArrowRight;
  return (
    <article data-reveal="card" className={s.card}>
      <div aria-live="polite">
        <h3 key={title} data-reveal="title">
          <Words>{title}</Words>
        </h3>
        <p key={body} data-reveal="copy">
          <Words>{body}</Words>
        </p>
      </div>
      <button
        data-reveal="control"
        className={s.action}
        onClick={() => {
          setActive(!active);
          track({ event: "feature_demo_interacted", placement: example.id, active: !active });
        }}
      >
        {action}
        <Icon aria-hidden size={16} />
      </button>
      <div
        data-reveal="art"
        className={styles.preview}
        data-active={active}
        data-sticker={sticker}
        aria-hidden="true"
      >
        <Preview active={active} />
        <Image
          className={styles.sticker}
          width={100}
          height={100}
          alt=""
          src={"/home/sticker-" + sticker + ".png"}
        />
      </div>
    </article>
  );
}

export default function Features() {
  return (
    <section id="fitur" className={s.features}>
      <div>
        <h2 data-reveal="title">
          <Words>Dari CV lama sampai panggilan interview.</Words>
        </h2>
        <p data-reveal="copy">
          <Words>
            Impor data sekali. Pilih tampilan CV, lalu pantau setiap lamaran yang kamu kirim.
          </Words>
        </p>
      </div>
      <div>
        {examples.map((example) => (
          <Feature key={example.sticker} example={example} />
        ))}
      </div>
    </section>
  );
}
