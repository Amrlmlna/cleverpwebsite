"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Scale } from "lucide-react";
import FinalCTA from "@/components/FinalCTA";
import {
  TERMS_CONTACT_EMAIL,
  TERMS_DOCUMENTS,
  type TermsBlock,
  type TermsLocale,
} from "@/lib/legal/terms-data";

function renderTextWithEmailLinks(text: string) {
  if (!text.includes(TERMS_CONTACT_EMAIL)) {
    return text;
  }

  const parts = text.split(TERMS_CONTACT_EMAIL);
  return parts.map((part, index) => (
    <Fragment key={index}>
      {part}
      {index < parts.length - 1 && (
        <a
          href={`mailto:${TERMS_CONTACT_EMAIL}`}
          className="text-brand-accent font-medium hover:underline"
        >
          {TERMS_CONTACT_EMAIL}
        </a>
      )}
    </Fragment>
  ));
}

function renderBlock(block: TermsBlock, blockIndex: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p
          key={blockIndex}
          className="text-[16.5px] leading-[1.75] text-neutral-700"
        >
          {renderTextWithEmailLinks(block.text)}
        </p>
      );
    case "subheading":
      return (
        <h3
          key={blockIndex}
          className="font-bricolage text-[19px] font-semibold tracking-tight text-[#0A0A0A] pt-2"
        >
          {block.text}
        </h3>
      );
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      const listClass = block.ordered
        ? "list-decimal pl-5 space-y-2.5 text-[16.5px] leading-[1.75] text-neutral-700 marker:text-neutral-500 marker:font-medium"
        : "list-disc pl-5 space-y-2.5 text-[16.5px] leading-[1.75] text-neutral-700 marker:text-neutral-400";

      return (
        <ListTag key={blockIndex} className={listClass}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex} className="pl-1">
              {item.detail ? (
                <>
                  <strong className="font-semibold text-[#0A0A0A]">
                    {item.term}
                  </strong>{" "}
                  — {renderTextWithEmailLinks(item.detail)}
                </>
              ) : (
                renderTextWithEmailLinks(item.term)
              )}
            </li>
          ))}
        </ListTag>
      );
    }
  }
}

export default function TermsContent() {
  const [locale, setLocale] = useState<TermsLocale>("id");
  const doc = TERMS_DOCUMENTS[locale];

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#FFFAF5] text-[#0A0A0A] pt-28">
      <div className="w-full max-w-3xl mx-auto px-6 pt-12 pb-20">
        {/* Top utility row: back link + ID/EN toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-[#0A0A0A] transition-colors group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            {doc.backLabel}
          </Link>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-full border border-black/10 bg-black/[0.03] p-1"
          >
            <button
              type="button"
              aria-pressed={locale === "id"}
              onClick={() => setLocale("id")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                locale === "id"
                  ? "bg-[#0A0A0A] text-[#FFFAF5]"
                  : "text-neutral-600 hover:text-[#0A0A0A]"
              }`}
            >
              Bahasa Indonesia
            </button>
            <button
              type="button"
              aria-pressed={locale === "en"}
              onClick={() => setLocale("en")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                locale === "en"
                  ? "bg-[#0A0A0A] text-[#FFFAF5]"
                  : "text-neutral-600 hover:text-[#0A0A0A]"
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Document Header */}
        <header className="pb-10 border-b border-black/8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0A]/5 text-xs font-semibold tracking-wide text-[#0A0A0A] mb-6">
            <Scale size={13} />
            <span>{doc.eyebrow}</span>
          </div>

          <h1 className="font-bricolage text-[32px] md:text-[44px] leading-[1.15] font-bold tracking-tight text-[#0A0A0A] mb-4">
            {doc.pageTitle}
          </h1>

          <p className="text-sm font-medium text-neutral-500 mb-6">
            {doc.versionLine}
          </p>

          <p className="text-[17.5px] leading-[1.7] text-neutral-700">
            {doc.intro}
          </p>

          {doc.bindingNotice && (
            <div className="mt-6 rounded-2xl border border-black/10 bg-black/[0.03] px-4 py-3 text-sm text-neutral-600">
              {doc.bindingNotice}
            </div>
          )}
        </header>

        {/* Table of Contents */}
        <nav
          aria-label={doc.tocHeading}
          className="rounded-2xl border border-black/8 bg-black/[0.02] p-5 md:p-6 my-10"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-4">
            {doc.tocHeading}
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {doc.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex items-baseline gap-2 text-neutral-700 hover:text-brand-accent transition-colors"
                >
                  <span className="font-mono text-xs text-neutral-400">
                    {String(section.number).padStart(2, "0")}.
                  </span>
                  <span className="font-medium">{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Sections */}
        <article>
          {doc.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 py-8 border-t border-black/8 first:border-t-0"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">
                {doc.sectionWord} {String(section.number).padStart(2, "0")} ·{" "}
                {section.label}
              </p>
              <h2 className="font-bricolage text-[24px] md:text-[28px] leading-[1.25] font-bold tracking-tight text-[#0A0A0A] mb-4">
                {section.number}. {section.title}
              </h2>
              <div className="space-y-4">
                {section.blocks.map((block, index) =>
                  renderBlock(block, index)
                )}
              </div>
            </section>
          ))}
        </article>
      </div>

      <FinalCTA />
    </div>
  );
}
