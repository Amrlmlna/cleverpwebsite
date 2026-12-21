import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/lib/articles";
import s from "./blog.module.css";

export type Story = Pick<
  Article,
  | "slug"
  | "title"
  | "category"
  | "date"
  | "dateISO"
  | "readTime"
  | "description"
  | "author"
  | "tags"
> & { cover: string; alt: string };

const illustrations: Record<string, [string, string, string]> = {
  "cara-menyesuaikan-cv-dengan-deskripsi-lowongan": ["blue", "two-columns", "search"],
  "cara-impor-cv-lama-ke-career-bank": ["sage", "import", "sticker-folder"],
  "satu-pengalaman-dua-posisi-cv": ["lilac", "single-column", "sticker-paperclip"],
  "cara-mencatat-dan-memantau-lamaran-kerja": ["yellow", "tracker", "sticker-clock"],
  "kenapa-cv-sering-ditolak-ats": ["lilac", "two-columns", "verified"],
  "cara-buat-cv-fresh-graduate-lolos-ats": ["yellow", "single-column", "sticker-pencil"],
  "ai-cv-builder-terbaik-indonesia": ["blue", "import", "verified"],
  "tips-apply-banyak-loker-tanpa-burnout": ["sage", "tracker", "send"],
  "clevercv-vs-canva-cv": ["lilac", "two-columns", "sticker-clip"],
};

export function Cover({ story, priority = false }: { story: Story; priority?: boolean }) {
  const [tone, art, sticker] = illustrations[story.slug] ?? [
    "blue",
    "single-column",
    "sticker-folder",
  ];
  const loading = priority ? "eager" : "lazy";
  return (
    <div className={s.cover} data-tone={tone}>
      {story.cover ? (
        <Image
          className={s.photo}
          src={story.cover}
          alt={story.alt}
          fill
          sizes="(max-width:760px) 90vw, 640px"
          loading={loading}
        />
      ) : (
        <>
          <div className={s.paper} />
          <Image
            className={s.preview}
            src={"/home/" + art + ".png"}
            width={500}
            height={420}
            alt=""
            loading={loading}
          />
          <Image
            className={s.sticker}
            src={"/home/" + sticker + ".png"}
            width={150}
            height={150}
            alt=""
            loading={loading}
          />
        </>
      )}
    </div>
  );
}

export function ArticleCard({
  story,
  lead = false,
  related = false,
}: {
  story: Story;
  lead?: boolean;
  related?: boolean;
}) {
  const Heading = related ? "h3" : "h2";
  return (
    <Link className={lead ? s.lead : s.story} href={"/blog/" + story.slug}>
      <Cover story={story} priority={lead} />
      <div className={s.description}>
        <span className={s.meta}>
          {story.category} · {story.readTime}
        </span>
        <Heading>{story.title}</Heading>
        {lead && <p>{story.description}</p>}
        <span className={s.byline}>
          <span>
            {story.author}
            {story.date && (
              <>
                {" "}
                · <time dateTime={story.dateISO}>{story.date}</time>
              </>
            )}
          </span>
          <ArrowUpRight size={22} aria-hidden />
        </span>
      </div>
    </Link>
  );
}
