"use client";
import { useState } from "react";
import { Share2, Copy, Check } from "lucide-react";
import s from "./blog.module.css";

export default function Share({ title, url }: { title: string; url: string }) {
  const [state, setState] = useState<"idle" | "manual" | "copied">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("manual");
    }
  }
  async function share() {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if ((error as Error).name !== "AbortError") await copy();
    }
  }
  return (
    <div className={s.share}>
      <button onClick={share}>
        <Share2 size={18} aria-hidden />
        Bagikan
      </button>
      <button onClick={copy} aria-label="Salin tautan">
        {state === "copied" ? <Check aria-hidden size={18} /> : <Copy aria-hidden size={18} />}
      </button>
      <span role="status">
        {state === "copied" ? "Tautan disalin" : state === "manual" ? "Salin tautan berikut" : ""}
      </span>
      {state === "manual" && (
        <input
          readOnly
          aria-label="Tautan artikel"
          value={url}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </div>
  );
}
