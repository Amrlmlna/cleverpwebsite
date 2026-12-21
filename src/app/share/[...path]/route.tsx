import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getAllArticles } from "@/lib/articles";
import { pages } from "@/lib/seo";
import { siteConfig as site } from "@/lib/site-config";

export const revalidate = 3600;

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return [
    ...Object.keys(pages).map((key) => ({ path: [key] })),
    ...articles.map(({ slug }) => ({ path: ["blog", slug] })),
  ];
}

async function headline(path: string[]) {
  const [section, slug] = path;
  if (path.length === 1 && Object.hasOwn(pages, section))
    return pages[section as keyof typeof pages].headline;
  if (path.length === 2 && section === "blog")
    return (await getAllArticles()).find((article) => article.slug === slug)?.title;
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const title = await headline(path);
  if (!title) return new Response("Gambar tidak ditemukan.", { status: 404 });

  const [font, mascot, plane] = await Promise.all([
    readFile(
      join(
        process.cwd(),
        "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff",
      ),
    ),
    readFile(join(process.cwd(), "public/home/mascot.png"), "base64"),
    readFile(join(process.cwd(), "public/home/plane.png"), "base64"),
  ]);
  const isPost = path.length === 2;
  const size = title.length > 75 ? 50 : title.length > 48 ? 58 : title.length > 26 ? 74 : 100;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        backgroundColor: "#fff3e6",
        color: "#262943",
        fontFamily: "Jakarta",
        fontWeight: 800,
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: 36,
          top: 36,
          width: 386,
          height: 558,
          borderTopLeftRadius: 190,
          borderTopRightRadius: 190,
          backgroundColor: "#b6dcfa",
          overflow: "hidden",
        }}
      >
        <svg width={386} height={558} viewBox="0 0 386 558">
          <path
            d="M-10 216 C70 326 193 282 148 228 C110 190 78 337 197 177"
            fill="none"
            stroke="#262943"
            strokeWidth="4"
            strokeDasharray="9 12"
            strokeLinecap="round"
          />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          width={500}
          height={254}
          style={{ position: "absolute", bottom: -2, left: -80 }}
          src={"data:image/png;base64," + mascot}
        />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        width={206}
        height={128}
        style={{ position: "absolute", right: 62, top: 100 }}
        src={"data:image/png;base64," + plane}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: 760,
          padding: "60px 20px 60px 68px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", fontSize: 42, letterSpacing: "-2px" }}>
          {isPost ? "Blog CleverCV" : site.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: size,
            letterSpacing: "-0.052em",
            lineHeight: 1.12,
            lineClamp: 6,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: "-1px" }}>
          {new URL(site.url).host}
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Jakarta", data: font, weight: 800 }],
      headers: { "Cache-Control": "public, max-age=3600" },
    },
  );
}
