import Link from "next/link";
import Image from "next/image";
import { Menu } from "./MobileMenu";
import s from "./home/home.module.css";
import { siteConfig } from "@/lib/site-config";

type Props = { home?: boolean };

function Brand({ home }: Props) {
  return (
    <Link href={home ? "#atas" : "/"} className={s.brand}>
      <Image src="/home/snap.png" width={44} height={44} alt="" />
      CleverCV
    </Link>
  );
}
export default function Navbar({ home = false }: Props) {
  const start = home ? "" : "/";
  return (
    <header className={s.nav} data-home={home || undefined}>
      <nav aria-label="Bagian beranda">
        <Link href={start + "#cara"}>Cara kerja</Link>
        <Link href={start + "#fitur"}>Fitur</Link>
        <Link href={start + "#pro"}>Pro</Link>
      </nav>
      <Brand home={home} />
      <nav aria-label="Situs">
        <Link href="/blog">Blog</Link>
        <Link href="/support">Bantuan</Link>
        <a className={s.action} data-download="nav" href={siteConfig.links.playStore}>
          Unduh aplikasi ↗
        </a>
      </nav>
      <Menu home={home} />
    </header>
  );
}
export function Footer({ home }: Props) {
  return (
    <footer data-reveal={home ? "footer" : undefined} className={s.foot}>
      <Brand home={home} />
      <nav aria-label="Tautan lainnya">
        <Link href="/blog">Blog</Link>
        <Link href="/support">Bantuan</Link>
        <Link href="/privacy">Privasi</Link>
        <Link href="/terms">Syarat &amp; Ketentuan</Link>
      </nav>
      <small>© Clever Labs {new Date().getFullYear()}</small>
    </footer>
  );
}
