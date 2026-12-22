import StructuredData from "@/components/StructuredData";
import { pages, pageMetadata } from "@/lib/seo";
import Navbar, { Footer } from "@/components/Navbar";
import { siteFonts } from "@/lib/site-fonts";
import { faq } from "@/lib/help";
import { homeGuides } from "@/lib/guide-selection";
import { getAllArticles } from "@/lib/articles";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import { Caveat } from "next/font/google";
import Image from "next/image";
import { Suspense } from "react";
import { Journey, Plans, Demo } from "@/components/home/Examples";
import Features from "@/components/home/Features";
import reveals from "@/components/home/Reveals.module.css";
import Words from "@/components/home/Words";
import Entrances from "@/components/home/Entrances";
import Flight, { Plane } from "@/components/home/Flight";
import PlayTicket from "@/components/home/PlayTicket";
import s from "@/components/home/home.module.css";

const listing = siteConfig.links.playStore;
export const revalidate = 3600;

const note = Caveat({ subsets: ["latin"], variable: "--hand" });

export const metadata = pageMetadata(pages.home);

function Download({ hero = false }: { hero?: boolean }) {
  return (
    <a
      data-reveal={hero ? "hero" : "control"}
      className={s.action}
      href={listing}
      data-cta="google-play"
      data-download={hero ? "hero" : "closing"}
    >
      <span aria-hidden="true">▶</span> Unduh di Google Play
    </a>
  );
}
function QR({ closing = false }) {
  return (
    <a
      data-reveal={closing ? "control" : "hero"}
      href={listing}
      className={s.qr}
      data-qr=""
      data-download={closing ? "closing_qr" : "hero_qr"}
    >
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
      <h1 id="judul">
        <span data-reveal="hero">
          <Words>Beda loker,</Words>
        </span>{" "}
        <span data-reveal="hero">
          <Words start={2}>beda CV.</Words>
        </span>
      </h1>
      <QR />
      <div className={s.intro}>
        <p data-reveal="hero">
          <Words>
            Cukup screenshot loker. CleverCV bantu susun CV dari pengalaman di Career Bank. Kamu
            tinggal cek dan edit.
          </Words>
        </p>
        <Download hero />
        <Demo />
      </div>
    </Journey>
  );
}

async function Guides() {
  const posts = await getAllArticles().catch(() => []);
  const selected = homeGuides(posts);
  const icons = ["folder", "search", "send"];
  if (!selected.length)
    return (
      <p data-reveal="">
        Temukan panduan menulis CV, memilih pengalaman yang relevan, dan memantau lamaran di{" "}
        <Link href="/blog">
          <u>blog CleverCV</u>
        </Link>
        .
      </p>
    );
  return (
    <div>
      {selected.map((post, index) => {
        return (
          <Link data-reveal="guide" className={s.guide} key={post.slug} href={"/blog/" + post.slug}>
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
      className={[s.site, reveals.motion, siteFonts, note.variable].join(" ")}
    >
      <StructuredData page="home" questions={faq} />
      <Navbar home />
      <main>
        <Entrances />
        <Flight />
        <Hero />
        <Features />
        <Suspense
          fallback={
            <div className={s.pending}>
              <a data-reveal="control" href={listing}>
                Baca ulasan di Google Play ↗
              </a>
            </div>
          }
        >
          <PlayTicket />
        </Suspense>
        <Plans />
        <section className={s.split} id="faq">
          <div>
            <h2 data-reveal="title">
              <Words>Ada</Words> <br />
              <Words start={1}>pertanyaan?</Words>
            </h2>
            <Link data-reveal="control" className={s.soft} href="/support">
              Pusat bantuan ↗
            </Link>
            <Image
              data-reveal="stamp"
              className={s.stamp}
              src="/home/verified.png"
              width={140}
              height={140}
              alt=""
            />
          </div>
          <div>
            {faq.map(([q, a, , , topic], i) => (
              <details data-topic={topic} data-reveal="faq" key={q} name="faq" open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="guides" className={[s.split, s.articles].join(" ")}>
          <div>
            <Image
              data-reveal="stamp"
              className={s.clip}
              src="/home/sticker-clip.png"
              width={110}
              height={110}
              alt=""
            />
            <h2 data-reveal="title">
              <Words>Bekal</Words> <br />
              <Words start={1}>cari kerja.</Words>
            </h2>
            <Link data-reveal="control" className={s.soft} href="/blog">
              Semua artikel ↗
            </Link>
          </div>
          <Suspense fallback={<Link href="/blog">Baca panduan karier</Link>}>
            <Guides />
          </Suspense>
        </section>
        <section className={s.closing} data-reveal="sky">
          <h2 data-reveal="title">
            <Words>Siap kirim lamaran?</Words>
          </h2>
          <Download />
          <QR closing />
          <Image
            data-reveal="mascot"
            className={s.mascot}
            width={508}
            height={265}
            src="/home/mascot.png"
            alt=""
          />
          <Plane dock />
        </section>
      </main>
      <Footer home />
    </div>
  );
}
