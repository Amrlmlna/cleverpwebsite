import { getAllArticles } from "@/lib/articles";
import { rss } from "@/lib/feeds";

export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  return new Response(rss(await getAllArticles()), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
