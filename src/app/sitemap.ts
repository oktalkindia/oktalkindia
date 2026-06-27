import type { MetadataRoute } from "next";
import { CATEGORY_BLOCKS } from "@/lib/constants";
import { UP_DISTRICTS } from "@/lib/districts";
import { getPublishedNews } from "@/lib/repository";
import { absoluteUrl } from "@/lib/seo";
import { slugify } from "@/lib/slug";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "hourly", priority: 1 },
    { url: absoluteUrl("/search"), lastModified: now, changeFrequency: "daily", priority: 0.7 },
  ];

  const districtPages: MetadataRoute.Sitemap = UP_DISTRICTS.map((district) => ({
    url: absoluteUrl(`/${district.slug}`),
    lastModified: now,
    changeFrequency: "daily",
    priority: district.slug === "siddharthnagar" ? 0.9 : 0.8,
  }));

  const categoryPages: MetadataRoute.Sitemap = CATEGORY_BLOCKS.map((category) => ({
    url: absoluteUrl(`/category/${slugify(category)}`),
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const newsItems = await getPublishedNews(300);
  const newsPages: MetadataRoute.Sitemap = newsItems.map((item) => ({
    url: absoluteUrl(`/news/${item.slug}`),
    lastModified: item.publish_date ? new Date(item.publish_date) : now,
    changeFrequency: "weekly",
    priority: item.is_featured ? 0.9 : 0.7,
  }));

  return [...staticPages, ...districtPages, ...categoryPages, ...newsPages];
}
