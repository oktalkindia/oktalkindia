import { resolveCategoryName, resolveCityName } from "@/lib/constants";
import { UP_DISTRICTS } from "@/lib/districts";
import { dbExecute, dbQuery } from "@/lib/db";
import { getDemoNewsBySlug, searchDemoNews, withDemoNews } from "@/lib/demo-news";
import { BannerItem, BannerPayload, CategoryItem, CityItem, NewsItem, NewsPayload } from "@/lib/types";

function isMissingTableError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    ((error as { code?: string }).code === "42P01" ||
      (error as { code?: string }).code === "ER_NO_SUCH_TABLE")
  );
}

function mapNews(row: Record<string, unknown>): NewsItem {
  return {
    id: Number(row.id),
    title: String(row.title ?? ""),
    title_en: row.title_en ? String(row.title_en) : null,
    slug: String(row.slug ?? ""),
    content: String(row.content ?? ""),
    content_en: row.content_en ? String(row.content_en) : null,
    short_desc: String(row.short_desc ?? ""),
    short_desc_en: row.short_desc_en ? String(row.short_desc_en) : null,
    category: String(row.category ?? ""),
    city: String(row.city ?? ""),
    image: row.image ? String(row.image) : null,
    author: String(row.author ?? ""),
    publish_date: row.publish_date ? new Date(String(row.publish_date)).toISOString() : null,
    is_breaking: Boolean(row.is_breaking),
    is_featured: Boolean(row.is_featured),
    views: Number(row.views ?? 0),
    status: String(row.status ?? "draft") as NewsItem["status"],
    created_at: row.created_at ? new Date(String(row.created_at)).toISOString() : new Date().toISOString(),
  };
}

function mapBanner(row: Record<string, unknown>): BannerItem {
  return {
    id: Number(row.id),
    title: String(row.title ?? ""),
    image: String(row.image ?? ""),
    link_url: row.link_url ? String(row.link_url) : null,
    placement: String(row.placement ?? "top") as BannerItem["placement"],
    sort_order: Number(row.sort_order ?? 0),
    is_active: Boolean(row.is_active),
    created_at: row.created_at ? new Date(String(row.created_at)).toISOString() : new Date().toISOString(),
  };
}

function logReadError(scope: string, error: unknown) {
  console.error(`[repository:${scope}]`, error);
}

export async function getPublishedNews(limit = 50): Promise<NewsItem[]> {
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM news WHERE status='published' ORDER BY publish_date DESC LIMIT ?`,
      [limit],
    );
    return withDemoNews(rows.map(mapNews), limit);
  } catch (error) {
    logReadError("getPublishedNews", error);
    return withDemoNews([], limit);
  }
}

export async function getBreakingNews(limit = 5): Promise<NewsItem[]> {
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM news WHERE status='published' AND is_breaking=TRUE ORDER BY publish_date DESC LIMIT ?`,
      [limit],
    );
    return withDemoNews(rows.map(mapNews), limit, { onlyBreaking: true });
  } catch (error) {
    logReadError("getBreakingNews", error);
    return withDemoNews([], limit, { onlyBreaking: true });
  }
}

export async function getFeaturedNews(limit = 5): Promise<NewsItem[]> {
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM news WHERE status='published' AND is_featured=TRUE ORDER BY publish_date DESC LIMIT ?`,
      [limit],
    );
    return withDemoNews(rows.map(mapNews), limit, { onlyFeatured: true });
  } catch (error) {
    logReadError("getFeaturedNews", error);
    return withDemoNews([], limit, { onlyFeatured: true });
  }
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM news WHERE slug=? AND status='published' LIMIT 1`,
      [slug],
    );
    return rows[0] ? mapNews(rows[0]) : getDemoNewsBySlug(slug);
  } catch (error) {
    logReadError("getNewsBySlug", error);
    return getDemoNewsBySlug(slug);
  }
}

export async function getNewsById(id: number): Promise<NewsItem | null> {
  const rows = await dbQuery<Record<string, unknown>[]>(`SELECT * FROM news WHERE id=? LIMIT 1`, [id]);
  return rows[0] ? mapNews(rows[0]) : null;
}

export async function incrementViews(id: number): Promise<void> {
  try {
    await dbExecute(`UPDATE news SET views = views + 1 WHERE id=?`, [id]);
  } catch (error) {
    logReadError("incrementViews", error);
  }
}

export async function getNewsByCity(city: string, limit = 20): Promise<NewsItem[]> {
  const cityName = resolveCityName(city);
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM news WHERE status='published' AND city=? ORDER BY publish_date DESC LIMIT ?`,
      [cityName, limit],
    );
    return withDemoNews(rows.map(mapNews), limit, { city: cityName });
  } catch (error) {
    logReadError("getNewsByCity", error);
    return withDemoNews([], limit, { city: cityName });
  }
}

export async function getNewsByCategory(category: string, limit = 20): Promise<NewsItem[]> {
  const categoryName = resolveCategoryName(category);
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM news WHERE status='published' AND category=? ORDER BY publish_date DESC LIMIT ?`,
      [categoryName, limit],
    );
    return withDemoNews(rows.map(mapNews), limit, { category: categoryName });
  } catch (error) {
    logReadError("getNewsByCategory", error);
    return withDemoNews([], limit, { category: categoryName });
  }
}

export async function getAdminNews(search?: string): Promise<NewsItem[]> {
  if (search && search.trim()) {
    const q = `%${search.trim()}%`;
    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM news WHERE title LIKE ? OR city LIKE ? OR category LIKE ? ORDER BY created_at DESC`,
      [q, q, q],
    );
    return rows.map(mapNews);
  }

  const rows = await dbQuery<Record<string, unknown>[]>(`SELECT * FROM news ORDER BY created_at DESC`);
  return rows.map(mapNews);
}

export async function searchPublishedNews(query: string, limit = 50): Promise<NewsItem[]> {
  const term = query.trim();
  if (!term) {
    return getPublishedNews(limit);
  }

  const likeTerm = `%${term}%`;
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(
      `
        SELECT *
        FROM news
        WHERE status='published' AND (
          title LIKE ? OR title_en LIKE ? OR
          short_desc LIKE ? OR short_desc_en LIKE ? OR
          content LIKE ? OR content_en LIKE ? OR
          city LIKE ? OR category LIKE ?
        )
        ORDER BY publish_date DESC
        LIMIT ?
      `,
      [likeTerm, likeTerm, likeTerm, likeTerm, likeTerm, likeTerm, likeTerm, likeTerm, limit],
    );
    const merged = [...rows.map(mapNews), ...searchDemoNews(term, limit)];
    const seen = new Set<string>();
    return merged
      .filter((item) => {
        if (seen.has(item.slug)) {
          return false;
        }
        seen.add(item.slug);
        return true;
      })
      .slice(0, limit);
  } catch (error) {
    logReadError("searchPublishedNews", error);
    return searchDemoNews(term, limit);
  }
}

export async function createNews(payload: NewsPayload): Promise<number> {
  const result = await dbExecute(
    `
      INSERT INTO news
      (title, title_en, slug, content, content_en, short_desc, short_desc_en, category, city, image, author, publish_date, is_breaking, is_featured, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      payload.title,
      payload.title_en || null,
      payload.slug,
      payload.content,
      payload.content_en || null,
      payload.short_desc,
      payload.short_desc_en || null,
      payload.category,
      payload.city,
      payload.image || null,
      payload.author,
      payload.publish_date || new Date().toISOString().slice(0, 19).replace("T", " "),
      payload.is_breaking,
      payload.is_featured,
      payload.status,
    ],
  );

  return result.insertId;
}

export async function updateNews(id: number, payload: NewsPayload): Promise<boolean> {
  const result = await dbExecute(
    `
      UPDATE news
      SET title=?, title_en=?, slug=?, content=?, content_en=?, short_desc=?, short_desc_en=?, category=?, city=?, image=?, author=?, publish_date=?, is_breaking=?, is_featured=?, status=?
      WHERE id=?
    `,
    [
      payload.title,
      payload.title_en || null,
      payload.slug,
      payload.content,
      payload.content_en || null,
      payload.short_desc,
      payload.short_desc_en || null,
      payload.category,
      payload.city,
      payload.image || null,
      payload.author,
      payload.publish_date || new Date().toISOString().slice(0, 19).replace("T", " "),
      payload.is_breaking,
      payload.is_featured,
      payload.status,
      id,
    ],
  );

  return result.affectedRows > 0;
}

export async function deleteNews(id: number): Promise<boolean> {
  const result = await dbExecute(`DELETE FROM news WHERE id=?`, [id]);
  return result.affectedRows > 0;
}

export async function getCategories(): Promise<CategoryItem[]> {
  const rows = await dbQuery<Record<string, unknown>[]>(`SELECT * FROM categories ORDER BY name ASC`);
  return rows.map((row) => ({ id: Number(row.id), name: String(row.name), slug: String(row.slug) }));
}

export async function createCategory(name: string, slug: string): Promise<number> {
  const result = await dbExecute(
    `INSERT INTO categories (name, slug) VALUES (?, ?)`,
    [name, slug],
  );
  return result.insertId;
}

export async function getCities(): Promise<CityItem[]> {
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(`SELECT * FROM cities ORDER BY name ASC`);
    if (rows.length) {
      return rows.map((row) => ({ id: Number(row.id), name: String(row.name), slug: String(row.slug) }));
    }
  } catch (error) {
    logReadError("getCities", error);
  }

  return UP_DISTRICTS.map((district, index) => ({
    id: index + 1,
    name: district.name,
    slug: district.slug,
  }));
}

export async function createCity(name: string, slug: string): Promise<number> {
  const result = await dbExecute(`INSERT INTO cities (name, slug) VALUES (?, ?)`, [
    name,
    slug,
  ]);
  return result.insertId;
}

export async function getRelatedNews(category: string, excludeId: number): Promise<NewsItem[]> {
  const categoryName = resolveCategoryName(category);
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM news WHERE status='published' AND category=? AND id<>? ORDER BY publish_date DESC LIMIT 6`,
      [categoryName, excludeId],
    );
    return withDemoNews(rows.map(mapNews), 6, { category: categoryName, excludeId });
  } catch (error) {
    logReadError("getRelatedNews", error);
    return withDemoNews([], 6, { category: categoryName, excludeId });
  }
}

export async function getAdminByUsername(username: string): Promise<{
  id: number;
  username: string;
  password: string;
  role: string;
} | null> {
  const rows = await dbQuery<Record<string, unknown>[]>(
    `SELECT id, username, password, role FROM admins WHERE username=? LIMIT 1`,
    [username],
  );

  if (!rows[0]) {
    return null;
  }

  const admin = rows[0];
  return {
    id: Number(admin.id),
    username: String(admin.username),
    password: String(admin.password),
    role: String(admin.role),
  };
}

export async function getActiveBanners(placement?: string): Promise<BannerItem[]> {
  try {
    if (placement) {
      const rows = await dbQuery<Record<string, unknown>[]>(
        `SELECT * FROM advertise_banners WHERE is_active=TRUE AND placement=? ORDER BY sort_order ASC, created_at DESC`,
        [placement],
      );
      return rows.map(mapBanner);
    }

    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM advertise_banners WHERE is_active=TRUE ORDER BY sort_order ASC, created_at DESC`,
    );
    return rows.map(mapBanner);
  } catch (error) {
    if (!isMissingTableError(error)) {
      logReadError("getActiveBanners", error);
    }
    return [];
  }
}

export async function getAdminBanners(): Promise<BannerItem[]> {
  try {
    const rows = await dbQuery<Record<string, unknown>[]>(
      `SELECT * FROM advertise_banners ORDER BY sort_order ASC, created_at DESC`,
    );
    return rows.map(mapBanner);
  } catch (error) {
    if (!isMissingTableError(error)) {
      logReadError("getAdminBanners", error);
    }
    return [];
  }
}

export async function createBanner(payload: BannerPayload): Promise<number> {
  const result = await dbExecute(
    `
      INSERT INTO advertise_banners
      (title, image, link_url, placement, sort_order, is_active)
      VALUES (?, ?, ?, ?, ?, ?)
    `,
    [
      payload.title,
      payload.image,
      payload.link_url || null,
      payload.placement,
      payload.sort_order ?? 0,
      payload.is_active,
    ],
  );
  return result.insertId;
}

export async function updateBanner(id: number, payload: BannerPayload): Promise<boolean> {
  const result = await dbExecute(
    `
      UPDATE advertise_banners
      SET title=?, image=?, link_url=?, placement=?, sort_order=?, is_active=?
      WHERE id=?
    `,
    [
      payload.title,
      payload.image,
      payload.link_url || null,
      payload.placement,
      payload.sort_order ?? 0,
      payload.is_active,
      id,
    ],
  );
  return result.affectedRows > 0;
}

export async function deleteBanner(id: number): Promise<boolean> {
  const result = await dbExecute(`DELETE FROM advertise_banners WHERE id=?`, [id]);
  return result.affectedRows > 0;
}
