import { z } from "zod";

const tag = z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/);
const slug = z.string().regex(/^[a-z0-9][a-z0-9-]{0,179}$/);
const download = z.enum([
  "nav",
  "mobile_nav",
  "hero",
  "hero_qr",
  "closing",
  "closing_qr",
  "free",
  "pro",
  "support",
  "article",
]);

const action = z.discriminatedUnion("event", [
  z.strictObject({ event: z.literal("landing_viewed"), placement: z.literal("home") }),
  z.strictObject({ event: z.literal("download_clicked"), placement: download }),
  z.strictObject({ event: z.literal("demo_opened"), placement: z.literal("hero") }),
  z.strictObject({
    event: z.literal("career_demo_interacted"),
    placement: z.enum(["phone", "editor", "role"]),
    action: z.enum([
      "next",
      "previous",
      "save",
      "reset",
      "edit",
      "cancel",
      "sales_admin",
      "customer_service",
    ]),
  }),
  z.strictObject({
    event: z.literal("feature_demo_interacted"),
    placement: z.enum(["import", "template", "tracker"]),
    active: z.boolean(),
  }),
  z.strictObject({ event: z.literal("plan_compared"), placement: z.enum(["free", "pro"]) }),
  z.strictObject({
    event: z.literal("faq_expanded"),
    placement: z.enum(["home", "support"]),
    topic: z.enum(["import", "vacancy", "edit", "pdf", "free", "product", "delete_account"]),
  }),
  z.strictObject({ event: z.literal("article_viewed"), placement: z.literal("article") }),
  z.strictObject({ event: z.literal("article_download_clicked"), placement: download }),
  z.strictObject({ event: z.literal("support_contact_clicked"), placement: z.literal("support") }),
]);

export const envelope = z
  .strictObject({
    visit: z.uuidv4(),
    page: z.enum(["home", "blog", "article", "support", "terms", "privacy"]),
    article_slug: slug.optional(),
    device: z.enum(["mobile", "tablet", "desktop"]),
    referrer: z.enum(["direct", "search", "social", "internal", "other"]),
    utm_source: tag.optional(),
    utm_medium: tag.optional(),
    utm_campaign: tag.optional(),
    action,
  })
  .refine(({ page, article_slug, action }) => {
    if ((page === "article") !== Boolean(article_slug)) return false;
    switch (action.event) {
      case "article_viewed":
      case "article_download_clicked":
        return page === "article";
      case "download_clicked":
        return page !== "article" && action.placement !== "article";
      case "support_contact_clicked":
        return page === "support";
      case "faq_expanded":
        return page === action.placement;
      default:
        return page === "home";
    }
  });

export type Payload = z.infer<typeof envelope>;
export type Action = Payload["action"];
export type Placement = z.infer<typeof download>;
