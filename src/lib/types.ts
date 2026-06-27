export type NewsStatus = "draft" | "published";

export interface NewsItem {
  id: number;
  title: string;
  title_en: string | null;
  slug: string;
  content: string;
  content_en: string | null;
  short_desc: string;
  short_desc_en: string | null;
  category: string;
  city: string;
  image: string | null;
  author: string;
  publish_date: string | null;
  is_breaking: boolean;
  is_featured: boolean;
  views: number;
  status: NewsStatus;
  created_at: string;
}

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
}

export interface CityItem {
  id: number;
  name: string;
  slug: string;
}

export interface AdminUser {
  id: number;
  username: string;
  password: string;
  role: string;
}

export type BannerPlacement = "top" | "sidebar" | "article_sidebar";

export interface BannerItem {
  id: number;
  title: string;
  image: string;
  link_url: string | null;
  placement: BannerPlacement;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface NewsPayload {
  title: string;
  title_en?: string | null;
  slug: string;
  content: string;
  content_en?: string | null;
  short_desc: string;
  short_desc_en?: string | null;
  category: string;
  city: string;
  image?: string | null;
  author: string;
  publish_date?: string | null;
  is_breaking?: boolean;
  is_featured?: boolean;
  status: NewsStatus;
}

export interface BannerPayload {
  title: string;
  image: string;
  link_url?: string | null;
  placement: BannerPlacement;
  sort_order?: number;
  is_active?: boolean;
}
