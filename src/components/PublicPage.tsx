import Navbar, { Footer } from "./Navbar";
import s from "./home/home.module.css";
import p from "./public.module.css";
import { siteFonts } from "@/lib/site-fonts";

export default function PublicPage({ children }: { children: React.ReactNode }) {
  return (
    <div className={[s.site, siteFonts, p.page].join(" ")}>
      <a href="#isi" className={p.skip}>
        Lewati navigasi
      </a>
      <Navbar />
      <main id="isi" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
