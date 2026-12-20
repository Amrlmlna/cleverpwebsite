import { getAllArticles } from "@/lib/articles";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import { Caveat, Inter, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { Suspense } from "react";
import { Journey, Plans, Demo, Menu } from "@/components/home/Examples";
import Features from "@/components/home/Features";
import Flight, { Plane } from "@/components/home/Flight";
import PlayTicket from "@/components/home/PlayTicket";
import s from "@/components/home/home.module.css";

const listing = siteConfig.links.playStore;
export const revalidate = 3600;

const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: "800", variable: "--display" });
const inter = Inter({ subsets: ["latin"], variable: "--body" });
const note = Caveat({ subsets: ["latin"], variable: "--hand" });

const faq = [
  [
    "Bisa mulai dari CV lama?",
    "Bisa. Pilih Impor CV, unggah foto atau PDF yang teksnya bisa disalin, lalu cek datanya sebelum disimpan ke Career Bank.",
  ],
  [
    "Harus punya screenshot loker?",
    "Tidak. Kamu juga bisa memasukkan posisi yang kamu incar atau menempel deskripsi lowongan.",
  ],
  [
    "Bisa mengubah saran AI?",
    "Bisa. Di Tinjau Data, edit kalimat yang perlu diperbaiki atau tambahkan pengalaman dari Career Bank.",
  ],
  [
    "Di mana PDF saya tersimpan?",
    "Buka CV Saya dan pilih folder lamaran. File yang belum terhubung ke lamaran ada di PDF tanpa folder.",
  ],
  [
    "Bisa coba gratis dulu?",
    "Bisa. Jumlah ekspor PDF gratis terbatas dan iklan dapat muncul saat ekspor. Lihat pilihan akses Pro di aplikasi.",
  ],
];
const featured = [
  "cara-buat-cv-fresh-graduate-lolos-ats",
  "cara-menyesuaikan-cv-dengan-deskripsi-lowongan",
  "tips-apply-banyak-loker-tanpa-burnout",
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteConfig.url + "/#publisher",
      name: "Clever Labs",
      url: siteConfig.url,
      logo: siteConfig.url + "/icon/dark.png",
      sameAs: [listing],
    },
    {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
      inLanguage: "id",
      publisher: { "@id": siteConfig.url + "/#publisher" },
    },
    {
      "@type": "MobileApplication",
      name: siteConfig.name,
      description: siteConfig.description,
      operatingSystem: "Android",
      applicationCategory: "BusinessApplication",
      downloadUrl: listing,
      url: siteConfig.url,
      publisher: { "@id": siteConfig.url + "/#publisher" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};

function Brand() {
  return (
    <a className={s.brand} href="#atas">
      <Image src="/home/snap.png" width={44} height={44} alt="" />
      CleverCV
    </a>
  );
}
function Download() {
  return (
    <a className={s.action} href={listing} data-cta="google-play">
      <span aria-hidden="true">▶</span> Unduh di Google Play
    </a>
  );
}
function QR({ closing = false }) {
  return (
    <a href={listing} className={s.qr}>
      <span>
        {closing ? "atau pindai untuk mengunduh di HP" : "Pindai untuk unduh di Google Play"}
      </span>
      <Image
        src="/home/google-play.png"
        unoptimized
        width={140}
        height={140}
        alt="Kode QR Google Play"
      />
    </a>
  );
}
function Hero() {
  return (
    <Journey>
      <header className={s.nav}>
        <nav aria-label="Bagian halaman">
          <a href="#cara">Cara kerja</a>
          <a href="#fitur">Fitur</a>
          <a href="#pro">Pro</a>
        </nav>
        <Brand />
        <nav aria-label="Situs">
          <Link href="/blog">Blog</Link>
          <Link href="/support">Bantuan</Link>
          <a className={s.action} href={listing}>
            Unduh aplikasi ↗
          </a>
        </nav>
        <Menu />
      </header>
      <h1 id="judul">
        Beda loker,
        <br />
        beda CV.
      </h1>
      <QR />
      <div className={s.intro}>
        <p>
          Cukup screenshot loker. CleverCV bantu susun CV dari pengalaman di Career Bank. Kamu
          tinggal cek dan edit.
        </p>
        <Download />
        <Demo />
      </div>
    </Journey>
  );
}

async function Guides() {
  const posts = await getAllArticles().catch(() => []);
  const valid = posts.filter((post) => post.title && post.slug);
  const selected = featured.map((slug) => valid.find((post) => post.slug === slug));
  const others = valid.filter((post) => !featured.includes(post.slug));
  const icons = ["folder", "search", "send"];
  if (!valid.length)
    return (
      <p>
        Temukan panduan menulis CV, memilih pengalaman yang relevan, dan memantau lamaran di{" "}
        <Link href="/blog">
          <u>blog CleverCV</u>
        </Link>
        .
      </p>
    );
  return (
    <div>
      {selected.map((match, index) => {
        const post = match ?? others.shift();
        if (!post) return null;
        return (
          <Link className={s.guide} key={post.slug} href={"/blog/" + post.slug}>
            <Image src={"/home/" + icons[index] + ".png"} width={79} height={76} alt="" />
            <span>
              <small>
                {post.category} · {post.readTime.replace(/ baca$/, "")}
              </small>
              {post.title}
            </span>
            <span aria-hidden="true">↗</span>
          </Link>
        );
      })}
    </div>
  );
}

export default function Home() {
  return (
    <div
      lang="id"
      id="atas"
      className={[s.site, inter.variable, display.variable, note.variable].join(" ")}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main>
        <Flight />
        <Hero />
        <Features />
        <Suspense
          fallback={
            <div className={s.pending}>
              <a href={listing}>Baca ulasan di Google Play ↗</a>
            </div>
          }
        >
          <PlayTicket />
        </Suspense>
        <Plans />
        <section className={s.split} id="faq">
          <div>
            <h2>
              Ada <br />
              pertanyaan?
            </h2>
            <Link className={s.soft} href="/support">
              Pusat bantuan ↗
            </Link>
            <Image className={s.stamp} src="/home/verified.png" width={140} height={140} alt="" />
          </div>
          <div>
            {faq.map(([q, a], i) => (
              <details key={q} name="faq" open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className={[s.split, s.articles].join(" ")}>
          <div>
            <Image
              className={s.clip}
              src="/home/sticker-clip.png"
              width={110}
              height={110}
              alt=""
            />
            <h2>
              Bekal <br />
              cari kerja.
            </h2>
            <Link className={s.soft} href="/blog">
              Semua artikel ↗
            </Link>
          </div>
          <Suspense fallback={<Link href="/blog">Baca panduan karier</Link>}>
            <Guides />
          </Suspense>
        </section>
        <section className={s.closing}>
          <h2>Siap kirim lamaran?</h2>
          <Download />
          <QR closing />
          <Image className={s.mascot} width={508} height={265} src="/home/mascot.png" alt="" />
          <Plane dock />
        </section>
      </main>
      <footer className={s.foot}>
        <Brand />
        <nav>
          <Link href="/blog">Blog</Link>
          <Link href="/support">Bantuan</Link>
          <Link href="/terms">Syarat &amp; Ketentuan</Link>
        </nav>
        <small>© Clever Labs {new Date().getFullYear()}</small>
      </footer>
    </div>
  );
}
