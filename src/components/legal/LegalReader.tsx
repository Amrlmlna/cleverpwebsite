"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowRight } from "lucide-react";
import type { TermsLocale } from "@/lib/legal/terms-data";
import type { ReaderDocument, ReaderBlock } from "@/lib/legal/reader";
import s from "./LegalReader.module.css";
import p from "../public.module.css";

function linkEmail(text: string) {
  return text.split(/([\w.+-]+@[\w.-]+\.[a-z]{2,})/gi).map((part, i) =>
    i % 2 ? (
      <a key={i} href={"mailto:" + part}>
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
function Block({ block }: { block: ReaderBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{linkEmail(block.text)}</p>;
    case "subheading":
      return <h3>{block.text}</h3>;
    case "callout":
      return (
        <aside>
          <strong>{block.title}</strong>
          <p>{linkEmail(block.text)}</p>
        </aside>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List>
          {block.items.map(({ term, detail }, i) => (
            <li key={i}>
              {detail ? (
                <>
                  <strong>{linkEmail(term)}</strong>
                  {" - "}
                  {linkEmail(detail)}
                </>
              ) : (
                linkEmail(term)
              )}
            </li>
          ))}
        </List>
      );
    }
  }
}

export default function LegalReader({
  documents,
  privacy = false,
}: {
  documents: Record<TermsLocale, ReaderDocument>;
  privacy?: boolean;
}) {
  const [locale, setLocale] = useState<TermsLocale>("id");
  const doc = documents[locale];
  const id = locale === "id";
  const other = privacy
    ? id
      ? "Syarat dan Ketentuan"
      : "Terms of Service"
    : id
      ? "Kebijakan Privasi"
      : "Privacy Policy";
  return (
    <div lang={locale} className={p.wrap} id="dokumen">
      <header className={s.header}>
        <div
          className={s.switch}
          role="group"
          aria-label={id ? "Bahasa dokumen" : "Document language"}
        >
          <button lang="id" aria-pressed={id} onClick={() => setLocale("id")}>
            Bahasa Indonesia
          </button>
          <button lang="en" aria-pressed={!id} onClick={() => setLocale("en")}>
            English
          </button>
        </div>
        <h1>{doc.pageTitle}</h1>
        <p>{doc.versionLine}</p>
      </header>
      <div className={s.grid}>
        <aside className={s.index} role="navigation" aria-label={id ? "Daftar isi" : "Contents"}>
          <h2>{id ? "Daftar isi" : "Contents"}</h2>
          <ol>
            {doc.sections.map((part) => (
              <li key={part.id}>
                <a href={"#" + part.id}>
                  <span>{String(part.number).padStart(2, "0")}</span>
                  {part.label}
                </a>
              </li>
            ))}
          </ol>
          <Link href={privacy ? "/terms" : "/privacy"}>
            {other}
            <ArrowRight size={15} aria-hidden />
          </Link>
        </aside>
        <article className={s.text}>
          {doc.intro && <p>{doc.intro}</p>}
          {doc.bindingNotice && <aside>{doc.bindingNotice}</aside>}
          {doc.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <small>
                {doc.sectionWord} {String(section.number).padStart(2, "0")} · {section.label}
              </small>
              <h2>
                {section.number}. {section.title}
              </h2>
              {section.blocks.map((block, index) => (
                <Block block={block} key={index} />
              ))}
            </section>
          ))}
          <a href="#dokumen" className={p.textLink}>
            <ArrowUp size={16} aria-hidden />
            {id ? "Kembali ke atas" : "Back to top"}
          </a>
        </article>
      </div>
    </div>
  );
}
