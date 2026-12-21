import StructuredData from "@/components/StructuredData";
import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowUpRight } from "lucide-react";
import { TERMS_CONTACT_EMAIL } from "@/lib/legal/terms-data";
import { siteConfig } from "@/lib/site-config";
import { getAllArticles } from "@/lib/articles";
import { faq } from "@/lib/help";
import s from "@/components/public.module.css";

const topics = [
  ...faq,
  [
    "Bagaimana cara menghapus akun?",
    "Buka menu profil di aplikasi atau kirim permintaan penghapusan akun ke tim Clever Labs melalui email di halaman ini.",
    "/privacy#section-9",
    "Baca kebijakan privasi",
    "delete_account",
  ],
];
export default async function SupportPage() {
  const articles = await getAllArticles().catch(() => []);
  const live = new Set(articles.map((a) => "/blog/" + a.slug));
  return (
    <div className={s.wrap}>
      <StructuredData page="support" questions={topics} />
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
          {topics.map(([q, a, href, label, topic]) => (
            <details data-topic={topic} key={q} name="pertanyaan">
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
            data-contact=""
            href={"mailto:" + TERMS_CONTACT_EMAIL + "?subject=Bantuan%20CleverCV"}
          >
            {TERMS_CONTACT_EMAIL}
            <ArrowUpRight size={18} aria-hidden />
          </a>
          <hr />
          <a className={s.button} data-download="support" href={siteConfig.links.playStore}>
            CleverCV di Google Play ↗
          </a>
        </aside>
      </div>
    </div>
  );
}
