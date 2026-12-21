"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { ArticleCard, type Story } from "./blog/ArticleCard";
import s from "./blog/blog.module.css";

export default function BlogGrid({ articles }: { articles: Story[] }) {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const categories = [...new Set(articles.map((a) => a.category).filter(Boolean))];
  const words = query.toLocaleLowerCase("id").trim().split(/\s+/);
  const matches = articles.filter((article) => {
    if (category && category !== article.category) return false;
    const text = [
      article.title,
      article.description,
      article.category,
      article.author,
      ...article.tags,
    ]
      .join(" ")
      .toLocaleLowerCase("id");
    return words.every((word) => text.includes(word));
  });
  const [lead, ...others] = matches;
  if (!articles.length) return <p>Belum ada artikel yang diterbitkan.</p>;
  return (
    <>
      <div className={s.tools}>
        <div role="group" aria-label="Kategori artikel" className={s.categories}>
          {["", ...categories].map((value) => (
            <button
              key={value}
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
            >
              {value || "Semua"}
            </button>
          ))}
        </div>
        <label className={s.search}>
          <Search size={19} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari artikel"
            placeholder="Cari artikel"
          />
        </label>
      </div>
      <p role="status" className={s.count}>
        {matches.length} artikel
      </p>
      {lead ? (
        <div key={lead.slug}>
          <ArticleCard lead story={lead} />
          <div className={s.grid}>
            {others.map((story) => (
              <ArticleCard key={story.slug} story={story} />
            ))}
          </div>
        </div>
      ) : (
        <div className={s.empty}>
          <h2>Artikel tidak ditemukan.</h2>
          <button
            onClick={() => {
              setCategory("");
              setQuery("");
            }}
          >
            <X size={18} aria-hidden /> Hapus pencarian dan filter
          </button>
        </div>
      )}
    </>
  );
}
