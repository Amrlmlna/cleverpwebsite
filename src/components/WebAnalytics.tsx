"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { onActivation, openPage } from "@/lib/analytics/browser";

export default function WebAnalytics() {
  const path = usePathname();
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (last.current !== path) {
      last.current = path;
      const slug = document.querySelector<HTMLElement>("article[data-slug]")?.dataset.slug;
      if (path === "/" && document.getElementById("atas")) openPage({ page: "home" });
      else if (slug && path === "/blog/" + slug) openPage({ page: "article", article_slug: slug });
      else if (
        path === "/blog" ||
        path === "/terms" ||
        path === "/privacy" ||
        path === "/support"
      ) {
        openPage({ page: path.slice(1) as "blog" | "terms" | "privacy" | "support" });
      } else openPage(undefined);
    }
    document.addEventListener("click", onActivation);
    document.addEventListener("auxclick", onActivation);
    return () => {
      document.removeEventListener("click", onActivation);
      document.removeEventListener("auxclick", onActivation);
    };
  }, [path]);
  return null;
}
