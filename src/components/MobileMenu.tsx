"use client";
import Link from "next/link";
import { Menu as MenuIcon } from "lucide-react";
import { useRef } from "react";
import s from "./home/home.module.css";
import { siteConfig } from "@/lib/site-config";
const play = siteConfig.links.playStore;
export function Menu({ home = false }: { home?: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null);
  return (
    <div className={s.mobile}>
      <a className={s.action} data-download="mobile_nav" href={play}>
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
          <Link href={(home ? "" : "/") + "#cara"}>Cara kerja</Link>
          <Link href={(home ? "" : "/") + "#fitur"}>Fitur</Link>
          <Link href={(home ? "" : "/") + "#pro"}>Pro</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/support">Bantuan</Link>
        </nav>
      </details>
    </div>
  );
}
