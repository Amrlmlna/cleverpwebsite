import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const supplied = Buffer.from(request.headers.get("x-revalidate-secret") ?? "");
  const expected = Buffer.from(process.env.SANITY_REVALIDATE_SECRET ?? "");
  if (
    !expected.length ||
    supplied.length !== expected.length ||
    !timingSafeEqual(supplied, expected)
  ) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }

  // Invalidate every consumer of the published catalogue, including feeds and cards.
  revalidateTag("posts", { expire: 0 });
  return NextResponse.json({ revalidated: true, now: Date.now() });
}
