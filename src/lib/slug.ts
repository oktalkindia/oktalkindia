export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function decodeSlug(value: string): string {
  return decodeURIComponent(value).replace(/-/g, " ").trim();
}
