import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowUpRight } from "lucide-react";
import { TERMS_CONTACT_EMAIL } from "@/lib/legal/terms-data";
import { siteConfig } from "@/lib/site-config";
import { getAllArticles } from "@/lib/articles";
import { faq } from "@/lib/help";
import s from "@/components/public.module.css";

const topics = [
  [...faq[0], "/blog/cara-impor-cv-lama-ke-career-bank", "Cara mengimpor CV"],
  [...faq[1], "/blog/cara-menyesuaikan-cv-dengan-deskripsi-lowongan", "Cara menyesuaikan CV"],
  [...faq[2], "/#cara", "Coba edit contoh CV"],
  [...faq[3], "/blog/cara-mencatat-dan-memantau-lamaran-kerja", "Cara memantau lamaran"],
  [...faq[4], "/#pro", "Bandingkan Gratis dan Pro"],
  [
    "Bagaimana cara menghapus akun?",
    "Buka menu profil di aplikasi atau kirim permintaan penghapusan akun ke tim Clever Labs melalui email di halaman ini.",
    "/privacy#section-9",
    "Baca kebijakan privasi",
  ],
];
export default async function SupportPage() {
  const articles = await getAllArticles().catch(() => []);
  const live = new Set(articles.map((a) => "/blog/" + a.slug));
  return (
    <div className={s.wrap}>
      <header className={s.head}>
        <div>
          <p className={s.kicker}>Pusat bantuan</p>
          <h1>
            Apa yang bisa
            <br />
            kami bantu?
          </h1>
        </div>
        <Image src="/home/sticker-folder.png" alt="" width={180} height={160} />
      </header>
      <div className={s.support}>
        <section>
          <h2>Pertanyaan umum</h2>
          {topics.map(([q, a, href, label]) => (
            <details key={q} name="pertanyaan">
              <summary>{q}</summary>
              <p>{a}</p>
              {(!href.startsWith("/blog/") || live.has(href)) && (
                <Link className={s.textLink} href={href}>
                  {label} →
                </Link>
              )}
            </details>
          ))}
        </section>
        <aside>
          <Mail aria-hidden size={30} />
          <h2>Hubungi tim Clever Labs</h2>
          <p>
            Ceritakan kendala yang kamu alami. Sertakan versi aplikasi dan jenis perangkatmu.
            Hindari mengirim kata sandi, kode OTP, atau isi CV.
          </p>
          <a
            className={s.textLink}
            href={"mailto:" + TERMS_CONTACT_EMAIL + "?subject=Bantuan%20CleverCV"}
          >
            {TERMS_CONTACT_EMAIL}
            <ArrowUpRight size={18} aria-hidden />
          </a>
          <hr />
          <a className={s.button} href={siteConfig.links.playStore}>
            CleverCV di Google Play ↗
          </a>
        </aside>
      </div>
    </div>
  );
}
