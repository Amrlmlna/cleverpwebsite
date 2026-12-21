import { after } from "next/server";
import { PostHog } from "posthog-node";
import { envelope, type Payload } from "@/lib/analytics/schema";
import { siteConfig } from "@/lib/site-config";

let client: PostHog | undefined;

async function capture({ visit, action, ...context }: Payload, token: string, host: string) {
  try {
    client ??= new PostHog(token, { host, requestTimeout: 2500, fetchRetryCount: 0 });
    const { event, ...fields } = action;
    await client.captureImmediate({
      event,
      distinctId: "website:" + visit,
      options: { process_person_profile: false },
      properties: {
        ...context,
        ...fields,
        analytics_schema: 2,
        analytics_environment: "production",
        app_platform: "web",
        surface: "website",
        $geoip_disable: true,
      },
    });
  } catch {
    console.warn("Website analytics delivery failed");
  }
}

// Only canonical production visits should reach the shared app project.
export async function POST(request: Request) {
  const headers = request.headers;
  if (
    headers.get("origin") !== siteConfig.url ||
    headers.get("host") !== new URL(siteConfig.url).host
  )
    return new Response(null, { status: 403 });
  if (headers.get("dnt") === "1" || headers.get("sec-gpc") === "1")
    return new Response(null, { status: 204 });
  if (headers.get("content-type") !== "application/json")
    return new Response(null, { status: 415 });
  const length = Number(headers.get("content-length"));
  if (!length || length > 1024) return new Response(null, { status: 413 });
  const parsed = envelope.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  const { POSTHOG_PROJECT_TOKEN: token, POSTHOG_HOST: host } = process.env;
  if (
    !token ||
    !host ||
    process.env.NODE_ENV !== "production" ||
    (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production")
  ) {
    if (process.env.NODE_ENV === "development" && (!token || !host))
      console.warn("Configure POSTHOG_PROJECT_TOKEN and POSTHOG_HOST for website analytics.");
    return new Response(null, { status: 204 });
  }
  after(() => capture(parsed.data, token, host));
  return new Response(null, { status: 202 });
}
