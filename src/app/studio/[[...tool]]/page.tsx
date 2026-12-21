"use client";

import dynamic from "next/dynamic";

// The Studio plugins use browser APIs while rendering.
const Studio = dynamic(() => import("./Studio"), {
  ssr: false,
  loading: () => <p role="status">Memuat Sanity Studio…</p>,
});

export default function StudioPage() {
  return <Studio />;
}
