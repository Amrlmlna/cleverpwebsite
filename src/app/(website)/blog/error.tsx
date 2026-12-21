"use client";
import s from "@/components/public.module.css";
export default function BlogError({ unstable_retry }: { unstable_retry: () => void }) {
  return (
    <section className={s.missing}>
      <h1>Artikel belum bisa dimuat.</h1>
      <button className={s.button} onClick={unstable_retry}>
        Coba lagi
      </button>
    </section>
  );
}
