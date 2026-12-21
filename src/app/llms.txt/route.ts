import { getAllArticles } from "@/lib/articles";
import { llms } from "@/lib/feeds";

export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  return new Response(llms(await getAllArticles()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
