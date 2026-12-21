import Link from "next/link";
import Image from "next/image";
import PublicPage from "@/components/PublicPage";
import s from "@/components/public.module.css";

export default function NotFound() {
  return (
    <PublicPage>
      <section className={s.missing}>
        <Image src="/home/mobile-plane.png" width={140} height={132} alt="" />
        <p>404</p>
        <h1>Halaman tidak ditemukan.</h1>
        <div className={s.links}>
          <Link className={s.button} href="/">
            Kembali ke beranda
          </Link>
          <Link className={s.textLink} href="/blog">
            Cari artikel
          </Link>
        </div>
      </section>
    </PublicPage>
  );
}
