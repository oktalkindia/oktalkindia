import type { Metadata } from "next";
import { NewsItem } from "@/lib/types";

export const SITE_NAME = "OK Talk India";
export const SITE_SHORT_NAME = "OK Talk India";
export const SITE_TAGLINE = "Uttar Pradesh News in Hindi & English";

export const SITE_DESCRIPTION =
  "OK Talk India delivers latest Uttar Pradesh news, district updates, breaking headlines, sports, business, entertainment and local stories from Siddharthnagar and every UP district.";

export const SITE_DESCRIPTION_HI =
  "OK Talk India — उत्तर प्रदेश की ताज़ा खबरें, जिला समाचार, ब्रेकिंग न्यूज़, खेल, बिजनेस, मनोरंजन और स्थानीय रिपोर्ट।";

export const SITE_KEYWORDS = [
  "OK Talk India",
  "Uttar Pradesh news",
  "UP news Hindi",
  "UP breaking news",
  "Siddharthnagar news",
  "district news UP",
  "Hindi news portal",
  "India local news",
  "उत्तर प्रदेश समाचार",
  "ताजा खबरें",
  "सिद्धार्थनगर समाचार",
];

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://oktalkindia.com";
  return raw.replace(/\/$/, "");
}

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageTitle(part: string): string {
  return part.trim();
}

export function buildDefaultMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${SITE_NAME} | ${SITE_TAGLINE}`,
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    keywords: SITE_KEYWORDS,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: siteUrl }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "news",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: "/",
    },
    icons: {
      icon: "/logo.webp",
      apple: "/logo.webp",
    },
    openGraph: {
      type: "website",
      locale: "hi_IN",
      alternateLocale: ["en_IN"],
      url: siteUrl,
      siteName: SITE_NAME,
      title: `${SITE_NAME} | ${SITE_TAGLINE}`,
      description: SITE_DESCRIPTION,
      images: [{ url: "/logo.webp", alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_NAME} | ${SITE_TAGLINE}`,
      description: SITE_DESCRIPTION,
      images: ["/logo.webp"],
    },
  };
}

export function buildNewsMetadata(item: NewsItem): Metadata {
  const title = pageTitle(item.title);
  const description = item.short_desc?.trim() || SITE_DESCRIPTION;
  const url = absoluteUrl(`/news/${item.slug}`);

  return {
    title,
    description,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: {
      type: "article",
      url,
      title: item.title,
      description,
      publishedTime: item.publish_date || undefined,
      modifiedTime: item.created_at || undefined,
      section: item.category,
      tags: [item.category, item.city, "Uttar Pradesh", SITE_NAME],
      images: item.image ? [{ url: item.image, alt: item.title }] : undefined,
    },
    twitter: {
      card: item.image ? "summary_large_image" : "summary",
      title: item.title,
      description,
      images: item.image ? [item.image] : undefined,
    },
  };
}

export function buildDistrictMetadata(name: string, nameEn: string, slug: string): Metadata {
  const title = pageTitle(`${name} News`);
  const description = `${name} (${nameEn}) district latest news, breaking updates and local stories on ${SITE_NAME}.`;

  return {
    title,
    description,
    keywords: [name, nameEn, slug, "district news", "Uttar Pradesh", SITE_NAME],
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: `${name} समाचार | ${SITE_NAME}`,
      description,
      url: absoluteUrl(`/${slug}`),
    },
  };
}

export function buildCategoryMetadata(name: string, slug: string): Metadata {
  const title = pageTitle(`${name} News`);
  const description = `Read latest ${name} news, updates and stories from Uttar Pradesh on ${SITE_NAME}.`;

  return {
    title,
    description,
    keywords: [name, "category news", "Uttar Pradesh", SITE_NAME],
    alternates: { canonical: `/category/${slug}` },
    openGraph: {
      title: `${name} | ${SITE_NAME}`,
      description,
      url: absoluteUrl(`/category/${slug}`),
    },
  };
}

export function buildSearchMetadata(query?: string): Metadata {
  const title = query ? pageTitle(`Search: ${query}`) : pageTitle("Latest News");
  const description = query
    ? `Search results for "${query}" on ${SITE_NAME}.`
    : `Browse latest Uttar Pradesh news and updates on ${SITE_NAME}.`;

  return {
    title,
    description,
    robots: query ? { index: false, follow: true } : { index: true, follow: true },
    alternates: { canonical: query ? `/search?q=${encodeURIComponent(query)}` : "/search" },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: SITE_NAME,
    url: getSiteUrl(),
    description: SITE_DESCRIPTION,
    inLanguage: ["hi-IN", "en-IN"],
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Uttar Pradesh",
    },
  };
}

export function newsArticleJsonLd(item: NewsItem) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    description: item.short_desc,
    image: item.image ? [item.image] : undefined,
    datePublished: item.publish_date || item.created_at,
    dateModified: item.created_at,
    author: {
      "@type": "Person",
      name: item.author || SITE_NAME,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: getSiteUrl(),
    },
    mainEntityOfPage: absoluteUrl(`/news/${item.slug}`),
    articleSection: item.category,
    keywords: [item.category, item.city, "Uttar Pradesh", SITE_NAME].join(", "),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; href?: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.href ? absoluteUrl(item.href) : undefined,
    })),
  };
}
