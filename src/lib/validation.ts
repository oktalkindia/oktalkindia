import { BannerPayload, BannerPlacement, NewsPayload, NewsStatus } from "@/lib/types";

function toMysqlDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error("publish_date must be a valid datetime");
  }
  return date.toISOString().slice(0, 19).replace("T", " ");
}

export function parseNewsPayload(input: unknown): NewsPayload {
  if (!input || typeof input !== "object") {
    throw new Error("Invalid payload");
  }

  const body = input as Record<string, unknown>;

  const required = ["title", "content", "short_desc", "category", "city", "author", "status"];
  for (const key of required) {
    const value = body[key];
    if (typeof value !== "string" || !value.trim()) {
      throw new Error(`${key} is required`);
    }
  }

  const status = body.status as NewsStatus;
  if (status !== "draft" && status !== "published") {
    throw new Error("status must be draft or published");
  }

  return {
    title: String(body.title).trim(),
    title_en: typeof body.title_en === "string" ? body.title_en.trim() : null,
    slug: typeof body.slug === "string" ? body.slug.trim() : "",
    content: String(body.content).trim(),
    content_en: typeof body.content_en === "string" ? body.content_en.trim() : null,
    short_desc: String(body.short_desc).trim(),
    short_desc_en: typeof body.short_desc_en === "string" ? body.short_desc_en.trim() : null,
    category: String(body.category).trim(),
    city: String(body.city).trim(),
    image: typeof body.image === "string" ? body.image.trim() : null,
    author: String(body.author).trim(),
    publish_date:
      typeof body.publish_date === "string" && body.publish_date.trim()
        ? toMysqlDateTime(body.publish_date.trim())
        : null,
    is_breaking: Boolean(body.is_breaking),
    is_featured: Boolean(body.is_featured),
    status,
  };
}

export function parseId(id: string): number {
  const parsed = Number(id);
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw new Error("Invalid id");
  }
  return parsed;
}

const BANNER_PLACEMENTS: BannerPlacement[] = ["top", "sidebar", "article_sidebar"];

export function parseBannerPayload(input: unknown): BannerPayload {
  if (!input || typeof input !== "object") {
    throw new Error("Invalid payload");
  }

  const body = input as Record<string, unknown>;
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const image = typeof body.image === "string" ? body.image.trim() : "";
  const placement = typeof body.placement === "string" ? body.placement.trim() : "";

  if (!title) {
    throw new Error("title is required");
  }
  if (!image) {
    throw new Error("image is required");
  }
  if (!BANNER_PLACEMENTS.includes(placement as BannerPlacement)) {
    throw new Error("placement must be top, sidebar, or article_sidebar");
  }

  const sort_order =
    typeof body.sort_order === "number" && Number.isInteger(body.sort_order)
      ? body.sort_order
      : 0;

  return {
    title,
    image,
    link_url: typeof body.link_url === "string" ? body.link_url.trim() : null,
    placement: placement as BannerPlacement,
    sort_order,
    is_active: Boolean(body.is_active),
  };
}
